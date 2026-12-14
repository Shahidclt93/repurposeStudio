export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      {Icon && (
        <div className="w-14 h-14 rounded-full border border-rule flex items-center justify-center mb-5">
          <Icon className="w-6 h-6 text-ink-muted" strokeWidth={1.5} />
        </div>
      )}
      <h3 className="font-serif text-xl text-ink mb-2">{title}</h3>
      {description && <p className="text-sm text-ink-muted max-w-sm mb-6">{description}</p>}
      {action}
    </div>
  );
}