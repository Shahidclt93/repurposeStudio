import { Router } from "express";
import asyncHandler from "express-async-handler";
import { z } from "zod";
import { prisma } from "../lib/prisma.js";
import { validate } from "../middleware/validate.js";
import { repurpose } from "../services/ai/repurposer.js";

const router = Router();

const schema = z.object({
  userId: z.string(),
  projectId: z.string().uuid(),
  platform: z.enum(["twitter", "linkedin", "instagram", "threads"]),
  extraInstructions: z.string(),
});

router.post(
  "/",
  validate(schema),
  asyncHandler(async (req, res) => {
    const { userId, projectId, platform, extraInstructions } = req.body;

    const project = await prisma.project.findUnique({
      where: { id: projectId },
    });
    if (!project) return res.status(404).json({ error: "Project not found" });

    const result = await repurpose({
      userId,
      sourceText: project.content,
      platform,
      extraInstructions,
    });

    // Persist generated posts
    const posts = [];
    if (platform === "twitter") {
      const all = [result.hook, ...(result.tweets || []), result.cta].filter(
        Boolean,
      );
      for (let i = 0; i < all.length; i++) {
        posts.push(
          await prisma.post.create({
            data: {
              userId,
              projectId,
              platform,
              content: all[i],
              threadOrder: i,
              images: "[]",
            },
          }),
        );
      }
    } else if (platform === "instagram") {
      posts.push(
        await prisma.post.create({
          data: {
            userId,
            projectId,
            platform,
            content: JSON.stringify(result),
            threadOrder: 0,
            images: "[]",
          },
        }),
      );
    } else {
      posts.push(
        await prisma.post.create({
          data: {
            userId,
            projectId,
            platform,
            content: JSON.stringify(result),
            threadOrder: 0,
            images: "[]",
          },
        }),
      );
    }

    res.json({ platform, result, posts });
  }),
);

export default router;
