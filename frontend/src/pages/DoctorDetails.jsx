import React, { useContext, useEffect, useMemo, useState } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import { BadgeCheck, Briefcase, MapPin, GraduationCap, CalendarDays, ArrowLeft, MessageSquare } from "lucide-react";
import api from "../api/api";
import useDoctors from "../hooks/useDoctors";
import { AuthContext } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import Stars, { RatingBadge } from "../components/Stars";

// yyyy-mm-dd in the user's local timezone (toISOString() would shift to UTC).
const toLocalDate = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const DATES = Array.from({ length: 7 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() + i + 1);
  return {
    value: toLocalDate(d),
    day: d.toLocaleDateString("en-IN", { weekday: "short" }),
    date: d.getDate(),
    month: d.toLocaleDateString("en-IN", { month: "short" }),
  };
});

const SLOT_GROUPS = [
  { label: "Morning", hours: [10, 11] },
  { label: "Afternoon", hours: [12, 13, 14, 15] },
  { label: "Evening", hours: [16, 17, 18, 19] },
];
const slotsFor = (hours) => hours.flatMap((h) => [`${h}:00`, `${h}:30`]);
const pretty = (t) => {
  const [h, m] = t.split(":").map(Number);
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
};

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { isLoggedIn } = useContext(AuthContext);
  const { doctors, loading: doctorsLoading } = useDoctors();
  const doctor = useMemo(() => doctors.find((d) => d._id === id), [doctors, id]);

  const [selectedDate, setSelectedDate] = useState(DATES[0].value);
  const [selectedTime, setSelectedTime] = useState("");
  const [symptoms, setSymptoms] = useState(location.state?.symptoms || "");
  const [booked, setBooked] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);

  // Live slot availability for the chosen day.
  useEffect(() => {
    let active = true;
    api
      .get("/appointments/booked", { params: { doctorId: id, date: selectedDate } })
      .then(({ data }) => active && setBooked(data))
      .catch(() => active && setBooked([]));
    return () => {
      active = false;
    };
  }, [id, selectedDate]);

  useEffect(() => {
    api.get(`/reviews/doctor/${id}`).then(({ data }) => setReviews(data)).catch(() => setReviews([]));
  }, [id]);

  const handleBook = async () => {
    if (!isLoggedIn) {
      toast.info("Please log in to book an appointment.");
      navigate("/login", { state: { from: `/doctor/${id}` } });
      return;
    }
    if (!selectedTime) return toast.error("Please pick a time slot.");
    if (!symptoms.trim()) return toast.error("Please describe your symptoms.");

    try {
      setLoading(true);
      await api.post("/appointments/book", { doctorId: id, date: selectedDate, time: selectedTime, symptoms });
      toast.success("Appointment requested! You'll get a queue token once the doctor approves.");
      navigate("/my-appointments");
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed");
      if (err.response?.status === 409) setBooked((b) => [...b, selectedTime]);
    } finally {
      setLoading(false);
    }
  };

  if (!doctor)
    return doctorsLoading ? (
      <p className="py-24 text-center text-slate-500">Loading…</p>
    ) : (
      <div className="container-page py-24 text-center">
        <p className="mb-4 text-slate-600">Doctor not found.</p>
        <Link to="/doctors" className="btn-outline">Browse all doctors</Link>
      </div>
    );

  return (
    <div className="container-page py-10">
      <button onClick={() => navigate(-1)} className="btn-ghost mb-6 -ml-3">
        <ArrowLeft className="h-4 w-4" /> Back
      </button>

      <div className="grid gap-8 lg:grid-cols-[1fr_420px]">
        {/* Left: profile + reviews */}
        <div className="space-y-8">
          <div className="card flex flex-col gap-6 p-6 sm:flex-row">
            <img src={doctor.image} alt={doctor.name} className="h-48 w-full rounded-2xl bg-brand-50 object-cover object-top sm:w-48" />
            <div className="flex-1 space-y-3">
              <span className="badge bg-brand-50 text-brand-700 normal-case">{doctor.speciality}</span>
              <h1 className="flex items-center gap-2 text-2xl font-bold text-slate-900">
                {doctor.name} <BadgeCheck className="h-5 w-5 text-brand-500" />
              </h1>
              <RatingBadge rating={doctor.rating} count={doctor.reviewCount} />
              <ul className="space-y-1.5 text-sm text-slate-600">
                {doctor.degree && <li className="flex gap-2"><GraduationCap className="h-4 w-4 text-slate-400" /> {doctor.degree}</li>}
                {doctor.experience && <li className="flex gap-2"><Briefcase className="h-4 w-4 text-slate-400" /> {doctor.experience} experience</li>}
                {doctor.address?.line1 && (
                  <li className="flex gap-2">
                    <MapPin className="h-4 w-4 text-slate-400" /> {doctor.address.line1}
                    {doctor.address.line2 && `, ${doctor.address.line2}`}
                  </li>
                )}
              </ul>
              <p className="text-sm leading-relaxed text-slate-600">
                {doctor.about ||
                  `${doctor.name} is committed to comprehensive care, with a focus on early diagnosis and effective treatment.`}
              </p>
            </div>
          </div>

          <div className="card p-6">
            <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-slate-900">
              <MessageSquare className="h-5 w-5 text-brand-600" /> Patient reviews
              {doctor.reviewCount > 0 && <span className="text-sm font-normal text-slate-500">· {doctor.rating.toFixed(1)} average</span>}
            </h2>
            {reviews.length ? (
              <ul className="divide-y divide-slate-100">
                {reviews.map((r) => (
                  <li key={r._id} className="py-4 first:pt-0 last:pb-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-100 text-sm font-bold text-brand-700">
                          {r.patient[0]}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-slate-800">{r.patient}</p>
                          <Stars value={r.rating} size={13} />
                        </div>
                      </div>
                      <span className="text-xs text-slate-400">{new Date(r.createdAt).toLocaleDateString("en-IN")}</span>
                    </div>
                    {r.comment && <p className="mt-2 text-sm text-slate-600">{r.comment}</p>}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-slate-500">No reviews yet. Patients can review after their appointment is approved.</p>
            )}
          </div>
        </div>

        {/* Right: booking */}
        <aside className="card h-fit space-y-6 p-6 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <CalendarDays className="h-5 w-5 text-brand-600" /> Book a visit
            </h2>
            {doctor.fees != null && <span className="text-lg font-bold text-slate-900">₹{doctor.fees}</span>}
          </div>

          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {DATES.map((d) => (
              <button
                key={d.value}
                onClick={() => {
                  setSelectedDate(d.value);
                  setSelectedTime("");
                }}
                className={`flex min-w-[3.75rem] flex-col items-center rounded-xl border px-2 py-2.5 transition ${
                  selectedDate === d.value
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-slate-200 text-slate-600 hover:border-brand-300"
                }`}
              >
                <span className="text-xs">{d.day}</span>
                <span className="text-lg font-bold">{d.date}</span>
                <span className="text-[10px] uppercase">{d.month}</span>
              </button>
            ))}
          </div>

          {SLOT_GROUPS.map(({ label, hours }) => (
            <div key={label}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
              <div className="grid grid-cols-3 gap-2">
                {slotsFor(hours).map((t) => {
                  const taken = booked.includes(t);
                  return (
                    <button
                      key={t}
                      disabled={taken}
                      onClick={() => setSelectedTime(t)}
                      title={taken ? "Already booked" : undefined}
                      className={`rounded-lg border py-2 text-xs font-medium transition ${
                        taken
                          ? "cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through"
                          : selectedTime === t
                          ? "border-brand-600 bg-brand-600 text-white"
                          : "border-slate-200 text-slate-700 hover:border-brand-300 hover:bg-brand-50"
                      }`}
                    >
                      {pretty(t)}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}

          <div>
            <label className="label" htmlFor="symptoms">Describe your symptoms</label>
            <textarea
              id="symptoms"
              className="input"
              rows={3}
              placeholder="e.g. Headache and dizziness for 3 days"
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
            />
          </div>

          <button onClick={handleBook} disabled={loading} className="btn-primary w-full py-3 text-base">
            {loading ? "Booking…" : isLoggedIn ? "Confirm booking" : "Log in to book"}
          </button>
          <p className="text-center text-xs text-slate-400">Greyed-out slots are already booked.</p>
        </aside>
      </div>
    </div>
  );
};

export default DoctorDetails;
