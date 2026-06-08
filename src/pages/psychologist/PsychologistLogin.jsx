import { useState } from "react"
import api from "../../services/api"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import { useForm } from "react-hook-form"
import { Brain, Mail, Lock, Eye, EyeOff } from "lucide-react"


const PsychologistLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm();

  const onSubmit = async (data) => {
    try {
      const response = await api.post("/auth/psychologist/login", data);

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user));

      toast.success("Login Successful!!");

      const user = response.data.user;
      if (!user.specialization || !user.license) {
        navigate("/psychologist/profile");
      } else {
        navigate("/psychologist/dashboard");
      }

    } catch (error) {
      toast.error(
        error.response?.data?.message || "Login Failed"
      );
    }
  }

   return (
        <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-100 flex items-center justify-center p-4">
            <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

                {/* ── Left Section ─────────────────────── */}
                <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-cyan-600 to-sky-700 text-white p-12">

                    <div className="flex items-center gap-3">
                        <Brain size={36} />
                        <h1 className="text-2xl font-bold">Psychologist Market</h1>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold leading-tight mb-4">
                            Welcome Back, Doctor
                        </h2>
                        <p className="text-cyan-100 text-lg leading-relaxed">
                            Login to manage your profile, appointment slots, and patient bookings.
                        </p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white/10 rounded-2xl p-4">
                            <p className="text-3xl font-bold">500+</p>
                            <p className="text-cyan-100 text-sm mt-1">Psychologists</p>
                        </div>
                        <div className="bg-white/10 rounded-2xl p-4">
                            <p className="text-3xl font-bold">10k+</p>
                            <p className="text-cyan-100 text-sm mt-1">Appointments Booked</p>
                        </div>
                    </div>

                </div>

                {/* ── Right Section ─────────────────────── */}
                <div className="p-8 md:p-12 flex flex-col justify-center">

                    {/* Mobile Logo */}
                    <div className="md:hidden flex justify-center mb-6">
                        <Brain size={50} className="text-sky-600" />
                    </div>

                    {/* Header */}
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-gray-800">
                            Psychologist Login
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Enter your credentials to access your portal
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                        {/* Email */}
                        <div>
                            <label className="block mb-2 font-medium text-gray-700">
                                Email Address
                            </label>
                            <div className="relative">
                                <Mail
                                    size={18}
                                    className="absolute left-4 top-3.5 text-gray-400"
                                />
                                <input
                                    type="email"
                                    placeholder="doctor@example.com"
                                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none focus:border-transparent transition"
                                    {...register("email", {
                                        required: "Email is required",
                                        pattern: {
                                            value: /^[\w.-]+@[\w.-]+\.\w{2,}$/,
                                            message: "Enter a valid email address",
                                        },
                                    })}
                                />
                            </div>
                            {errors.email && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block mb-2 font-medium text-gray-700">
                                Password
                            </label>
                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-4 top-3.5 text-gray-400"
                                />
                                <input
                                    type={showPassword ? "text" : "password"}
                                    placeholder="Enter your password"
                                    className="w-full pl-11 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none focus:border-transparent transition"
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: {
                                            value: 6,
                                            message: "Password must be at least 6 characters",
                                        },
                                    })}
                                />
                                {/* Show/Hide Password */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword
                                        ? <EyeOff size={18} />
                                        : <Eye size={18} />
                                    }
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-300 text-white py-3 rounded-xl font-semibold transition"
                        >
                            {isSubmitting ? "Logging in..." : "Login"}
                        </button>

                    </form>

                    {/* Divider */}
                    <div className="flex items-center my-6">
                        <div className="flex-1 border-t border-gray-200" />
                        <span className="px-4 text-sm text-gray-400">or</span>
                        <div className="flex-1 border-t border-gray-200" />
                    </div>

                    {/* Redirect to Signup */}
                    <p className="text-center text-gray-500 text-sm">
                        Don't have an account?{" "}
                        <span
                            onClick={() => navigate("/psychologist/signup")}
                            className="text-sky-600 font-semibold cursor-pointer hover:underline"
                        >
                            Create Account
                        </span>
                    </p>

                    {/* Back to Home */}
                    <p className="text-center text-gray-400 text-sm mt-3">
                        Not a psychologist?{" "}
                        <span
                            onClick={() => navigate("/")}
                            className="text-sky-600 font-semibold cursor-pointer hover:underline"
                        >
                            Go Back
                        </span>
                    </p>

                </div>

            </div>
        </div>
    );
}

export default PsychologistLogin