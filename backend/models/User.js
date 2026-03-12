import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["Patient", "Doctor"], required: true },
  dob: { type: String },
  phone: { type: String },
  gender: { type: String, enum: ["Male", "Female", "Other"] },
  medicalHistory: { type: String }
}, { timestamps: true });

export default mongoose.model("User", userSchema);
