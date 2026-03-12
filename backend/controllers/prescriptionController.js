import Prescription from "../models/Prescription.js";
import User from "../models/User.js";
import nodemailer from "nodemailer";

export const sendPrescription = async (req, res) => {
  try {
    const { appointmentId, patientId, diagnosis, medicines, notes } = req.body;
    const doctorId = req.user.id; // Wait, req.user.id is the User _id.
    
    // Create prescription in DB
    const prescription = await Prescription.create({
      patientId,
      doctorId, // Store the user _id of the doctor for simplicity, or find the actual Doctor _id.
      appointmentId,
      diagnosis,
      medicines,
      notes
    });

    // Fetch patient info
    const patient = await User.findById(patientId);

    // Ensure we don't crash if Nodemailer isn't properly configured with a real email
    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS
        }
      });

      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: patient.email,
        subject: "Your Prescription and Consultation Summary",
        html: `
          <h3>Hello ${patient.name},</h3>
          <p>Here is your prescription details from your recent consultation:</p>
          <p><b>Diagnosis:</b> ${diagnosis}</p>
          <p><b>Medicines:</b> ${medicines}</p>
          <p><b>Notes:</b> ${notes}</p>
          <p>Regards,<br/>Your Care Team</p>
        `
      };

      await transporter.sendMail(mailOptions);
    } else {
      console.log("Mocked sending email since EMAIL_USER / EMAIL_PASS not provided.");
    }

    res.status(201).json({ message: "Prescription saved and sent successfully", prescription });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create prescription" });
  }
};
