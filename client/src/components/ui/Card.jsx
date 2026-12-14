import { clsx } from 'clsx';

export function Card({ className, children, ...props }) {
  return (
    <div className={clsx('card p-6', className)} {...props}>
      {children}
    </div>
  );
}

export function CardHeader({ eyebrow, title, action }) {
  return (
    <div className="flex items-start justify-between mb-5">
      <div>
        {eyebrow && <div className="eyebrow mb-2">{eyebrow}</div>}
        <h3 className="font-serif text-2xl text-ink">{title}</h3>
      </div>
      {action}
    </div>
  );
}