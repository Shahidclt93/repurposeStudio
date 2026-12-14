import { Router } from 'express';
import asyncHandler from 'express-async-handler';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { validate } from '../middleware/validate.js';
import { enqueuePublish } from '../services/scheduler/queue.js';

const router = Router();

const scheduleSchema = z.object({
  userId: z.string(),
  postId: z.string().uuid(),
  runAt: z.string().datetime(),
});

router.post('/', validate(scheduleSchema), asyncHandler(async (req, res) => {
  const { userId, postId, runAt } = req.body;
  const post = await prisma.post.findUnique({ where: { id: postId } });
  if (!post) return res.status(404).json({ error: 'Post not found' });

  const schedule = await prisma.schedule.create({
    data: { userId, postId, runAt: new Date(runAt) },
  });

  const job = await enqueuePublish({
    scheduleId: schedule.id,
    postId,
    platform: post.platform,
    payload: { runAt },
  });

  await prisma.post.update({ where: { id: postId }, data: { status: 'scheduled', scheduledAt: new Date(runAt) } });

  res.status(201).json({ schedule, job });
}));

router.get('/', asyncHandler(async (req, res) => {
  const { userId, from, to } = req.query;
  const where = { userId };
  if (from || to) {
    where.runAt = {};
    if (from) where.runAt.gte = new Date(from);
    if (to) where.runAt.lte = new Date(to);
  }
  const schedules = await prisma.schedule.findMany({
    where,
    include: { post: true },
    orderBy: { runAt: 'asc' },
  });
  res.json(schedules);
}));

router.patch('/:id', asyncHandler(async (req, res) => {
  const { runAt, status } = req.body;
  const updated = await prisma.schedule.update({
    where: { id: req.params.id },
    data: {
      ...(runAt && { runAt: new Date(runAt) }),
      ...(status && { status }),
    },
  });
  res.json(updated);
}));

router.delete('/:id', asyncHandler(async (req, res) => {
  await prisma.schedule.delete({ where: { id: req.params.id } });
  res.status(204).end();
}));

export default router;