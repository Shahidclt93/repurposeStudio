import { forwardRef } from 'react';
import { clsx } from 'clsx';

const variants = {
  primary: 'bg-ink text-paper hover:bg-ink-soft border border-ink',
  ghost:   'bg-transparent text-ink hover:bg-paper-dark border border-transparent',
  outline: 'bg-white text-ink border border-rule hover:border-ink-soft',
  accent:  'bg-accent text-paper hover:bg-accent-hover border border-accent',
  danger:  'bg-white text-danger border border-danger/30 hover:bg-danger/5',
};

const sizes = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-sm',
};

export const Button = forwardRef(function Button(
  { variant = 'primary', size = 'md', className, children, ...props },
  ref
) {
  return (
    <button
      ref={ref}
      className={clsx(
        'inline-flex items-center justify-center gap-2 rounded-sm font-sans font-medium tracking-wide transition-colors disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});