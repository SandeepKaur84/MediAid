import React, { useEffect, useMemo, useState } from "react";
import api from "../api/api";
import useDoctors from "../hooks/useDoctors";

const STATUS_STYLES = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  cancelled: "bg-gray-200 text-gray-600",
};

const MyAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { doctors } = useDoctors();
  const doctorById = useMemo(() => new Map(doctors.map((d) => [d._id, d])), [doctors]);

  useEffect(() => {
    api
      .get("/appointments/my")
      .then(({ data }) => setAppointments(data))
      .catch(() => setError("Could not load your appointments."))
      .finally(() => setLoading(false));
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this appointment?")) return;
    try {
      const { data } = await api.patch(`/appointments/cancel/${id}`);
      setAppointments((prev) => prev.map((a) => (a._id === id ? data.appointment : a)));
    } catch (err) {
      alert(err.response?.data?.message || "Could not cancel appointment");
    }
  };

  if (loading || error || appointments.length === 0)
    return (
      <div className="flex justify-center items-center h-[60vh] bg-gray-50">
        <p className={`text-lg ${error ? "text-red-600" : "text-gray-600"} ${loading ? "animate-pulse" : ""}`}>
          {loading ? "Loading appointments..." : error || "You haven’t booked any appointments yet."}
        </p>
      </div>
    );

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6 md:px-20">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-10">My Appointments</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {appointments.map((apt) => {
          const doctor = doctorById.get(apt.doctorId);
          return (
            <div
              key={apt._id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 flex items-center gap-4 p-4"
            >
              {doctor && (
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  loading="lazy"
                  className="w-24 h-24 rounded-lg object-cover flex-shrink-0 border border-gray-200"
                />
              )}

              <div className="flex flex-col justify-between w-full">
                <h2 className="text-lg font-semibold text-gray-900">{doctor?.name || "Doctor unavailable"}</h2>
                {doctor && <p className="text-blue-600 text-sm">{doctor.speciality}</p>}

                <p className="text-sm text-gray-700 mt-2">
                  <span className="font-semibold">Date:</span> {apt.date}
                </p>
                <p className="text-sm text-gray-700">
                  <span className="font-semibold">Time:</span> {apt.time}
                </p>
                {apt.symptoms && (
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Symptoms:</span> {apt.symptoms}
                  </p>
                )}
                <span className={`mt-2 self-start text-xs font-medium px-2 py-0.5 rounded capitalize ${STATUS_STYLES[apt.status]}`}>
                  {apt.status}
                </span>

                {apt.status !== "cancelled" && (
                  <button
                    onClick={() => handleCancel(apt._id)}
                    className="mt-3 bg-red-500 hover:bg-red-600 text-white text-sm font-medium py-1.5 rounded-lg transition"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MyAppointments;
