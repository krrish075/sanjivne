import { useState, useEffect, useContext, useRef } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../services/api";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { LogOut, AlertOctagon, ClipboardPlus, PenTool, CheckCircle, Send } from "lucide-react";

export default function DoctorDashboard() {
  const { user, logout } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [selectedApp, setSelectedApp] = useState(null);
  
  // Prescription Form
  const [diagnosis, setDiagnosis] = useState("");
  const [medicines, setMedicines] = useState("");
  const [notes, setNotes] = useState("");
  const [isSending, setIsSending] = useState(false);

  // Whiteboard Canvas Reference
  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  useEffect(() => {
    if (user?.doctorId) {
      fetchAppointments(user.doctorId);
    }
  }, [user]);

  const fetchAppointments = async (docId) => {
    try {
      const res = await api.get(`/appointments/doctor/${docId}`);
      // They are already sorted by riskScore descending from backend
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const startDrawing = ({ nativeEvent }) => {
    const { offsetX, offsetY } = nativeEvent;
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(offsetX, offsetY);
    setIsDrawing(true);
  };

  const finishDrawing = () => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.closePath();
    setIsDrawing(false);
  };

  const draw = ({ nativeEvent }) => {
    if (!isDrawing) return;
    const { offsetX, offsetY } = nativeEvent;
    const ctx = canvasRef.current.getContext("2d");
    ctx.lineTo(offsetX, offsetY);
    ctx.stroke();
  };

  const handleSendPrescription = async (e) => {
    e.preventDefault();
    if (!selectedApp) return;

    setIsSending(true);
    try {
      await api.post("/prescription/send", {
        appointmentId: selectedApp._id,
        patientId: selectedApp.patientId?._id,
        diagnosis,
        medicines,
        notes
      });
      // Optionally update appointment status to Complete
      await api.put(`/appointments/update/${selectedApp._id}`, { status: "Completed" });
      
      alert("Prescription sent and marked as completed!");
      fetchAppointments(user.doctorId);
      setSelectedApp(null);
      setDiagnosis("");
      setMedicines("");
      setNotes("");
    } catch (error) {
      console.error(error);
      alert("Failed to send prescription");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <header className="px-6 py-4 bg-white border-b flex justify-between items-center shadow-sm">
        <h1 className="text-xl font-bold text-primary">Doctor Portal</h1>
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium text-slate-700">Dr. {user?.name}</span>
          <Button variant="outline" size="sm" onClick={logout} className="gap-2">
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </div>
      </header>

      <main className="flex-1 p-6 md:p-8 max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Appointments List */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b">
            <h2 className="text-lg font-semibold">Priority Queue</h2>
            <span className="text-xs font-medium bg-accent text-primary px-2 py-1 rounded-full">{appointments.length} Patients</span>
          </div>

          <div className="space-y-3 max-h-[800px] overflow-y-auto pr-2">
            {appointments.map(app => (
              <div 
                key={app._id} 
                onClick={() => setSelectedApp(app)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedApp?._id === app._id ? 'border-primary ring-1 ring-primary shadow-md bg-white' : 'bg-white hover:border-slate-300 shadow-sm'}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold">{app.patientId?.name || "Unknown"}</span>
                  <div className="flex items-center gap-1">
                    {app.riskScore > 6 && <AlertOctagon className="h-4 w-4 text-red-500" />}
                    <span className={`text-xs font-bold px-2 py-0.5 rounded ${app.riskScore > 6 ? 'bg-red-50 text-red-600' : 'bg-slate-100 text-slate-600'}`}>
                      Risk: {app.riskScore}
                    </span>
                  </div>
                </div>
                <div className="text-xs text-slate-500 flex justify-between">
                  <span>{app.date} • {app.time}</span>
                  <span className={app.status === 'Completed' ? 'text-green-600' : 'text-amber-600'}>{app.status}</span>
                </div>
              </div>
            ))}
            {appointments.length === 0 && <p className="text-sm text-slate-500 italic">No appointments booked.</p>}
          </div>
        </div>

        {/* Right Column: Consultation Detail */}
        <div className="lg:col-span-8">
          {selectedApp ? (
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              
              {/* Patient AI Summary */}
              <div className="space-y-6">
                <Card>
                  <CardHeader className="bg-slate-50 border-b pb-4">
                    <CardTitle className="text-lg flex items-center gap-2">
                      <ClipboardPlus className="h-5 w-5 text-primary" /> Patient Report (AI Generated)
                    </CardTitle>
                    <CardDescription>From prior voice intake</CardDescription>
                  </CardHeader>
                  <CardContent className="pt-6">
                    {selectedApp.symptomsSummary ? (
                      <div className="space-y-3 text-sm">
                        <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b text-slate-600">
                          <div><strong>Patient:</strong> {selectedApp.patientId?.name}</div>
                          <div><strong>Age/DOB:</strong> {selectedApp.patientId?.dob || "N/A"}</div>
                          <div><strong>Gender:</strong> {selectedApp.patientId?.gender}</div>
                          <div><strong>Phone:</strong> {selectedApp.patientId?.phone || "N/A"}</div>
                        </div>
                        <h4 className="font-semibold text-slate-900">Extracted Symptoms</h4>
                        <p className="bg-slate-100 p-3 rounded-md border text-slate-800">
                          {selectedApp.symptomsSummary.symptoms}
                        </p>
                        <div className="flex gap-4 pt-2">
                          <span className="bg-accent/50 text-primary px-3 py-1 rounded-md border font-medium">Duration: {selectedApp.symptomsSummary.duration}</span>
                          <span className={`px-3 py-1 rounded-md border font-medium ${selectedApp.symptomsSummary.severity === 'severe' ? 'text-red-600 bg-red-50 border-red-200' : 'text-amber-600 bg-amber-50 border-amber-200'}`}>
                            Severity: <span className="capitalize">{selectedApp.symptomsSummary.severity}</span>
                          </span>
                        </div>
                        {selectedApp.symptomsSummary.additionalNotes && (
                          <div className="pt-2">
                            <span className="text-slate-500 font-medium text-xs uppercase">Notes</span>
                            <p className="text-slate-700 italic">{selectedApp.symptomsSummary.additionalNotes}</p>
                          </div>
                        )}
                      </div>
                    ) : (
                      <p className="text-sm text-slate-500 italic">No AI summary provided for this appointment.</p>
                    )}
                  </CardContent>
                </Card>

                {/* Digital Whiteboard */}
                <Card>
                  <CardHeader className="pb-3 border-b">
                     <CardTitle className="text-lg flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <span className="flex items-center gap-2">
                        <PenTool className="h-5 w-5 text-primary" /> Digital Whiteboard
                      </span>
                      <Button variant="outline" size="sm" onClick={() => {
                        const ctx = canvasRef.current.getContext("2d");
                        ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
                      }}>Clear</Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <canvas 
                      ref={canvasRef}
                      width={600}
                      height={300}
                      className="w-full h-[300px] border-b cursor-crosshair bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]"
                      onMouseDown={startDrawing}
                      onMouseUp={finishDrawing}
                      onMouseOut={finishDrawing}
                      onMouseMove={draw}
                    />
                  </CardContent>
                </Card>
              </div>

              {/* Prescription Form */}
              <Card className="flex flex-col h-full border-primary/20 shadow-md">
                <CardHeader className="bg-gradient-to-r from-primary/10 to-transparent border-b">
                  <CardTitle className="flex items-center gap-2">e-Prescription</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 flex-1 flex flex-col">
                  <form onSubmit={handleSendPrescription} className="space-y-4 flex-1 flex flex-col">
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Diagnosis</label>
                      <input 
                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        placeholder="e.g. Viral Pharyngitis"
                        value={diagnosis} onChange={e => setDiagnosis(e.target.value)} required
                      />
                    </div>
                    <div className="space-y-2 flex-1 flex flex-col">
                      <label className="text-sm font-medium">Medicines & Dosage</label>
                      <textarea 
                        className="flex w-full flex-1 min-h-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm resize-none"
                        placeholder="1. Amoxicillin 500mg (1x3x5 days)..."
                        value={medicines} onChange={e => setMedicines(e.target.value)} required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Extra Notes for Patient</label>
                      <textarea 
                        className="flex w-full h-20 rounded-md border border-input bg-background px-3 py-2 text-sm resize-none"
                        placeholder="Drink plenty of fluids..."
                        value={notes} onChange={e => setNotes(e.target.value)}
                      />
                    </div>
                    
                    <Button type="submit" className="w-full mt-auto bg-primary hover:bg-[#8A5074]" disabled={isSending}>
                       {isSending ? <span className="animate-pulse">Sending Email...</span> : <span className="flex items-center gap-2">Send via Email <Send className="h-4 w-4" /></span>}
                    </Button>
                  </form>
                </CardContent>
              </Card>

            </div>
          ) : (
            <div className="h-[400px] flex items-center justify-center border-2 border-dashed rounded-xl bg-slate-50">
              <p className="text-slate-400 font-medium">Select a patient from the queue to start consultation.</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
