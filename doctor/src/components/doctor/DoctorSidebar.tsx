
import {
  LayoutDashboard,
  CalendarDays,
  Users,
  User,
  Clock3,
  Lock,
  LogOut,
  Stethoscope,
  CalendarClock,
  ChevronRight,
  History,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";
import useDoctorAuthStore from "../../store/doctorAuthStore";

interface DoctorSidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

const DoctorSidebar = ({
  isOpen,
  isCollapsed,
  onClose,
  onToggleCollapse,
}: DoctorSidebarProps) => {
  const navigate = useNavigate();

  const logout = useDoctorAuthStore((state) => state.logout);
  const doctor = useDoctorAuthStore((state) => state.doctor);

  const menus = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      path: "/doctor/dashboard",
      end: true,
    },
    {
      name: "Appointments",
      icon: CalendarDays,
      path: "/doctor/appointments",
      end: true,
    },
    {
      name: "All Appointments",
      icon: CalendarClock,
      path: "/doctor/appointments/all",
      end: true,
    },
    {
      name: "Patients",
      icon: Users,
      path: "/doctor/patients",
      end: true,
    },
    {
      name: "Patient History",
      icon: History,
      path: "/doctor/history",
      end: true,
    },
    {
      name: "Schedule",
      icon: Clock3,
      path: "/doctor/schedule",
      end: true,
    },
    {
      name: "Profile",
      icon: User,
      path: "/doctor/profile",
      end: true,
    },
    {
      name: "Change Password",
      icon: Lock,
      path: "/doctor/change-password",
      end: true,
    },
  ];

  const handleLogout = () => {
    const confirmed = window.confirm(
      "Are you sure you want to logout?"
    );

    if (!confirmed) return;

    logout();

    navigate("/doctor/login", {
      replace: true,
    });

    onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-[2px] lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50
          flex h-dvh flex-col
          overflow-hidden border-r border-slate-200 bg-white
          shadow-xl transition-all duration-300 ease-in-out
          ${isCollapsed ? "w-[84px]" : "w-[280px]"}
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:shadow-none
        `}
      >

        {/* BRAND */}
        <div
          className={`relative flex h-[76px] shrink-0 items-center border-b border-slate-100 ${
            isCollapsed
              ? "justify-center px-3"
              : "justify-between px-5"
          }`}
        >
          <div className="flex min-w-0 items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-200">
              <Stethoscope size={23} />
            </div>

            {!isCollapsed && (
              <div className="min-w-0">
                <h2 className="whitespace-nowrap text-xl font-extrabold tracking-tight text-slate-900">
                  Minavi <span className="text-blue-600">HMS</span>
                </h2>

                <p className="text-[10px] font-bold uppercase tracking-[2px] text-blue-600">
                  Doctor Portal
                </p>
              </div>
            )}

          </div>

          {/* Desktop collapse button */}
          <button
            type="button"
            onClick={onToggleCollapse}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className={`hidden h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-400 transition hover:bg-blue-50 hover:text-blue-600 lg:flex ${
              isCollapsed
                ? "absolute -right-3 top-[88px] z-50 rounded-full border border-slate-200 bg-white shadow-md"
                : ""
            }`}
          >
            {isCollapsed ? (
              <PanelLeftOpen size={17} />
            ) : (
              <PanelLeftClose size={19} />
            )}
          </button>

          {/* Mobile close */}
          {!isCollapsed && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sidebar"
              className="rounded-xl p-2 text-slate-500 transition hover:bg-slate-100 lg:hidden"
            >
              <X size={20} />
            </button>
          )}

        </div>

        {/* DOCTOR PROFILE */}
        <div
          className={`shrink-0 ${
            isCollapsed ? "mx-auto mt-5" : "mx-4 mt-5"
          }`}
        >
          <div
            className={`flex items-center rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 ${
              isCollapsed
                ? "h-12 w-12 justify-center"
                : "gap-3 p-4"
            }`}
            title={
              isCollapsed
                ? `Dr. ${doctor?.firstName || "Doctor"} ${doctor?.lastName || ""}`
                : undefined
            }
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white shadow-md">
              {doctor?.firstName?.charAt(0)?.toUpperCase() || "D"}
            </div>

            {!isCollapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-slate-800">
                  Dr. {doctor?.firstName || "Doctor"}{" "}
                  {doctor?.lastName || ""}
                </p>

                <p className="mt-0.5 truncate text-xs text-slate-500">
                  {doctor?.department || "Medical Department"}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* NAVIGATION */}
        <div
          className={`min-h-0 flex-1 overflow-y-auto py-6 ${
            isCollapsed ? "px-3" : "px-4"
          }`}
        >

          {!isCollapsed && (
            <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-400">
              Doctor Workspace
            </p>
          )}

          <nav className="space-y-1.5">

            {menus.map((menu) => {
              const Icon = menu.icon;

              return (
                <NavLink
                  key={menu.path}
                  to={menu.path}
                  end={menu.end}
                  onClick={onClose}
                  title={isCollapsed ? menu.name : undefined}
                  className={({ isActive }) =>
                    `group flex items-center rounded-xl py-3 transition-all duration-200 ${
                      isCollapsed
                        ? "justify-center px-2"
                        : "justify-between px-3.5"
                    } ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-200"
                        : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>

                      <div
                        className={`flex items-center ${
                          isCollapsed ? "justify-center" : "gap-3"
                        }`}
                      >
                        <Icon
                          size={19}
                          strokeWidth={isActive ? 2.5 : 1.9}
                        />

                        {!isCollapsed && (
                          <span className="whitespace-nowrap text-sm font-semibold">
                            {menu.name}
                          </span>
                        )}
                      </div>

                      {!isCollapsed && (
                        <ChevronRight
                          size={15}
                          className={`transition ${
                            isActive
                              ? "translate-x-0 opacity-100"
                              : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60"
                          }`}
                        />
                      )}

                    </>
                  )}
                </NavLink>
              );
            })}

          </nav>

          {/* SUPPORT CARD */}
          {!isCollapsed && (
            <div className="mt-8 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-cyan-50 p-4">

              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-blue-600 shadow-sm">
                <Stethoscope size={18} />
              </div>

              <h3 className="text-sm font-bold text-slate-800">
                Doctor Workspace
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-slate-500">
                Manage appointments, patients, medical history and your daily schedule.
              </p>

            </div>
          )}

        </div>

        {/* LOGOUT */}
        <div className="shrink-0 border-t border-slate-100 bg-white p-3">

          <button
            type="button"
            onClick={handleLogout}
            title={isCollapsed ? "Logout" : undefined}
            className={`group flex w-full items-center rounded-xl py-3.5 text-sm font-semibold text-rose-600 transition-all hover:bg-rose-50 ${
              isCollapsed
                ? "justify-center px-2"
                : "gap-3 px-3.5"
            }`}
          >
            <LogOut
              size={19}
              className="shrink-0 transition-transform group-hover:-translate-x-0.5"
            />

            {!isCollapsed && "Logout"}
          </button>

          {!isCollapsed && (
            <p className="mt-3 text-center text-[10px] text-slate-400">
              Minavi Health Care © {new Date().getFullYear()}
            </p>
          )}

        </div>

      </aside>
    </>
  );
};

export default DoctorSidebar;
