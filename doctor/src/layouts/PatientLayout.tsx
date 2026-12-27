import { Outlet } from "react-router-dom";

import PatientSidebar from "../components/patient/PatientSidebar";

import PatientHeader from "../components/patient/PatientHeader";

const PatientLayout = () => {

    return (

        <div className="flex bg-slate-100">

            <PatientSidebar/>

            <div className="flex-1 min-h-screen">

                <PatientHeader/>

                <main className="p-8">

                    <Outlet/>

                </main>

            </div>

        </div>

    );

};

export default PatientLayout;