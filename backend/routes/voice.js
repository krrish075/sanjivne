import express from "express";
import multer from "multer";
import { transcribeAudio, parseSymptoms } from "../controllers/voiceController.js";
import { protect } from "../middleware/authMiddleware.js";

const upload = multer({ dest: "uploads/" });
const router = express.Router();

router.post("/transcribe", protect, upload.single("audio"), transcribeAudio);
router.post("/summary", protect, parseSymptoms);

export default router;
