/**
 * Splits long-form text into overlapping chunks suitable for RAG.
 * Respects paragraph boundaries when possible.
 */
export function chunkText(text, { size = 800, overlap = 120 } = {}) {
  const paragraphs = text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
  const chunks = [];
  let current = '';

  for (const para of paragraphs) {
    if ((current + '\n\n' + para).length > size && current.length) {
      chunks.push(current.trim());
      const tail = current.slice(-overlap);
      current = tail + '\n\n' + para;
    } else {
      current = current ? current + '\n\n' + para : para;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}