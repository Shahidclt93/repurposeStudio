import { useState } from 'react';
import { Pencil, Check, X } from 'lucide-react';
import { platformLabel } from '../../lib/format';
import { Button } from '../ui/Button';

export function ThreadPreview({ platform, data, onEdit, postId, index = 0 }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');

  if (!data) return null;

  function startEdit() {
    // For Twitter, edit the body (single tweet)
    // For others, edit the entire JSON or body
    if (platform === 'twitter') {
      setEditValue(data.body || '');
    } else {
      setEditValue(JSON.stringify(data, null, 2));
    }
    setIsEditing(true);
  }

  function saveEdit() {
    let updatedContent = editValue;
    
    // For non-Twitter platforms, parse the JSON back
    if (platform !== 'twitter') {
      try {
        updatedContent = JSON.stringify(JSON.parse(editValue));
      } catch {
        // If parsing fails, save as-is
        updatedContent = editValue;
      }
    }
    
    onEdit?.(postId, updatedContent);
    setIsEditing(false);
  }

  function cancelEdit() {
    setIsEditing(false);
    setEditValue('');
  }

  // --- Twitter Thread Rendering ---
  if (platform === 'twitter') {
    // If it's the fresh result object with hook/tweets/cta
    if (data.hook !== undefined) {
      const tweets = [data.hook, ...(data.tweets || []), data.cta].filter(Boolean);
      return (
        <div className="space-y-3">
          <div className="eyebrow mb-2">{tweets.length}-part thread</div>
          {tweets.map((t, i) => (
            <div key={i} className="card p-4 relative">
              <div className="absolute -left-3 top-4 w-6 h-6 rounded-full bg-ink text-paper text-xs flex items-center justify-center font-mono">
                {i + 1}
              </div>
              <p className="font-sans text-sm text-ink-soft leading-relaxed pl-4">{t}</p>
              <div className="flex items-center justify-between mt-3 pl-4">
                <span className="text-[11px] text-ink-muted tabular-nums">{t.length}/280</span>
              </div>
            </div>
          ))}
        </div>
      );
    }

    // If it's a single tweet from the database
    return (
      <div className="card p-4 relative">
        <div className="absolute -left-3 top-4 w-6 h-6 rounded-full bg-ink text-paper text-xs flex items-center justify-center font-mono">
          {index + 1}
        </div>
        {isEditing ? (
          <div className="pl-4">
            <textarea
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              rows={3}
              className="w-full bg-paper-dark border border-rule rounded-sm p-2 text-sm outline-none focus:border-ink-soft"
            />
            <div className="flex gap-2 mt-2">
              <Button size="sm" onClick={saveEdit}><Check className="w-3 h-3" /> Save</Button>
              <Button size="sm" variant="outline" onClick={cancelEdit}><X className="w-3 h-3" /> Cancel</Button>
            </div>
          </div>
        ) : (
          <>
            <p className="font-sans text-sm text-ink-soft leading-relaxed pl-4">{data.body}</p>
            <div className="flex items-center justify-between mt-3 pl-4">
              <span className="text-[11px] text-ink-muted tabular-nums">{(data.body || '').length}/280</span>
              {onEdit && (
                <button onClick={startEdit} className="text-xs text-accent hover:underline flex items-center gap-1">
                  <Pencil className="w-3 h-3" /> Edit
                </button>
              )}
            </div>
          </>
        )}
      </div>
    );
  }

  // --- Instagram Rendering ---
  if (platform === 'instagram') {
    return (
      <div>
        {isEditing ? (
          <div>
            <textarea
              value={editValue}
              onChange={(e) => setEditValue(e.target.value)}
              rows={12}
              className="w-full bg-paper-dark border border-rule rounded-sm p-3 text-xs font-mono outline-none focus:border-ink-soft"
            />
            <div className="flex gap-2 mt-3">
              <Button size="sm" onClick={saveEdit}><Check className="w-3 h-3" /> Save</Button>
              <Button size="sm" variant="outline" onClick={cancelEdit}><X className="w-3 h-3" /> Cancel</Button>
            </div>
          </div>
        ) : (
          <>
            <div className="eyebrow mb-3">Carousel · {data.slides?.length || 0} slides</div>
            <div className="card p-5 mb-4 bg-ink text-paper">
              <div className="font-serif text-2xl leading-tight">{data.headline}</div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {(data.slides || []).map((s, i) => (
                <div key={i} className="aspect-square card flex items-center justify-center p-4 text-center">
                  <p className="font-serif text-base leading-snug">{s}</p>
                </div>
              ))}
            </div>
            <div className="card p-4 mt-4">
              <div className="eyebrow mb-2">Caption</div>
              <p className="text-sm text-ink-soft whitespace-pre-wrap">{data.caption}</p>
            </div>
            {onEdit && (
              <button onClick={startEdit} className="text-xs text-accent hover:underline flex items-center gap-1 mt-3">
                <Pencil className="w-3 h-3" /> Edit JSON
              </button>
            )}
          </>
        )}
      </div>
    );
  }

  // --- LinkedIn / Threads Rendering ---
  return (
    <div className="card p-5">
      {isEditing ? (
        <div>
          <textarea
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            rows={10}
            className="w-full bg-paper-dark border border-rule rounded-sm p-3 text-xs font-mono outline-none focus:border-ink-soft"
          />
          <div className="flex gap-2 mt-3">
            <Button size="sm" onClick={saveEdit}><Check className="w-3 h-3" /> Save</Button>
            <Button size="sm" variant="outline" onClick={cancelEdit}><X className="w-3 h-3" /> Cancel</Button>
          </div>
        </div>
      ) : (
        <>
          <div className="eyebrow mb-3">{platformLabel(platform)} post</div>
          {data.hook && <p className="font-serif text-xl text-ink mb-3 leading-snug">{data.hook}</p>}
          <p className="text-sm text-ink-soft whitespace-pre-wrap leading-relaxed">
            {data.body}
          </p>
          {data.hashtags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {data.hashtags.map((h, i) => (
                <span key={i} className="text-xs text-accent">#{h}</span>
              ))}
            </div>
          )}
          {onEdit && (
            <button onClick={startEdit} className="text-xs text-accent hover:underline flex items-center gap-1 mt-3">
              <Pencil className="w-3 h-3" /> Edit JSON
            </button>
          )}
        </>
      )}
    </div>
  );
}