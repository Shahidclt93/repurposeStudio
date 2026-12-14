import { Router } from 'express';
import asyncHandler from 'express-async-handler';
import { z } from 'zod';
import { prisma } from '../lib/prisma.js';
import { validate } from '../middleware/validate.js';

const router = Router();

const updateSchema = z.object({
  content: z.string().optional(),
  status: z.enum(['draft', 'scheduled', 'published']).optional(),
});

router.patch('/:id', validate(updateSchema), asyncHandler(async (req, res) => {
  const post = await prisma.post.update({
    where: { id: req.params.id },
    data: req.body,
  });
  res.json(post);
}));

export default router;