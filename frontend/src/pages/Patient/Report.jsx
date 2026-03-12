import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CheckCircle2, Download, Printer } from "lucide-react";

export default function Report() {
  const [reportData, setReportData] = useState(null);
  const [transcript, setTranscript] = useState("");

  useEffect(() => {
    // Load from session storage for demonstration purposes
    const storedReport = sessionStorage.getItem("sanjeevni_report");
    const storedTranscript = sessionStorage.getItem("sanjeevni_transcript");
    if (storedReport) setReportData(JSON.parse(storedReport));
    if (storedTranscript) setTranscript(storedTranscript);
  }, []);

  return (
    <div className="w-full h-[calc(100vh-80px)] px-6 md:px-16 pt-8 pb-4 flex flex-col items-center">
      
      {/* Outer Glass Container */}
      <div 
        className="w-full max-w-[900px] rounded-[2rem] p-6 relative flex flex-col"
        style={{
          background: 'rgba(255, 255, 255, 0.45)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.6)',
          boxShadow: '0 10px 40px rgba(0,0,0,0.04), inset 0 0 20px rgba(255, 255, 255, 0.4)'
        }}
      >
        
        {/* Top Summary Banner */}
        <div className="mb-6 flex flex-col gap-2">
           <h2 className="text-lg font-bold text-[#1e3427] flex items-center gap-2">
             <div className="bg-[#4CAF50] rounded-md p-0.5">
               <CheckCircle2 className="w-5 h-5 text-white" />
             </div>
             Your Summary
           </h2>
           <p className="text-[#4a4f4c] text-[14.5px] leading-relaxed">
             Thank you. Your consultation symptoms have been analyzed. If you have booked an appointment, please arrive 15 minutes early with any previous reports or prescriptions. If your symptoms worsen before the appointment, please seek immediate medical care or call 108. Take care and stay safe.
           </p>

           <div className="flex items-center gap-3 mt-4">
             {/* Risk Badge */}
             <div className={`px-4 py-1.5 rounded-full flex items-center gap-2 text-sm font-medium border ${
                 reportData?.riskScore < 5 ? "bg-[#E8F5E9] text-[#2E7D32] border-[#C8E6C9]" : 
                 reportData?.riskScore < 8 ? "bg-[#FFF8E1] text-[#F57F17] border-[#FFECB3]" : 
                 "bg-[#FFEBEE] text-[#C62828] border-[#FFCDD2]"
               }`}>
               <div className={`w-2 h-2 rounded-full ${
                 reportData?.riskScore < 5 ? "bg-[#4CAF50]" : 
                 reportData?.riskScore < 8 ? "bg-[#FFCA28]" : "bg-[#EF5350]"
               }`} />
               {reportData?.riskScore < 5 ? "Low Risk" : reportData?.riskScore < 8 ? "Moderate Risk" : "High Risk"}
             </div>
             <span className="text-[#88908b] text-sm">
               → {reportData?.riskScore < 5 ? "Routine appointment - standard scheduling" : "Prioritized consult recommended"}
             </span>
           </div>
        </div>

        {/* Doctor Summary Inner Card */}
        <div className="bg-white/60 rounded-[1.5rem] border border-white p-6 shadow-sm relative">
           
           {/* Actions */}
           <div className="absolute top-6 right-6 flex gap-2">
             <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#5D6B60] bg-white rounded-md border border-[#e2ddd3] hover:bg-slate-50 transition-colors shadow-sm">
               <Download className="w-3.5 h-3.5" /> Download
             </button>
             <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#5D6B60] bg-white rounded-md border border-[#e2ddd3] hover:bg-slate-50 transition-colors shadow-sm">
               <Printer className="w-3.5 h-3.5" /> Print
             </button>
           </div>

           <h3 className="text-[17px] font-bold text-[#1e3427] mb-6 font-serif">Doctor Summary</h3>

           <div className="font-mono text-[13px] text-[#4a4f4c] whitespace-pre-line leading-relaxed">
{`Department / Doctor: N/A / N/A
Consultation Mode: Voice AI

CLINICAL DETAILS ----------------------------------------
Primary Complaint: ${reportData?.summary?.symptoms || "N/A"}
Symptom Duration: ${reportData?.summary?.duration || "N/A"}
Progression: N/A
Severity: ${reportData?.summary?.severity || "N/A"}/10
Pain Score: N/A/10
Associated Symptoms: None reported isolated over AI

RAW TRANSCRIPT DATA ---------------------------------------
${transcript || "No transcript available."}`}
           </div>

        </div>

        {!reportData && (
          <div className="absolute inset-0 z-10 bg-white/50 backdrop-blur-sm rounded-[2rem] flex flex-col items-center justify-center">
            <p className="text-[#344036] font-medium mb-4">No recent consultation data found.</p>
            <Link to="/patient/consultation">
              <button className="px-6 py-2 rounded-full bg-[#1B8933] text-white text-sm font-medium">
                Start a Consultation
              </button>
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}
