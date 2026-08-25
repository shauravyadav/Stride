import { api, withToken } from "./api";

// GET /admin/course/bulk — courses created by the logged-in admin
export async function getMyCreatedCourses(token) {
  const { data } = await api.get("/admin/course/bulk", withToken(token));
  return data.courses || [];
}

// POST /admin/course — create a course
export async function createCourse(token, { title, description, imageUrl, price }) {
  const { data } = await api.post(
    "/admin/course",
    { title, description, imageUrl, price: Number(price) },
    withToken(token)
  );
  return data; // { msg, courseId }
}

// PUT /admin/course — update a course (courseId must belong to this admin)
export async function updateCourse(token, { courseId, title, description, imageUrl, price }) {
  const { data } = await api.put(
    "/admin/course",
    { courseId, title, description, imageUrl, price: Number(price) },
    withToken(token)
  );
  return data; // { msg }
}
