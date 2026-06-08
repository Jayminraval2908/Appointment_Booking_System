import { useState } from 'react'
import toast from 'react-hot-toast'
import { useNavigate } from 'react-router-dom'
import { Brain, ShieldCheck } from 'lucide-react'
import api from '../services/api'

const VerifyOtp = () => {

  const navigate = useNavigate();
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const email = localStorage.getItem("email");

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      return toast.error("Please enter a valid 6-digit otp");
    }

    setLoading(true);

    try {

      const response = await api.post("/auth/verify-otp", {
        email,
        otp
      })

      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data.user)); // ✅ save user

      toast.success("Email Verified Successfully!!");

      navigate('/psychologists')


    } catch (error) {
      toast.error(
        error.response?.data?.message || "OTP Verification Failed"
      );
    }

    finally {
      setLoading(false);
    }
  }

  const handleResendOtp = async (e) => {
    try {

      await api.post("/auth/resend-otp", {
        email
      })

      toast.success("OTP sent again");

    } catch (error) {

      toast.error(error.response?.data?.message || "Failed to send OTP");

    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-white to-cyan-100 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-8">

        {/* Logo */}
        <div className="flex justify-center mb-6">
          <Brain
            size={60}
            className="text-sky-600"
          />
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-gray-800">
          Please Enter and Verify OTP
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-6">
          We've sent a verification code to your email.
        </p>

        {/* Security Box */}
        <div className="bg-sky-50 border border-sky-100 rounded-xl p-4 mb-6 flex items-center gap-3">

          <ShieldCheck className="text-sky-600" />

          <p className="text-sm text-gray-600">
            Secure email verification for your account.
          </p>

        </div>

        {/* Form */}
        <form
          onSubmit={handleVerifyOtp}
          className="space-y-4"
        >

          <input
            type="text"
            maxLength="6"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value)
            }
            placeholder="Enter 6-digit OTP"
            className="w-full border border-gray-300 rounded-xl px-4 py-3 text-center text-lg tracking-widest focus:outline-none focus:ring-2 focus:ring-sky-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-xl font-semibold transition"
          >
            {loading
              ? "Verifying..."
              : "Verify OTP"}
          </button>

        </form>

        {/* Resend OTP */}
        <div className="text-center mt-6">

          <button
            onClick={handleResendOtp}
            className="text-sky-600 hover:text-sky-800 font-medium"
          >
            Resend OTP
          </button>

        </div>

      </div>

    </div>
  );
}

export default VerifyOtp