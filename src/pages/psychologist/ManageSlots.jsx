import toast from "react-hot-toast"
import api from "../../services/api"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { Calendar, Clock, Plus, Trash2, LogOut } from "lucide-react"


const ManageSlots = () => {

    const navigate = useNavigate();
    const [slots, setSlots] = useState([]);
    const [loading, setLoading] = useState(true);
    const [date, setDate] = useState("");
    const [time, setTime] = useState("");
    const [creating, setCreating] = useState(false);

    const fetchSlots = async () => {
        try {

            const response = await api.get("/slots/my");
            setSlots(response.data.data);

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to load slots"
            )
        }

        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSlots();
    }, []);

    const handleCreateSlot = async (e) => {
        e.preventDefault();

        if (!date || !time) {
            return toast.error("Date and Time are required");
        }

        setCreating(true);

        try {
            const response = await api.post("/slots", { date, time });
            toast.success(response.data.message);
            setSlots((prev) => [...prev, response.data.data]);
            setDate("");
            setTime("");

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to Create Slot")
        }

        finally {
            setCreating(false)
        }
    };

    const handleDeleteSlot = async (id) => {
        try {

            const response = await api.delete(`/slots/${id}`);
            toast.success("Slot Deleted");
            setSlots((prev) => prev.filter((s) => s._id !== id));

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to delete slot"
            )
        }
    }

    const handleLogOut = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/")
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
                    Manage Slots
                </h1>
                <div className="flex gap-3">
                    <button
                        onClick={() => navigate("/psychologist/dashboard")}
                        className="bg-sky-600 hover:bg-sky-700 text-white px-4 py-2 rounded-xl transition font-semibold"
                    >
                        Dashboard
                    </button>
                    <button
                        onClick={handleLogOut}
                        className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition font-semibold"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>
                </div>
            </div>

            {/* ── Create Slot Form ──────────────── */}
            <div className="bg-white rounded-2xl shadow p-6 max-w-2xl mb-8">
                <h2 className="text-xl font-bold text-gray-800 mb-5">
                    Add New Slot
                </h2>

                <form onSubmit={handleCreateSlot} className="flex flex-col sm:flex-row gap-4">

                    {/* Date */}
                    <div className="relative flex-1">
                        <Calendar size={18} className="absolute left-4 top-3.5 text-gray-400" />
                        <input
                            type="date"
                            value={date}
                            min={new Date().toISOString().split("T")[0]}  // ✅ no past dates
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
                        />
                    </div>

                    {/* Time */}
                    <div className="relative flex-1">
                        <Clock size={18} className="absolute left-4 top-3.5 text-gray-400" />
                        <input
                            type="time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-sky-500 focus:outline-none"
                        />
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={creating}
                        className="flex items-center gap-2 bg-sky-600 hover:bg-sky-700 disabled:bg-sky-300 text-white px-6 py-3 rounded-xl font-semibold transition"
                    >
                        <Plus size={18} />
                        {creating ? "Adding..." : "Add Slot"}
                    </button>

                </form>
            </div>

            {/* ── My Slots ─────────────────────── */}
            <div className="max-w-2xl">
                <h2 className="text-xl font-bold text-gray-800 mb-4">
                    My Slots ({slots.length})
                </h2>

                {slots.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow p-8 text-center">
                        <Calendar size={48} className="mx-auto text-gray-300 mb-3" />
                        <p className="text-gray-500">No slots created yet</p>
                        <p className="text-gray-400 text-sm mt-1">
                            Add your first available slot above
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {slots.map((slot) => (
                            <div
                                key={slot._id}
                                className="bg-white rounded-2xl shadow p-4 flex justify-between items-center"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2 text-gray-700">
                                        <Calendar size={16} className="text-sky-500" />
                                        {new Date(slot.date).toLocaleDateString("en-IN", {
                                            day: "numeric",
                                            month: "long",
                                            year: "numeric"
                                        })}
                                    </div>
                                    <div className="flex items-center gap-2 text-sky-600">
                                        <Clock size={16} />
                                        {slot.time}
                                    </div>
                                    {/* Booked badge */}
                                    <span className={`text-xs px-2 py-1 rounded-full font-semibold ${slot.isBooked
                                            ? "bg-red-100 text-red-600"
                                            : "bg-green-100 text-green-600"
                                        }`}>
                                        {slot.isBooked ? "Booked" : "Available"}
                                    </span>
                                </div>

                                {/* Delete — only if not booked */}
                                {!slot.isBooked && (
                                    <button
                                        onClick={() => handleDeleteSlot(slot._id)}
                                        className="flex items-center gap-1 text-red-500 hover:text-red-700 transition text-sm"
                                    >
                                        <Trash2 size={16} />
                                        Delete
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default ManageSlots