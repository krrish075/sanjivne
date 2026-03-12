import Appointment from "../models/Appointment.js";

export const createAppointment = async (req, res) => {
  try {
    const { doctorId, date, time, symptomsSummary, riskScore } = req.body;
    
    const appointment = await Appointment.create({
      patientId: req.user.id,
      doctorId,
      date,
      time,
      symptomsSummary,
      riskScore: riskScore || 0,
      status: "Pending"
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: "Failed to create appointment", error: error.message });
  }
};

export const getPatientAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ patientId: req.user.id })
      .populate("doctorId", "name specialization")
      .sort({ date: 1, time: 1 });
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch appointments" });
  }
};

export const getDoctorAppointments = async (req, res) => {
  try {
    // Need to find the doctor profile ID first, matching the user ID.
    // The req.user.id is the User _id.
    const { doctorId } = req.params; // Or derive from req.user
    
    // Sort by riskScore descending (highest risk first)
    const appointments = await Appointment.find({ doctorId })
      .populate("patientId", "name email dob phone gender medicalHistory")
      .sort({ riskScore: -1, date: 1, time: 1 });
      
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch doctor appointments" });
  }
};

export const updateAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    
    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );
    
    if (!appointment) return res.status(404).json({ message: "Appointment not found" });
    
    res.json(appointment);
  } catch (error) {
    res.status(500).json({ message: "Failed to update appointment" });
  }
};
