import { useEffect, useRef, useState } from "react";
import {
    useLocation,
    useNavigate
} from "react-router-dom";

import { toPng } from "html-to-image";

import toast from "react-hot-toast";

import {
    CheckCircle2,
    Download,
    ShieldCheck
} from "lucide-react";

const RegisterSuccess = () => {

    const navigate = useNavigate();

    const { state } = useLocation();

    const cardRef =
        useRef<HTMLDivElement>(null);

    const [countdown, setCountdown] =
        useState(5);

    const [downloading, setDownloading] =
        useState(false);

    if (!state) {

        navigate("/patient/dashboard");

        return null;

    }

    const patient =
        state.patient;

    const patientId =
        state.patientId;

    const password =
        state.password;

    /*
    ==========================================
    Download Credential Card
    ==========================================
    */

    const downloadCard = async () => {

        if (!cardRef.current) {

            return false;

        }

        try {

            setDownloading(true);

            const image =
                await toPng(

                    cardRef.current,

                    {

                        pixelRatio: 3,

                        cacheBust: true,

                        backgroundColor:
                            "#ffffff"

                    }

                );

            const link =
                document.createElement("a");

            link.download =
                `Minavi-Patient-${patientId}.png`;

            link.href = image;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            return true;

        }

        catch (error) {

            console.error(
                "Card download failed:",
                error
            );

            toast.error(
                "Unable to download credential card"
            );

            return false;

        }

        finally {

            setDownloading(false);

        }

    };

    /*
    ==========================================
    Automatic Download
    ==========================================
    */

    useEffect(() => {

        let timer: ReturnType<
            typeof setTimeout
        >;

        let interval: ReturnType<
            typeof setInterval
        >;

        /*
        Countdown
        */

        interval = setInterval(() => {

            setCountdown(
                previous => {

                    if (previous <= 1) {

                        clearInterval(
                            interval
                        );

                        return 0;

                    }

                    return previous - 1;

                }

            );

        }, 1000);

        /*
        Wait 5 Seconds
        */

        timer = setTimeout(
            async () => {

                const downloaded =
                    await downloadCard();

                if (downloaded) {

                    toast.success(
                        "Login details downloaded"
                    );

                }

                /*
                Give browser a moment
                to start the download
                */

                setTimeout(() => {

                    navigate(
                        "/patient/dashboard",
                        {
                            replace: true
                        }
                    );

                }, 700);

            },

            5000

        );

        return () => {

            clearTimeout(timer);

            clearInterval(interval);

        };

    }, []);

    return (

        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">

            <div className="w-full max-w-5xl">

                {/* ==========================
                    Success Header
                ========================== */}

                <div className="text-center mb-8">

                    <CheckCircle2

                        size={75}

                        className="mx-auto text-green-600"

                    />

                    <h1 className="text-4xl font-bold mt-4 text-slate-900">

                        Registration Successful

                    </h1>

                    <p className="text-gray-500 mt-2">

                        Your patient account has been created successfully.

                    </p>

                </div>

                {/* ==========================
                    Automatic Download Message
                ========================== */}

                <div className="max-w-xl mx-auto mb-8">

                    <div className="bg-blue-50 border border-blue-200 rounded-2xl p-5 text-center">

                        {

                            downloading ? (

                                <>

                                    <Download

                                        size={28}

                                        className="mx-auto text-blue-600 animate-bounce"

                                    />

                                    <p className="font-semibold text-blue-800 mt-2">

                                        Downloading your login card...

                                    </p>

                                </>

                            ) : (

                                <>

                                    <p className="text-blue-800 font-semibold">

                                        Your login details will be downloaded automatically

                                    </p>

                                    <p className="text-blue-600 text-sm mt-1">

                                        Downloading in{" "}

                                        <span className="font-bold">

                                            {countdown}

                                        </span>

                                        {" "}seconds...

                                    </p>

                                </>

                            )

                        }

                    </div>

                </div>

                {/* ==========================
                    Main Layout
                ========================== */}

                <div className="flex justify-center">

                    {/* ==========================
                        Credential Card
                    ========================== */}

                    <div

                        ref={cardRef}

                        className="w-full max-w-xl bg-white rounded-3xl overflow-hidden shadow-2xl"

                    >

                        {/* Header */}

                        <div className="bg-gradient-to-r from-blue-700 to-cyan-600 text-white p-8">

                            <div className="flex items-center justify-between">

                                <div>

                                    <p className="text-blue-100 text-sm">

                                        WELCOME TO

                                    </p>

                                    <h2 className="text-3xl font-bold">

                                        MINAVI HEALTH CARE

                                    </h2>

                                    <p className="text-blue-100 mt-1">

                                        Patient Portal

                                    </p>

                                </div>

                                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-3xl">

                                    🏥

                                </div>

                            </div>

                        </div>

                        {/* Card Body */}

                        <div className="p-8">

                            {/* Patient */}

                            <div className="mb-7">

                                <p className="text-gray-500 text-sm">

                                    PATIENT NAME

                                </p>

                                <h2 className="text-2xl font-bold text-slate-900">

                                    {patient.firstName}{" "}

                                    {patient.lastName}

                                </h2>

                            </div>

                            {/* Patient ID */}

                            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-5">

                                <p className="text-blue-600 text-sm font-semibold">

                                    PATIENT ID

                                </p>

                                <p className="text-3xl font-bold tracking-wide mt-1">

                                    {patientId}

                                </p>

                            </div>

                            {/* Password */}

                            <div className="bg-slate-50 border rounded-2xl p-5 mt-4">

                                <p className="text-gray-500 text-sm font-semibold">

                                    LOGIN PASSWORD

                                </p>

                                <p className="text-2xl font-bold mt-1">

                                    {password}

                                </p>

                            </div>

                            {/* Details */}

                            <div className="grid grid-cols-2 gap-6 mt-6">

                                <div>

                                    <p className="text-gray-500 text-sm">

                                        Mobile

                                    </p>

                                    <p className="font-semibold mt-1">

                                        {patient.mobile}

                                    </p>

                                </div>

                                <div>

                                    <p className="text-gray-500 text-sm">

                                        Account Status

                                    </p>

                                    <p className="font-semibold text-green-600 mt-1">

                                        Active

                                    </p>

                                </div>

                            </div>

                            {/* Security */}

                            <div className="border-t mt-7 pt-6 flex gap-3">

                                <ShieldCheck

                                    size={22}

                                    className="text-green-600 shrink-0"

                                />

                                <div>

                                    <p className="font-semibold text-sm">

                                        Keep your credentials safe

                                    </p>

                                    <p className="text-xs text-gray-500 mt-1">

                                        Do not share your Patient ID or password with anyone.

                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* ==========================
                    Redirect Notice
                ========================== */}

                <p className="text-center text-gray-500 text-sm mt-8">

                    After downloading your credentials,

                    you will be redirected to your Patient Dashboard.

                </p>

            </div>

        </div>

    );

};

export default RegisterSuccess;