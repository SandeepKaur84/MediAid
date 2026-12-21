import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api, { logout } from "../../api/api";

const STATUS_STYLES = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  cancelled: "bg-gray-200 text-gray-600",
};

function DoctorDashboard() {
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    api
      .get("/doctors/profile")
      .then(({ data }) => {
        setDoctor(data.doctor);
        setAppointments(data.appointments);
      })
      .catch(() => setError("Could not load your dashboard."));
  }, []);

  const handleStatusChange = async (id, status) => {
    try {
      const { data } = await api.put(`/doctors/appointment/${id}/status`, { status });
      setAppointments((prev) => prev.map((a) => (a._id === id ? { ...a, status: data.status } : a)));
    } catch (err) {
      alert(err.response?.data?.message || "Could not update appointment");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-semibold">Welcome, {doctor?.name || "Doctor"}</h2>
        <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
          Logout
        </button>
      </div>

      {error && <p className="text-red-600 mb-4">{error}</p>}

      <div className="bg-white p-6 rounded-xl shadow mb-6">
        <h3 className="text-xl font-semibold mb-2">Speciality</h3>
        <p className="text-gray-700">{doctor?.speciality}</p>
      </div>

      <div className="bg-white p-6 rounded-xl shadow overflow-x-auto">
        <h3 className="text-xl font-semibold mb-4">Appointments</h3>
        {appointments.length > 0 ? (
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                {["Patient", "Date", "Time", "Symptoms", "Status", "Action"].map((h) => (
                  <th key={h} className="border p-2">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {appointments.map((appt) => (
                <tr key={appt._id} className="hover:bg-gray-50">
                  <td className="border p-2">
                    {appt.userId?.fullName || "Deleted patient"}
                    {appt.userId?.phone && <div className="text-xs text-gray-500">{appt.userId.phone}</div>}
                  </td>
                  <td className="border p-2">{appt.date}</td>
                  <td className="border p-2">{appt.time}</td>
                  <td className="border p-2">{appt.symptoms}</td>
                  <td className="border p-2">
                    <span className={`px-2 py-0.5 rounded text-sm capitalize ${STATUS_STYLES[appt.status]}`}>
                      {appt.status}
                    </span>
                  </td>
                  <td className="border p-2 space-x-2 whitespace-nowrap">
                    {appt.status === "pending" && (
                      <>
                        <button
                          onClick={() => handleStatusChange(appt._id, "approved")}
                          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => handleStatusChange(appt._id, "cancelled")}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        >
                          Cancel
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No appointments yet.</p>
        )}
      </div>
    </div>
  );
}

export default DoctorDashboard;
