// Creates demo accounts for local development: `npm run seed`.
// Safe to run more than once: existing accounts (by email) are left unchanged.
// The demo logins are listed in README.md under "Demo accounts".
import "dotenv/config";
import mongoose from "mongoose";
import Admin from "./models/Admin.js";
import Doctor from "./models/Doctor.js";
import User from "./models/User.js";

export const DEMO_ACCOUNTS = {
  admin: { name: "MediAid Admin", email: "admin@mediaid.test", password: "Admin@123" },
  doctors: [
    {
      name: "Dr. Ishita Rao",
      gender: "female",
      speciality: "Neurologist",
      degree: "MBBS, MD, DM (Neurology)",
      experience: "11 Years",
      fees: 1200,
      about: "Neurologist focused on migraine, epilepsy and nerve disorders.",
      address: { line1: "City Neuro Clinic", line2: "Model Town, Ludhiana" },
      email: "doctor@mediaid.test",
      password: "Doctor@123",
    },
    {
      name: "Dr. Kabir Sethi",
      gender: "male",
      speciality: "General physician",
      degree: "MBBS, MD (General Medicine)",
      experience: "8 Years",
      fees: 600,
      about: "Family physician for fevers, infections, BP and diabetes care.",
      address: { line1: "Care Plus Clinic", line2: "Phagwara, Punjab" },
      email: "doctor2@mediaid.test",
      password: "Doctor@123",
    },
  ],
  patient: {
    fullName: "Demo Patient",
    email: "patient@mediaid.test",
    password: "Patient@123",
    age: 28,
    gender: "Female",
    phone: "98765 00000",
    address: "Phagwara, Punjab",
  },
};

const ensure = async (Model, data, label) => {
  if (await Model.exists({ email: data.email })) {
    console.log(`• ${label} already exists: ${data.email}`);
    return;
  }
  await Model.create(data); // passwords are hashed by the model
  console.log(`✓ Created ${label}: ${data.email}`);
};

await mongoose.connect(process.env.MONGO_URI);
await ensure(Admin, DEMO_ACCOUNTS.admin, "admin");
for (const d of DEMO_ACCOUNTS.doctors) await ensure(Doctor, d, "doctor");
await ensure(User, DEMO_ACCOUNTS.patient, "patient");
await mongoose.disconnect();
console.log("Done. See README.md → Demo accounts for the logins.");
