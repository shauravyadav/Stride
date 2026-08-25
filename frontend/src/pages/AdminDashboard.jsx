import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getMyCreatedCourses } from "../lib/adminCourses";
import { getErrorMessage } from "../lib/api";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";

function formatPrice(price) {
  const n = Number(price);
  if (Number.isNaN(n)) return "—";
  return n.toLocaleString("en-IN");
}

export default function AdminDashboard() {
  const { admin } = useAuth();
  const [courses, setCourses] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const list = await getMyCreatedCourses(admin.token);
      setCourses(list);
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't load your courses."));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-2 text-teal">Instructor dashboard</p>
          <h1 className="font-display text-3xl text-ink">Your courses</h1>
        </div>
        <Link to="/admin/courses/new" className="btn-admin">
          + New course
        </Link>
      </div>

      <div className="mt-10">
        {loading && <Loader label="Loading your courses" />}
        {!loading && error && <ErrorState message={error} onRetry={load} />}
        {!loading && !error && courses && courses.length === 0 && (
          <EmptyState
            title="You haven't published any courses yet"
            description="Create your first course to see it here and in the public catalog."
            action={
              <Link to="/admin/courses/new" className="btn-admin">
                + New course
              </Link>
            }
          />
        )}
        {!loading && !error && courses && courses.length > 0 && (
          <div className="overflow-hidden rounded-card border border-line bg-surface shadow-card">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-line text-xs uppercase tracking-wide text-ink-faint">
                  <th className="px-5 py-3 font-medium">Title</th>
                  <th className="px-5 py-3 font-medium">Price</th>
                  <th className="px-5 py-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course._id} className="border-b border-line last:border-0">
                    <td className="px-5 py-4">
                      <p className="font-display text-base text-ink">{course.title || "Untitled"}</p>
                      <p className="mt-0.5 line-clamp-1 text-xs text-ink-faint">
                        {course.description || "No description"}
                      </p>
                    </td>
                    <td className="px-5 py-4 font-mono text-ink">&#8377;{formatPrice(course.price)}</td>
                    <td className="px-5 py-4 text-right">
                      <Link
                        to={`/admin/courses/${course._id}/edit`}
                        state={{ course }}
                        className="text-teal hover:text-teal-dark"
                      >
                        Edit
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
