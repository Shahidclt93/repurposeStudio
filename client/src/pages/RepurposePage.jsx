import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Sparkles, Loader2, Calendar } from 'lucide-react';
import { useProject } from '../hooks/useProjects';
import { useRepurpose } from '../hooks/useRepurpose';
import { PlatformPicker } from '../components/repurpose/PlatformPicker';
import { ThreadPreview } from '../components/repurpose/ThreadPreview';
import { ScheduleModal } from '../components/scheduler/ScheduleModal';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { api } from '../lib/api';
import toast from 'react-hot-toast';

export function RepurposePage() {
  const { projectId } = useParams();
  const { data: project, isLoading, refetch } = useProject(projectId);
  const repurpose = useRepurpose();

  const [platform, setPlatform] = useState('twitter');
  const [extra, setExtra] = useState('');
  const [result, setResult] = useState(null);
  const [generatedPosts, setGeneratedPosts] = useState([]);
  const [existingPosts, setExistingPosts] = useState([]);
  const [schedulePostId, setSchedulePostId] = useState(null);

  // Filter and parse existing posts whenever project data or platform changes
  useEffect(() => {
    if (project?.posts) {
      const filtered = project.posts
        .filter((p) => p.platform === platform)
        .sort((a, b) => a.threadOrder - b.threadOrder);
      setExistingPosts(filtered);
    }
  }, [project, platform]);

  async function handleGenerate() {
    try {
      const res = await repurpose.mutateAsync({ projectId, platform, extraInstructions: extra });
      setResult(res.result);
      setGeneratedPosts(res.posts || []);
      
      // Refresh project data to get updated posts list
      await refetch();
    } catch (err) {
      toast.error(err.message || 'Failed to generate content');
    }
  }

  async function handleEdit(postId, newText) {
    try {
      await api.patch(`/posts/${postId}`, { content: newText });
      
      // Update local state immediately
      setExistingPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, content: newText } : p))
      );
      setGeneratedPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, content: newText } : p))
      );
      
      toast.success('Post updated');
    } catch (err) {
      toast.error(err.message || 'Failed to update post');
    }
  }

  // Helper to parse post content based on platform
  function parsePostContent(post) {
    if (platform === 'twitter') {
      // Twitter posts are individual tweet strings
      return { body: post.content };
    }
    
    // LinkedIn, Threads, Instagram are JSON strings
    try {
      return JSON.parse(post.content);
    } catch {
      return { body: post.content };
    }
  }

  if (isLoading) return <div className="py-20 text-center text-ink-muted">Loading project…</div>;

  return (
    <div className="space-y-8">
      <div>
        <Link to={`/projects/${projectId}`} className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink">
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          Back to project
        </Link>
      </div>

      <header>
        <div className="eyebrow mb-3">Repurpose</div>
        <h1 className="display">{project?.title}</h1>
        <p className="text-ink-muted mt-3">
          Choose a platform. The studio will reshape your long-form piece to match its conventions — and your voice.
        </p>
      </header>

      <div className="grid lg:grid-cols-5 gap-6">
        {/* Left Column: Controls */}
        <div className="lg:col-span-2 space-y-5">
          <Card>
            <CardHeader eyebrow="Step 1" title="Pick a platform" />
            <PlatformPicker value={platform} onChange={setPlatform} />
          </Card>

          <Card>
            <CardHeader eyebrow="Step 2" title="Fine-tune (optional)" />
            <textarea
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              placeholder="Any direction? e.g. 'Focus on the section about RAG' or 'Make it more personal'"
              rows={4}
              className="w-full bg-transparent outline-none text-sm text-ink-soft resize-none placeholder:text-ink-muted"
            />
          </Card>

          <Button size="lg" className="w-full" onClick={handleGenerate} disabled={repurpose.isPending}>
            {repurpose.isPending ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Weaving thread…</>
            ) : (
              <><Sparkles className="w-4 h-4" /> Generate {platform} post</>
            )}
          </Button>
        </div>

        {/* Right Column: Previews */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* Newly generated preview - SHOWN FIRST */}
          <Card>
            <CardHeader eyebrow="Preview" title="Generated content" />
            {!result && existingPosts.length === 0 && (
              <div className="py-16 text-center">
                <div className="w-14 h-14 rounded-sm border border-rule flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-6 h-6 text-ink-muted" strokeWidth={1.5} />
                </div>
                <p className="text-sm text-ink-muted">Your generated post will appear here.</p>
              </div>
            )}
            
            {result && (
              <>
                <ThreadPreview platform={platform} data={result} />
                <div className="mt-4 flex gap-2">
                  <Button
                    onClick={() => {
                      const lastPostId = generatedPosts[generatedPosts.length - 1]?.id;
                      if (lastPostId) setSchedulePostId(lastPostId);
                      else toast.error('No post to schedule');
                    }}
                  >
                    <Calendar className="w-4 h-4" /> Schedule this post
                  </Button>
                </div>
              </>
            )}
          </Card>

          {/* Existing posts for this platform - SHOWN BELOW */}
          {existingPosts.length > 0 && (
            <Card>
              <CardHeader eyebrow="Library" title={`Existing ${platform} posts (${existingPosts.length})`} />
              
              {/* For Twitter, show as a thread */}
              {platform === 'twitter' && (
                <div className="space-y-3">
                  {existingPosts.map((post, idx) => (
                    <div key={post.id} className="relative">
                      <div className="flex items-start justify-between mb-2">
                        <Badge tone={post.status === 'published' ? 'success' : post.status === 'scheduled' ? 'accent' : 'neutral'}>
                          {post.status}
                        </Badge>
                        <Button size="sm" variant="outline" onClick={() => setSchedulePostId(post.id)}>
                          <Calendar className="w-3 h-3" /> Schedule
                        </Button>
                      </div>
                      <ThreadPreview
                        platform={platform}
                        data={parsePostContent(post)}
                        postId={post.id}
                        index={idx}
                        onEdit={handleEdit}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* For other platforms, show as individual cards */}
              {platform !== 'twitter' && (
                <div className="space-y-4">
                  {existingPosts.map((post) => (
                    <div key={post.id} className="border border-rule rounded-sm p-4">
                      <div className="flex items-start justify-between mb-3">
                        <Badge tone={post.status === 'published' ? 'success' : post.status === 'scheduled' ? 'accent' : 'neutral'}>
                          {post.status}
                        </Badge>
                        <Button size="sm" variant="outline" onClick={() => setSchedulePostId(post.id)}>
                          <Calendar className="w-3 h-3" /> Schedule
                        </Button>
                      </div>
                      <ThreadPreview
                        platform={platform}
                        data={parsePostContent(post)}
                        postId={post.id}
                        onEdit={handleEdit}
                      />
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}
        </div>
      </div>

      {/* Schedule Modal Overlay */}
      {schedulePostId && (
        <ScheduleModal postId={schedulePostId} onClose={() => setSchedulePostId(null)} />
      )}
    </div>
  );
}