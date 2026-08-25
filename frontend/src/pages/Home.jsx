import { useEffect } from "react";
import { useCourses } from "../context/CoursesContext";
import CourseCard from "../components/CourseCard";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

export default function Home() {
  const { courses, loading, error, fetchCourses } = useCourses();

  useEffect(() => {
    fetchCourses(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div>
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-[1.3fr_0.7fr] md:py-24">
          <div>
            <p className="eyebrow mb-4">Coursework</p>
            <h1 className="font-display text-4xl leading-[1.1] text-ink sm:text-5xl">
              Learn something worth finishing.
            </h1>
            <p className="mt-5 max-w-md text-base text-ink-soft">
              A small, focused catalog of courses. Buy the ones you need, keep
              them for good, and get back to it whenever you're ready.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <a href="#catalog" className="btn-primary">
                Browse the catalog
              </a>
            </div>
          </div>

          <div className="rounded-card border border-line bg-surface p-6 shadow-card">
            <p className="eyebrow">In the catalog</p>
            <p className="mt-3 font-mono text-4xl text-ink">
              {courses ? String(courses.length).padStart(2, "0") : "—"}
            </p>
            <p className="mt-1 text-sm text-ink-soft">
              {courses?.length === 1 ? "course available" : "courses available"} right now
            </p>
          </div>
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-2xl text-ink">Full catalog</h2>
        </div>

        {loading && <Loader label="Loading courses" />}
        {!loading && error && (
          <ErrorState message={error} onRetry={() => fetchCourses(true)} />
        )}
        {!loading && !error && courses && courses.length === 0 && (
          <EmptyState
            title="No courses yet"
            description="Nothing has been published to the catalog yet. Check back soon."
          />
        )}
        {!loading && !error && courses && courses.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
