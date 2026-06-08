import { useState } from "react"
import { useForm } from "react-hook-form"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import api from "../../services/api"
import { Brain, Briefcase, MapPin, Award,ChevronDown } from "lucide-react" 


const CreateProfile = () => {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState:{ errors,isSubmitting},
    
    } = useForm();

    const onSubmit = async(data)=>{
        try {

            const response = await api.post('/psychologist/profile',data)
            console.log("Profile Response:", response.data);
            
            toast.success(response.data.message);
            // navigate("/");
            navigate("/psychologist/dashboard");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to create profile"
            )
        }
    }
 return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-white to-sky-100 flex items-center justify-center p-4">

      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl p-8">

        <div className="text-center mb-8">
          <Brain
            size={60}
            className="mx-auto text-sky-600 mb-4"
          />

          <h1 className="text-3xl font-bold text-gray-800">
            Create Profile
          </h1>

          <p className="text-gray-500 mt-2">
            Complete your psychologist profile
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
        >
          {/* City */}
          <div>
            <label className="block mb-2 font-medium">
              City
            </label>

            <div className="relative">
              <MapPin
                size={18}
                className="absolute left-4 top-4 text-gray-400"
              />

               <select
            className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none appearance-none bg-white text-gray-700"
            {...register("city", {
                required: "City is required",
            })}
        >
            <option value="">Select your city</option>
            <option value="Anand">Anand</option>
            <option value="Ahmedabad">Ahmedabad</option>
           
            </select>

                
            </div>

            {errors.city && (
              <p className="text-red-500 text-sm mt-1">
                {errors.city.message}
              </p>
            )}
          </div>

          {/* Specialization */}
          {/* <div>
            <label className="block mb-2 font-medium">
              Specialization
            </label>

            <div className="relative">
              <Brain
                size={18}
                className="absolute left-4 top-4 text-gray-400"
              />

              <input
                type="text"
                placeholder="Clinical Psychologist"
                className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
                {...register("specialization", {
                  required: "Specialization is required",
                })}
              />
            </div>

            {errors.specialization && (
              <p className="text-red-500 text-sm mt-1">
                {errors.specialization.message}
              </p>
            )}
          </div> */}
           <div>
                <label className="block mb-2 font-medium text-gray-700">Specialization</label>
                <div className="relative">
                  <Brain size={18} className="absolute left-4 top-3.5 text-gray-400 z-10" />
                  <select
                    className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none appearance-none bg-white text-gray-700"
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
            <label className="block mb-2 font-medium">
              Experience
            </label>

            <div className="relative">
              <Briefcase
                size={18}
                className="absolute left-4 top-4 text-gray-400"
              />

              <input
                type="number"
                placeholder="Years of experience"
                className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
                {...register("experience", {
                  required: "Experience is required",
                  min: {
                    value: 0,
                    message: "Experience cannot be negative",
                  },
                })}
              />
            </div>

            {errors.experience && (
              <p className="text-red-500 text-sm mt-1">
                {errors.experience.message}
              </p>
            )}
          </div>

          {/* License */}
          <div>
            <label className="block mb-2 font-medium">
              License Number
            </label>

            <div className="relative">
              <Award
                size={18}
                className="absolute left-4 top-4 text-gray-400"
              />

              <input
                type="text"
                placeholder="PSY-123456"
                className="w-full pl-12 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
                {...register("license", {
                  required: "License is required",
                })}
              />
            </div>

            {errors.license && (
              <p className="text-red-500 text-sm mt-1">
                {errors.license.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-xl font-semibold transition"
          >
            {isSubmitting
              ? "Creating..."
              : "Create Profile"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateProfile