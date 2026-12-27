
import {
  FaHome,
  FaUserInjured,
  FaCalendarCheck,
  FaStethoscope,
  FaFilePrescription,
  FaMoneyBillWave,
  FaSignOutAlt,
  FaHeartbeat,
  FaChevronRight,
  FaUserMd,
  FaPlus,
  FaHistory,
} from "react-icons/fa";

import { NavLink, useNavigate } from "react-router-dom";
import useAuthStore from "../../store/authStore";

const Sidebar = () => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    if (!window.confirm("Are you sure you want to logout?")) return;

    logout();
    localStorage.removeItem("token");

    navigate("/login", { replace: true });
  };

  const menus = [
    {
      name: "Dashboard",
      path: "/",
      icon: <FaHome />,
      end: true,
    },
    {
      name: "Patients",
      path: "/patients",
      icon: <FaUserInjured />,
      children: [
        { name: "All Patients", path: "/patients", icon: <FaUserInjured /> },
        { name: "Add Patient", path: "/patients/new", icon: <FaPlus /> },
      ],
    },
    {
      name: "Doctors",
      path: "/doctors",
      icon: <FaUserMd />,
      children: [
        { name: "All Doctors", path: "/doctors", icon: <FaUserMd /> },
        { name: "Add Doctor", path: "/doctors/new", icon: <FaPlus /> },
      ],
    },
    {
      name: "Appointments",
      path: "/appointments",
      icon: <FaCalendarCheck />,
      children: [
        {
          name: "All Appointments",
          path: "/appointments",
          icon: <FaCalendarCheck />,
        },
        {
          name: "New Appointment",
          path: "/appointments/new",
          icon: <FaPlus />,
        },
      ],
    },
    {
      name: "Consultations",
      path: "/consultations",
      icon: <FaStethoscope />,
    },
    {
      name: "Prescriptions",
      path: "/prescriptions",
      icon: <FaFilePrescription />,
    },
    {
      name: "Billing & Payments",
      path: "/payments",
      icon: <FaMoneyBillWave />,
    },
  ];

  return (
    <aside className="sticky top-0 flex h-screen w-72 min-w-72 flex-col border-r border-slate-100 bg-white">

      {/* BRAND */}
      <div className="flex h-[76px] shrink-0 items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-200">
          <FaHeartbeat size={23} />
        </div>

        <div>
          <h1 className="text-lg font-extrabold tracking-tight text-slate-800">
            Minavi
          </h1>
          <p className="text-[10px] font-bold uppercase tracking-[2px] text-blue-600">
            Health Care
          </p>
        </div>
      </div>

      {/* NAVIGATION */}
      <div className="flex-1 overflow-y-auto px-4 py-7">
        <p className="mb-4 px-4 text-[10px] font-bold uppercase tracking-[2px] text-slate-400">
          Main Menu
        </p>

        <nav className="space-y-2">
          {menus.map((item) => (
            <div key={item.path}>

              <NavLink
                to={item.path}
                end={item.end}
                className={({ isActive }) =>
                  `group flex items-center justify-between rounded-xl px-4 py-3.5 transition-all duration-200 ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                      : "text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div className="flex items-center gap-3.5">
                      <span className="text-lg">{item.icon}</span>
                      <span className="text-sm font-semibold">
                        {item.name}
                      </span>
                    </div>

                    <FaChevronRight
                      size={10}
                      className={`transition ${
                        isActive
                          ? "rotate-90 opacity-100"
                          : "opacity-0 group-hover:opacity-60"
                      }`}
                    />
                  </>
                )}
              </NavLink>

              {/* SUBMENU */}
              {item.children && (
                <div className="ml-6 mt-1 space-y-1 border-l-2 border-slate-100 pl-4">
                  {item.children.map((child) => (
                    <NavLink
                      key={child.path}
                      to={child.path}
                      end
                      className={({ isActive }) =>
                        `flex items-center gap-2 rounded-lg px-3 py-2.5 text-xs font-medium transition ${
                          isActive
                            ? "bg-blue-50 text-blue-700"
                            : "text-slate-500 hover:bg-slate-50 hover:text-blue-600"
                        }`
                      }
                    >
                      {child.icon}
                      {child.name}
                    </NavLink>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* SUPPORT CARD */}
        <div className="mt-9 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-4">
          <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
            <FaHeartbeat size={18} />
          </div>

          <h3 className="text-sm font-bold text-slate-800">
            Healthcare Management
          </h3>

          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Manage patients, doctors, appointments and healthcare services in one place.
          </p>
        </div>
      </div>

      {/* LOGOUT */}
      <div className="shrink-0 border-t border-slate-100 p-4">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-red-500 transition-all hover:bg-red-50"
        >
          <FaSignOutAlt size={17} />
          Logout
        </button>

        <p className="mt-3 text-center text-[10px] text-slate-400">
          Minavi Health Care © 2026
        </p>
      </div>
    </aside>
  );
};

export default Sidebar;
