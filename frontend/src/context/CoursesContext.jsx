import { createContext, useContext, useState, useCallback } from "react";
import { getAllCourses } from "../lib/courses";

// The backend only exposes GET /course/preview (all courses) — there's no
// GET /course/:id. So the app fetches the full list once, caches it here,
// and course-detail pages look themselves up from this cache (falling back
// to a fresh fetch if someone lands on a detail URL directly).
const CoursesContext = createContext(null);

export function CoursesProvider({ children }) {
  const [courses, setCourses] = useState(null); // null = not yet fetched
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchCourses = useCallback(async (force = false) => {
    if (courses && !force) return courses;
    setLoading(true);
    setError("");
    try {
      const list = await getAllCourses();
      setCourses(list);
      return list;
    } catch (err) {
      setError("Couldn't load courses. Check that the backend is running.");
      throw err;
    } finally {
      setLoading(false);
    }
  }, [courses]);

  return (
    <CoursesContext.Provider value={{ courses, loading, error, fetchCourses }}>
      {children}
    </CoursesContext.Provider>
  );
}

export function useCourses() {
  const ctx = useContext(CoursesContext);
  if (!ctx) throw new Error("useCourses must be used within CoursesProvider");
  return ctx;
}
