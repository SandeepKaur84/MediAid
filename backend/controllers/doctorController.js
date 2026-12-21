import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";

const EDITABLE = ["name", "speciality", "gender", "degree", "experience", "about", "fees", "address", "email", "password"];
const pick = (body) =>
  Object.fromEntries(EDITABLE.filter((k) => body[k] !== undefined && body[k] !== "").map((k) => [k, body[k]]));

// ----- Public -----
export const getAllDoctors = async (req, res) => {
  try {
    const filter = req.query.speciality
      ? { speciality: new RegExp(`^${req.query.speciality.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") }
      : {};
    res.json(await Doctor.find(filter).sort({ createdAt: -1 }));
  } catch (error) {
    res.status(500).json({ message: "Error fetching doctors", error: error.message });
  }
};

export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
  } catch {
    res.status(404).json({ message: "Doctor not found" });
  }
};

// ----- Admin -----
export const addDoctor = async (req, res) => {
  try {
    const data = pick(req.body);
    if (!data.name || !data.speciality || !data.email || !data.password)
      return res.status(400).json({ message: "Name, speciality, email and password are required" });
    if (await Doctor.exists({ email: data.email.toLowerCase() }))
      return res.status(400).json({ message: "Doctor already exists" });

    const doctor = await Doctor.create(data);
    const { password, ...safe } = doctor.toObject();
    res.status(201).json(safe);
  } catch (error) {
    res.status(500).json({ message: "Error adding doctor", error: error.message });
  }
};

export const updateDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    doctor.set(pick(req.body)); // save() so a new password gets hashed
    await doctor.save();
    const { password, ...safe } = doctor.toObject();
    res.json(safe);
  } catch (error) {
    res.status(500).json({ message: "Error updating doctor", error: error.message });
  }
};

export const deleteDoctor = async (req, res) => {
  try {
    const doctor = await Doctor.findByIdAndDelete(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    await Appointment.deleteMany({ doctorId: String(doctor._id) });
    res.json({ message: "Doctor deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting doctor", error: error.message });
  }
};

// ----- Logged-in doctor -----
export const getDoctorProfile = async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctorId: String(req.user._id) })
      .populate("userId", "fullName email phone")
      .sort({ date: 1, time: 1 });
    res.json({ doctor: req.user, appointments });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// Allowed status transitions (used by doctors and admins).
const TRANSITIONS = {
  approved: ["pending"],
  cancelled: ["pending", "approved"],
  completed: ["approved"],
};

// Doctors may only change their own appointments; admins may change any
// (including bookings with the built-in demo doctors, who have no login).
const changeStatus = (ownOnly) => async (req, res) => {
  try {
    const { status } = req.body;
    if (!TRANSITIONS[status])
      return res.status(400).json({ message: "Status must be approved, cancelled or completed" });

    const filter = ownOnly ? { _id: req.params.id, doctorId: String(req.user._id) } : { _id: req.params.id };
    const appointment = await Appointment.findOne(filter);
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    if (!TRANSITIONS[status].includes(appointment.status))
      return res.status(400).json({ message: `This appointment is already ${appointment.status}` });

    // Approving issues the next queue token for that doctor's day.
    if (status === "approved") {
      const last = await Appointment.findOne({ doctorId: appointment.doctorId, date: appointment.date, token: { $ne: null } })
        .sort({ token: -1 })
        .select("token");
      appointment.token = (last?.token || 0) + 1;
    }
    appointment.status = status;
    await appointment.save();
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateAppointmentStatus = changeStatus(true);
export const adminUpdateAppointmentStatus = changeStatus(false);
