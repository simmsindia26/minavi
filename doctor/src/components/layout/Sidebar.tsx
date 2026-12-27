import {
    FaHome,
    FaUserInjured,
    FaCalendarCheck,
    FaStethoscope,
    FaFilePrescription,
    FaMoneyBillWave,
    FaSignOutAlt
} from "react-icons/fa";

import { NavLink } from "react-router-dom";
import useAuthStore from "../../store/authStore";

const Sidebar = () => {

    const logout = useAuthStore((state) => state.logout);

    const menus = [

        {
            name: "Dashboard",
            icon: <FaHome />,
            path: "/"
        },

        {
            name: "Patients",
            icon: <FaUserInjured />,
            path: "/patients"
        },

        {
            name: "Appointments",
            icon: <FaCalendarCheck />,
            path: "/appointments"
        },

        {
            name: "Consultation",
            icon: <FaStethoscope />,
            path: "/consultations"
        },

        {
            name: "Prescriptions",
            icon: <FaFilePrescription />,
            path: "/prescriptions"
        },

        {
            name: "Billing",
            icon: <FaMoneyBillWave />,
            path: "/billing"
        }

    ];

    return (

        <div className="w-72 bg-white shadow-lg">

            <div className="h-20 flex items-center justify-center border-b">

                <h1 className="text-2xl font-bold text-blue-600">

                    Minavi Health Care

                </h1>

            </div>

            <div className="p-4 space-y-2">

                {menus.map((item) => (

                    <NavLink

                        key={item.path}

                        to={item.path}

                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                                isActive
                                    ? "bg-blue-600 text-white"
                                    : "hover:bg-gray-100"
                            }`
                        }

                    >

                        {item.icon}

                        {item.name}

                    </NavLink>

                ))}

            </div>

            <div className="absolute bottom-5 w-72 px-4">

                <button

                    onClick={logout}

                    className="w-full flex items-center gap-3 bg-red-500 hover:bg-red-600 text-white px-4 py-3 rounded-lg"

                >

                    <FaSignOutAlt />

                    Logout

                </button>

            </div>

        </div>

    );

};

export default Sidebar;