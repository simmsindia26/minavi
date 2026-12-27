
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import useAuthStore from "../../store/authStore";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About AHC", path: "/about" },
  { label: "Our Doctor", path: "/doctor" },
  { label: "Health Concerns", path: "/health-concerns" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const user = useAuthStore((state) => state.user);
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  const initial = user?.name?.charAt(0)?.toUpperCase() || "P";

  const closeMenus = () => {
    setMobileOpen(false);
    setProfileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">

        {/* LOGO */}
        <Link
          to="/"
          onClick={closeMenus}
          className="flex shrink-0 items-center gap-3"
        >
          <img
            src="/logo.png"
            alt="Advance Homeopathy Care"
            className="h-12 w-12 object-contain"
          />

          <div className="leading-tight">
            <h1 className="text-base font-extrabold tracking-[0.12em] text-slate-900">
              ADVANCE
            </h1>
            <p className="mt-1 text-[10px] font-bold tracking-[0.22em] text-teal-700">
              HOMEOPATHY CARE
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative py-2 text-sm font-semibold transition ${
                isActive(link.path)
                  ? "text-teal-800"
                  : "text-slate-600 hover:text-teal-800"
              }`}
            >
              {link.label}

              {isActive(link.path) && (
                <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-teal-700" />
              )}
            </Link>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/book-appointment"
            className="rounded-full bg-teal-800 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-900/10 transition hover:-translate-y-0.5 hover:bg-teal-900"
          >
            Book Consultation
          </Link>

          {!user ? (
            <Link
              to="/login"
              className="flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-teal-700 hover:bg-teal-50 hover:text-teal-800"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4m-6-4l5-5-5-5m5 5H3"
                />
              </svg>
              Login
            </Link>
          ) : (
            <div className="relative">
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="flex items-center gap-2 rounded-full border border-slate-200 p-1.5 pr-3 transition hover:border-teal-300 hover:bg-teal-50"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-800 font-bold text-white">
                  {initial}
                </div>

                <div className="text-left">
                  <p className="max-w-[100px] truncate text-xs font-bold text-slate-800">
                    {user.name}
                  </p>
                  <p className="text-[10px] capitalize text-slate-500">
                    {user.role || "Patient"}
                  </p>
                </div>

                <svg
                  className={`h-4 w-4 text-slate-500 transition ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-14 w-60 overflow-hidden rounded-2xl border border-slate-100 bg-white py-2 shadow-xl">
                  <div className="border-b border-slate-100 px-4 py-3">
                    <p className="font-bold text-slate-900">
                      {user.name}
                    </p>
                    <p className="mt-1 text-xs capitalize text-slate-500">
                      {user.role || "Patient"}
                    </p>
                  </div>

                  <Link
                    to="/profile"
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-800"
                  >
                    My Profile
                  </Link>

                  <Link
                    to="/my-appointments"
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-800"
                  >
                    My Appointments
                  </Link>

                  <Link
                    to="/my-consultations"
                    onClick={() => setProfileOpen(false)}
                    className="block px-4 py-3 text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-800"
                  >
                    My Consultations
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="rounded-xl border border-slate-200 p-2.5 text-slate-800 lg:hidden"
          aria-label="Toggle navigation"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            <svg
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* MOBILE NAVIGATION */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-5 pb-6 pt-4 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMenus}
                className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                  isActive(link.path)
                    ? "bg-teal-50 text-teal-800"
                    : "text-slate-700 hover:bg-slate-50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <Link
            to="/book-appointment"
            onClick={closeMenus}
            className="mt-4 block rounded-full bg-teal-800 px-5 py-3.5 text-center text-sm font-bold text-white"
          >
            Book Consultation
          </Link>

          {!user ? (
            <Link
              to="/login"
              onClick={closeMenus}
              className="mt-3 block rounded-full border border-teal-800 px-5 py-3.5 text-center text-sm font-bold text-teal-800"
            >
              Login to Your Account
            </Link>
          ) : (
            <div className="mt-4 rounded-2xl bg-slate-50 p-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-800 font-bold text-white">
                  {initial}
                </div>

                <div>
                  <p className="font-bold text-slate-900">{user.name}</p>
                  <p className="text-xs capitalize text-slate-500">
                    {user.role || "Patient"}
                  </p>
                </div>
              </div>

              <Link
                to="/profile"
                onClick={closeMenus}
                className="mt-4 block rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-teal-800 shadow-sm"
              >
                View My Profile
              </Link>

              <Link
                to="/my-appointments"
                onClick={closeMenus}
                className="mt-2 block rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm"
              >
                My Appointments
              </Link>

              <Link
                to="/my-consultations"
                onClick={closeMenus}
                className="mt-2 block rounded-xl bg-white px-4 py-3 text-center text-sm font-semibold text-slate-700 shadow-sm"
              >
                My Consultations
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
