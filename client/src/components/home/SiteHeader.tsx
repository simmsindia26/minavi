
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Menu,
  X,
  ChevronDown,
  Languages,
} from "./Icons";

const navItems = [
  { label: "Home", href: "/home" },
  { label: "About AHC", href: "/about" },
  { label: "Our Doctor", href: "/doctors-availability" },
  { label: "Health Concerns", href: "/home#concerns" },
  { label: "Online Consultation", href: "/book-appointment" },
];

const profileItems = [
  ["My Profile", "/profile"],
  ["Patient Dashboard", "/dashboard"],
  ["My Appointments", "/appointments"],
  ["My Consultations", "/consultations"],
  ["Prescriptions", "/prescriptions"],
  ["Change Password", "/change-password"],
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem("patientToken"));

  const closeMenus = () => {
    setOpen(false);
    setProfileOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("patientToken");
    closeMenus();
    navigate("/login");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-teal-900/10 bg-white/90 shadow-[0_5px_25px_rgba(15,70,58,.05)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 lg:px-8">

        {/* LOGO */}
        <Link
          to="/home"
          onClick={closeMenus}
          className="flex shrink-0 items-center gap-3"
          aria-label="Advance Homeopathy Care home"
        >
          <img
            src="/logo.png"
            alt="Advance Homeopathy Care"
            className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14"
          />

          <span className="leading-tight">
            <span className="block text-sm font-extrabold tracking-[.12em] text-slate-900">
              ADVANCE
            </span>
            <span className="block text-[10px] font-semibold tracking-[.18em] text-teal-700">
              HOMEOPATHY CARE
            </span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-6 xl:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className="whitespace-nowrap text-xs font-bold text-slate-600 transition hover:text-[#0f766e]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl border border-teal-100 bg-[#f4f9f9] px-3 py-2.5 text-xs font-bold text-[#0f766e]"
            title="Language support can be connected to translated copy"
          >
            <Languages className="h-4 w-4" />
            EN
          </button>

          {isLoggedIn ? (
            <>
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0f766e] px-4 py-3 text-xs font-extrabold text-white shadow-[0_5px_0_#0b514d] transition hover:-translate-y-0.5"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>

              {/* PROFILE DROPDOWN */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen(!profileOpen)}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-bold text-slate-700 hover:border-teal-300"
                >
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-teal-100 text-[#115e59]">
                    P
                  </span>

                  My Profile
                  <ChevronDown className="h-3 w-3" />
                </button>

                {profileOpen && (
                  <div className="absolute right-0 top-full mt-3 w-56 overflow-hidden rounded-2xl border border-slate-100 bg-white py-2 shadow-2xl">
                    {profileItems.map(([label, path]) => (
                      <Link
                        key={path}
                        to={path}
                        onClick={closeMenus}
                        className="block px-4 py-3 text-sm text-slate-700 hover:bg-teal-50 hover:text-[#0f766e]"
                      >
                        {label}
                      </Link>
                    ))}

                    <div className="my-2 border-t border-slate-100" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full px-4 py-3 text-left text-sm font-bold text-red-600 hover:bg-red-50"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-xl px-3 py-2.5 text-xs font-bold text-[#0f766e] hover:bg-teal-50"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="rounded-xl border border-[#0f766e] px-4 py-2.5 text-xs font-bold text-[#0f766e] hover:bg-teal-50"
              >
                Register
              </Link>

              <Link
                to="/login"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0f766e] px-4 py-3 text-xs font-extrabold text-white shadow-[0_5px_0_#0b514d]"
              >
                Book a Consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
            </>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          className="rounded-xl border border-teal-100 bg-white p-2.5 text-[#115e59] shadow-sm lg:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="border-t border-teal-100 bg-white px-5 py-5 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={closeMenus}
                className="rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-teal-50 hover:text-[#0f766e]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* MOBILE ACCOUNT LINKS */}
          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
            {isLoggedIn ? (
              <>
                {profileItems.map(([label, path]) => (
                  <Link
                    key={path}
                    to={path}
                    onClick={closeMenus}
                    className="rounded-xl bg-teal-50 px-3 py-3 text-center text-sm font-bold text-[#115e59]"
                  >
                    {label}
                  </Link>
                ))}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="col-span-2 rounded-xl bg-red-50 px-4 py-3 text-sm font-bold text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={closeMenus}
                  className="rounded-xl border border-[#0f766e] px-4 py-3 text-center text-sm font-bold text-[#0f766e]"
                >
                  Patient Login
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenus}
                  className="rounded-xl bg-[#0f766e] px-4 py-3 text-center text-sm font-bold text-white"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* BOOK APPOINTMENT */}
          <Link
            to={isLoggedIn ? "/book-appointment" : "/login"}
            onClick={closeMenus}
            className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#0f766e] px-5 py-3.5 text-sm font-bold text-white shadow-[0_5px_0_#0b514d]"
          >
            Book a Consultation
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      )}
    </header>
  );
}
