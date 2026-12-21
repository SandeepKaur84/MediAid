import React, { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import api from "../api/api";
import { useToast } from "../context/ToastContext";

const INFO = [
  { Icon: MapPin, title: "Visit us", text: "GNA University, Phagwara, Punjab" },
  { Icon: Phone, title: "Call us", text: "+91 98765 43210" },
  { Icon: Mail, title: "Email us", text: "support@mediaid.com" },
];

const Contact = () => {
  const toast = useToast();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);

  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await api.post("/contact/send", form);
      toast.success("Message sent! We'll get back to you soon.");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-page py-16">
      <div className="mx-auto mb-12 max-w-2xl text-center">
        <p className="eyebrow">Contact</p>
        <h1 className="section-title mt-2">We&apos;re here to help</h1>
        <p className="mt-3 text-slate-600">Questions about an appointment or the platform? Send us a message.</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-4">
          {INFO.map(({ Icon, title, text }) => (
            <div key={title} className="card flex items-center gap-4 p-5">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><Icon className="h-5 w-5" /></span>
              <div>
                <p className="text-sm font-semibold text-slate-900">{title}</p>
                <p className="text-sm text-slate-600">{text}</p>
              </div>
            </div>
          ))}
          <div className="rounded-2xl border border-red-100 bg-red-50 p-5 text-sm text-red-800">
            <strong>Medical emergency?</strong> Don&apos;t wait for a reply — call <a href="tel:112" className="font-bold underline">112</a>.
          </div>
        </div>

        <form onSubmit={handleSubmit} className="card space-y-5 p-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="label">Name</label>
              <input id="name" name="name" value={form.name} onChange={set} required className="input" />
            </div>
            <div>
              <label htmlFor="email" className="label">Email</label>
              <input id="email" name="email" type="email" value={form.email} onChange={set} required className="input" />
            </div>
          </div>
          <div>
            <label htmlFor="message" className="label">Message</label>
            <textarea id="message" name="message" rows={6} maxLength={2000} value={form.message} onChange={set} required className="input" />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3">
            <Send className="h-4 w-4" /> {loading ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
