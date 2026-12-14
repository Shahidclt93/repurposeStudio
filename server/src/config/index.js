import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export const config = {
  ai: {
    // Gemini free tier models
    chatModel:    'gemini-3.8-flash',        // fast, free, great for threads
    embedModel:   'text-embedding-004',      // free, 768-dim
    // If you set GROQ_API_KEY, chat will route there instead (faster)
    useGroqForChat: !!process.env.GROQ_API_KEY,
  },
  platformLimits: {
    twitter: 280, linkedin: 3000, instagram: 2200, threads: 500,
  },
  imagePresets: {
    twitter:   { width: 1200, height: 675,  ratio: '16:9'  },
    linkedin:  { width: 1200, height: 627,  ratio: '1.91:1'},
    instagram: { width: 1080, height: 1080, ratio: '1:1'   },
    threads:   { width: 1080, height: 1350, ratio: '4:5'   },
  },
  uploadDir: path.resolve(__dirname, '../../', process.env.UPLOAD_DIR || './uploads'),
};