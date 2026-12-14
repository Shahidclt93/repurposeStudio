import { format, formatDistanceToNow, isToday, isTomorrow } from 'date-fns';

export function formatDate(d) {
  const date = new Date(d);
  if (isToday(date)) return `Today, ${format(date, 'h:mm a')}`;
  if (isTomorrow(date)) return `Tomorrow, ${format(date, 'h:mm a')}`;
  return format(date, 'MMM d, yyyy · h:mm a');
}

export function relative(d) {
  return formatDistanceToNow(new Date(d), { addSuffix: true });
}

export function initials(name) {
  return (name || '?').split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
}

export function platformLabel(p) {
  return {
    twitter: 'Twitter / X',
    linkedin: 'LinkedIn',
    instagram: 'Instagram',
    threads: 'Threads',
  }[p] || p;
}

export function platformColor(p) {
  return {
    twitter:   'bg-sky-50 text-sky-700 border-sky-200',
    linkedin:  'bg-blue-50 text-blue-700 border-blue-200',
    instagram: 'bg-pink-50 text-pink-700 border-pink-200',
    threads:   'bg-neutral-100 text-neutral-700 border-neutral-300',
  }[p] || 'bg-neutral-100 text-neutral-700';
}