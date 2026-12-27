import { Outlet } from "react-router-dom";

import DoctorSidebar from "../components/doctor/DoctorSidebar";
import DoctorHeader from "../components/doctor/DoctorHeader";

const DoctorLayout = () => {

    return (

        <div className="flex bg-slate-100">

            <DoctorSidebar />

            <div className="flex-1 min-h-screen">

                <DoctorHeader />

                <main className="p-8">

                    <Outlet />

                </main>

            </div>

        </div>

    );

};

export default DoctorLayout;