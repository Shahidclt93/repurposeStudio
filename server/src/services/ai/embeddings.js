import { getEmbedModel } from '../../lib/gemini.js';

/**
 * In-memory vector store using Gemini embeddings (free, 768-dim).
 * Swap for pgvector / Pinecone in production.
 */
class VectorStore {
  constructor() {
    this.docs = new Map(); // userId -> [{text, vector}]
  }

  async embed(text) {
    const model = getEmbedModel();
    // Gemini has a batch-friendly API; single call for short text
    const res = await model.embedContent(text.slice(0, 8000));
    return res.embedding.values; // Float32 array, 768 dims
  }

  cosine(a, b) {
    let dot = 0, na = 0, nb = 0;
    for (let i = 0; i < a.length; i++) {
      dot += a[i] * b[i];
      na  += a[i] * a[i];
      nb  += b[i] * b[i];
    }
    return dot / (Math.sqrt(na) * Math.sqrt(nb));
  }

  async index(userId, chunks) {
    const bucket = this.docs.get(userId) || [];
    // Batch embed in groups of 5 (Gemini free-tier friendly)
    for (let i = 0; i < chunks.length; i += 5) {
      const batch = chunks.slice(i, i + 5);
      const vectors = await Promise.all(batch.map(c => this.embed(c)));
      batch.forEach((text, idx) => bucket.push({ text, vector: vectors[idx] }));
    }
    this.docs.set(userId, bucket);
  }

  async query(userId, text, topK = 4) {
    const bucket = this.docs.get(userId) || [];
    if (!bucket.length) return [];
    const q = await this.embed(text);
    return bucket
      .map(d => ({ text: d.text, score: this.cosine(q, d.vector) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, topK);
  }
}

export const vectorStore = new VectorStore();