import cron from 'node-cron';
import { prisma } from '../../lib/prisma.js';

/**
 * Fallback scheduler when Redis is unavailable.
 * Polls every minute for due schedules and marks them published.
 * Replace with real platform API calls (Twitter v2, LinkedIn, etc.) in production.
 */
export function startScheduler() {
  cron.schedule('* * * * *', async () => {
    try {
      const due = await prisma.schedule.findMany({
        where: { status: 'pending', runAt: { lte: new Date() } },
        include: { post: true },
      });

      for (const s of due) {
        await prisma.schedule.update({
          where: { id: s.id },
          data: { status: 'running' },
        });
        try {
          await publishToPlatform(s.post.platform, s.post.content);
          await prisma.schedule.update({
            where: { id: s.id },
            data: { status: 'done', result: 'published' },
          });
          await prisma.post.update({
            where: { id: s.postId },
            data: { status: 'published', publishedAt: new Date() },
          });
        } catch (err) {
          await prisma.schedule.update({
            where: { id: s.id },
            data: { status: 'failed', result: err.message },
          });
        }
      }
    } catch (err) {
      console.error('Scheduler tick failed:', err);
    }
  });
  console.log('Scheduler cron armed (every minute)');
}

async function publishToPlatform(platform, content) {
  // Stub — wire to real OAuth + platform SDKs here.
  console.log(`[publish:${platform}]`, content.slice(0, 80));
  return true;
}