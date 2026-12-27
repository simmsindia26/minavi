
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  Search,
  X,
  Eye,
  Phone,
  RefreshCw,
  UsersRound,
  Mars,
  Venus,
} from "lucide-react";
import toast from "react-hot-toast";

import api from "../../api/axios";

interface Patient {
  _id: string;
  patientId: string;
  firstName: string;
  lastName: string;
  age?: number;
  gender: string;
  mobile: string;
}

const DoctorPatients = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const fetchPatients = async (searchValue = "") => {
    try {
      setLoading(true);

      const url = searchValue.trim()
        ? `/patients/search?search=${encodeURIComponent(searchValue.trim())}`
        : "/patients";

      const res = await api.get(url);
      setPatients(res.data?.data || []);
    } catch (err: any) {
      console.error("Doctor patients error:", err);
      toast.error(
        err.response?.data?.message || "Unable to load patients"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPatients("");
  }, []);

  const handleSearch = () => {
    fetchPatients(search);
  };

  const handleClear = () => {
    setSearch("");
    fetchPatients("");
  };

  const maleCount = patients.filter(
    (p) => p.gender?.toLowerCase() === "male"
  ).length;

  const femaleCount = patients.filter(
    (p) => p.gender?.toLowerCase() === "female"
  ).length;

  return (
    <div className="space-y-7 pb-8">

      {/* HEADER */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-blue-600">
          <Users size={15} />
          DOCTOR WORKSPACE
        </div>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">
          My Patients
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          View and manage patient information and medical records.
        </p>
      </div>

      {/* OVERVIEW CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <OverviewCard
          title="Total Patients"
          value={patients.length}
          icon={<UsersRound size={21} />}
          iconClass="bg-blue-50 text-blue-600"
        />

        <OverviewCard
          title="Male Patients"
          value={maleCount}
          icon={<Mars size={21} />}
          iconClass="bg-cyan-50 text-cyan-600"
        />

        <OverviewCard
          title="Female Patients"
          value={femaleCount}
          icon={<Venus size={21} />}
          iconClass="bg-pink-50 text-pink-600"
        />
      </div>

      {/* SEARCH */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Patient Directory
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Search patients by ID, name or mobile number.
            </p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:flex-row lg:w-auto">
            <div className="relative flex-1 sm:w-80">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                placeholder="Search patients..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-slate-50 pl-11 pr-10 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
              />

              {search && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500"
                >
                  <X size={17} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleSearch}
              disabled={loading}
              className="flex h-11 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-50"
            >
              <Search size={16} />
              Search
            </button>

            <button
              type="button"
              onClick={() => fetchPatients(search)}
              disabled={loading}
              title="Refresh"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
            </button>
          </div>
        </div>
      </div>

      {/* PATIENT TABLE */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">

        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-5">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Patient Records
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              {patients.length} patients displayed
            </p>
          </div>

          <div className="hidden items-center gap-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-600 sm:flex">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Patient Records
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="bg-slate-50/80 text-[11px] uppercase tracking-wider text-slate-500">
                <th className="px-5 py-4 font-bold">Patient ID</th>
                <th className="px-4 py-4 font-bold">Patient Information</th>
                <th className="px-4 py-4 font-bold">Age</th>
                <th className="px-4 py-4 font-bold">Gender</th>
                <th className="px-4 py-4 font-bold">Contact Number</th>
                <th className="px-5 py-4 text-center font-bold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <RefreshCw
                      size={25}
                      className="mx-auto animate-spin text-blue-500"
                    />
                    <p className="mt-3 text-sm text-slate-500">
                      Loading patient records...
                    </p>
                  </td>
                </tr>
              ) : patients.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50 text-slate-400">
                      <Users size={27} />
                    </div>

                    <h3 className="mt-4 text-sm font-bold text-slate-700">
                      No patients found
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      Try searching with another patient name or ID.
                    </p>
                  </td>
                </tr>
              ) : (
                patients.map((patient) => (
                  <tr
                    key={patient._id}
                    className="transition-colors hover:bg-blue-50/30"
                  >
                    <td className="px-5 py-4">
                      <span className="text-sm font-bold text-blue-600">
                        {patient.patientId}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600">
                          {patient.firstName?.charAt(0)?.toUpperCase()}
                          {patient.lastName?.charAt(0)?.toUpperCase()}
                        </div>

                        <div>
                          <p className="text-sm font-bold text-slate-800">
                            {patient.firstName} {patient.lastName}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            Registered Patient
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-slate-600">
                      {patient.age ?? "—"}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                          patient.gender?.toLowerCase() === "male"
                            ? "bg-blue-50 text-blue-700"
                            : patient.gender?.toLowerCase() === "female"
                            ? "bg-pink-50 text-pink-700"
                            : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {patient.gender || "—"}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-sm text-slate-600">
                        <Phone size={14} className="text-slate-400" />
                        {patient.mobile || "—"}
                      </div>
                    </td>

                    <td className="px-5 py-4 text-center">
                      <Link
                        to={`/doctor/patient/${patient._id}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3.5 py-2 text-xs font-bold text-blue-600 transition hover:bg-blue-600 hover:text-white"
                      >
                        <Eye size={15} />
                        View Profile
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/50 px-5 py-4">
          <p className="text-xs text-slate-400">
            Minavi Health Care · Doctor Workspace
          </p>
          <span className="text-xs font-semibold text-slate-500">
            {patients.length} Records
          </span>
        </div>
      </div>
    </div>
  );
};

function OverviewCard({
  title,
  value,
  icon,
  iconClass,
}: {
  title: string;
  value: number;
  icon: ReactNode;
  iconClass: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {title}
          </p>
          <h3 className="mt-2 text-2xl font-bold text-slate-900">
            {value}
          </h3>
        </div>

        <div
          className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

export default DoctorPatients;
