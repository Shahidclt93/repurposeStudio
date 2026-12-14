import { clsx } from 'clsx';
import { FaXTwitter, FaLinkedin, FaInstagram, FaThreads } from "react-icons/fa6";

const platforms = [
  { id: 'twitter',   label: 'X / Twitter',  icon: FaXTwitter,       hint: 'Thread · ≤280 chars' },
  { id: 'linkedin',  label: 'LinkedIn',     icon: FaLinkedin,      hint: 'Post · 150–250 words' },
  { id: 'instagram', label: 'Instagram',    icon: FaInstagram,     hint: 'Carousel · 6–10 slides' },
  { id: 'threads',   label: 'Threads',      icon: FaThreads, hint: 'Post · ≤500 chars'    },
];

export function PlatformPicker({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {platforms.map(({ id, label, icon: Icon, hint }) => {
        const active = value === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={clsx(
              'text-left p-2 border rounded-sm transition-all',
              active
                ? 'border-ink bg-ink text-paper shadow-lift'
                : 'border-rule bg-white hover:border-ink-soft'
            )}
          >
            <Icon className="w-5 h-5 mb-3" strokeWidth={1.75} />
            <div className="font-serif text-xs leading-tight">{label}</div>
            <div className={clsx('text-[10px] mt-1', active ? 'text-paper/70' : 'text-ink-muted')}>
              {hint}
            </div>
          </button>
        );
      })}
    </div>
  );
}