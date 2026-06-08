import toast from "react-hot-toast"
import { useState,useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { Brain,MapPin, Briefcase, Award,Calendar,Clock } from "lucide-react"
import api from "../../services/api"



const PsychologistDetail = () => {
     
    const {id} = useParams();
    const[psychologist, setPsychologist] = useState(null);
    const [slots, setSlots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSlots , setSelectedSlots] = useState(null);
    const [booking,setBooking] = useState(false);

    const navigate = useNavigate()

    const fetchPsychologist = async()=>{
      try {

        const response = await api.get(`/psychologist/${id}`);
        setPsychologist(response.data.data);
        
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to load profile"
        )
      }
    };

    const fetchSlots = async()=>{
      try {
        const response = await api.get(`/slots/${id}`);
        setSlots(response.data.data);

        
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Failed to load slots"
        )
      }

      finally{
        setLoading(false);
      }
    }

    useEffect(() => {
      fetchPsychologist();
      fetchSlots();
    }, []);

    const handleBookAppointment=async()=>{
      if (!selectedSlots) {
        return toast.error("Please select a slot first");
      }

      setBooking(true);
      try {
        const response = await api.post("/appointments/book",{
          slotId:selectedSlots
        })

        toast.success(response.data.message);
        navigate("/my-appointments")
        
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Booking Failed"
        )
      }
      finally {
        setBooking(false);  
    }
    }

    



     if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <p className="text-gray-500">Loading...</p>
            </div>
        );
    }

  return (
        <div className="min-h-screen bg-slate-50 p-6 flex justify-center">
            <div className="w-full max-w-2xl space-y-6">

                {/* ── Profile Card ─────────────── */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <div className="text-center mb-6">
                        <Brain size={60} className="mx-auto text-sky-600" />
                        <h1 className="text-3xl font-bold mt-4 text-gray-800">
                            {psychologist?.name}
                        </h1>
                    </div>

                    <div className="space-y-3 text-gray-600">
                        <p className="flex gap-2 items-center">
                            <MapPin size={18} className="text-sky-500" />
                            {psychologist?.city}
                        </p>
                        <p className="flex gap-2 items-center">
                            <Brain size={18} className="text-sky-500" />
                            {psychologist?.specialization}
                        </p>
                        <p className="flex gap-2 items-center">
                            <Briefcase size={18} className="text-sky-500" />
                            {psychologist?.experience} Years Experience
                        </p>
                        <p className="flex gap-2 items-center">
                            <Award size={18} className="text-sky-500" />
                            {psychologist?.license}
                        </p>
                    </div>
                </div>

                {/* ── Available Slots ───────────── */}
                <div className="bg-white rounded-2xl shadow-lg p-8">
                    <h2 className="text-2xl font-bold text-gray-800 mb-5">
                        Available Slots
                    </h2>

                    {slots.length === 0 ? (
                        <div className="text-center py-8">
                            <Calendar size={48} className="mx-auto text-gray-300 mb-3" />
                            <p className="text-gray-500">No available slots</p>
                            <p className="text-gray-400 text-sm mt-1">
                                Check back later for new slots
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                            {slots.map((slot) => (
                                <div
                                    key={slot._id}
                                    onClick={() => setSelectedSlots(slot._id)}
                                    className={`cursor-pointer border-2 rounded-xl p-3 text-center transition
                                        ${selectedSlots === slot._id
                                            ? "border-sky-500 bg-sky-50"
                                            : "border-gray-200 hover:border-sky-300"
                                        }`}
                                >
                                    <div className="flex items-center justify-center gap-1 text-sm font-medium text-gray-700">
                                        <Calendar size={14} />
                                        {new Date(slot.date).toLocaleDateString("en-IN", {
                                            day:   "numeric",
                                            month: "short",
                                            year:  "numeric"
                                        })}
                                    </div>
                                    <div className="flex items-center justify-center gap-1 text-sm text-sky-600 mt-1">
                                        <Clock size={14} />
                                        {slot.time}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* ── Book Button ───────────── */}
                    <button
                        onClick={handleBookAppointment}
                        disabled={!selectedSlots || booking}
                        className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3 rounded-xl font-semibold transition"
                    >
                        {booking ? "Booking..." : "Book Appointment"}
                    </button>

                    {!selectedSlots && slots.length > 0 && (
                        <p className="text-center text-gray-400 text-sm mt-2">
                            Please select a slot to book
                        </p>
                    )}
                </div>

            </div>
        </div>
    );
}

export default PsychologistDetail