import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { useCourses } from "../context/CoursesContext";
import { useAuth } from "../context/AuthContext";
import { getMyPurchases } from "../lib/auth";
import { purchaseCourse } from "../lib/courses";
import { getErrorMessage } from "../lib/api";
import Loader from "../components/Loader";
import ErrorState from "../components/ErrorState";

function formatPrice(price) {
  const n = Number(price);
  if (Number.isNaN(n)) return "—";
  return n.toLocaleString("en-IN");
}

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { courses, loading, error, fetchCourses } = useCourses();
  const { user } = useAuth();

  const [checkingOwnership, setCheckingOwnership] = useState(false);
  const [owned, setOwned] = useState(false);

  const [purchasing, setPurchasing] = useState(false);
  const [purchaseError, setPurchaseError] = useState("");
  const [purchaseSuccess, setPurchaseSuccess] = useState(false);

  useEffect(() => {
    if (!courses) fetchCourses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function checkOwnership() {
      if (!user) {
        setOwned(false);
        return;
      }
      setCheckingOwnership(true);
      try {
        const { purchases } = await getMyPurchases(user.token);
        if (!cancelled) {
          setOwned((purchases || []).some((p) => p.courseId === id));
        }
      } catch {
        // Non-fatal — the purchase button will still work, we just won't
        // know in advance whether they already own it.
      } finally {
        if (!cancelled) setCheckingOwnership(false);
      }
    }
    checkOwnership();
    return () => {
      cancelled = true;
    };
  }, [user, id]);

  const course = courses?.find((c) => c._id === id);

  async function handlePurchase() {
    if (!user) {
      navigate("/login", { state: { from: { pathname: `/courses/${id}` } } });
      return;
    }
    setPurchasing(true);
    setPurchaseError("");
    try {
      await purchaseCourse(user.token, id);
      setPurchaseSuccess(true);
      setOwned(true);
    } catch (err) {
      setPurchaseError(getErrorMessage(err, "Couldn't complete the purchase. Please try again."));
    } finally {
      setPurchasing(false);
    }
  }

  if (loading && !courses) return <Loader label="Loading course" />;
  if (error && !courses) {
    return <ErrorState message={error} onRetry={() => fetchCourses(true)} />;
  }
  if (courses && !course) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center sm:px-8">
        <h2 className="font-display text-2xl text-ink">Course not found</h2>
        <p className="mt-2 text-sm text-ink-soft">
          This course may have been removed or the link is incorrect.
        </p>
        <Link to="/" className="btn-secondary mt-6 inline-flex">
          Back to catalog
        </Link>
      </div>
    );
  }
  if (!course) return <Loader label="Loading course" />;

  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8">
      <Link to="/" className="text-sm text-ink-soft hover:text-ink">
        &larr; Back to catalog
      </Link>

      <div className="mt-6 grid grid-cols-1 gap-10 md:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="aspect-[16/10] w-full overflow-hidden rounded-card border border-line bg-line">
            {course.imageUrl ? (
              <img
                src={course.imageUrl}
                alt=""
                className="h-full w-full object-cover"
                onError={(e) => (e.currentTarget.style.display = "none")}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center font-display text-5xl text-ink-faint">
                {course.title?.[0]?.toUpperCase() || "?"}
              </div>
            )}
          </div>

          <h1 className="mt-6 font-display text-3xl text-ink">{course.title}</h1>
          <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-ink-soft">
            {course.description || "No description has been added for this course yet."}
          </p>
        </div>

        <aside className="h-fit rounded-card border border-line bg-surface p-6 shadow-card">
          <p className="eyebrow">Price</p>
          <p className="mt-2 font-mono text-3xl text-ink">&#8377;{formatPrice(course.price)}</p>

          <div className="ticket-stub mt-5 pt-5">
            {owned ? (
              <div className="rounded-card bg-teal-light px-4 py-3 text-center text-sm font-medium text-teal-dark">
                You own this course
              </div>
            ) : purchaseSuccess ? (
              <div className="rounded-card bg-teal-light px-4 py-3 text-center text-sm font-medium text-teal-dark">
                Purchase complete &mdash; enjoy the course
              </div>
            ) : (
              <button
                onClick={handlePurchase}
                disabled={purchasing || checkingOwnership}
                className="btn-primary w-full"
              >
                {purchasing ? "Processing…" : user ? "Enroll now" : "Log in to enroll"}
              </button>
            )}
            {purchaseError && (
              <p className="mt-3 text-sm text-danger">{purchaseError}</p>
            )}
            {!user && !owned && !purchaseSuccess && (
              <p className="mt-3 text-xs text-ink-faint">
                New here?{" "}
                <Link to="/signup" className="text-brass hover:text-brass-dark">
                  Create an account
                </Link>{" "}
                first.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
