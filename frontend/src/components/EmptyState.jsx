export default function EmptyState({ title, description, action }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-2 py-20 text-center">
      <h3 className="font-display text-lg text-ink">{title}</h3>
      {description && <p className="text-sm text-ink-soft">{description}</p>}
      {action && <div className="mt-3">{action}</div>}
    </div>
  );
}
