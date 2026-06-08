import { useState, useEffect } from "react"
import toast from "react-hot-toast"
import api from "../../services/api"
import { FlaskConical } from "lucide-react";


const AdminApproval = () => {

    const [psychologist, setPsychologist] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchPendingPsychologists = async()=>{
        try {

            const response = await api.get(
                "/admin/pending-psychologists"
            )
            
            setPsychologist(response.data.data);

        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to fetch psychologists"
                
            );
        }

        finally{
            setLoading(false);
        }
    }

    useEffect(() => {
        fetchPendingPsychologists()
    }, []);

    const handleApprove = async(id)=>{
        try {

            const response = await api.put(
                `/admin/approve/${id}`
            );

            toast.success(response.data.message);

            setPsychologist((prev)=>prev.filter((p)=>p._id !== id));
            
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Approval Failed"
            )
        }
    }

    if (loading) {
        return (
            <div className="text-center mt-10">Loading...</div>
        );
    }

   return (
    <div className="min-h-screen bg-sky-50 p-6">

      <h1 className="text-3xl font-bold text-center mb-8">
        Pending Psychologists
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {psychologists.map((doctor) => (

          <div
            key={doctor._id}
            className="bg-white shadow-lg rounded-2xl p-6"
          >

            <h2 className="text-xl font-bold">
              {doctor.name}
            </h2>

            <p>
              <strong>City:</strong> {doctor.city}
            </p>

            <p>
              <strong>Specialization:</strong>
              {" "}
              {doctor.specialization}
            </p>

            <p>
              <strong>Experience:</strong>
              {" "}
              {doctor.experience} Years
            </p>

            <p>
              <strong>License:</strong>
              {" "}
              {doctor.license}
            </p>

            <button
              onClick={() =>
                handleApprove(doctor._id)
              }
              className="mt-4 w-full bg-green-600 text-white py-2 rounded-xl hover:bg-green-700"
            >
              Approve
            </button>

          </div>

        ))}

      </div>
    </div>
  );
}

export default AdminApproval