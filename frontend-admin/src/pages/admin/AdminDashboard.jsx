import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Users, CalendarDays, Stethoscope, LogOut, LayoutDashboard } from "lucide-react";
import api, { logout } from "../../api/api";

const SPECIALITIES = [
  "General physician",
  "Gynecologist",
  "Dermatologist",
  "Pediatricians",
  "Neurologist",
  "Gastroenterologist",
];

const TABS = [
  { key: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { key: "doctors", label: "Manage Doctors", Icon: Stethoscope },
  { key: "patients", label: "Manage Patients", Icon: Users },
  { key: "appointments", label: "Appointments", Icon: CalendarDays },
];

const EMPTY_DOCTOR = { name: "", email: "", password: "", speciality: SPECIALITIES[0], degree: "", experience: "", fees: "" };

const Table = ({ headers, rows, empty }) => (
  <div className="overflow-x-auto bg-white rounded-xl shadow">
    <table className="min-w-full border-collapse">
      <thead className="bg-blue-100">
        <tr>
          {headers.map((h) => (
            <th key={h} className="p-3 text-left">{h}</th>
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
    ])
      .then(([p, s, d, pt, a]) => {
        setAdmin(p.data);
        setStats(s.data);
        setDoctors(d.data);
        setPatients(pt.data);
        setAppointments(a.data);
      })
      .catch(() => setError("Could not load admin data. Is the backend running?"));
  }, []);

  const doctorName = (id) => doctors.find((d) => d._id === id)?.name || id;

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
      className="border rounded p-2"
    />
  );

  return (
    <div className="min-h-screen flex bg-gray-100">
      <aside className="w-64 bg-blue-700 text-white flex flex-col p-6">
        <h1 className="text-2xl font-bold mb-8 text-center">🩺 MediAid Admin</h1>
        <nav className="space-y-3">
          {TABS.map(({ key, label, Icon }) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`flex items-center gap-3 w-full p-2 rounded-md transition ${
                activeTab === key ? "bg-blue-500" : "hover:bg-blue-600"
              }`}
            >
              <Icon size={18} /> {label}
            </button>
          ))}
        </nav>

        <div className="mt-auto">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 mt-6 w-full py-2 rounded"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8 overflow-x-hidden">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-semibold text-gray-800">Welcome, {admin?.name || "Admin"}</h2>
          <span className="text-gray-600">Role: Admin</span>
        </div>

        {error && <p className="text-red-600 mb-6">{error}</p>}

        {activeTab === "dashboard" && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              ["Doctors", stats.doctors, "border-blue-600 text-blue-700"],
              ["Patients", stats.patients, "border-green-600 text-green-600"],
              ["Appointments", stats.appointments, "border-purple-600 text-purple-600"],
            ].map(([label, value, color]) => (
              <div key={label} className={`bg-white p-6 rounded-xl shadow text-center border-t-4 ${color}`}>
                <h3 className="text-xl font-semibold text-gray-800">{label}</h3>
                <p className="text-4xl font-bold">{value}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "doctors" && (
          <section className="space-y-6">
            <form onSubmit={handleAddDoctor} className="bg-white p-6 rounded-xl shadow grid grid-cols-1 md:grid-cols-4 gap-3">
              <h3 className="md:col-span-4 text-xl font-semibold">Add Doctor</h3>
              {field("name", "Full name (e.g. Dr. A. Kumar)")}
              {field("email", "Login email", "email")}
              {field("password", "Login password", "password")}
              <select
                value={newDoctor.speciality}
                onChange={(e) => setNewDoctor({ ...newDoctor, speciality: e.target.value })}
                className="border rounded p-2"
              >
                {SPECIALITIES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              {field("degree", "Degree (e.g. MBBS)")}
              {field("experience", "Experience (e.g. 5 Years)")}
              {field("fees", "Fees (₹)", "number")}
              <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white rounded p-2 font-medium">
                Add Doctor
              </button>
            </form>

            <Table
              headers={["Name", "Speciality", "Email", "Actions"]}
              empty="No doctors yet."
              rows={doctors.map((doc) => (
                <tr key={doc._id} className="border-b hover:bg-gray-50">
                  <td className="p-3">{doc.name}</td>
                  <td className="p-3">{doc.speciality}</td>
                  <td className="p-3">{doc.email}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleRemoveDoctor(doc)}
                      className="px-3 py-1 bg-red-500 hover:bg-red-600 text-white rounded"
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
              <tr key={p._id} className="border-b hover:bg-gray-50">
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
            headers={["Patient", "Doctor", "Date", "Time", "Status"]}
            empty="No appointments yet."
            rows={appointments.map((a) => (
              <tr key={a._id} className="border-b hover:bg-gray-50">
                <td className="p-3">{a.userId?.fullName || "Deleted patient"}</td>
                <td className="p-3">{doctorName(a.doctorId)}</td>
                <td className="p-3">{a.date}</td>
                <td className="p-3">{a.time}</td>
                <td className="p-3 capitalize">{a.status}</td>
              </tr>
            ))}
          />
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
