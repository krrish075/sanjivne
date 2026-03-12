import express from "express";
import { sendPrescription } from "../controllers/prescriptionController.js";
import { protect, doctorMenu } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/send", protect, doctorMenu, sendPrescription);

export default router;
