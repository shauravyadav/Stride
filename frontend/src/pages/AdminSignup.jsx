import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { adminSignup, adminSignin } from "../lib/auth";
import { getErrorMessage } from "../lib/api";

export default function AdminSignup() {
  const { loginAdmin } = useAuth();
  const navigate = useNavigate();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await adminSignup({ firstName, lastName, email, password });
      const { token } = await adminSignin({ email, password });
      loginAdmin(token, email);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err, "Couldn't create your admin account."));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-sm px-5 py-16 sm:px-8">
      <p className="eyebrow mb-2 text-teal">Instructor access</p>
      <h1 className="font-display text-3xl text-ink">Create an admin account</h1>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="label" htmlFor="firstName">First name</label>
            <input
              id="firstName"
              required
              className="input"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
            />
          </div>
          <div>
            <label className="label" htmlFor="lastName">Last name</label>
            <input
              id="lastName"
              className="input"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
            />
          </div>
        </div>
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
          {loading ? "Creating account…" : "Sign up"}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink-soft">
        Already an instructor?{" "}
        <Link to="/admin/login" className="font-medium text-teal hover:text-teal-dark">
          Log in
        </Link>
      </p>
    </div>
  );
}
