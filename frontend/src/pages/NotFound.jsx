import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-5 py-24 text-center sm:px-8">
      <p className="font-mono text-sm text-ink-faint">404</p>
      <h1 className="mt-2 font-display text-3xl text-ink">Page not found</h1>
      <p className="mt-3 text-sm text-ink-soft">
        The page you're looking for doesn't exist or may have moved.
      </p>
      <Link to="/" className="btn-secondary mt-8 inline-flex">
        Back to catalog
      </Link>
    </div>
  );
}
