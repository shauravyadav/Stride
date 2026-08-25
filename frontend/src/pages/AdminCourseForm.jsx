import { useEffect, useState } from "react";
import { useNavigate, useParams, useLocation, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { createCourse, updateCourse, getMyCreatedCourses } from "../lib/adminCourses";
import { getErrorMessage } from "../lib/api";
import Loader from "../components/Loader";

export default function AdminCourseForm() {
  const { id } = useParams(); // present only when editing
  const isEdit = Boolean(id);
  const { admin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [price, setPrice] = useState("");

  const [loadingExisting, setLoadingExisting] = useState(isEdit);
  const [loadError, setLoadError] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isEdit) return;

    // If we arrived here via the dashboard's "Edit" link, the course data
    // was passed along in router state — use it directly.
    const passed = location.state?.course;
    if (passed) {
      setTitle(passed.title || "");
      setDescription(passed.description || "");
      setImageUrl(passed.imageUrl || "");
      setPrice(passed.price ?? "");
      setLoadingExisting(false);
      return;
    }

    // Otherwise (e.g. a direct page reload), refetch the admin's course
    // list and find this course — there's no single-course endpoint.
    async function load() {
      setLoadingExisting(true);
      setLoadError("");
      try {
        const list = await getMyCreatedCourses(admin.token);
        const course = list.find((c) => c._id === id);
        if (!course) {
          setLoadError("Couldn't find this course. It may not belong to your account.");
          return;
        }
        setTitle(course.title || "");
        setDescription(course.description || "");
        setImageUrl(course.imageUrl || "");
        setPrice(course.price ?? "");
      } catch (err) {
        setLoadError(getErrorMessage(err, "Couldn't load this course."));
      } finally {
        setLoadingExisting(false);
      }
    }
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      if (isEdit) {
        await updateCourse(admin.token, { courseId: id, title, description, imageUrl, price });
      } else {
        await createCourse(admin.token, { title, description, imageUrl, price });
      }
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't save this course. Please try again."));
    } finally {
      setSaving(false);
    }
  }

  if (loadingExisting) return <Loader label="Loading course" />;

  if (loadError) {
    return (
      <div className="mx-auto max-w-lg px-5 py-16 text-center sm:px-8">
        <p className="text-sm text-danger">{loadError}</p>
        <Link to="/admin" className="btn-secondary mt-6 inline-flex">
          Back to dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-5 py-12 sm:px-8">
      <Link to="/admin" className="text-sm text-ink-soft hover:text-ink">
        &larr; Back to dashboard
      </Link>

      <p className="eyebrow mb-2 mt-6 text-teal">{isEdit ? "Edit course" : "New course"}</p>
      <h1 className="font-display text-3xl text-ink">
        {isEdit ? "Update course details" : "Publish a new course"}
      </h1>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <div>
          <label className="label" htmlFor="title">Title</label>
          <input
            id="title"
            required
            className="input"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Foundations of Product Design"
          />
        </div>

        <div>
          <label className="label" htmlFor="description">Description</label>
          <textarea
            id="description"
            required
            rows={5}
            className="input resize-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What will students learn in this course?"
          />
        </div>

        <div>
          <label className="label" htmlFor="imageUrl">Cover image URL</label>
          <input
            id="imageUrl"
            type="url"
            className="input"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://…"
          />
          {imageUrl && (
            <div className="mt-3 aspect-[16/9] w-full max-w-xs overflow-hidden rounded-card border border-line bg-line">
              <img
                src={imageUrl}
                alt="Cover preview"
                className="h-full w-full object-cover"
                onError={(e) => (e.currentTarget.style.opacity = "0")}
              />
            </div>
          )}
        </div>

        <div>
          <label className="label" htmlFor="price">Price (&#8377;)</label>
          <input
            id="price"
            type="number"
            min="0"
            step="1"
            required
            className="input"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="1999"
          />
        </div>

        {error && <p className="text-sm text-danger">{error}</p>}

        <button type="submit" disabled={saving} className="btn-admin mt-2">
          {saving ? "Saving…" : isEdit ? "Save changes" : "Publish course"}
        </button>
      </form>
    </div>
  );
}
