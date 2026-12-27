
import { Menu, ChevronDown } from "lucide-react";
import useDoctorAuthStore from "../../store/doctorAuthStore";

interface DoctorHeaderProps {
  onMenuClick: () => void;
}

const DoctorHeader = ({
  onMenuClick,
}: DoctorHeaderProps) => {
  const doctor = useDoctorAuthStore(
    (state) => state.doctor
  );

  return (
    <header className="sticky top-0 z-30 flex h-[76px] w-full items-center justify-between border-b border-slate-200/80 bg-white/95 px-4 shadow-sm backdrop-blur-xl sm:px-6 lg:px-8">

      {/* LEFT */}
      <div className="flex min-w-0 items-center gap-3">

        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 lg:hidden"
        >
          <Menu size={21} />
        </button>

        <div className="min-w-0">

          <p className="hidden text-[10px] font-bold uppercase tracking-[2px] text-blue-600 sm:block">
            MINAVI HEALTH CARE
          </p>

          <h2 className="truncate text-base font-bold text-slate-900 sm:text-xl">
            Welcome, Dr. {doctor?.firstName || "Doctor"}
          </h2>

          <p className="hidden truncate text-xs text-slate-400 sm:block">
            Doctor Portal / Workspace
          </p>

        </div>

      </div>

      {/* RIGHT */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">

        <div className="hidden text-right md:block">

          <p className="text-sm font-bold text-slate-800">
            {doctor?.department || "Medical Department"}
          </p>

          <p className="mt-0.5 text-xs text-slate-500">
            {doctor?.specialization || "Doctor"}
          </p>

        </div>

        <div className="hidden h-9 w-px bg-slate-200 md:block" />

        {/* Doctor account */}
        <div className="flex items-center gap-2.5">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 text-sm font-bold text-white shadow-md shadow-blue-100">
            {doctor?.firstName?.charAt(0)?.toUpperCase() || "D"}
          </div>

          <div className="hidden min-w-0 sm:block">

            <p className="max-w-[120px] truncate text-xs font-bold text-slate-800">
              Dr. {doctor?.firstName || "Doctor"}
            </p>

            <p className="text-[10px] text-slate-400">
              Doctor Account
            </p>

          </div>

          <ChevronDown
            size={15}
            className="hidden text-slate-400 sm:block"
          />

        </div>

      </div>

    </header>
  );
};

export default DoctorHeader;
