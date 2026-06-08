import { useState } from "react"
import api from "../../services/api"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import {Brain, Mail, Lock, Eye, EyeOff, User} from "lucide-react"
import { useForm } from "react-hook-form"


const PsychologistSignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword,setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState:{errors, isSubmitting}
  } = useForm();

  const password = watch("password");

  const onSubmit = async(data)=>{
    try {

      const { confirmPassword , ...submitData} = data;

      const response = await api.post("/auth/psychologist/signup",{
        ...submitData,
        
      });

      localStorage.setItem("token", response.data.token);
        localStorage.setItem("user", JSON.stringify(response.data.user));

        toast.success(response.data.message);

         navigate("/psychologist/profile");

    } catch (error) {
      toast.error(
        error.response?.data?.message || "SignUp Failed"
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
                            Join Our Platform
                        </h2>
                        <p className="text-cyan-100 text-lg leading-relaxed">
                            Create your professional account and start connecting with patients who need your expertise.
                        </p>
                    </div>

                    {/* Steps */}
                    <div className="space-y-4">

                        <div className="flex items-center gap-4 bg-white/10 rounded-2xl p-4">
                            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm shrink-0">
                                1
                            </div>
                            <div>
                                <p className="font-semibold text-sm">Create Account</p>
                                <p className="text-cyan-100 text-xs">Register with your email</p>
                            </div>
                        </div>
      

                        <div className="flex items-center gap-4 bg-white/10 rounded-2xl p-4">
                            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm shrink-0">
                                2
                            </div>
                            <div>
                                <p className="font-semibold text-sm">Complete Profile</p>
                                <p className="text-cyan-100 text-xs">Add license & specialization</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 bg-white/10 rounded-2xl p-4">
                            <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-sm shrink-0">
                                3
                            </div>
                            <div>
                                <p className="font-semibold text-sm">Get Approved</p>
                                <p className="text-cyan-100 text-xs">Admin reviews & approves you</p>
                            </div>
                        </div>

                    </div>

                </div>

                {/*Right Section*/}
                <div className="p-8 md:p-12 flex flex-col justify-center">

                    {/* Mobile Logo */}
                    <div className="md:hidden flex justify-center mb-6">
                        <Brain size={50} className="text-sky-600" />
                    </div>

                    {/* Header */}
                    <div className="mb-8">
                        <h2 className="text-3xl font-bold text-gray-800">
                            Create Account
                        </h2>
                        <p className="text-gray-500 mt-2">
                            Register as a psychologist to get started
                        </p>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

                        {/* Full Name */}
                        <div>
                            <label className="block mb-2 font-medium text-gray-700">
                                Full Name
                            </label>
                            <div className="relative">
                                <User
                                    size={18}
                                    className="absolute left-4 top-3.5 text-gray-400"
                                />
                                <input
                                    type="text"
                                    placeholder="Dr. John Smith"
                                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none focus:border-transparent transition"
                                    {...register("name", {
                                        required: "Full name is required",
                                        minLength: {
                                            value: 3,
                                            message: "Name must be at least 3 characters",
                                        },
                                    })}
                                />
                            </div>
                            {errors.name && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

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
                                    placeholder="Create a strong password"
                                    className="w-full pl-11 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none focus:border-transparent transition"
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: {
                                            value: 6,
                                            message: "Password must be at least 6 characters",
                                        },
                                    })}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block mb-2 font-medium text-gray-700">
                                Confirm Password
                            </label>
                            <div className="relative">
                                <Lock
                                    size={18}
                                    className="absolute left-4 top-3.5 text-gray-400"
                                />
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Repeat your password"
                                    className="w-full pl-11 pr-12 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none focus:border-transparent transition"
                                    {...register("confirmPassword", {
                                        required: "Please confirm your password",
                                        validate: (value) =>
                                            value === password || "Passwords do not match",
                                    })}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-4 top-3.5 text-gray-400 hover:text-gray-600"
                                >
                                    {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <p className="text-red-500 text-sm mt-1">
                                    {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-sky-300 text-white py-3 rounded-xl font-semibold transition"
                        >
                            {isSubmitting ? "Creating Account..." : "Create Account"}
                        </button>

                    </form>

                    {/* Divider */}
                    <div className="flex items-center my-6">
                        <div className="flex-1 border-t border-gray-200" />
                        <span className="px-4 text-sm text-gray-400">or</span>
                        <div className="flex-1 border-t border-gray-200" />
                    </div>

                    {/* Redirect to Login */}
                    <p className="text-center text-gray-500 text-sm">
                        Already have an account?{" "}
                        <span
                            onClick={() => navigate("/psychologist/login")}
                            className="text-sky-600 font-semibold cursor-pointer hover:underline"
                        >
                            Login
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

export default PsychologistSignUp