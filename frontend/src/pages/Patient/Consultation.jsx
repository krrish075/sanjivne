import { useState, useRef } from "react";
import { Mic, Square, Loader2, Lightbulb } from "lucide-react";
import api from "../../services/api";

export default function Consultation() {
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [aiSummary, setAiSummary] = useState(null);

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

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

      const transcribeRes = await api.post("/voice/transcribe", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });
      const transcribedText = transcribeRes.data.text;
      setTranscript(transcribedText);

      const summaryRes = await api.post("/voice/summary", { text: transcribedText, userAge: 30 });
      setAiSummary(summaryRes.data);
      
      // Store summary in session storage so it can be used in Report view
      sessionStorage.setItem("sanjeevni_report", JSON.stringify(summaryRes.data));
      sessionStorage.setItem("sanjeevni_transcript", transcribedText);

    } catch (err) {
      console.error("Failed to process audio", err);
      alert("Failed to process audio.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="w-full h-[calc(100vh-80px)] px-6 md:px-16 pt-8 pb-4 flex flex-col">
      <div className="mb-6">
        <h1 className="text-[32px] font-medium text-[#2A4330]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Patient Consultation
        </h1>
        <p className="text-[#6D7770] text-[15px]">AI-guided intake and appointment booking</p>
      </div>

      <div className="flex-1 flex flex-col md:flex-row gap-8 min-h-0">
        
        {/* Left Side: Voice Assistant Container */}
        <div 
          className="flex-1 rounded-[2rem] p-8 flex flex-col relative overflow-hidden"
          style={{
            background: 'rgba(255, 255, 255, 0.45)',
            backdropFilter: 'blur(16px)',
            border: '1px solid rgba(255, 255, 255, 0.6)',
            boxShadow: '0 10px 40px rgba(0,0,0,0.04), inset 0 0 20px rgba(255, 255, 255, 0.4)'
          }}
        >
          <div className="flex items-center gap-2 text-[#2A4330] font-medium text-lg mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
            Voice Assistant
          </div>
          <p className="text-[#3B7B58] text-sm">
             {isRecording ? "Listening closely..." : isProcessing ? "Analyzing input..." : "Ready to start"}
          </p>
          
          <div className="flex-1 flex flex-col items-center justify-center">
            {/* Pulsing Mic Circle */}
            <div className={`relative w-40 h-40 rounded-full flex items-center justify-center cursor-pointer transition-transform ${isRecording ? 'scale-110' : 'hover:scale-105'}`}
                 onClick={isRecording ? stopRecording : startRecording}
            >
              {/* Pulse rings */}
              {isRecording && (
                <>
                  <div className="absolute inset-0 rounded-full border border-[#2d6648] animate-ping opacity-70" />
                  <div className="absolute -inset-4 rounded-full border border-[#2d6648] animate-ping opacity-40" style={{ animationDelay: '0.2s' }} />
                </>
              )}
              
              <div 
                className="w-32 h-32 rounded-full flex flex-col items-center justify-center shadow-2xl relative z-10"
                style={{
                  background: 'linear-gradient(135deg, #1f4f36 0%, #307352 100%)',
                  boxShadow: '0 10px 25px rgba(31, 79, 54, 0.3), inset 0 2px 10px rgba(255,255,255,0.2)'
                }}
              >
                {isRecording ? (
                  <Square className="w-10 h-10 text-white animate-pulse" fill="currentColor" />
                ) : (
                  <>
                    <Mic className="w-10 h-10 text-[#E2F0D9]" strokeWidth={1.5} />
                    {/* Tiny green leaf accent */}
                    <div className="absolute right-2 bottom-3 w-4 h-4 rounded-tl-full rounded-br-full bg-[#8BC34A] transform rotate-45 shadow-sm" />
                  </>
                )}
              </div>
            </div>

            <p className="mt-8 text-center text-[#4a4741] font-medium text-[15px]">
              {isRecording ? "Tap square to stop" : isProcessing ? "Processing..." : "Ready to start"}
            </p>

            <button 
              onClick={isRecording ? stopRecording : startRecording}
              className={`mt-6 px-12 py-3.5 rounded-full text-white font-medium shadow-xl transition-all ${isRecording ? 'bg-red-500 hover:bg-red-600' : ''}`}
              style={!isRecording ? {
                background: 'linear-gradient(90deg, #376C50 0%, #468A64 100%)',
                textShadow: '0 1px 2px rgba(0,0,0,0.1)'
              } : {}}
            >
              <div className="flex items-center gap-2">
                {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                {isRecording ? "Stop Consultation" : "Start Consultation"}
              </div>
            </button>
          </div>
        </div>

        {/* Right Side: Transcript & Extracted Data Tabs */}
        <div className="flex-[0.8] flex flex-col gap-4 min-h-[400px]">
          {/* Tab Headers */}
          <div className="flex rounded-xl p-1 bg-white/40 border border-white/60 shadow-sm backdrop-blur-md">
            <button className="flex-1 py-2.5 rounded-lg text-white font-medium text-sm flex items-center justify-center gap-2 shadow-md"
                    style={{ background: 'linear-gradient(to right, #246B4E 0%, #338C66 100%)' }}>
               <svg className="w-4 h-4 opacity-80" viewBox="0 0 24 24" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
               Transcript
            </button>
            <button className="flex-1 py-2.5 rounded-lg text-[#5D6B60] font-medium text-sm flex items-center justify-center gap-2 hover:bg-white/50 transition-colors">
               <svg className="w-4 h-4 opacity-70" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
               Extracted Data
            </button>
          </div>

          {/* Tab Content Box */}
          <div className="flex-1 rounded-[1.5rem] p-6 relative flex flex-col"
               style={{
                 background: 'rgba(255, 255, 255, 0.45)',
                 backdropFilter: 'blur(16px)',
                 border: '1px solid rgba(255, 255, 255, 0.6)',
                 boxShadow: '0 10px 40px rgba(0,0,0,0.04), inset 0 0 20px rgba(255, 255, 255, 0.4)'
               }}
          >
             <h3 className="text-xs font-bold tracking-widest text-[#2A4330] opacity-80 mb-6 uppercase">Live Transcript</h3>
             
             {/* Transcript Area */}
             <div className="flex-1 overflow-y-auto w-full flex flex-col items-center justify-center text-center">
                {isProcessing ? (
                  <div className="flex flex-col items-center text-[#3B7B58] opacity-80">
                    <Loader2 className="w-8 h-8 animate-spin mb-4" />
                    <p className="text-sm">Transcribing...</p>
                  </div>
                ) : transcript ? (
                  <div className="w-full h-full text-left text-[#3d423e] text-[15px] leading-relaxed">
                     {transcript}
                  </div>
                ) : (
                  <div className="flex flex-col items-center opacity-40 mb-10">
                    <svg className="w-10 h-10 mb-3" viewBox="0 0 24 24" fill="#6d7b70"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>
                    <p>Conversation will appear here</p>
                  </div>
                )}
             </div>

             {/* Tips Box */}
             <div className="mt-auto bg-white/40 rounded-xl p-4 border border-white/50 shadow-inner">
               <h4 className="font-semibold text-[#1e3427] text-sm flex items-center gap-1.5 mb-2">
                 <Lightbulb className="w-4 h-4 text-[#C19B45] fill-current" />
                 Tips for best experience
               </h4>
               <ul className="space-y-1.5 text-xs text-[#5D6B60] list-disc list-inside">
                 <li>Speak clearly in a quiet environment</li>
                 <li>You can also type your responses below</li>
                 <li>Answer one question at a time</li>
               </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
