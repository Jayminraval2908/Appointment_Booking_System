import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Mail, Lock } from "lucide-react";
import toast from "react-hot-toast";
import api from "../../services/api";

const AdminLogin = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await api.post(
        "/auth/admin/login",
        data
      );

      localStorage.setItem(
        "token",
        response.data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      toast.success("Admin Login Successful");

      navigate("/admin/dashboard");

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
          "Login Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-100 flex justify-center items-center p-4">

      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-md">

        <div className="flex justify-center mb-5">
          <ShieldCheck
            size={60}
            className="text-sky-600"
          />
        </div>

        <h1 className="text-3xl font-bold text-center text-gray-800">
          Admin Login
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Secure administrator access
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >

          <div>
            <label className="block mb-2 font-medium">
              Email
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-4 top-4 text-gray-400"
              />

              <input
                type="email"
                placeholder="admin@example.com"
                className="w-full pl-12 py-3 border rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
                {...register("email", {
                  required: "Email is required",
                })}
              />
            </div>

            {errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-4 top-4 text-gray-400"
              />

              <input
                type="password"
                placeholder="********"
                className="w-full pl-12 py-3 border rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
                {...register("password", {
                  required: "Password is required",
                })}
              />
            </div>

            {errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {errors.password.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-xl font-semibold"
          >
            {isSubmitting
              ? "Logging in..."
              : "Login"}
          </button>

        </form>

      </div>
    </div>
  );
};

export default AdminLogin;