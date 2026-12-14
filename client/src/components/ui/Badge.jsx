import { clsx } from 'clsx';

export function Badge({ children, tone = 'neutral', className }) {
  const tones = {
    neutral:  'bg-paper-dark text-ink-muted border-rule',
    accent:   'bg-accent/10 text-accent border-accent/30',
    success:  'bg-success/10 text-success border-success/30',
    danger:   'bg-danger/10 text-danger border-danger/30',
    platform: 'bg-paper text-ink border-rule',
  };
  return (
    <span className={clsx(
      'inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium tracking-wide uppercase border rounded-sm',
      tones[tone],
      className
    )}>
      {children}
    </span>
  );
}