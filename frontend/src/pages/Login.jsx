import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { userSignin } from "../lib/auth";
import { getErrorMessage } from "../lib/api";

export default function Login() {
  const { loginUser } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { token } = await userSignin({ email, password });
      if (!token) throw new Error("no-token");
      loginUser(token, email);
      navigate(from, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't sign in with those details."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm px-5 py-16 sm:px-8">
      <p className="eyebrow mb-2">Welcome back</p>
      <h1 className="font-display text-3xl text-ink">Log in</h1>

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
            placeholder="you@example.com"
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
            placeholder="••••••••"
          />
        </div>

        {error && <p className="text-sm text-danger">{error}</p>}

        <button type="submit" disabled={loading} className="btn-primary mt-2">
          {loading ? "Signing in…" : "Log in"}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink-soft">
        New here?{" "}
        <Link to="/signup" className="font-medium text-brass hover:text-brass-dark">
          Create an account
        </Link>
      </p>
      <p className="mt-2 text-xs text-ink-faint">
        Instructor?{" "}
        <Link to="/admin/login" className="text-teal hover:text-teal-dark">
          Sign in as admin
        </Link>
      </p>
    </div>
  );
}
