import express from "express";
import { getDoctors, getDoctorById, addDoctor } from "../controllers/doctorController.js";

const router = express.Router();

router.get("/", getDoctors);
router.get("/:id", getDoctorById);
router.post("/add", addDoctor); // Stub

export default router;
