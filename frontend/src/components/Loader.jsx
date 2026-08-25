export default function Loader({ label = "Loading" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-ink-faint">
      <div
        className="h-6 w-6 animate-spin rounded-full border-2 border-line border-t-brass"
        role="status"
        aria-label={label}
      />
      <span className="text-sm">{label}&hellip;</span>
    </div>
  );
}
