import {
    LayoutDashboard,
    CalendarDays,
    FileText,
    Stethoscope,
    User,
    KeyRound,
    LogOut
} from "lucide-react";

import { NavLink } from "react-router-dom";

import usePatientAuthStore from "../../store/patientAuthStore";

const PatientSidebar = () => {

    const logout = usePatientAuthStore(
        state => state.logout
    );

    return (

        <aside className="w-64 h-screen bg-blue-700 text-white flex flex-col">

            <div className="p-6 border-b border-blue-600">

                <h2 className="text-2xl font-bold">

                    Minavi

                </h2>

                <p className="text-sm text-blue-200">

                    Patient Portal

                </p>

            </div>

            <nav className="flex-1 px-4 py-5 space-y-2">

                <NavLink
                    to="/patient/dashboard"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600"
                >
                    <LayoutDashboard size={20}/>
                    Dashboard
                </NavLink>

                <NavLink
                    to="/patient/appointments"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600"
                >
                    <CalendarDays size={20}/>
                    Appointments
                </NavLink>

                <NavLink
                    to="/patient/prescriptions"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600"
                >
                    <FileText size={20}/>
                    Prescriptions
                </NavLink>

                <NavLink
                    to="/patient/consultations"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600"
                >
                    <Stethoscope size={20}/>
                    Consultations
                </NavLink>

                <NavLink
                    to="/patient/profile"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600"
                >
                    <User size={20}/>
                    Profile
                </NavLink>

                <NavLink
                    to="/patient/change-password"
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600"
                >
                    <KeyRound size={20}/>
                    Change Password
                </NavLink>

            </nav>

            <button

                onClick={() => {

                    logout();

                    window.location.href="/patient/login";

                }}

                className="m-4 p-3 rounded-lg bg-red-500 hover:bg-red-600 flex items-center justify-center gap-2"

            >

                <LogOut size={18}/>

                Logout

            </button>

        </aside>

    );

};

export default PatientSidebar;