import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Clock, Ticket, Users, Star, RefreshCw } from "lucide-react";
import api from "../api/api";
import useDoctors, { invalidateDoctors } from "../hooks/useDoctors";
import { useToast } from "../context/ToastContext";
import Stars from "../components/Stars";

const STATUS = {
  pending: { label: "Awaiting approval", cls: "bg-amber-50 text-amber-700" },
  approved: { label: "Confirmed", cls: "bg-emerald-50 text-emerald-700" },
  completed: { label: "Completed", cls: "bg-brand-50 text-brand-700" },
  cancelled: { label: "Cancelled", cls: "bg-slate-100 text-slate-500" },
};

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const formatDate = (s) =>
  new Date(`${s}T00:00`).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });

const ReviewForm = ({ appointment, onDone }) => {
  const toast = useToast();
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [saving, setSaving] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (!rating) return toast.error("Please choose a star rating.");
    try {
      setSaving(true);
      await api.post("/reviews", { appointmentId: appointment._id, rating, comment });
      invalidateDoctors();
      toast.success("Thanks for your review!");
      onDone();
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not save review");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="mt-4 space-y-3 rounded-xl bg-slate-50 p-4">
      <p className="flex items-center gap-2 text-sm font-semibold text-slate-800">
        <Star className="h-4 w-4 text-amber-500" /> Rate your visit
      </p>
      <Stars value={rating} onChange={setRating} size={24} />
      <textarea
        rows={2}
        maxLength={500}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Share your experience (optional)"
        className="input"
      />
      <button disabled={saving} className="btn-primary w-full">{saving ? "Saving…" : "Submit review"}</button>
    </form>
  );
};

const MyAppointments = () => {
  const toast = useToast();
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tab, setTab] = useState("upcoming");
  const { doctors } = useDoctors();
  const doctorById = useMemo(() => new Map(doctors.map((d) => [d._id, d])), [doctors]);

  const load = useCallback(() => {
    setError("");
    return api
      .get("/appointments/my")
      .then(({ data }) => setAppointments(data))
      .catch(() => setError("Could not load your appointments."))
      .finally(() => setLoading(false));
  }, []);

  // Refresh queue positions every 30s while the page is open.
  useEffect(() => {
    load();
    const t = setInterval(load, 30000);
    return () => clearInterval(t);
  }, [load]);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this appointment?")) return;
    try {
      const { data } = await api.patch(`/appointments/cancel/${id}`);
      setAppointments((prev) => prev.map((a) => (a._id === id ? data.appointment : a)));
      toast.success("Appointment cancelled.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel appointment");
    }
  };

  const markReviewed = (id) => setAppointments((prev) => prev.map((a) => (a._id === id ? { ...a, reviewed: true } : a)));

  const t = today();
  const groups = {
    // Soonest first, so today's queue token is at the top.
    upcoming: appointments
      .filter((a) => ["pending", "approved"].includes(a.status) && a.date >= t)
      .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time, undefined, { numeric: true })),
    past: appointments.filter((a) => a.status === "completed" || (a.status !== "cancelled" && a.date < t)),
    cancelled: appointments.filter((a) => a.status === "cancelled"),
  };
  const list = groups[tab];

  return (
    <div className="container-page max-w-5xl py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h1 className="section-title mt-2">My appointments</h1>
        </div>
        <button onClick={load} className="btn-outline">
          <RefreshCw className="h-4 w-4" /> Refresh queue
        </button>
      </div>

      <div className="mb-6 inline-flex rounded-xl bg-slate-100 p-1">
        {Object.keys(groups).map((k) => (
          <button
            key={k}
            onClick={() => setTab(k)}
            className={`rounded-lg px-4 py-2 text-sm font-semibold capitalize transition ${
              tab === k ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {k} <span className="ml-1 text-xs text-slate-400">{groups[k].length}</span>
          </button>
        ))}
      </div>

      {loading ? (
        <p className="py-16 text-center text-slate-500 animate-pulse">Loading appointments…</p>
      ) : error ? (
        <p className="py-16 text-center text-red-600">{error}</p>
      ) : !list.length ? (
        <div className="card py-16 text-center">
          <CalendarDays className="mx-auto mb-3 h-10 w-10 text-slate-300" />
          <p className="font-semibold text-slate-700">No {tab} appointments</p>
          <Link to="/doctors" className="btn-primary mt-5">Book an appointment</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((apt) => {
            const doctor = doctorById.get(apt.doctorId);
            const status = STATUS[apt.status];
            const showQueue = apt.status === "approved" && apt.token && apt.date >= t;
            // Only after the visit: marked done by the doctor, or a confirmed visit whose date has passed.
            const canReview = !apt.reviewed && (apt.status === "completed" || (apt.status === "approved" && apt.date < t));

            return (
              <div key={apt._id} className="card p-5 animate-fade-up">
                <div className="flex flex-col gap-5 sm:flex-row">
                  <img
                    src={doctor?.image}
                    alt=""
                    className="h-20 w-20 shrink-0 rounded-2xl bg-brand-50 object-cover object-top"
                  />
                  <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="font-bold text-slate-900">{doctor?.name || "Doctor unavailable"}</h2>
                      <span className={`badge normal-case ${status.cls}`}>{status.label}</span>
                    </div>
                    {doctor && <p className="text-sm text-brand-700">{doctor.speciality}</p>}
                    <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-600">
                      <span className="flex items-center gap-1.5"><CalendarDays className="h-4 w-4 text-slate-400" /> {formatDate(apt.date)}</span>
                      <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-slate-400" /> {apt.time}</span>
                    </div>
                    {apt.symptoms && <p className="text-sm text-slate-500">“{apt.symptoms}”</p>}
                  </div>

                  {showQueue && (
                    <div className="flex shrink-0 gap-3 rounded-2xl bg-brand-600 p-4 text-white sm:w-56 sm:flex-col">
                      <div className="flex items-center gap-2">
                        <Ticket className="h-5 w-5 text-brand-200" />
                        <span className="text-xs uppercase tracking-wide text-brand-100">Token</span>
                        <span className="ml-auto text-3xl font-extrabold">#{String(apt.token).padStart(2, "0")}</span>
                      </div>
                      <div className="space-y-1 text-sm text-brand-50">
                        <p className="flex items-center gap-2"><Users className="h-4 w-4" /> {apt.patientsAhead} ahead of you</p>
                        <p className="flex items-center gap-2">
                          <Clock className="h-4 w-4" /> {apt.estimatedWait ? `~${apt.estimatedWait} min wait` : "You're next!"}
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {apt.status === "pending" && (
                  <p className="mt-4 rounded-xl bg-amber-50 px-4 py-2.5 text-sm text-amber-800">
                    You&apos;ll receive a queue token as soon as the doctor confirms this appointment.
                  </p>
                )}

                {["pending", "approved"].includes(apt.status) && (
                  <div className="mt-4 flex justify-end">
                    <button onClick={() => handleCancel(apt._id)} className="btn-danger px-4 py-2">Cancel appointment</button>
                  </div>
                )}

                {canReview && <ReviewForm appointment={apt} onDone={() => markReviewed(apt._id)} />}
                {apt.reviewed && (
                  <p className="mt-3 flex items-center gap-1.5 text-sm text-emerald-700">
                    <Star className="h-4 w-4 fill-emerald-500 text-emerald-500" /> You reviewed this visit
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyAppointments;
