import User from "../models/User.js";
import Doctor from "../models/Doctor.js";
import Appointment from "../models/Appointment.js";

export const getProfile = (req, res) => res.json(req.user);

export const getStats = async (req, res) => {
  try {
    const [doctors, patients, appointments] = await Promise.all([
      Doctor.estimatedDocumentCount(),
      User.estimatedDocumentCount(),
      Appointment.estimatedDocumentCount(),
    ]);
    res.json({ doctors, patients, appointments });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getDoctors = async (req, res) => {
  try {
    res.json(await Doctor.find().sort({ createdAt: -1 }));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPatients = async (req, res) => {
  try {
    res.json(await User.find().sort({ createdAt: -1 }));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAppointments = async (req, res) => {
  try {
    res.json(
      await Appointment.find().populate("userId", "fullName email").sort({ createdAt: -1 }).limit(500)
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
