import { api, withToken } from "./api";

// ---- Learner (user) auth — POST /user/signup, POST /user/signin ----

export async function userSignup({ firstName, lastName, email, password }) {
  // The backend's zod schema requires a "name" field, but the handler that
  // actually saves the user reads "firstName"/"lastName". We send all three
  // so signup works against the backend exactly as written.
  const name = `${firstName} ${lastName}`.trim();
  const { data } = await api.post("/user/signup", {
    name,
    firstName,
    lastName,
    email,
    password,
  });
  return data;
}

export async function userSignin({ email, password }) {
  const { data } = await api.post("/user/signin", { email, password });
  return data; // { token }
}

export async function getMyPurchases(token) {
  const { data } = await api.get("/user/purchases", withToken(token));
  return data; // { purchases, coursedata }
}

// ---- Admin auth — POST /admin/signup, POST /admin/signin ----

export async function adminSignup({ firstName, lastName, email, password }) {
  const { data } = await api.post("/admin/signup", {
    firstName,
    lastName,
    email,
    password,
  });
  return data;
}

export async function adminSignin({ email, password }) {
  const { data } = await api.post("/admin/signin", { email, password });
  return data; // { token }
}
