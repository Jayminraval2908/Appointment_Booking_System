import { useEffect, useState } from "react";
import api from "../../services/api";
import toast from "react-hot-toast";
import {
  Users,
  UserCheck,
  Clock,
  CheckCircle,
} from "lucide-react";

const AdminDashboard = () => {

  const [stats, setStats] = useState({});
  const [psychologists, setPsychologists] = useState([]);

  const fetchDashboardData = async () => {
    try {

      const statsResponse = await api.get("/admin/stats");

      const pendingResponse =await api.get("/admin/pending-psychologists");

      setStats(statsResponse.data);
      console.log("Pending Response:", pendingResponse.data);

      setPsychologists(pendingResponse.data.data || []);

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
          "Failed to load dashboard"
      );
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);   

  const handleApprove = async (id) => {

    try {

      await api.put(`/admin/approve/${id}`);

      toast.success("Psychologist Approved");

      setPsychologists((prev) =>
        prev.filter((psychologist) => psychologist._id !== id));

      setStats((prev) => ({...prev,
        pendingApprovals:
          prev.pendingApprovals - 1,
        totalPsychologists:
          prev.totalPsychologists + 1,
      }));

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
          "Approval Failed"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6">

      <h1 className="text-4xl font-bold text-slate-800 mb-8">
        Admin Dashboard
      </h1>

      {/* Stats */}

      <div className="grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-white rounded-2xl shadow p-6">
          <Users
            size={35}
            className="text-blue-600 mb-3"
          />

          <h3 className="text-gray-500">
            Total Patients
          </h3>

          <p className="text-3xl font-bold">
            {stats.totalPatients || 0}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <UserCheck
            size={35}
            className="text-green-600 mb-3"
          />

          <h3 className="text-gray-500">
            Approved Psychologists
          </h3>

          <p className="text-3xl font-bold">
            {stats.totalPsychologists || 0}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6">
          <Clock
            size={35}
            className="text-orange-500 mb-3"
          />

          <h3 className="text-gray-500">
            Pending Approvals
          </h3>

          <p className="text-3xl font-bold">
            {stats.pendingApprovals || 0}
          </p>
        </div>

      </div>

      {/* Pending Approvals */}

      <div className="bg-white rounded-2xl shadow p-6">

        <h2 className="text-2xl font-bold mb-5">
          Pending Psychologists
        </h2>

        {psychologists.length === 0 ? (
          <p className="text-gray-500">
            No pending approvals.
          </p>
        ) : (
          <div className="space-y-4">

            {psychologists.map(
              (psychologist) => (
                <div
                  key={psychologist._id}
                  className="border rounded-xl p-4 flex justify-between items-center"
                >

                  <div>
                    <h3 className="font-bold text-lg">
                      {psychologist.name}
                    </h3>

                    <p>
                      {psychologist.email}
                    </p>

                    <p>
                      {psychologist.city}
                    </p>

                    <p>
                      {
                        psychologist.specialization
                      }
                    </p>

                    <p>
                      Experience:
                      {" "}
                      {
                        psychologist.experience
                      }
                      {" "}Years
                    </p>

                    <p>
                      License:
                      {" "}
                      {psychologist.license}
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      handleApprove(
                        psychologist._id
                      )
                    }
                    className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg flex items-center gap-2"
                  >
                    <CheckCircle size={18} />
                    Approve
                  </button>

                </div>
              )
            )}

          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;