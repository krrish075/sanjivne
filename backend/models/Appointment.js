import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  symptomsSummary: { type: Object }, // Contains AI output JSON
  riskScore: { type: Number, default: 0 },
  status: { type: String, enum: ["Pending", "Completed", "Cancelled"], default: "Pending" }
}, { timestamps: true });

export default mongoose.model("Appointment", appointmentSchema);
