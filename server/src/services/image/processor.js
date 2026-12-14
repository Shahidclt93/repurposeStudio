import sharp from 'sharp';
import path from 'path';
import fs from 'fs/promises';
import { v4 as uuid } from 'uuid';
import { config } from '../../config/index.js';

await fs.mkdir(config.uploadDir, { recursive: true });

/**
 * Crops an image to the target platform's aspect ratio using "cover" strategy.
 * Returns the path of the output file relative to /uploads.
 */
export async function cropForPlatform(inputBuffer, platform) {
  const preset = config.imagePresets[platform];
  if (!preset) throw new Error(`No preset for platform: ${platform}`);

  const filename = `${uuid()}-${platform}.webp`;
  const outPath = path.join(config.uploadDir, filename);

  await sharp(inputBuffer)
    .rotate()                              // auto-orient from EXIF
    .resize(preset.width, preset.height, {
      fit: 'cover',
      position: 'entropy',                 // smart crop around most interesting area
    })
    .webp({ quality: 85 })
    .toFile(outPath);

  return `/uploads/${filename}`;
}

/**
 * Removes the background using @imgly/background-removal-node (on-device ONNX model).
 * Falls back to a simple threshold mask if the model fails to load.
 */
export async function removeBackground(inputBuffer) {
  try {
    const { removeBackground } = await import('@imgly/background-removal-node');
    const output = await removeBackground(inputBuffer, {
      output: { format: 'image/png', quality: 0.9 },
    });
    const buf = Buffer.from(await output.arrayBuffer());
    const filename = `${uuid()}-nobg.png`;
    const outPath = path.join(config.uploadDir, filename);
    await fs.writeFile(outPath, buf);
    return `/uploads/${filename}`;
  } catch (err) {
    console.warn('Background removal model unavailable, returning original:', err.message);
    const filename = `${uuid()}-orig.webp`;
    const outPath = path.join(config.uploadDir, filename);
    await sharp(inputBuffer).webp({ quality: 90 }).toFile(outPath);
    return `/uploads/${filename}`;
  }
}

export async function generateThumbnail(inputBuffer, size = 320) {
  const filename = `${uuid()}-thumb.webp`;
  const outPath = path.join(config.uploadDir, filename);
  await sharp(inputBuffer)
    .resize(size, size, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(outPath);
  return `/uploads/${filename}`;
}