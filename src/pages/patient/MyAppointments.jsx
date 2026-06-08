import api from "../../services/api"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import { Brain, Calendar, Clock, X, LogOut } from "lucide-react"

const MyAppointments = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [appointments, setAppointments] = useState([]);

    const fetchAppointments = async () => {
        try {

            const response = await api.get("/appointments/my");
            setAppointments(response.data.data);

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to fetch Appointments"
            )
        }

        finally {
            setLoading(false);
        }

    }

    useEffect(() => {
        fetchAppointments();
    }, []);

    const handleCancel = async (id) => {
        try {

            const response = await api.delete(`/appointments/cancel/${id}`);
            toast.success("Appointment cancelled");
            setAppointments((prev) => prev.filter((a) => a._id !== id));

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Cancellation Failed"
            )
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        toast.success("Logged out successfully");
        navigate("/")
    }

    const statusColor = (status) => {
        switch (status) {
            case "pending": return "bg-yellow-100 text-yellow-700";
            case "accepted": return "bg-green-100 text-green-700";
            case "rejected": return "bg-red-100 text-red-700";
            case "completed": return "bg-blue-100 text-blue-700";
            default: return "bg-gray-100 text-gray-700";
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center">
                <p className="text-gray-500">Loading...</p>
            </div>
        )
    }



    return (
        <div className="min-h-screen bg-slate-50 p-6">

            {/* ── Header ───────────────────────── */}
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-4xl font-bold text-slate-800">
                    My Appointments
                </h1>
                <div className="flex gap-3">
                    <button
                        onClick={() => navigate("/psychologists")}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-xl transition font-semibold"
                    >
                        Find Psychologist
                    </button>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition font-semibold"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </div>

            {/* ── Appointments ─────────────────── */}
            {appointments.length === 0 ? (
                <div className="text-center py-16">
                    <Calendar size={60} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-xl text-gray-500">No appointments yet</p>
                    <p className="text-gray-400 text-sm mt-1">
                        Book an appointment with a psychologist
                    </p>
                    <button
                        onClick={() => navigate("/psychologists")}
                        className="mt-4 bg-sky-600 text-white px-6 py-2 rounded-xl hover:bg-sky-700 transition"
                    >
                        Browse Psychologists
                    </button>
                </div>
            ) : (
                <div className="space-y-4 max-w-3xl">
                    {appointments.map((appointment) => (
                        <div
                            key={appointment._id}
                            className="bg-white rounded-2xl shadow p-6 flex justify-between items-center"
                        >
                            <div className="flex items-start gap-4">
                                <Brain size={40} className="text-sky-600 shrink-0" />
                                <div className="space-y-1">
                                    <h3 className="font-bold text-lg text-gray-800">
                                        {appointment.psychologistId?.name}
                                    </h3>
                                    <p className="text-gray-500 text-sm">
                                        {appointment.psychologistId?.specialization}
                                    </p>
                                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                                        <span className="flex items-center gap-1">
                                            <Calendar size={14} />
                                            {new Date(appointment.slotId?.date).toLocaleDateString("en-IN", {
                                                day: "numeric",
                                                month: "long",
                                                year: "numeric"
                                            })}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Clock size={14} />
                                            {appointment.slotId?.time}
                                        </span>
                                    </div>
                                    {/* Status Badge */}
                                    <span className={`inline-block text-xs px-3 py-1 rounded-full font-semibold mt-1 ${statusColor(appointment.status)}`}>
                                        {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                                    </span>
                                </div>
                            </div>

                            {/* Cancel button — only for pending */}
                            {appointment.status === "pending" && (
                                <button
                                    onClick={() => handleCancel(appointment._id)}
                                    className="flex items-center gap-2 bg-red-100 hover:bg-red-200 text-red-600 px-4 py-2 rounded-xl transition text-sm font-semibold shrink-0"
                                >
                                    <X size={16} />
                                    Cancel
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default MyAppointments