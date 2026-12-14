import { YoutubeTranscript } from 'youtube-transcript';

export async function fetchTranscript(videoIdOrUrl) {
  const id = extractId(videoIdOrUrl);
  const entries = await YoutubeTranscript.fetchTranscript(id);
  return entries.map(e => e.text).join(' ').replace(/\s+/g, ' ').trim();
}

function extractId(input) {
  const patterns = [
    /(?:v=|\/)([0-9A-Za-z_-]{11}).*/,
    /^([0-9A-Za-z_-]{11})$/,
  ];
  for (const re of patterns) {
    const m = input.match(re);
    if (m) return m[1];
  }
  throw new Error('Could not parse YouTube video ID');
}