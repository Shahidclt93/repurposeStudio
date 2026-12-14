import { GoogleGenerativeAI } from '@google/generative-ai';

if (!process.env.GEMINI_API_KEY) {
  throw new Error('GEMINI_API_KEY is required. Get one free at aistudio.google.com/apikey');
}

export const gemini = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export function getChatModel(modelName) {
  return gemini.getGenerativeModel({
    model: modelName,
    generationConfig: { temperature: 0.7, responseMimeType: 'application/json' },
  });
}

export function getEmbedModel() {
  return gemini.getGenerativeModel({ model: 'text-embedding-004' });
}