import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { adminSignin } from "../lib/auth";
import { getErrorMessage } from "../lib/api";

export default function AdminLogin() {
  const { loginAdmin } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { token } = await adminSignin({ email, password });
      if (!token) throw new Error("no-token");
      loginAdmin(token, email);
      navigate(from, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't sign in with those details."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm px-5 py-16 sm:px-8">
      <p className="eyebrow mb-2 text-teal">Instructor access</p>
      <h1 className="font-display text-3xl text-ink">Admin log in</h1>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            required
            className="input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="label" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            required
            className="input"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && <p className="text-sm text-danger">{error}</p>}

        <button type="submit" disabled={loading} className="btn-admin mt-2">
          {loading ? "Signing in…" : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink-soft">
        New instructor?{" "}
        <Link to="/admin/signup" className="font-medium text-teal hover:text-teal-dark">
          Create an admin account
        </Link>
      </p>
    </div>
  );
}
