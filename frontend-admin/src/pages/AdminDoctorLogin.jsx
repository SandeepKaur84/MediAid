import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ShieldCheck, Stethoscope } from "lucide-react";
import api from "../api/api";

const ROLES = [
  { key: "admin", label: "Admin", Icon: ShieldCheck },
  { key: "doctor", label: "Doctor", Icon: Stethoscope },
];

function AdminDoctorLogin() {
  const [role, setRole] = useState("doctor");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post(`/auth/${role}/login`, { email, password });
      localStorage.setItem("token", data.token);
      localStorage.setItem("role", data.role);
      navigate(data.role === "admin" ? "/admin/dashboard" : "/doctor/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen place-items-center bg-gradient-to-br from-brand-50 via-white to-slate-100 p-4">
      <div className="card w-full max-w-md p-8">
        <div className="mb-6 flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600">
            <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white"><path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5z" /></svg>
          </span>
          <div>
            <p className="text-lg font-extrabold text-slate-900">Medi<span className="text-brand-600">Aid</span></p>
            <p className="text-xs text-slate-500">Staff panel</p>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-100 p-1">
          {ROLES.map(({ key, label, Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setRole(key)}
              className={`flex items-center justify-center gap-2 rounded-lg py-2 text-sm font-semibold transition ${
                role === key ? "bg-white text-brand-700 shadow-sm" : "text-slate-500"
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
            </button>
          ))}
        </div>

        <h1 className="text-2xl font-bold text-slate-900">{role === "admin" ? "Admin login" : "Doctor login"}</h1>
        <p className="mt-1 text-sm text-slate-500">
          {role === "admin" ? "Manage doctors, patients and appointments." : "See your queue and manage appointments."}
        </p>

        <form onSubmit={handleLogin} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="label">Email</label>
            <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="input" placeholder={role === "admin" ? "admin@mediaid.test" : "doctor@mediaid.test"} />
          </div>
          <div>
            <label htmlFor="password" className="label">Password</label>
            <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="input" placeholder={role === "admin" ? "Admin@123" : "Doctor@123"} />
          </div>
          {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
          <button type="submit" disabled={loading} className="btn-primary w-full py-3">
            {loading ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminDoctorLogin;
