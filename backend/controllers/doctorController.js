import Doctor from "../models/Doctor.js";

export const getDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({});
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ message: "Failed to load doctors" });
  }
};

export const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    res.json(doctor);
  } catch (error) {
    res.status(500).json({ message: "Failed to load doctor" });
  }
};

export const addDoctor = async (req, res) => {
  // Handled during registration, but keeping route if needed
  res.status(200).json({ message: "Use auth/register with Doctor role" });
};
