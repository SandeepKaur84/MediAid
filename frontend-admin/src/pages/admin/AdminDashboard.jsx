import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, CalendarDays, Stethoscope, LogOut, LayoutDashboard, Check, X, CheckCheck, Mail, Trash2 } from "lucide-react";
import api, { logout } from "../../api/api";

const SPECIALITIES = [
  "General physician",
  "Gynecologist",
  "Dermatologist",
  "Pediatricians",
  "Neurologist",
  "Gastroenterologist",
];

const STATUS_CLS = {
  pending: "bg-amber-50 text-amber-700",
  approved: "bg-emerald-50 text-emerald-700",
  completed: "bg-brand-50 text-brand-700",
  cancelled: "bg-slate-100 text-slate-500",
};

// Built-in demo doctors on the patient site (no login of their own).
// Bookings with them are approved by the admin from the Appointments tab.
const DEMO_DOCTORS = {
  doc1: "Dr. Ananya Sharma", doc2: "Dr. Neha Gupta", doc3: "Dr. Priya Kapoor", doc4: "Dr. Arjun Verma",
  doc5: "Dr. Vikram Singh", doc6: "Dr. Meera Iyer", doc7: "Dr. Rohit Malhotra", doc8: "Dr. Sneha Nair",
  doc9: "Dr. Kavita Joshi", doc10: "Dr. Aditya Khanna", doc11: "Dr. Nidhi Arora", doc12: "Dr. Karan Batra",
  doc13: "Dr. Rajesh Mehta", doc14: "Dr. Pooja Sethi", doc15: "Dr. Rhea Malhotra",
};

