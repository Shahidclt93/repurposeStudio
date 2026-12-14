import { Router } from 'express';
import multer from 'multer';
import asyncHandler from 'express-async-handler';
import { cropForPlatform, removeBackground, generateThumbnail } from '../services/image/processor.js';

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
const router = Router();

router.post('/crop', upload.single('image'), asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const { platform = 'twitter' } = req.body;
  const url = await cropForPlatform(req.file.buffer, platform);
  res.json({ url, platform });
}));

router.post('/crop-batch', upload.single('image'), asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const platforms = (req.body.platforms || 'twitter,linkedin,instagram,threads').split(',');
  const results = await Promise.all(
    platforms.map(p => cropForPlatform(req.file.buffer, p.trim()).then(url => ({ platform: p.trim(), url })))
  );
  res.json({ results });
}));

router.post('/remove-bg', upload.single('image'), asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const url = await removeBackground(req.file.buffer);
  res.json({ url });
}));

router.post('/thumbnail', upload.single('image'), asyncHandler(async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const url = await generateThumbnail(req.file.buffer);
  res.json({ url });
}));

export default router;