import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `text-sm transition-colors ${
          isActive ? "text-ink" : "text-ink-soft hover:text-ink"
        }`
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const { user, admin, logoutUser, logoutAdmin } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-semibold tracking-tight text-ink">
            Coursework
          </span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <NavItem to="/">Courses</NavItem>
          {user && <NavItem to="/dashboard">My courses</NavItem>}
          {admin && <NavItem to="/admin">Admin</NavItem>}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-xs text-ink-faint">{user.email}</span>
              <button
                onClick={() => {
                  logoutUser();
                  navigate("/");
                }}
                className="text-sm text-ink-soft hover:text-ink"
              >
                Sign out
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <Link to="/login" className="text-sm text-ink-soft hover:text-ink">
                Log in
              </Link>
              <Link to="/signup" className="btn-primary !px-4 !py-2 text-sm">
                Sign up
              </Link>
            </div>
          )}

          {admin ? (
            <button
              onClick={() => {
                logoutAdmin();
                navigate("/");
              }}
              className="border-l border-line pl-4 text-xs text-teal hover:text-teal-dark"
            >
              Sign out admin
            </button>
          ) : (
            <Link
              to="/admin/login"
              className="border-l border-line pl-4 text-xs text-teal hover:text-teal-dark"
            >
              For instructors
            </Link>
          )}
        </div>

        <button
          className="text-ink md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-line px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <NavItem to="/">Courses</NavItem>
            {user && <NavItem to="/dashboard">My courses</NavItem>}
            {admin && <NavItem to="/admin">Admin</NavItem>}
            <div className="my-1 border-t border-line" />
            {user ? (
              <button
                className="text-left text-sm text-ink-soft"
                onClick={() => {
                  logoutUser();
                  navigate("/");
                  setMenuOpen(false);
                }}
              >
                Sign out ({user.email})
              </button>
            ) : (
              <div className="flex gap-4">
                <Link to="/login" className="text-sm text-ink-soft">Log in</Link>
                <Link to="/signup" className="text-sm font-medium text-brass">Sign up</Link>
              </div>
            )}
            {admin ? (
              <button
                className="text-left text-xs text-teal"
                onClick={() => {
                  logoutAdmin();
                  navigate("/");
                  setMenuOpen(false);
                }}
              >
                Sign out admin ({admin.email})
              </button>
            ) : (
              <Link to="/admin/login" className="text-xs text-teal">
                For instructors
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
