import { clsx } from 'clsx';
import { platformLabel } from '../../lib/format';

export function ImagePreviewGrid({ results, onSelect }) {
  if (!results?.length) return null;
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {results.map(({ platform, url }, i) => (
        <button
          key={i}
          onClick={() => onSelect?.({ platform, url })}
          className="group card overflow-hidden p-0 text-left"
        >
          <div className="aspect-video bg-paper-dark overflow-hidden">
            <img
              src={url}
              alt={platform}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
            />
          </div>
          <div className="p-3  ">
            <span className="text-xs font-medium">{platformLabel(platform)}</span>
            <span className="text-[10px] inline-block text-ink-muted uppercase tracking-wider">Crop</span>
          </div>
        </button>
      ))}
    </div>
  );
}