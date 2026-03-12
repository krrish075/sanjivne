import { useState, useEffect } from "react";
import { Calendar, MapPin, Star } from "lucide-react";
import api from "../../services/api";

export default function Appointments() {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [activeSpecialty, setActiveSpecialty] = useState("All Specialties");
  
  // Hardcoded mapping for visual display (since API might return generic doctors)
  const specialtiesList = [
    "All Specialties", "Cardiology", "Pediatrics", "Dermatology", "Orthopedics", "Neurology", "General Practice"
  ];

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      const res = await api.get("/doctors");
      setDoctors(res.data);
      setFilteredDoctors(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFilter = (specialty) => {
    setActiveSpecialty(specialty);
    if (specialty === "All Specialties") {
      setFilteredDoctors(doctors);
    } else {
      setFilteredDoctors(doctors.filter(d => 
        d.specialization?.toLowerCase() === specialty.toLowerCase()
      ));
    }
  };

  const bookAppointment = async (doctorId) => {
    // Basic date and time logic for demo
    const date = new Date().toISOString().split('T')[0];
    const time = "10:00 AM";

    const reportDataStr = sessionStorage.getItem("sanjeevni_report");
    const reportData = reportDataStr ? JSON.parse(reportDataStr) : null;

    if (!reportData) {
      alert("Please complete the Voice AI consultation first to generate an AI Summary for booking.");
      return;
    }

    try {
      await api.post("/appointments/create", {
        doctorId,
        date,
        time,
        symptomsSummary: reportData.summary?.symptoms || "N/A",
        riskScore: reportData.riskScore || 0
      });
      alert("Appointment booked successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to book appointment");
    }
  };

  return (
    <div className="w-full h-[calc(100vh-80px)] px-6 md:px-16 pt-8 pb-4 flex flex-col">
      <div className="mb-6">
        <h1 className="text-[32px] font-medium text-[#2A4330]" style={{ fontFamily: "'Playfair Display', serif" }}>
          Book an Appointment
        </h1>
        <p className="text-[#6D7770] text-[15px]">Find and book appointments with our healthcare professionals</p>
      </div>

      <div 
        className="w-full max-w-[1100px] rounded-[2rem] p-6 md:p-8 relative flex flex-col"
        style={{
          background: 'rgba(255, 255, 255, 0.45)',
          backdropFilter: 'blur(16px)',
          border: '1px solid rgba(255, 255, 255, 0.6)',
          boxShadow: '0 10px 40px rgba(0,0,0,0.04), inset 0 0 20px rgba(255, 255, 255, 0.4)'
        }}
      >
        <p className="text-[14px] text-[#344036] mb-5">
           <span className="font-semibold text-[#1B8933]">Doctors list</span> accordingly to your symptoms category
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {specialtiesList.map(spec => (
            <button
              key={spec}
              onClick={() => handleFilter(spec)}
              className={`px-5 py-2 rounded-full text-[13px] font-medium transition-all ${
                activeSpecialty === spec 
                  ? "bg-[#3B6651] text-white shadow-md border-transparent"
                  : "bg-white/50 text-[#5D6B60] border border-[#e8e4d9] hover:bg-white"
              }`}
            >
              {spec}
            </button>
          ))}
        </div>

        {/* Doctor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map((doc, idx) => (
            <div 
               key={doc._id}
               className="bg-gradient-to-br from-[#ffffff] to-[#FAF8F5] rounded-3xl p-6 flex flex-col items-center border border-white shadow-sm hover:shadow-xl transition-shadow relative overflow-hidden"
            >
               {/* Decorative background glow for card */}
               <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#fffcf5] rounded-full blur-2xl opacity-60" />
               
               {/* Fake avatar since we don't have images - use initials */}
               <div className="w-24 h-24 rounded-full bg-[#EAF2E8] border-[3px] border-white shadow-md flex items-center justify-center mb-4 z-10 text-2xl font-bold text-[#3B6651]">
                 {doc.name.split(' ').map(n=>n[0]).join('')}
               </div>

               <h3 className="text-lg font-bold text-[#1e3427] mb-0.5 z-10">Dr. {doc.name}</h3>
               <p className="text-[13px] text-[#6b7b71] font-medium mb-3 z-10">{doc.specialization || "General Practice"}</p>
               
               <div className="flex items-center gap-1.5 mb-4 z-10">
                 <Star className="w-4 h-4 text-[#F5B041] fill-current" />
                 <span className="text-sm font-bold text-[#3d423e]">4.8</span>
                 <span className="text-[12px] text-[#818a84]">(15 years exp.)</span>
               </div>

               <div className="flex items-center gap-1.5 text-[11px] text-[#717a74] mb-6 flex-wrap justify-center w-full z-10">
                 <MapPin className="w-3.5 h-3.5" />
                 Sanjeevni AI Hub, New Delhi, IN
               </div>

               <button 
                 onClick={() => bookAppointment(doc._id)}
                 className="w-full mt-auto py-3 rounded-2xl text-white font-medium text-sm transition-transform hover:scale-[1.02] active:scale-[0.98] shadow-md z-10 flex items-center justify-center gap-2"
                 style={{ background: 'linear-gradient(90deg, #376C50 0%, #468A64 100%)' }}
               >
                 <Calendar className="w-4 h-4 opacity-90" />
                 Book Appointment
               </button>
            </div>
          ))}
          {filteredDoctors.length === 0 && (
            <div className="col-span-full py-10 flex text-center justify-center text-[#5D6B60]">
               No doctors found matching "{activeSpecialty}".
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
