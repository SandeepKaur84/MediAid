import Review from "../models/Review.js";
import Appointment from "../models/Appointment.js";

// POST /api/reviews  (patient) — only for their own approved/completed appointment.
export const addReview = async (req, res) => {
  try {
    const { appointmentId, rating, comment } = req.body;
    const stars = Number(rating);
    if (!appointmentId || !(stars >= 1 && stars <= 5))
      return res.status(400).json({ message: "Appointment and a rating from 1 to 5 are required" });

    const appointment = await Appointment.findOne({ _id: appointmentId, userId: req.user._id });
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    // Reviews only after the visit: completed, or approved with the date already past.
    const now = new Date();
    const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
    const visited =
      appointment.status === "completed" || (appointment.status === "approved" && appointment.date < today);
    if (!visited) return res.status(400).json({ message: "You can review a doctor after your visit" });
    if (appointment.reviewed) return res.status(400).json({ message: "You already reviewed this appointment" });

    const review = await Review.create({
      doctorId: appointment.doctorId,
      userId: req.user._id,
      appointmentId,
      rating: Math.round(stars),
      comment,
    });
    appointment.reviewed = true;
    await appointment.save();
    res.status(201).json(review);
  } catch (error) {
    if (error.code === 11000) return res.status(400).json({ message: "You already reviewed this appointment" });
    res.status(500).json({ message: error.message });
  }
};

// GET /api/reviews/doctor/:doctorId  (public)
export const getDoctorReviews = async (req, res) => {
  try {
    const reviews = await Review.find({ doctorId: req.params.doctorId })
      .populate("userId", "fullName")
      .sort({ createdAt: -1 })
      .limit(50);
    res.json(
      reviews.map((r) => ({
        _id: r._id,
        rating: r.rating,
        comment: r.comment,
        createdAt: r.createdAt,
        patient: r.userId?.fullName?.split(" ")[0] || "Patient", // first name only
      }))
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET /api/reviews/summary  (public) -> { [doctorId]: { average, count } }
export const getRatingSummary = async (req, res) => {
  try {
    const rows = await Review.aggregate([
      { $group: { _id: "$doctorId", average: { $avg: "$rating" }, count: { $sum: 1 } } },
    ]);
    res.json(
      Object.fromEntries(rows.map((r) => [r._id, { average: Math.round(r.average * 10) / 10, count: r.count }]))
    );
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
