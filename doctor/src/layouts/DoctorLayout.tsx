
import { useState } from "react";
import { Outlet } from "react-router-dom";
import DoctorSidebar from "../components/doctor/DoctorSidebar";
import DoctorHeader from "../components/doctor/DoctorHeader";

const DoctorLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F5F8FC]">

      <DoctorSidebar
        isOpen={sidebarOpen}
        isCollapsed={sidebarCollapsed}
        onClose={() => setSidebarOpen(false)}
        onToggleCollapse={() =>
          setSidebarCollapsed((prev) => !prev)
        }
      />

      {/* Main application */}
      <div
        className={`flex min-h-screen min-w-0 flex-col transition-[margin] duration-300 ease-in-out ${
          sidebarCollapsed
            ? "lg:ml-[84px]"
            : "lg:ml-[280px]"
        }`}
      >

        <DoctorHeader
          onMenuClick={() => setSidebarOpen(true)}
        />

        {/* Page content */}
        <main className="min-w-0 flex-1 px-4 py-5 sm:px-6 lg:px-8 lg:py-7">
          <div className="mx-auto w-full max-w-[1800px]">
            <Outlet />
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white px-5 py-4">
          <p className="text-center text-xs text-slate-400">
            © {new Date().getFullYear()} MINAVI Health Care. All rights reserved.
          </p>
        </footer>

      </div>
    </div>
  );
};

export default DoctorLayout;