const TABS = [
  { key: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { key: "doctors", label: "Manage Doctors", Icon: Stethoscope },
  { key: "patients", label: "Manage Patients", Icon: Users },
  { key: "appointments", label: "Appointments", Icon: CalendarDays },
  { key: "messages", label: "Messages", Icon: Mail },
];

const EMPTY_DOCTOR = { name: "", email: "", password: "", speciality: SPECIALITIES[0], gender: "", degree: "", experience: "", fees: "" };

const Table = ({ headers, rows, empty }) => (
  <div className="card overflow-x-auto">
    <table className="min-w-full border-collapse">
      <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
        <tr>
          {headers.map((h) => (
            <th key={h} className="p-3 text-left font-semibold">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length ? rows : (
          <tr>
            <td className="p-3 text-gray-500" colSpan={headers.length}>{empty}</td>
          </tr>
        )}
      </tbody>
    </table>
  </div>
);

function AdminDashboard() {
  const [admin, setAdmin] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [stats, setStats] = useState({ doctors: 0, patients: 0, appointments: 0 });
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [newDoctor, setNewDoctor] = useState(EMPTY_DOCTOR);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      api.get("/admin/profile"),
      api.get("/admin/stats"),
      api.get("/admin/doctors"),
      api.get("/admin/patients"),
      api.get("/admin/appointments"),
      api.get("/admin/messages"),
    ])
      .then(([p, s, d, pt, a, m]) => {
        setAdmin(p.data);
        setStats(s.data);
        setDoctors(d.data);
        setPatients(pt.data);
        setAppointments(a.data);
        setMessages(m.data);
      })
      .catch(() => setError("Could not load admin data. Is the backend running?"));
  }, []);

  const doctorName = (id) => doctors.find((d) => d._id === id)?.name || DEMO_DOCTORS[id] || id;
  const pendingCount = appointments.filter((a) => a.status === "pending").length;
  const unreadCount = messages.filter((m) => !m.read).length;
  const badges = { appointments: pendingCount, messages: unreadCount };

  const markRead = async (id) => {
    try {
      await api.patch(`/admin/messages/${id}/read`);
      setMessages((prev) => prev.map((m) => (m._id === id ? { ...m, read: true } : m)));
    } catch (err) {
      alert(err.response?.data?.message || "Could not update message");
    }
  };

  const removeMessage = async (id) => {
    if (!window.confirm("Delete this message?")) return;
    try {
      await api.delete(`/admin/messages/${id}`);
      setMessages((prev) => prev.filter((m) => m._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Could not delete message");
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const { data } = await api.put(`/admin/appointments/${id}/status`, { status });
      setAppointments((prev) => prev.map((a) => (a._id === id ? { ...a, status: data.status, token: data.token } : a)));
    } catch (err) {
      alert(err.response?.data?.message || "Could not update appointment");
    }
  };

  const actions = (a) => {
    const btn = (status, label, Icon, cls) => (
      <button onClick={() => updateStatus(a._id, status)} className={`${cls} px-3 py-1.5 text-xs`}>
        <Icon className="h-3.5 w-3.5" /> {label}
      </button>
    );
    if (a.status === "pending")
      return <div className="flex gap-2">{btn("approved", "Approve", Check, "btn-primary")}{btn("cancelled", "Decline", X, "btn-outline")}</div>;
    if (a.status === "approved")
      return <div className="flex gap-2">{btn("completed", "Mark done", CheckCheck, "btn-primary")}{btn("cancelled", "Cancel", X, "btn-outline")}</div>;
    return <span className="text-xs text-slate-400">—</span>;
  };

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const handleAddDoctor = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post("/doctors", { ...newDoctor, fees: Number(newDoctor.fees) || undefined });
      setDoctors((prev) => [data, ...prev]);
      setStats((s) => ({ ...s, doctors: s.doctors + 1 }));
      setNewDoctor(EMPTY_DOCTOR);
    } catch (err) {
      alert(err.response?.data?.message || "Could not add doctor");
    }
  };

  const handleRemoveDoctor = async (doc) => {
    if (!window.confirm(`Remove ${doc.name}? Their appointments will also be deleted.`)) return;
    try {
      await api.delete(`/doctors/${doc._id}`);
      setDoctors((prev) => prev.filter((d) => d._id !== doc._id));
      setStats((s) => ({ ...s, doctors: s.doctors - 1 }));
    } catch (err) {
      alert(err.response?.data?.message || "Could not remove doctor");
    }
  };

  const field = (name, placeholder, type = "text") => (
    <input
      type={type}
      placeholder={placeholder}
      value={newDoctor[name]}
      onChange={(e) => setNewDoctor({ ...newDoctor, [name]: e.target.value })}
      required={["name", "email", "password"].includes(name)}
      minLength={name === "password" ? 6 : undefined}
      className="input"
    />
  );

  return (
    <div className="min-h-screen flex bg-slate-50">
      <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col p-6">
        <h1 className="text-2xl font-extrabold mb-8 text-white">Medi<span className="text-brand-400">Aid</span> <span className="text-sm font-medium text-slate-500">Admin</span></h1>
        <nav className="space-y-3">
          {TABS.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-3 w-full p-2 rounded-md transition ${
                activeTab === key ? "bg-brand-600 text-white" : "hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon size={18} /> {label}
              {badges[key] > 0 && (
                <span className="ml-auto rounded-full bg-amber-400 px-2 text-xs font-bold text-slate-900">{badges[key]}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="mt-auto">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 bg-slate-800 hover:bg-red-600 hover:text-white mt-6 w-full py-2 rounded-xl"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-x-hidden">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-slate-900">Welcome, {admin?.name || "Admin"}</h2>
          <span className="text-gray-600">Role: Admin</span>
        </div>

        {error && <p className="text-red-600 mb-6">{error}</p>}

        {activeTab === "dashboard" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              ["Doctors", stats.doctors, "border-brand-600 text-brand-700"],
              ["Patients", stats.patients, "border-green-600 text-green-600"],
              ["Appointments", stats.appointments, "border-purple-600 text-purple-600"],
            ].map(([label, value, color]) => (
              <div key={label} className={`card p-6 border-t-4 ${color}`}>
                <h3 className="text-xl font-semibold text-gray-800">{label}</h3>
                <p className="text-4xl font-bold">{value}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "doctors" && (
          <section className="space-y-6">
            <form onSubmit={handleAddDoctor} className="card p-6 grid grid-cols-1 md:grid-cols-4 gap-3">
              <h3 className="md:col-span-4 text-xl font-semibold">Add Doctor</h3>
              {field("name", "Full name (e.g. Dr. A. Kumar)")}
              {field("email", "Login email", "email")}
              {field("password", "Login password", "password")}
              <select
                value={newDoctor.speciality}
                onChange={(e) => setNewDoctor({ ...newDoctor, speciality: e.target.value })}
                className="input"
              >
                {SPECIALITIES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <select
                value={newDoctor.gender}
                onChange={(e) => setNewDoctor({ ...newDoctor, gender: e.target.value })}
                className="input"
                aria-label="Gender (for avatar)"
              >
                <option value="">Gender (for avatar)</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
              {field("degree", "Degree (e.g. MBBS)")}
              {field("experience", "Experience (e.g. 5 Years)")}
              {field("fees", "Fees (₹)", "number")}
              <button type="submit" className="btn-primary">
                Add Doctor
              </button>
            </form>

            <Table
              headers={["Name", "Speciality", "Email", "Actions"]}
              empty="No doctors yet."
              rows={doctors.map((doc) => (
                <tr key={doc._id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="p-3">{doc.name}</td>
                  <td className="p-3">{doc.speciality}</td>
                  <td className="p-3">{doc.email}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleRemoveDoctor(doc)}
                      className="btn-danger px-3 py-1.5 text-xs"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            />
          </section>
        )}

        {activeTab === "patients" && (
          <Table
            headers={["Name", "Email", "Phone", "Age", "Gender"]}
            empty="No patients yet."
            rows={patients.map((p) => (
              <tr key={p._id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="p-3">{p.fullName}</td>
                <td className="p-3">{p.email}</td>
                <td className="p-3">{p.phone}</td>
                <td className="p-3">{p.age}</td>
                <td className="p-3">{p.gender}</td>
              </tr>
            ))}
          />
        )}

        {activeTab === "appointments" && (
          <Table
            headers={["Patient", "Doctor", "Date", "Time", "Token", "Status", "Actions"]}
            empty="No appointments yet."
            rows={appointments.map((a) => (
              <tr key={a._id} className="border-t border-slate-100 hover:bg-slate-50">
                <td className="p-3">{a.userId?.fullName || "Deleted patient"}</td>
                <td className="p-3">{doctorName(a.doctorId)}</td>
                <td className="p-3">{a.date}</td>
                <td className="p-3">{a.time}</td>
                <td className="p-3">{a.token ? `#${String(a.token).padStart(2, "0")}` : "—"}</td>
                <td className="p-3"><span className={`badge ${STATUS_CLS[a.status]}`}>{a.status}</span></td>
                <td className="p-3">{actions(a)}</td>
              </tr>
            ))}
          />
        )}
        {activeTab === "messages" && (
          <section className="space-y-4">
            {messages.length === 0 && <div className="card p-6 text-gray-500">No messages yet.</div>}
            {messages.map((m) => (
              <article key={m._id} className={`card p-5 ${m.read ? "" : "border-l-4 border-l-amber-400"}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {m.name} {!m.read && <span className="badge ml-2 bg-amber-50 text-amber-700">new</span>}
                    </p>
                    <a href={`mailto:${m.email}`} className="text-sm text-brand-600 hover:underline">{m.email}</a>
                  </div>
                  <span className="text-xs text-slate-400">{new Date(m.createdAt).toLocaleString()}</span>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-slate-700">{m.message}</p>
                <div className="mt-4 flex gap-2">
                  <a href={`mailto:${m.email}?subject=${encodeURIComponent("Re: your message to MediAid")}`} className="btn-primary px-3 py-1.5 text-xs">
                    <Mail className="h-3.5 w-3.5" /> Reply
                  </a>
                  {!m.read && (
                    <button onClick={() => markRead(m._id)} className="btn-outline px-3 py-1.5 text-xs">
                      <Check className="h-3.5 w-3.5" /> Mark read
                    </button>
                  )}
                  <button onClick={() => removeMessage(m._id)} className="btn-danger px-3 py-1.5 text-xs">
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
