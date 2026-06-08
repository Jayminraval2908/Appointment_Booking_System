import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import api from "../../services/api"
import { useForm } from "react-hook-form"
import {
  Brain, User, Award, Briefcase,
  MapPin, LogOut, Pencil, X, ChevronDown, Calendar,ClipboardList
} from "lucide-react"

const PsychologistDashboard = () => {

  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showUpdateModal, setShowUpdateModal] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm();


  const fetchProfile = async () => {
    try {
      const response = await api.get("/psychologist/me");
      setProfile(response.data.data);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to load profile"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);


  const handleOpenUpdate = () => {
    reset({
      city: profile.city,
      specialization: profile.specialization,
      experience: profile.experience,
      license: profile.license,
    });
    setShowUpdateModal(true);
  };


  const onUpdate = async (data) => {
    try {
      const response = await api.put("/psychologist/profile", data);
      toast.success(response.data.message);
      setProfile(response.data.data);   // ✅ update UI instantly
      setShowUpdateModal(false);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to update profile"
      );
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logged out successfully");
    navigate("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      {/* ── Header ───────────────────────── */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold text-slate-800">
          My Dashboard
        </h1>

        {/* ✅ Logout Button */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition font-semibold"
        >
          <LogOut size={18} />
          Logout
        </button>
      </div>

      {/* ── Profile Card ─────────────────── */}
      <div className="bg-white rounded-2xl shadow p-8 max-w-3xl">

        {/* Name + Email */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-sky-100 flex items-center justify-center">
            <Brain size={36} className="text-sky-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              {profile.name}
            </h2>
            <p className="text-gray-500">{profile.email}</p>
          </div>
        </div>

        {/* Profile Details */}
        <div className="space-y-3 text-gray-700">

          <div className="flex items-center gap-3">
            <MapPin size={18} className="text-sky-500 shrink-0" />
            <span><strong>City:</strong> {profile.city || "Not set"}</span>
          </div>

          <div className="flex items-center gap-3">
            <Brain size={18} className="text-sky-500 shrink-0" />
            <span><strong>Specialization:</strong> {profile.specialization || "Not set"}</span>
          </div>

          <div className="flex items-center gap-3">
            <Briefcase size={18} className="text-sky-500 shrink-0" />
            <span><strong>Experience:</strong> {profile.experience} Years</span>
          </div>

          <div className="flex items-center gap-3">
            <Award size={18} className="text-sky-500 shrink-0" />
            <span><strong>License:</strong> {profile.license || "Not set"}</span>
          </div>

          {/* ✅ Approval Status */}
          <div className="flex items-center gap-3">
            <User size={18} className="text-sky-500 shrink-0" />
            <span>
              <strong>Status: </strong>
              <span className={
                profile.isApproved
                  ? "text-green-600 font-semibold"
                  : "text-orange-500 font-semibold"
              }>
                {profile.isApproved ? "Approved ✓" : "Pending Admin Approval"}
              </span>
            </span>
          </div>

        </div>

        {/* ✅ Update Profile Button */}
        <button
          onClick={handleOpenUpdate}
          className="mt-6 flex items-center gap-2 bg-sky-600 hover:bg-sky-700 text-white px-6 py-2.5 rounded-xl transition font-semibold"
        >
          <Pencil size={16} />
          Update Profile
        </button>
        <button
          onClick={() => navigate("/psychologist/slots")}
          className="mt-3 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-xl transition font-semibold"
        >
          <Calendar size={16} />
          Manage Slots
        </button>
        <button
          onClick={() => navigate("/psychologist/appointments")}
          className="mt-3 flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-2.5 rounded-xl transition font-semibold"
        >
          <ClipboardList size={16} />
          My Appointments
        </button>

      </div>

      {/* ── Update Profile Modal ─────────── */}
      {showUpdateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg p-8">

            {/* Modal Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-800">
                Update Profile
              </h2>
              <button
                onClick={() => setShowUpdateModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit(onUpdate)} className="space-y-5">

              {/* City */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">City</label>
                <div className="relative">
                  <MapPin size={18} className="absolute left-4 top-3.5 text-gray-400 z-10" />
                  <select
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none appearance-none bg-white"
                    {...register("city", { required: "City is required" })}
                  >
                    <option value="">Select city</option>
                    <optgroup label="Gujarat">
                      <option value="Ahmedabad">Ahmedabad</option>
                      <option value="Surat">Surat</option>
                      <option value="Vadodara">Vadodara</option>
                      <option value="Rajkot">Rajkot</option>
                      <option value="Gandhinagar">Gandhinagar</option>
                    </optgroup>

                  </select>
                  <ChevronDown size={18} className="absolute right-4 top-3.5 text-gray-400 pointer-events-none" />
                </div>
                {errors.city && <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>}
              </div>

              {/* Specialization */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">Specialization</label>
                <div className="relative">
                  <Brain size={18} className="absolute left-4 top-3.5 text-gray-400 z-10" />
                  <select
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none appearance-none bg-white"
                    {...register("specialization", { required: "Specialization is required" })}
                  >
                    <option value="">Select specialization</option>
                    <optgroup label="Mood & Emotional Health">
                      <option value="Depression & Mood Disorders">Depression & Mood Disorders</option>
                      <option value="Anxiety & Panic Disorders">Anxiety & Panic Disorders</option>
                      <option value="Bipolar Disorder">Bipolar Disorder</option>
                      <option value="Grief & Loss Counseling">Grief & Loss Counseling</option>
                    </optgroup>
                    <optgroup label="Trauma & PTSD">
                      <option value="Post Traumatic Stress Disorder">PTSD</option>
                      <option value="Childhood Trauma">Childhood Trauma</option>
                      <option value="Abuse & Violence Recovery">Abuse & Violence Recovery</option>
                    </optgroup>
                    <optgroup label="Relationships & Family">
                      <option value="Marriage & Couples Therapy">Marriage & Couples Therapy</option>
                      <option value="Family Therapy">Family Therapy</option>
                      <option value="Parenting & Child Behavior">Parenting & Child Behavior</option>
                    </optgroup>
                    <optgroup label="Child & Adolescent">
                      <option value="Child Psychology">Child Psychology</option>
                      <option value="ADHD & Learning Disabilities">ADHD & Learning Disabilities</option>
                      <option value="Autism Spectrum Disorder">Autism Spectrum Disorder</option>
                    </optgroup>
                    <optgroup label="Behavioral & Addiction">
                      <option value="Addiction & Substance Abuse">Addiction & Substance Abuse</option>
                      <option value="Obsessive Compulsive Disorder">OCD</option>
                      <option value="Anger Management">Anger Management</option>
                    </optgroup>
                    <optgroup label="Stress & Wellness">
                      <option value="Stress Management">Stress Management</option>
                      <option value="Mindfulness & Meditation Therapy">Mindfulness & Meditation</option>
                      <option value="Burnout & Work Life Balance">Burnout & Work Life Balance</option>
                    </optgroup>
                    <optgroup label="Career & Performance">
                      <option value="Career Counseling">Career Counseling</option>
                      <option value="Student & Academic Counseling">Academic Counseling</option>
                    </optgroup>
                    <optgroup label="Neurological & Clinical">
                      <option value="Neuropsychology">Neuropsychology</option>
                      <option value="Personality Disorders">Personality Disorders</option>
                      <option value="Forensic Psychology">Forensic Psychology</option>
                    </optgroup>
                  </select>
                  <ChevronDown size={18} className="absolute right-4 top-3.5 text-gray-400 pointer-events-none" />
                </div>
                {errors.specialization && <p className="text-red-500 text-sm mt-1">{errors.specialization.message}</p>}
              </div>

              {/* Experience */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">Experience (Years)</label>
                <div className="relative">
                  <Briefcase size={18} className="absolute left-4 top-3.5 text-gray-400" />
                  <input
                    type="number"
                    placeholder="Years of experience"
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    {...register("experience", {
                      required: "Experience is required",
                      min: { value: 0, message: "Cannot be negative" }
                    })}
                  />
                </div>
                {errors.experience && <p className="text-red-500 text-sm mt-1">{errors.experience.message}</p>}
              </div>

              {/* License */}
              <div>
                <label className="block mb-2 font-medium text-gray-700">License Number</label>
                <div className="relative">
                  <Award size={18} className="absolute left-4 top-3.5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="PSY-MH-2024-4521"
                    className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
                    {...register("license", {
                      required: "License is required",
                      pattern: {
                        value: /^[A-Z]{2,4}-[A-Z]{2}-\d{4}-\d{4}$/,
                        message: "Format: PSY-MH-2024-4521"
                      }
                    })}
                  />
                </div>
                {errors.license && <p className="text-red-500 text-sm mt-1">{errors.license.message}</p>}
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowUpdateModal(false)}
                  className="flex-1 border border-gray-300 text-gray-600 py-3 rounded-xl font-semibold hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 bg-sky-600 hover:bg-sky-700 disabled:bg-sky-300 text-white py-3 rounded-xl font-semibold transition"
                >
                  {isSubmitting ? "Saving..." : "Save Changes"}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default PsychologistDashboard;