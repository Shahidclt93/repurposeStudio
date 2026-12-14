import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import morgan from 'morgan';
import { fileURLToPath } from 'url';
import path from 'path';

import { errorHandler } from './middleware/errorHandler.js';
import { requestLogger } from './middleware/requestLogger.js';
import projectRoutes from './routes/projects.js';
import repurposeRoutes from './routes/repurpose.js';
import imageRoutes from './routes/images.js';
import scheduleRoutes from './routes/schedules.js';
import dashboardRoutes from './routes/dashboard.js';
import postRoutes from './routes/posts.js';
import { startKeepAlive } from './services/keepAlive.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(compression());
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));
app.use(requestLogger);

app.use('/uploads', express.static(path.join(__dirname, '..', 'uploads')));

app.use('/api/projects', projectRoutes);
app.use('/api/repurpose', repurposeRoutes);
app.use('/api/images', imageRoutes);
app.use('/api/schedules', scheduleRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/posts', postRoutes);

app.get('/api/health', (_, res) => res.json({ ok: true, ts: Date.now() }));

app.use(errorHandler);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Quill server listening on :${PORT}`);
  // for keep alive render server without sleep
  startKeepAlive();
});