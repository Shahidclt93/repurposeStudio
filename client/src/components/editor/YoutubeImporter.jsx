import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { FaYoutube } from 'react-icons/fa6';
import { Button } from '../ui/Button';
import { api } from '../../lib/api';
import toast from 'react-hot-toast';

export function YoutubeImporter({ onTranscript }) {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleFetch() {
    if (!url) return toast.error('Please enter a YouTube URL');
    
    const idMatch = url.match(/(?:v=|\/)([0-9A-Za-z_-]{11})/);
    if (!idMatch) return toast.error('Invalid YouTube URL');

    setLoading(true);
    try {
      // Create a temporary project to fetch transcript
      const tempProject = await api.post('/projects', {
        userId: '00000000-0000-0000-0000-000000000001', // demo user
        title: 'YouTube Import',
        sourceType: 'youtube',
        sourceUrl: url,
        content: '', // will be replaced by transcript
      });

      // The server fetches transcript automatically when sourceType=youtube
      // Now fetch the project to get the transcript
      const project = await api.get(`/projects/${tempProject.id}`);
      
      onTranscript({
        sourceType: 'youtube',
        sourceUrl: url,
        content: project.content,
        projectId: tempProject.id,
      });
      
      toast.success('Transcript fetched successfully');
    } catch (err) {
      toast.error(err.message || 'Failed to fetch transcript');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="card p-5">
      <div className="flex items-center gap-2 mb-3">
        <FaYoutube className="w-4 h-4 text-red-600" />
        <span className="eyebrow">Import from YouTube</span>
      </div>
      <div className="flex gap-2">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://youtube.com/watch?v=…"
          className="flex-1 h-10 px-3 border border-rule rounded-sm bg-white text-sm outline-none focus:border-ink-soft"
        />
        <Button onClick={handleFetch} disabled={loading} variant="outline">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Fetch'}
        </Button>
      </div>
      <p className="text-xs text-ink-muted mt-2">
        We'll extract the transcript and use it as your content.
      </p>
    </div>
  );
}