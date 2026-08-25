import { api, withToken } from "./api";

// GET /course/preview — public list of every course
export async function getAllCourses() {
  const { data } = await api.get("/course/preview");
  return data.courses || [];
}

// POST /course/purchase — logged-in user buys a course
export async function purchaseCourse(token, courseId) {
  const { data } = await api.post(
    "/course/purchase",
    { courseId },
    withToken(token)
  );
  return data;
}
