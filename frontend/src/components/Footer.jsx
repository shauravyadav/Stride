export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-8 text-xs text-ink-faint sm:flex-row sm:px-8">
        <span className="font-display text-sm text-ink-soft">Coursework</span>
        <span>&copy; {new Date().getFullYear()} Coursework. All courses sold as-is.</span>
      </div>
    </footer>
  );
}
