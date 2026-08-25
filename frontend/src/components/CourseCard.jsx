import { Link } from "react-router-dom";

function formatPrice(price) {
  const n = Number(price);
  if (Number.isNaN(n)) return "—";
  return n.toLocaleString("en-IN");
}

export default function CourseCard({ course, owned = false }) {
  return (
    <Link
      to={`/courses/${course._id}`}
      className="group flex flex-col overflow-hidden rounded-card border border-line bg-surface shadow-card transition-shadow hover:shadow-raised"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-line">
        {course.imageUrl ? (
          <img
            src={course.imageUrl}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center font-display text-3xl text-ink-faint">
            {course.title?.[0]?.toUpperCase() || "?"}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg leading-snug text-ink">
          {course.title || "Untitled course"}
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-ink-soft">
          {course.description || "No description provided yet."}
        </p>

        <div className="ticket-stub mt-4 flex items-center justify-between pt-3">
          <span className="font-mono text-base tracking-tight text-ink">
            &#8377;{formatPrice(course.price)}
          </span>
          {owned ? (
            <span className="rounded-full bg-teal-light px-2.5 py-1 text-xs font-medium text-teal-dark">
              Owned
            </span>
          ) : (
            <span className="text-xs font-medium text-brass group-hover:text-brass-dark">
              View course &rarr;
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
