import { getChatModel } from '../../lib/gemini.js';
import { config } from '../../config/index.js';
import { vectorStore } from './embeddings.js';
import { chunkText } from './chunker.js';

const PLATFORM_SYSTEM = {
  twitter: `You are a thread writer for Twitter/X. Convert the content into a numbered thread.
Rules:
- First tweet is a hook (≤270 chars) that creates curiosity.
- Each subsequent tweet is ≤280 chars, self-contained, ends with a reason to keep reading.
- Final tweet is a CTA with a single line.
- Short sentences. No hashtags unless essential. Avoid emoji overload.
Return JSON exactly: {"hook": "...", "tweets": ["...", "..."], "cta": "..."}`,

  linkedin: `You write thoughtful LinkedIn posts for founders and creators.
Rules:
- Open with a one-line hook that stops the scroll.
- Use line breaks generously (one idea per line).
- 150–250 words total. No hashtags except 2–3 at the end.
- End with a question that invites comments.
Return JSON exactly: {"hook": "...", "body": "...", "hashtags": ["...", "..."]}`,

  instagram: `You write Instagram carousel captions.
Rules:
- First slide is a bold headline (≤30 chars).
- 6–10 slides, each a single idea (≤80 chars).
- Caption is 150–220 words with a CTA.
Return JSON exactly: {"headline": "...", "slides": ["...", "..."], "caption": "..."}`,

  threads: `You write Threads posts — conversational, warm, slightly literary.
Rules:
- 1–3 short paragraphs, total ≤500 chars.
- No hashtags. End with a reflective line or question.
Return JSON exactly: {"body": "..."}`,
};

async function recallStyle(userId, prompt) {
  const matches = await vectorStore.query(userId, prompt, 3);
  return matches.map(m => m.text).join('\n---\n');
}

// Helper to retry on 503 (overloaded) or 429 (rate limit)
async function generateWithRetry(modelName, prompt, retries = 3) {
  const model = getChatModel(modelName);

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await model.generateContent({
        contents: [{ role: 'user', parts: [{ text: prompt }] }],
      });
    } catch (err) {
      const isTransient = err.status === 503 || err.status === 429;
      if (!isTransient || attempt === retries) throw err;

      // Wait 1s, then 2s before retrying
      const delayMs = 1000 * Math.pow(2, attempt - 1);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

export async function repurpose({ userId, sourceText, platform, extraInstructions }) {
  const system = PLATFORM_SYSTEM[platform];
  if (!system) throw new Error(`Unsupported platform: ${platform}`);

  const styleContext = await recallStyle(userId, sourceText.slice(0, 400));

  const userPrompt = [
    styleContext && `Reference the user's voice from these past samples:\n${styleContext}`,
    `SOURCE CONTENT:\n${sourceText}`,
    extraInstructions && `Additional direction: ${extraInstructions}`,
    'Return ONLY valid JSON matching the schema in your instructions.',
  ].filter(Boolean).join('\n\n');

  const fullPrompt = `${system}\n\n${userPrompt}`;

  let result;
  try {
    // Try primary model with automatic retries
    result = await generateWithRetry(config.ai.chatModel, fullPrompt);
  } catch (err) {
    // If primary model is still overloaded (503), fall back to flash-lite
    if (err.status === 503 && config.ai.chatModel !== 'gemini-3.5-flash-lite') {
      result = await generateWithRetry('gemini-3.5-flash-lite', fullPrompt, 2);
    } else {
      throw err;
    }
  }

  const raw = result.response.text().trim();
  const cleaned = raw.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '');
  return JSON.parse(cleaned);
}

export async function indexUserStyle(userId, samples) {
  const chunks = chunkText(samples.join('\n\n---\n\n'), { size: 600, overlap: 80 });
  await vectorStore.index(userId, chunks);
}