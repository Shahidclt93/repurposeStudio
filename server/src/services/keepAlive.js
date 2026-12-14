import cron from 'node-cron';

/**
 * Pings /api/health every 14 minutes strictly during UAE working hours (8:00 AM - 8:00 PM).
 */
export function startKeepAlive() {
  cron.schedule(
    '*/14 8-19 * * *',
    async () => {
      const appUrl = process.env.APP_URL;
      if (!appUrl) return;

      try {
        const res = await fetch(`${appUrl}/api/health`);
        const data = await res.json();
        console.log(`Keep-alive ping (${res.status}):`, data);
      } catch (err) {
        console.error('Keep-alive ping failed:', err.message);
      }
    },
    {
      timezone: 'Asia/Dubai',
    }
  );

  console.log('Keep-alive cron armed (every 14 mins, 8 AM - 8 PM Asia/Dubai)');
}
