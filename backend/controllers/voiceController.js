import OpenAI from "openai";
import fs from "fs";

let openai;
try {
  openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
} catch (e) {
  console.log("No valid OpenAI API key found. Mocking AI locally if not provided.");
}

export const transcribeAudio = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No audio file provided" });
    }

    if (!process.env.OPENAI_API_KEY) {
      // Mocked if no key
      return res.json({ text: "Mocked: I have a severe headache and fever for 2 days." });
    }

    const transcription = await openai.audio.transcriptions.create({
      file: fs.createReadStream(req.file.path),
      model: "whisper-1",
    });

    // Cleanup the temporary file
    fs.unlinkSync(req.file.path);

    res.json({ text: transcription.text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Transcription failed" });
  }
};

export const parseSymptoms = async (req, res) => {
  try {
    const { text, userAge } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      // Return mocked parsed JSON
      const mockResult = {
        symptoms: "Headache and fever",
        duration: "2 days",
        severity: "severe",
        additionalNotes: "Feels weak"
      };
      
      const riskScore = calculateRiskScore("severe", 2, userAge || 30);
      return res.json({ summary: mockResult, riskScore });
    }

    const prompt = `
      You are a medical AI assistant. Extract the following from the patient's symptoms text:
      - symptoms: A short string of symptoms
      - duration: The duration mentioned (e.g., '2 days', '1 week')
      - severity: Classify as 'mild', 'moderate', or 'severe'
      - additionalNotes: Any other details

      Provide ONLY a valid JSON object matching exactly these keys.
      Patient text: "${text}"
    `;

    const completion = await openai.chat.completions.create({
      messages: [{ role: "system", content: prompt }],
      model: "gpt-3.5-turbo",
      response_format: { type: "json_object" }
    });

    const parsedJson = JSON.parse(completion.choices[0].message.content);
    
    // Calculate simple risk score
    // riskScore = (symptomSeverity * 2) + durationDays + ageFactor
    let severityValue = parsedJson.severity === "severe" ? 5 : (parsedJson.severity === "moderate" ? 3 : 1);
    let durationValue = parseInt(parsedJson.duration) || 1; // Simplify fallback
    let ageFactor = (userAge && userAge > 60) ? 3 : 1; 
    
    let riskScore = (severityValue * 2) + durationValue + ageFactor;

    res.json({ summary: parsedJson, riskScore });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Symptoms parsing failed" });
  }
};

const calculateRiskScore = (severity, durationDays, age) => {
  let s = severity === "severe" ? 5 : (severity === "moderate" ? 3 : 1);
  let a = age > 60 ? 3 : 1;
  return (s * 2) + durationDays + a;
};
