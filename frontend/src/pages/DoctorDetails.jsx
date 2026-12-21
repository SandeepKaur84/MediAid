import React, { useContext, useMemo, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../api/api";
import useDoctors from "../hooks/useDoctors";
import { AuthContext } from "../context/AuthContext";

// yyyy-mm-dd in the user's local timezone (toISOString() would shift to UTC).
const toLocalDate = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i + 1);
  return toLocalDate(d);
});

const TIME_SLOTS = Array.from({ length: 20 }, (_, i) => {
  const hour = 10 + Math.floor(i / 2);
  return `${hour}:${i % 2 ? "30" : "00"}`;
});

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useContext(AuthContext);
  const { doctors, loading: doctorsLoading } = useDoctors();
  const doctor = useMemo(() => doctors.find((d) => d._id === id), [doctors, id]);

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);

  const handleBook = async () => {
    if (!isLoggedIn) {
      navigate("/login", { state: { from: `/doctor/${id}` } });
      return;
    }
    if (!selectedDate || !selectedTime || !symptoms.trim()) {
      alert("Please select date, time, and enter symptoms.");
      return;
    }

    try {
      setLoading(true);
      await api.post("/appointments/book", {
        doctorId: doctor._id,
        date: selectedDate,
        time: selectedTime,
        symptoms,
      });
      alert("Appointment booked successfully!");
      navigate("/my-appointments");
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    } finally {
      setLoading(false);
    }
  };

  if (!doctor)
    return doctorsLoading ? (
      <p className="text-center py-20 text-gray-500">Loading...</p>
    ) : (
      <div className="text-center py-20">
        <p className="text-gray-600 mb-4">Doctor not found.</p>
        <Link to="/doctors" className="text-blue-600 hover:underline">Browse all doctors</Link>
      </div>
    );

  const btn = (active) =>
    `px-4 py-2 rounded-lg border text-sm font-medium transition-all ${
      active ? "bg-[#3949AB] text-white" : "border-gray-300 hover:bg-gray-100"
    }`;

  return (
    <section className="min-h-screen bg-gray-50 py-16 px-8 md:px-20">
      <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-2xl p-8 flex flex-col md:flex-row gap-10">
        <div className="md:w-1/3 flex justify-center">
          <img src={doctor.image} alt={doctor.name} className="w-60 h-60 object-cover rounded-2xl shadow-md" />
        </div>

        <div className="md:w-2/3 space-y-4">
          <h2 className="text-2xl font-bold text-gray-900">{doctor.name}</h2>
          <p className="text-blue-600 font-semibold">
            {[doctor.degree, doctor.speciality].filter(Boolean).join(" - ")}
          </p>
          {doctor.experience && <p className="text-gray-600 text-sm">{doctor.experience}</p>}

          <div className="pt-4">
            <h3 className="font-semibold text-gray-800 mb-2">About</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {doctor.about ||
                `${doctor.name} has a strong commitment to delivering comprehensive medical care, focusing on preventive medicine, early diagnosis, and effective treatment strategies.`}
            </p>
          </div>

          {doctor.address?.line1 && (
            <p className="text-gray-600 text-sm">
              📍 {doctor.address.line1}
              {doctor.address.line2 && `, ${doctor.address.line2}`}
            </p>
          )}

          {doctor.fees != null && (
            <p className="pt-4 font-semibold text-gray-700">
              Appointment Fee: <span className="text-[#3949AB] font-bold">₹{doctor.fees}</span>
            </p>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-10 bg-white shadow-md rounded-2xl p-8">
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Select Date & Time Slot</h3>

        <div className="flex flex-wrap gap-3 mb-6">
          {DATES.map((date) => (
            <button key={date} onClick={() => setSelectedDate(date)} className={btn(selectedDate === date)}>
              {date}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mb-8">
          {TIME_SLOTS.map((time) => (
            <button key={time} onClick={() => setSelectedTime(time)} className={btn(selectedTime === time)}>
              {time}
            </button>
          ))}
        </div>

        <label className="block mb-2 font-medium text-gray-700">Describe your symptoms</label>
        <textarea
          className="w-full border p-3 rounded-lg mb-4"
          rows={3}
          placeholder="e.g. Headache and dizziness"
          value={symptoms}
          onChange={(e) => setSymptoms(e.target.value)}
        />

        <button
          onClick={handleBook}
          disabled={loading}
          className="w-full bg-[#3949AB] text-white py-3 rounded-lg font-semibold hover:bg-[#2c3a9c] transition-all disabled:opacity-60"
        >
          {loading ? "Booking..." : isLoggedIn ? "Book Appointment" : "Login to Book"}
        </button>
      </div>
    </section>
  );
};

export default DoctorDetails;
