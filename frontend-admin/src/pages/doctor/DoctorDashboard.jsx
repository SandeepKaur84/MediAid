import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Ticket, Users, Inbox, Star, Check, X, CheckCheck, RefreshCw } from "lucide-react";
import api, { logout } from "../../api/api";

const STATUS = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  completed: "bg-brand-50 text-brand-700",
  cancelled: "bg-slate-100 text-slate-500",
};

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

const timeValue = (t) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

function DoctorDashboard() {
  const [doctor, setDoctor] = useState(null);
  const [appointments, setAppointments] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [tab, setTab] = useState("queue");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const load = useCallback(async () => {
    try {
      const { data } = await api.get("/doctors/profile");
      setDoctor(data.doctor);
      setAppointments(data.appointments);
      const r = await api.get(`/reviews/doctor/${data.doctor._id}`);
      setReviews(r.data);
    } catch {
      setError("Could not load your dashboard.");
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const updateStatus = async (id, status) => {
    try {
      const { data } = await api.put(`/doctors/appointment/${id}/status`, { status });
      setAppointments((prev) => prev.map((a) => (a._id === id ? { ...a, status: data.status, token: data.token } : a)));
    } catch (err) {
      alert(err.response?.data?.message || "Could not update appointment");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const t = today();
  const queue = useMemo(
    () => appointments.filter((a) => a.date === t && a.status === "approved").sort((a, b) => a.token - b.token),
    [appointments, t]
  );
  const requests = useMemo(
    () => appointments.filter((a) => a.status === "pending").sort((a, b) => a.date.localeCompare(b.date) || timeValue(a.time) - timeValue(b.time)),
    [appointments]
  );
  const all = useMemo(
    () => [...appointments].sort((a, b) => b.date.localeCompare(a.date) || timeValue(b.time) - timeValue(a.time)),
    [appointments]
  );
  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;
  const nowServing = queue[0];

  const lists = { queue, requests, all };
  const list = lists[tab];

  const Actions = ({ a }) => (
    <div className="flex flex-wrap justify-end gap-2">
      {a.status === "pending" && (
        <>
          <button onClick={() => updateStatus(a._id, "approved")} className="btn-primary px-3 py-1.5 text-xs">
            <Check className="h-3.5 w-3.5" /> Approve
          </button>
          <button onClick={() => updateStatus(a._id, "cancelled")} className="btn-danger px-3 py-1.5 text-xs">
            <X className="h-3.5 w-3.5" /> Decline
          </button>
        </>
      )}
      {a.status === "approved" && (
        <>
          <button onClick={() => updateStatus(a._id, "completed")} className="btn-primary px-3 py-1.5 text-xs">
            <CheckCheck className="h-3.5 w-3.5" /> Mark done
          </button>
          <button onClick={() => updateStatus(a._id, "cancelled")} className="btn-danger px-3 py-1.5 text-xs">
            Cancel
          </button>
        </>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-100 bg-white">
        <div className="container-page flex h-16 items-center justify-between">
          <p className="text-lg font-extrabold text-slate-900">
            Medi<span className="text-brand-600">Aid</span> <span className="ml-2 text-sm font-medium text-slate-400">Doctor</span>
          </p>
          <div className="flex gap-2">
            <button onClick={load} className="btn-ghost" aria-label="Refresh"><RefreshCw className="h-4 w-4" /></button>
            <button onClick={handleLogout} className="btn-outline"><LogOut className="h-4 w-4" /> Logout</button>
          </div>
        </div>
      </header>

      <main className="container-page space-y-8 py-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Good day, {doctor?.name || "Doctor"}</h1>
          <p className="text-slate-500">{doctor?.speciality}</p>
        </div>

        {error && <p className="text-red-600">{error}</p>}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="card bg-brand-600 p-5 text-white">
            <p className="flex items-center gap-2 text-sm text-brand-100"><Ticket className="h-4 w-4" /> Now serving</p>
            <p className="mt-2 text-3xl font-extrabold">{nowServing ? `#${String(nowServing.token).padStart(2, "0")}` : "—"}</p>
            <p className="mt-1 truncate text-sm text-brand-100">{nowServing?.userId?.fullName || "Queue is empty"}</p>
          </div>
          {[
            [Users, "Waiting today", queue.length],
            [Inbox, "New requests", requests.length],
            [Star, "Rating", reviews.length ? `${avg.toFixed(1)} (${reviews.length})` : "No reviews"],
          ].map(([Icon, label, value]) => (
            <div key={label} className="card p-5">
              <p className="flex items-center gap-2 text-sm text-slate-500"><Icon className="h-4 w-4 text-brand-600" /> {label}</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
            </div>
          ))}
        </div>

        <div>
          <div className="mb-4 inline-flex rounded-xl bg-slate-100 p-1">
            {[
              ["queue", "Today's queue"],
              ["requests", "Requests"],
              ["all", "All appointments"],
            ].map(([k, label]) => (
              <button
                key={k}
                onClick={() => setTab(k)}
                className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${tab === k ? "bg-white text-slate-900 shadow-sm" : "text-slate-500"}`}
              >
                {label} <span className="ml-1 text-xs text-slate-400">{lists[k].length}</span>
              </button>
            ))}
          </div>

          {list.length ? (
            <div className="card divide-y divide-slate-100">
              {list.map((a) => (
                <div key={a._id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-sm font-bold text-brand-700">
                    {a.token ? `#${a.token}` : "—"}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-semibold text-slate-900">{a.userId?.fullName || "Deleted patient"}</p>
                      <span className={`badge ${STATUS[a.status]}`}>{a.status}</span>
                    </div>
                    <p className="text-sm text-slate-500">
                      {a.date} · {a.time}
                      {a.userId?.phone && ` · ${a.userId.phone}`}
                    </p>
                    <p className="truncate text-sm text-slate-600">“{a.symptoms}”</p>
                  </div>
                  <Actions a={a} />
                </div>
              ))}
            </div>
          ) : (
            <div className="card py-14 text-center text-slate-500">
              {tab === "queue" ? "No confirmed patients for today." : tab === "requests" ? "No pending requests." : "No appointments yet."}
            </div>
          )}
        </div>

        {reviews.length > 0 && (
          <div className="card p-6">
            <h2 className="mb-4 font-bold text-slate-900">Recent reviews</h2>
            <ul className="grid gap-4 md:grid-cols-2">
              {reviews.slice(0, 6).map((r) => (
                <li key={r._id} className="rounded-xl bg-slate-50 p-4">
                  <p className="flex items-center gap-1 text-sm font-semibold text-slate-800">
                    {r.patient} · <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {r.rating}
                  </p>
                  {r.comment && <p className="mt-1 text-sm text-slate-600">{r.comment}</p>}
                </li>
              ))}
            </ul>
          </div>
        )}
      </main>
    </div>
  );
}

export default DoctorDashboard;
