import express from "express";
import { 
  createAppointment, 
  getPatientAppointments, 
  getDoctorAppointments, 
  updateAppointment 
} from "../controllers/appointmentController.js";
import { protect, doctorMenu } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/create", protect, createAppointment);
router.get("/patient", protect, getPatientAppointments);
router.get("/doctor/:doctorId", protect, doctorMenu, getDoctorAppointments);
router.put("/update/:id", protect, updateAppointment);

export default router;
