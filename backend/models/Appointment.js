import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    // String so it can hold either a Doctor _id or a built-in demo doctor id ("doc1"…)
    doctorId: { type: String, required: true, index: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    symptoms: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["pending", "approved", "completed", "cancelled"],
      default: "pending",
    },
    // Queue token for the doctor's day, assigned when the appointment is approved.
    token: Number,
    reviewed: { type: Boolean, default: false },
  },
  { timestamps: true }
);

appointmentSchema.index({ doctorId: 1, date: 1, time: 1 });

export default mongoose.model("Appointment", appointmentSchema);
