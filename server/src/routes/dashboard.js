import { Router } from 'express';
import asyncHandler from 'express-async-handler';
import { prisma } from '../lib/prisma.js';

const router = Router();

router.get('/stats', asyncHandler(async (req, res) => {
  const { userId } = req.query;
  const where = userId ? { project: { userId } } : {};

  const [totalProjects, totalPosts, scheduled, published, platformBreakdown] = await Promise.all([
    prisma.project.count(userId ? { where: { userId } } : {}),
    prisma.post.count({ where }),
    prisma.post.count({ where: { ...where, status: 'scheduled' } }),
    prisma.post.count({ where: { ...where, status: 'published' } }),
    prisma.post.groupBy({
      by: ['platform'],
      where,
      _count: { id: true },
    }),
  ]);

  res.json({
    totalProjects,
    totalPosts,
    scheduled,
    published,
    drafts: totalPosts - scheduled - published,
    byPlatform: platformBreakdown.map(p => ({ platform: p.platform, count: p._count.id })),
  });
}));

router.get('/activity', asyncHandler(async (req, res) => {
  const { userId } = req.query;
  const last7 = await prisma.schedule.findMany({
    where: {
      ...(userId && { userId }),
      runAt: { gte: new Date(Date.now() - 7 * 86400000) },
    },
    orderBy: { runAt: 'asc' },
    include: { post: true },
  });
  res.json(last7);
}));

export default router;