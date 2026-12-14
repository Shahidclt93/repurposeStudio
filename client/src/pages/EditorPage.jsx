import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, Save, Wand2, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RichEditor } from '../components/editor/RichEditor';
import { YoutubeImporter } from '../components/editor/YoutubeImporter';
import { Button } from '../components/ui/Button';
import { useProject, useCreateProject } from '../hooks/useProjects';
import { api } from '../lib/api';
import toast from 'react-hot-toast';

export function EditorPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isNew = !id;

  const { data: project, isLoading } = useProject(id);
  const create = useCreateProject();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [sourceType, setSourceType] = useState('blog');
  const [sourceUrl, setSourceUrl] = useState('');
  const [youtubeProjectId, setYoutubeProjectId] = useState(null);

  useEffect(() => {
    if (project) {
      setTitle(project.title);
      setContent(project.content);
      setSourceType(project.sourceType);
      setSourceUrl(project.sourceUrl || '');
    }
  }, [project]);

  async function handleSave() {
    if (!title.trim()) return toast.error('Please add a title');
    if (content.replace(/<[^>]+>/g, '').trim().length < 50) {
      return toast.error('Write at least a few sentences');
    }
    try {
      if (isNew) {
        if (sourceType === 'youtube' && youtubeProjectId) {
          // YouTube transcript already fetched, just update title
          await api.patch(`/projects/${youtubeProjectId}`, { title });
          toast.success('Project created');
          navigate(`/projects/${youtubeProjectId}`);
        } else {
          const p = await create.mutateAsync({ title, content, sourceType, sourceUrl });
          toast.success('Project created');
          navigate(`/projects/${p.id}`);
        }
      } else {
        // Update existing project
        await api.patch(`/projects/${id}`, { title, content, sourceType, sourceUrl });
        toast.success('Saved');
      }
    } catch (err) {
      toast.error(err.message);
    }
  }

  function handleYoutubeTranscript({ content: transcript, projectId }) {
    setContent(transcript);
    setYoutubeProjectId(projectId);
    setSourceType('youtube');
  }

  if (!isNew && isLoading) {
    return <div className="py-20 text-center text-ink-muted">Loading…</div>;
  }

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <Link to="/projects" className="inline-flex items-center gap-2 text-sm text-ink-muted hover:text-ink">
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          Back to library
        </Link>
        <div className="flex items-center gap-2">
          {id && (
            <Link to={`/repurpose/${id}`}>
              <Button variant="outline"><Wand2 className="w-4 h-4" /> Repurpose</Button>
            </Link>
          )}
          <Button onClick={handleSave} disabled={create.isPending}>
            {create.isPending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            {isNew ? 'Create' : 'Save'}
          </Button>
        </div>
      </div>

      <div>
        <div className="eyebrow mb-2">{isNew ? 'New project' : 'Editing'}</div>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give this piece a title"
          className="w-full font-serif text-4xl text-ink bg-transparent outline-none placeholder:text-ink-muted/40 mb-2"
        />
        <div className="flex items-center gap-3 text-xs text-ink-muted">
          <span>Source:</span>
          {['blog', 'youtube', 'transcript'].map(t => (
            <button
              key={t}
              onClick={() => setSourceType(t)}
              className={`px-2 py-0.5 border rounded-sm ${sourceType === t ? 'border-ink bg-ink text-paper' : 'border-rule'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {sourceType === 'youtube' && (
        <YoutubeImporter onTranscript={handleYoutubeTranscript} />
      )}

      <RichEditor content={content} onChange={setContent} />
    </div>
  );
}