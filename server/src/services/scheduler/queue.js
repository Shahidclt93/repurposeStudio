import { Queue } from 'bullmq';
import IORedis from 'ioredis';

let connection;
try {
  connection = new IORedis(process.env.REDIS_URL || 'redis://localhost:6379', {
    maxRetriesPerRequest: null,
  });
} catch {
  connection = null;
}

export const publishQueue = connection
  ? new Queue('social-publish', { connection })
  : null;

export async function enqueuePublish({ scheduleId, postId, platform, payload }) {
  if (!publishQueue) {
    // Fallback: in-memory marker, worker will pick up via cron
    return { id: `mem-${scheduleId}`, queued: false };
  }
  const job = await publishQueue.add(
    'publish',
    { scheduleId, postId, platform, payload },
    { delay: Math.max(0, new Date(payload.runAt).getTime() - Date.now()) }
  );
  return { id: job.id, queued: true };
}