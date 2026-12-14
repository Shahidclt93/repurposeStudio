import { Router } from "express";
import asyncHandler from "express-async-handler";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { validate } from "../middleware/validate.js";
import { fetchTranscript } from "../services/ai/transcript.js";
import { indexUserStyle } from "../services/ai/repurposer.js";

const router = Router();

const createSchema = z.object({
  userId: z.string(),
  title: z.string().min(1).max(200),
  sourceType: z.enum(["blog", "youtube", "transcript"]),
  sourceUrl: z.string().optional(),
  content: z.string(),
});

router.post(
  "/",
  validate(createSchema),
  asyncHandler(async (req, res) => {
    const { userId, title, sourceType, sourceUrl, content } = req.body;

    const user = await prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: {
        id: userId,
        name: "A. Writer",
        email: "writer@quill.co",
      },
    });

    let finalContent = content;
    if (sourceType === "youtube" && sourceUrl) {
      finalContent = await fetchTranscript(sourceUrl);
    }

    const project = await prisma.project.create({
      data: { userId, title, sourceType, sourceUrl, content: finalContent },
    });

    // Index for RAG style-matching (fire-and-forget)
    indexUserStyle(userId, [finalContent.slice(0, 3000)]).catch(() => {});

    res.status(201).json(project);
  }),
);

router.get(
  "/",
  asyncHandler(async (req, res) => {
    const { userId } = req.query;
    const projects = await prisma.project.findMany({
      where: userId ? { userId } : {},
      orderBy: { createdAt: "desc" },
      include: { posts: true, _count: { select: { posts: true } } },
    });
    res.json(projects);
  }),
);

router.get(
  "/:id",
  asyncHandler(async (req, res) => {
    const project = await prisma.project.findUnique({
      where: { id: req.params.id },
      include: { posts: { orderBy: { createdAt: "desc" } } },
    });
    if (!project) return res.status(404).json({ error: "Not found" });
    res.json(project);
  }),
);

const updateSchema = z.object({
  title: z.string().min(1).max(200).optional(),
  content: z.string().optional(),
  sourceType: z.enum(["blog", "youtube", "transcript"]).optional(),
  sourceUrl: z.string().url().optional(),
});

router.patch(
  "/:id",
  validate(updateSchema),
  asyncHandler(async (req, res) => {
    const project = await prisma.project.update({
      where: { id: req.params.id },
      data: req.body,
    });
    res.json(project);
  }),
);

router.delete(
  "/:id",
  asyncHandler(async (req, res) => {
    await prisma.project.delete({ where: { id: req.params.id } });
    res.status(204).end();
  }),
);

export default router;
