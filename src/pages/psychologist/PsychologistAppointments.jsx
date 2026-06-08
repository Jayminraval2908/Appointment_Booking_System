import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import toast from "react-hot-toast"
import api from "../../services/api"
import { Brain, Calendar, Clock, CheckCircle, XCircle, LogOut, ArrowLeft } from "lucide-react"

const PsychologistAppointments = () => {
    const navigate = useNavigate();
    const [loading, setloading] = useState(true);
    const [appointments, setAppointments] = useState([]);

    const fetchAppointments = async () => {
        try {
            const response = await api.get("/appointments/psychologist");
            setAppointments(response.data.data);

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to fetch appointments"
            )
        }

        finally {
            setloading(false);
        }
    };

    useEffect(() => {
        fetchAppointments()
    }, []);

    const handleAccept = async (id) => {
        try {
            const response = await api.put(`/appointments/accept/${id}`);
            toast.success("Appointment accepted!!");

            setAppointments((prev) => prev.map((a) => a._id === id ? { ...a, status: "accepted" } : a));


        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to Accept appointment"
            )
        }
    }

    const handleReject = async (id) => {
        try {
            const response = await api.put(`/appointments/reject/${id}`);
            toast.success("Appointment Reject Successfully");
            setAppointments((prev) => prev.map((a) => a._id === id ? { ...a, status: "rejected" } : a));


        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to reject appointment"
            )
        }
    }

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/")
    };

    const getStatusColor = (status) => {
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
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <p className="text-gray-500 text-lg">Loading...</p>
            </div>
        )
    }
    return (
        <div className="min-h-screen bg-slate-50 p-6">

            {/* ── Header ───────────────────────── */}
            <div className="flex justify-between items-center mb-8">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate("/psychologist/dashboard")}
                        className="flex items-center gap-2 text-gray-500 hover:text-gray-700"
                    >
                        <ArrowLeft size={20} />
                    </button>
                    <h1 className="text-4xl font-bold text-slate-800">
                        My Appointments
                    </h1>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => navigate("/psychologist/slots")}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-xl transition font-semibold"
                    >
                        Manage Slots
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

            {/* ── Stats ────────────────────────── */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                {[
                    { label: "Total", value: appointments.length, color: "text-gray-800" },
                    { label: "Pending", value: appointments.filter(a => a.status === "pending").length, color: "text-yellow-600" },
                    { label: "Accepted", value: appointments.filter(a => a.status === "accepted").length, color: "text-green-600" },
                    { label: "Rejected", value: appointments.filter(a => a.status === "rejected").length, color: "text-red-600" },
                ].map((stat) => (
                    <div key={stat.label} className="bg-white rounded-2xl shadow p-4 text-center">
                        <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
                        <p className="text-gray-500 text-sm mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* ── Appointments List ─────────────── */}
            {appointments.length === 0 ? (
                <div className="text-center py-16">
                    <Calendar size={60} className="mx-auto text-gray-300 mb-4" />
                    <p className="text-xl text-gray-500">No appointments yet</p>
                    <p className="text-gray-400 text-sm mt-1">
                        Patients will book your available slots
                    </p>
                </div>
            ) : (
                <div className="space-y-4 max-w-3xl">
                    {appointments.map((appointment) => (
                        <div
                            key={appointment._id}
                            className="bg-white rounded-2xl shadow p-6"
                        >
                            <div className="flex justify-between items-start">

                                {/* Patient Info */}
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-sky-100 flex items-center justify-center shrink-0">
                                        <Brain size={24} className="text-sky-600" />
                                    </div>
                                    <div className="space-y-1">
                                        <h3 className="font-bold text-lg text-gray-800">
                                            {appointment.patientId?.name}
                                        </h3>
                                        <p className="text-gray-500 text-sm">
                                            {appointment.patientId?.email}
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
                                        <span className={`inline-block text-xs px-3 py-1 rounded-full font-semibold mt-1 ${getStatusColor(appointment.status)}`}>
                                            {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                                        </span>
                                    </div>
                                </div>

                                {/* Accept / Reject buttons — only for pending */}
                                {appointment.status === "pending" && (
                                    <div className="flex gap-2 shrink-0">
                                        <button
                                            onClick={() => handleAccept(appointment._id)}
                                            className="flex items-center gap-1 bg-green-100 hover:bg-green-200 text-green-700 px-4 py-2 rounded-xl transition text-sm font-semibold"
                                        >
                                            <CheckCircle size={16} />
                                            Accept
                                        </button>
                                        <button
                                            onClick={() => handleReject(appointment._id)}
                                            className="flex items-center gap-1 bg-red-100 hover:bg-red-200 text-red-700 px-4 py-2 rounded-xl transition text-sm font-semibold"
                                        >
                                            <XCircle size={16} />
                                            Reject
                                        </button>
                                    </div>
                                )}

                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default PsychologistAppointments