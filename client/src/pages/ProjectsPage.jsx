import { Link } from 'react-router-dom';
import { Plus, FileText, AlignLeft, Trash2 } from 'lucide-react';
import { useProjects, useDeleteProject } from '../hooks/useProjects';
import { Card, CardHeader } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { EmptyState } from '../components/ui/EmptyState';
import { relative } from '../lib/format';
import toast from 'react-hot-toast';

const sourceIcons = { blog: FileText, youtube: "Youtube", transcript: AlignLeft };

export function ProjectsPage() {
  const { data: projects = [], isLoading } = useProjects();
  const del = useDeleteProject();

  async function handleDelete(id, title) {
    if (!window.confirm(`Delete "${title}"? This cannot be undone.`)) return;
    await del.mutateAsync(id);
    toast.success('Project deleted');
  }

  return (
    <div className="space-y-8">
      <header className="flex items-end justify-between">
        <div>
          <div className="eyebrow mb-3">Library</div>
          <h1 className="display">Your projects</h1>
        </div>
        <Link to="/projects/new">
          <Button><Plus className="w-4 h-4" strokeWidth={2} /> New project</Button>
        </Link>
      </header>

      {isLoading && <div className="text-sm text-ink-muted">Loading…</div>}

      {!isLoading && projects.length === 0 && (
        <Card>
          <EmptyState
            icon={FileText}
            title="No projects yet"
            description="A project is a long-form piece — a blog post, a YouTube transcript, or raw notes — that you'll repurpose across platforms."
            action={
              <Link to="/projects/new">
                <Button>Create your first project</Button>
              </Link>
            }
          />
        </Card>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {projects.map(p => {
          const Icon = sourceIcons[p.sourceType] || FileText;
          return (
            <Link key={p.id} to={`/projects/${p.id}`} className="card p-6 group hover:shadow-lift transition-shadow block">
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-sm bg-paper-dark flex items-center justify-center">
                  <Icon className="w-5 h-5 text-ink-soft" strokeWidth={1.5} />
                </div>
                <button
                  onClick={(e) => { e.preventDefault(); handleDelete(p.id, p.title); }}
                  className="opacity-0 group-hover:opacity-100 text-ink-muted hover:text-danger transition-opacity"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <h3 className="font-serif text-xl text-ink mb-2 line-clamp-2">{p.title}</h3>
              <p className="text-sm text-ink-muted line-clamp-2 mb-4">
                {p.content.replace(/<[^>]+>/g, '').slice(0, 120)}…
              </p>
              <div className="flex items-center justify-between">
                <Badge>{p._count?.posts || p.posts?.length || 0} posts</Badge>
                <span className="text-xs text-ink-muted">{relative(p.createdAt)}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}