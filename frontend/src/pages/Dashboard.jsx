import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getMyPurchases } from "../lib/auth";
import { getErrorMessage } from "../lib/api";
import CourseCard from "../components/CourseCard";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";
import EmptyState from "../components/EmptyState";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const { user } = useAuth();
  const [courses, setCourses] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    setError("");
    try {
      const { coursedata } = await getMyPurchases(user.token);
      setCourses(coursedata || []);
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't load your purchases."));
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
      <p className="eyebrow mb-2">Your library</p>
      <h1 className="font-display text-3xl text-ink">My courses</h1>

      <div className="mt-10">
        {loading && <Loader label="Loading your courses" />}
        {!loading && error && <ErrorState message={error} onRetry={load} />}
        {!loading && !error && courses && courses.length === 0 && (
          <EmptyState
            title="You haven't enrolled in anything yet"
            description="Browse the catalog and enroll in a course to see it here."
            action={
              <Link to="/" className="btn-primary">
                Browse the catalog
              </Link>
            }
          />
        )}
        {!loading && !error && courses && courses.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <CourseCard key={course._id} course={course} owned />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
