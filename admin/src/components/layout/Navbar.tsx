
import useAuthStore from "../../store/authStore";
import { FaBell, FaSearch, FaBars } from "react-icons/fa";

const Navbar = () => {
    const user = useAuthStore((state) => state.user);

    return (
        <header className="h-[76px] bg-white border-b border-slate-100 flex items-center justify-between px-5 md:px-8 sticky top-0 z-30">

            {/* Left */}
            <div className="flex items-center gap-4">
                <button className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg">
                    <FaBars size={19} />
                </button>

                <div>
                    <h2 className="text-xl font-bold text-slate-800 tracking-tight">
                        Dashboard
                    </h2>
                    <p className="text-xs text-slate-400 mt-1">
                        Welcome back! Here's your overview.
                    </p>
                </div>
            </div>

            {/* Right */}
            <div className="flex items-center gap-4 md:gap-6">

                <div className="hidden md:flex items-center bg-slate-50 border border-slate-100 rounded-xl px-3 py-2 w-60">
                    <FaSearch className="text-slate-400 text-sm" />
                    <input
                        type="text"
                        placeholder="Search anything..."
                        className="bg-transparent outline-none text-sm ml-2 w-full text-slate-600 placeholder:text-slate-400"
                    />
                </div>

                <button className="relative w-10 h-10 flex items-center justify-center rounded-xl hover:bg-blue-50 text-slate-500 transition">
                    <FaBell size={18} />
                    <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                </button>

                <div className="h-9 border-l border-slate-200"></div>

                <div className="flex items-center gap-3">
                    <div className="hidden sm:block text-right">
                        <p className="text-sm font-bold text-slate-800">
                            {user?.name || "Admin"}
                        </p>
                        <p className="text-xs text-slate-400 capitalize mt-0.5">
                            {user?.role || "Administrator"}
                        </p>
                    </div>

                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-blue-200">
                        {user?.name?.charAt(0)?.toUpperCase() || "A"}
                    </div>
                </div>

            </div>
        </header>
    );
};

export default Navbar;
