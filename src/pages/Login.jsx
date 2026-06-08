import React from 'react'
import api from '../services/api'
import { GoogleLogin } from '@react-oauth/google'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { Brain, UserRound, Stethoscope, ShieldCheck } from 'lucide-react'


const Login = () => {

    const navigate = useNavigate();
    const handleGoogleSuccess = async (credentialResponse) => {
        const toastId = toast.loading("Signing in...");


        try {

            const response = await api.post("/auth/google", {
                token: credentialResponse.credential,
            });

            // // localStorage.setItem("token", response.data.token);
            // // localStorage.setItem("user", JSON.stringify(response.data.user));    
            // localStorage.setItem("email",response.data.email);

            // toast.success(response.data.message, {
            //     id: toastId,
            // });


            // navigate('/verify-otp');

            if (response.data.token) {
            localStorage.setItem("token", response.data.token);
            localStorage.setItem("user", JSON.stringify(response.data.user));
            toast.success(response.data.message, { id: toastId });
            navigate("/psychologists");   // ✅ go directly to list

        // ✅ New user — OTP needed
        } else {
            localStorage.setItem("email", response.data.email);
            toast.success(response.data.message, { id: toastId });
            navigate("/verify-otp");      // ✅ go to OTP page
        }


        } catch (error) {

            toast.error(
                error.response?.data?.message || "Login Failed",
                {
                    id: toastId
                }
            );


        }
    }
    return (
        <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-100 flex items-center justify-center p-4">

            <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

                {/* Left Section */}
                <div className="hidden md:flex flex-col justify-center bg-gradient-to-br from-cyan-600 to-sky-700 text-white p-12">

                    <div className="flex items-center gap-3 mb-8">
                        <Brain size={42} />
                        <h1 className="text-3xl font-bold">
                            Psychologist Market
                        </h1>
                    </div>

                    <h2 className="text-4xl font-bold leading-tight mb-4">
                        Professional Mental Health Support
                    </h2>

                    <p className="text-cyan-100 text-lg">
                        Connect with trusted psychologists and psychiatrists.
                        Schedule appointments and manage your mental wellness journey.
                    </p>

                </div>

                {/* Right Section */}
                <div className="p-8 md:p-12 flex flex-col justify-center">

                    <div className="md:hidden flex justify-center mb-6">
                        <Brain size={50} className="text-sky-600" />
                    </div>

                    <h2 className="text-3xl font-bold text-gray-800 mb-2">
                        Welcome
                    </h2>

                    <p className="text-gray-500 mb-8">
                        Choose how you want to continue
                    </p>

                    {/* Patient Login */}
                    <div className="border rounded-2xl p-6 mb-6 bg-sky-50">

                        <div className="flex items-center gap-2 mb-4">
                            <UserRound className="text-sky-600" />
                            <h3 className="font-semibold text-lg">
                                Patient Login
                            </h3>
                        </div>

                        <p className="text-sm text-gray-600 mb-4">
                            Continue securely with Google account.
                        </p>

                        <GoogleLogin
                            onSuccess={handleGoogleSuccess}
                            onError={() => {
                                toast.error("Google Login Failed");
                            }}
                        />

                    </div>

                    {/* Psychologist Login */}
                    <div className="border rounded-2xl p-6 bg-gray-50">

                        <div className="flex items-center gap-2 mb-4">
                            <Stethoscope className="text-cyan-600" />
                            <h3 className="font-semibold text-lg">
                                Psychologist Portal
                            </h3>
                        </div>

                        <p className="text-sm text-gray-600 mb-4">
                            Login or create your professional account.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-3">

                            <button
                                onClick={() => navigate("/psychologist/login")}
                                className="flex-1 bg-sky-600 text-white py-2 rounded-lg hover:bg-sky-700 transition"
                            >
                                Login
                            </button>

                            <button
                                onClick={() => navigate("/psychologist/signup")}
                                className="flex-1 border border-sky-600 text-sky-600 py-2 rounded-lg hover:bg-sky-50 transition"
                            >
                                Signup
                            </button>

                        </div>

                    </div>

                    <div className="border rounded-2xl p-6 bg-red-50 mt-6">

                        <div className="flex items-center gap-2 mb-4">
                            <ShieldCheck className="text-red-600" />
                            <h3 className="font-semibold text-lg">
                                Admin Portal
                            </h3>
                        </div>

                        <p className="text-sm text-gray-600 mb-4">
                            Authorized administrators only.
                        </p>

                        <button
                            onClick={() => navigate("/admin/login")}
                            className="w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition"
                        >
                            Admin Login
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login