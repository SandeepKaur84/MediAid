import React, { useEffect, useState } from "react";
import { Pencil, Save, X } from "lucide-react";
import api from "../api/api";
import { useToast } from "../context/ToastContext";

const FIELDS = [
  { name: "fullName", label: "Full name" },
  { name: "email", label: "Email", readOnly: true },
  { name: "age", label: "Age", type: "number" },
  { name: "gender", label: "Gender", options: ["Male", "Female", "Other"] },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "address", label: "Address", wide: true },
];

const MyProfile = () => {
  const toast = useToast();
  const [user, setUser] = useState(null);
  const [form, setForm] = useState({});
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    api.get("/users/profile").then(({ data }) => {
      setUser(data);
      setForm(data);
    }).catch(() => toast.error("Could not load your profile."));
  }, [toast]);

  const save = async () => {
    try {
      setSaving(true);
      const { fullName, age, gender, phone, address } = form;
      const { data } = await api.put("/users/update-profile", { fullName, age, gender, phone, address });
      setUser(data.user);
      setForm(data.user);
      setEditing(false);
      toast.success("Profile updated.");
    } catch {
      toast.error("Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  if (!user) return <p className="py-24 text-center text-slate-500">Loading…</p>;

  const initials = user.fullName.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();

  return (
    <div className="container-page max-w-3xl py-12">
      <div className="card overflow-hidden">
        <div className="flex flex-wrap items-center gap-5 bg-gradient-to-r from-brand-700 to-brand-500 p-6 text-white">
          <span className="grid h-20 w-20 place-items-center rounded-2xl bg-white/15 text-2xl font-bold ring-4 ring-white/20">{initials}</span>
          <div className="flex-1">
            <h1 className="text-2xl font-bold">{user.fullName}</h1>
            <p className="text-brand-100">{user.email}</p>
          </div>
          {!editing && (
            <button onClick={() => setEditing(true)} className="btn bg-white text-brand-700 hover:bg-brand-50">
              <Pencil className="h-4 w-4" /> Edit profile
            </button>
          )}
        </div>

        <div className="grid gap-5 p-6 sm:grid-cols-2">
          {FIELDS.map(({ name, label, type = "text", options, readOnly, wide }) => (
            <div key={name} className={wide ? "sm:col-span-2" : ""}>
              <label htmlFor={name} className="label">{label}</label>
              {options ? (
                <select id={name} value={form[name] || ""} disabled={!editing} onChange={(e) => setForm({ ...form, [name]: e.target.value })} className="input">
                  <option value="">Select</option>
                  {options.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <input
                  id={name}
                  type={type}
                  value={form[name] ?? ""}
                  disabled={!editing || readOnly}
                  onChange={(e) => setForm({ ...form, [name]: e.target.value })}
                  className="input"
                />
              )}
            </div>
          ))}
        </div>

        {editing && (
          <div className="flex justify-end gap-3 border-t border-slate-100 p-6">
            <button onClick={() => { setEditing(false); setForm(user); }} className="btn-outline">
              <X className="h-4 w-4" /> Cancel
            </button>
            <button onClick={save} disabled={saving} className="btn-primary">
              <Save className="h-4 w-4" /> {saving ? "Saving…" : "Save changes"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
