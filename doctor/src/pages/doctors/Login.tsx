
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import api from "../../api/axios";
import useDoctorAuthStore from "../../store/doctorAuthStore";

interface LoginForm {
  doctorId: string;
  password: string;
}

const DoctorLogin = () => {
  const navigate = useNavigate();
  const login = useDoctorAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<LoginForm>();

  const onSubmit = async (data: LoginForm) => {
    try {
      const res = await api.post("/doctor-auth/login", data);

      const doctor = res.data?.data?.doctor;
      const token = res.data?.data?.token;
      const mustChangePassword =
        res.data?.data?.mustChangePassword;

      if (!doctor || !token) {
        toast.error("Invalid login response from server");
        return;
      }

      // Save doctor authentication
      login(doctor, token);

      toast.success("Login Successful");

      // Redirect to doctor portal
      if (mustChangePassword) {
        navigate("/doctor/change-password", {
          replace: true,
        });
      } else {
        navigate("/doctor/dashboard", {
          replace: true,
        });
      }
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "Login Failed"
      );
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl">
        <h2 className="text-center text-3xl font-bold">
          Doctor Login
        </h2>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="mt-8 space-y-5"
        >
          <input
            placeholder="Doctor ID"
            autoComplete="username"
            {...register("doctorId", {
              required: "Doctor ID is required",
            })}
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

          <input
            type="password"
            placeholder="Password"
            autoComplete="current-password"
            {...register("password", {
              required: "Password is required",
            })}
            className="w-full rounded-lg border p-3 outline-none focus:border-blue-500"
          />

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default DoctorLogin;
