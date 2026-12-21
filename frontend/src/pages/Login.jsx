import React, { useState, useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Sparkles, Ticket, Star } from "lucide-react";
import api from "../api/api";
import { AuthContext } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import Logo from "../components/Logo";
import { ADMIN_URL } from "../config";

const EMPTY = { fullName: "", email: "", password: "", age: "", gender: "", phone: "", address: "" };

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const navigate = useNavigate();
  const location = useLocation();
  const toast = useToast();
  const { login } = useContext(AuthContext);
  const redirectTo = location.state?.from || "/";

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const { data } = isLogin
        ? await api.post("/users/login", { email: form.email, password: form.password })
        : await api.post("/users/register", form);
      login(data.token);
      toast.success(isLogin ? `Welcome back, ${data.fullName.split(" ")[0]}!` : "Account created — welcome to MediAid!");
      navigate(redirectTo, { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  const input = (name, placeholder, type = "text", extra = {}) => (
    <div>
      <label htmlFor={name} className="label">{placeholder}</label>
      <input id={name} name={name} type={type} value={form[name]} onChange={set} required className="input" {...extra} />
    </div>
  );

  return (
    <div className="container-page grid min-h-[calc(100vh-4rem)] items-center gap-10 py-12 lg:grid-cols-2">
      <div className="hidden space-y-6 lg:block">
        <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900">
          Your health journey,<br /><span className="text-brand-600">simplified.</span>
        </h1>
        <ul className="space-y-4">
          {[
            [Sparkles, "Get matched to the right specialist with the symptom checker"],
            [Ticket, "Receive a queue token and live wait time"],
            [Star, "Rate doctors after your visit"],
          ].map(([Icon, text]) => (
            <li key={text} className="flex items-center gap-3 text-slate-700">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon className="h-5 w-5" /></span>
              {text}
            </li>
          ))}
        </ul>
      </div>

      <div className="card mx-auto w-full max-w-md p-8">
        <div className="mb-6 flex justify-center lg:hidden"><Logo /></div>
        <h2 className="text-2xl font-bold text-slate-900">{isLogin ? "Welcome back" : "Create your account"}</h2>
        <p className="mt-1 text-sm text-slate-500">
          {isLogin ? "Log in to book and manage appointments." : "It takes less than a minute."}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {!isLogin && (
            <>
              {input("fullName", "Full name")}
              <div className="grid grid-cols-2 gap-3">
                {input("age", "Age", "number", { min: 0, max: 120 })}
                <div>
                  <label htmlFor="gender" className="label">Gender</label>
                  <select id="gender" name="gender" value={form.gender} onChange={set} required className="input">
                    <option value="">Select</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>
              {input("phone", "Phone number", "tel")}
              {input("address", "Address")}
            </>
          )}
          {input("email", "Email", "email", { autoComplete: "email", placeholder: isLogin ? "patient@mediaid.test" : "" })}
          {input("password", "Password", "password", {
            minLength: 6,
            autoComplete: isLogin ? "current-password" : "new-password",
            placeholder: isLogin ? "Patient@123" : "",
          })}

          <button type="submit" disabled={submitting} className="btn-primary w-full py-3">
            {submitting ? "Please wait…" : isLogin ? "Log in" : "Create account"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-slate-600">
          {isLogin ? "New to MediAid?" : "Already have an account?"}{" "}
          <button type="button" onClick={() => setIsLogin(!isLogin)} className="font-semibold text-brand-600 hover:underline">
            {isLogin ? "Create an account" : "Log in"}
          </button>
        </p>
        <p className="mt-3 text-center text-xs text-slate-400">
          Are you a doctor?{" "}
          <a href={ADMIN_URL} target="_blank" rel="noreferrer" className="underline">
            Doctor login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
