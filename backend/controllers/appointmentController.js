import Appointment from "../models/Appointment.js";

export const bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, time, symptoms } = req.body;
    if (!doctorId || !date || !time || !symptoms?.trim())
      return res.status(400).json({ message: "Doctor, date, time and symptoms are required" });

    const today = new Date().toISOString().slice(0, 10);
    if (date < today) return res.status(400).json({ message: "Cannot book a past date" });

    const taken = await Appointment.exists({
      doctorId,
      date,
      time,
      status: { $ne: "cancelled" },
    });
    if (taken) return res.status(409).json({ message: "This slot is already booked" });

    const appointment = await Appointment.create({
      userId: req.user._id,
      doctorId,
      date,
      time,
      symptoms,
    });
    res.status(201).json({ message: "Appointment booked successfully", appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Patients may only cancel their own appointments.
export const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { status: "cancelled" },
      { new: true }
    );
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    res.json({ message: "Appointment cancelled successfully", appointment });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
