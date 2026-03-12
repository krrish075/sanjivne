import { useState, useEffect, useContext, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Mic, Square, Loader2, Calendar, Clock, LogOut, CheckCircle2 } from "lucide-react";

export default function PatientDashboard() {
  const { user, logout } = useContext(AuthContext);
  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  
  // Booking State
  const [selectedDoctor, setSelectedDoctor] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  
  // Voice AI State
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [aiSummary, setAiSummary] = useState(null);
  
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  useEffect(() => {
    fetchDoctors();
    fetchAppointments();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await api.get("/doctors");
      setDoctors(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchAppointments = async () => {
    try {
      const res = await api.get("/appointments/patient");
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Voice Recording Logic
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorderRef.current = new MediaRecorder(stream);
      audioChunksRef.current = [];

      mediaRecorderRef.current.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorderRef.current.onstop = processAudio;
      mediaRecorderRef.current.start();
      setIsRecording(true);
      setTranscript("");
      setAiSummary(null);
    } catch (err) {
      console.error("Error accessing microphone:", err);
      alert("Microphone access is required for voice AI.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      mediaRecorderRef.current.stream.getTracks().forEach(track => track.stop());
    }
  };

  const processAudio = async () => {
    setIsProcessing(true);
    try {
      const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
      const formData = new FormData();
      formData.append("audio", audioBlob, "recording.webm");

      // 1. Transcribe
      const transcribeRes = await api.post("/voice/transcribe", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      const transcribedText = transcribeRes.data.text;
      setTranscript(transcribedText);

      // 2. Parse Symptoms
      const summaryRes = await api.post("/voice/summary", { text: transcribedText, userAge: 30 });
      setAiSummary(summaryRes.data);
      
    } catch (err) {
      console.error("Failed to process audio", err);
      alert("Failed to process audio. Ensure backend/OpenAI is working correctly.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleBookAppointment = async () => {
    if (!selectedDoctor || !date || !time || !aiSummary) {
      alert("Please select a doctor, date, time, and record your symptoms using Voice AI first.");
      return;
    }

    try {
      await api.post("/appointments/create", {
        doctorId: selectedDoctor,
        date,
        time,
        symptomsSummary: aiSummary.summary,
        riskScore: aiSummary.riskScore
      });
      alert("Appointment booked successfully!");
      fetchAppointments();
      setAiSummary(null);
      setTranscript("");
      setSelectedDoctor("");
      setDate("");
      setTime("");
    } catch (err) {
      console.error(err);
      alert("Failed to book appointment");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="px-6 py-4 bg-white border-b flex justify-between items-center shadow-sm">
        <h1 className="text-xl font-bold text-primary">Patient Portal</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-slate-700">Hello, {user?.name}</span>
          <Button variant="outline" size="sm" onClick={logout} className="gap-2">
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </div>
      </header>

      <main className="flex-1 p-6 md:p-8 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Booking & Voice AI */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="shadow-md border-primary/20">
            <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent border-b">
              <CardTitle className="flex items-center gap-2">
                <Mic className="h-5 w-5 text-primary" /> Book with Voice AI
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select Doctor</label>
                  <select 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={selectedDoctor}
                    onChange={(e) => setSelectedDoctor(e.target.value)}
                  >
                    <option value="">-- Choose --</option>
                    {doctors.map(d => (
                      <option key={d._id} value={d._id}>Dr. {d.name} ({d.specialization})</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Date</label>
                  <input 
                    type="date" 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={date} onChange={(e) => setDate(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Time</label>
                  <input 
                    type="time" 
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={time} onChange={(e) => setTime(e.target.value)}
                  />
                </div>
              </div>

              {/* Voice Interface */}
              <div className="border border-dashed border-slate-300 rounded-xl p-6 bg-slate-50 flex flex-col items-center justify-center text-center">
                <h4 className="font-semibold mb-2">Tell us about your symptoms</h4>
                <p className="text-sm text-slate-500 mb-6 max-w-md">
                  Click the microphone and naturally describe how you are feeling. Our AI will automatically organize this for your doctor.
                </p>
                
                <div className="flex gap-4">
                  {!isRecording ? (
                    <Button onClick={startRecording} size="lg" className="rounded-full h-16 w-16 bg-primary shadow-lg hover:scale-105 transition-transform">
                      <Mic className="h-6 w-6 text-white" />
                    </Button>
                  ) : (
                    <Button onClick={stopRecording} size="lg" className="rounded-full h-16 w-16 bg-red-500 hover:bg-red-600 shadow-lg animate-pulse">
                      <Square className="h-6 w-6 text-white" />
                    </Button>
                  )}
                </div>
                {isRecording && <p className="mt-4 text-sm font-medium text-red-500 animate-pulse">Recording...</p>}
                {isProcessing && (
                  <div className="mt-4 flex items-center gap-2 text-primary">
                    <Loader2 className="h-4 w-4 animate-spin" /> Processing AI Summary...
                  </div>
                )}
              </div>

              {/* AI Transcribed Result */}
              {transcript && (
                <div className="bg-white border rounded-lg p-4 shadow-sm">
                  <p className="text-sm italic text-slate-600">"{transcript}"</p>
                  {aiSummary && (
                    <div className="mt-4 bg-[#F2D7EE]/30 p-4 border border-[#F2D7EE] rounded-lg">
                      <h5 className="text-sm font-semibold flex items-center gap-1 text-primary mb-2">
                        <CheckCircle2 className="h-4 w-4" /> AI Summary Attached
                      </h5>
                      <ul className="text-sm text-slate-700 space-y-1">
                        <li><strong>Symptoms:</strong> {aiSummary.summary.symptoms}</li>
                        <li><strong>Duration:</strong> {aiSummary.summary.duration}</li>
                        <li><strong>Severity:</strong> <span className="capitalize">{aiSummary.summary.severity}</span></li>
                        <li><strong>Calculated Risk Score:</strong> {aiSummary.riskScore}</li>
                      </ul>
                    </div>
                  )}
                </div>
              )}

              <Button 
                onClick={handleBookAppointment} 
                className="w-full bg-primary hover:bg-[#8A5074]"
                disabled={!aiSummary || !selectedDoctor || !date || !time}
              >
                Confirm Appointment
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: History & Doctors */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">My Appointments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 max-h-[400px] overflow-y-auto">
              {appointments.length === 0 ? (
                <p className="text-sm text-slate-500 text-center py-4">No upcoming appointments</p>
              ) : (
                appointments.map(app => (
                  <div key={app._id} className="p-3 border rounded-lg bg-white shadow-sm flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <span className="font-semibold text-sm">Dr. {app.doctorId?.name}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${app.status === 'Completed' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                        {app.status}
                      </span>
                    </div>
                    <div className="flex items-center text-xs text-slate-500 gap-4">
                      <span className="flex items-center gap-1"><Calendar className="h-3 w-3" /> {app.date}</span>
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {app.time}</span>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
