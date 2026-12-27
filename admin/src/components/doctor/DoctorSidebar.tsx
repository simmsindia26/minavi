import {
    LayoutDashboard,
    CalendarDays,
    ClipboardList,
    User,
    Clock3,
    Lock,
    LogOut
} from "lucide-react";

import {
    NavLink,
    useNavigate
} from "react-router-dom";

import useDoctorAuthStore from "../../store/doctorAuthStore";

const DoctorSidebar = () => {

    const navigate = useNavigate();

    const logout = useDoctorAuthStore(
        state => state.logout
    );

    const menus = [

        {

            name: "Dashboard",

            icon: LayoutDashboard,

            path: "/doctor/dashboard"

        },

        {

            name: "Appointments",

            icon: CalendarDays,

            path: "/doctor/appointments"

        },

        {

            name: "History",

            icon: ClipboardList,

            path: "/doctor/history"

        },

        {

            name: "Schedule",

            icon: Clock3,

            path: "/doctor/schedule"

        },

        {

            name: "Profile",

            icon: User,

            path: "/doctor/profile"

        },

        {

            name: "Change Password",

            icon: Lock,

            path: "/doctor/change-password"

        }

    ];

    return (

        <aside className="w-72 bg-slate-900 text-white min-h-screen">

            <div className="p-6 border-b border-slate-700">

                <h2 className="text-2xl font-bold">

                    Minavi HMS

                </h2>

                <p className="text-slate-400">

                    Doctor Portal

                </p>

            </div>

            <nav className="p-4 space-y-2">

                {

                    menus.map(menu => {

                        const Icon = menu.icon;

                        return (

                            <NavLink

                                key={menu.path}

                                to={menu.path}

                                className={({ isActive }) =>

                                    `flex items-center gap-3 p-3 rounded-lg transition

                                    ${isActive

                                        ? "bg-blue-600"

                                        : "hover:bg-slate-800"

                                    }`

                                }

                            >

                                <Icon size={20} />

                                {menu.name}

                            </NavLink>

                        );

                    })

                }

                <button

                    onClick={() => {

                        logout();

                        navigate("/doctor/login");

                    }}

                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-red-600 w-full mt-8"

                >

                    <LogOut size={20} />

                    Logout

                </button>

            </nav>

        </aside>

    );

};

export default DoctorSidebar;