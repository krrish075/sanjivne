import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { HeartPulse } from "lucide-react";

export default function SignupPage() {
  const [role, setRole] = useState("Patient");
  const [formData, setFormData] = useState({
    name: "", email: "", password: "", dob: "", phone: "", gender: "Other",
    specialization: "", hospital: "", experience: "", licenseNumber: ""
  });
  const [error, setError] = useState("");
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const validatePassword = (pass) => {
    return pass.length >= 6;
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");

    if (!validatePassword(formData.password)) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    try {
      const payload = { ...formData, role };
      const user = await register(payload);
      navigate(user.role === "Doctor" ? "/doctor" : "/patient");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div 
      className="min-h-screen flex flex-col justify-center items-center p-4 relative overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 50% 50%, #f9f7f4 0%, #dcd5c9 80%, #cdc4b3 100%)',
      }}
    >
      {/* Sparkle/Dust background overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.25] mix-blend-color-burn" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
      }} />
      <div className="absolute inset-0 pointer-events-none opacity-40 mix-blend-screen" style={{
        backgroundImage: 'radial-gradient(2px 2px at 10% 20%, #fff 100%, transparent), radial-gradient(3px 3px at 80% 40%, #fff 100%, transparent), radial-gradient(2px 2px at 30% 70%, #fff 100%, transparent), radial-gradient(1.5px 1.5px at 60% 80%, #fff 100%, transparent), radial-gradient(4px 4px at 90% 90%, rgba(255,255,255,0.8) 100%, transparent), radial-gradient(3px 3px at 20% 40%, rgba(255,255,255,0.7) 100%, transparent), radial-gradient(1px 1px at 50% 50%, #fff 100%, transparent)',
        backgroundSize: '150px 150px'
      }} />
      <div className="absolute inset-0 pointer-events-none" style={{
        background: 'radial-gradient(circle at 50% -20%, rgba(255,255,255,0.8) 0%, transparent 60%), radial-gradient(circle at -20% 50%, rgba(255,255,255,0.4) 0%, transparent 50%), radial-gradient(circle at 120% 80%, rgba(255,255,255,0.4) 0%, transparent 50%)',
      }} />

      <Link to="/" className="flex items-center gap-2 mb-8 relative z-10 group mt-8">
        <svg width="45" height="35" viewBox="0 0 60 45" fill="none" xmlns="http://www.w3.org/2000/svg" className="transform group-hover:scale-[1.02] transition-transform">
          <ellipse cx="30" cy="25" rx="20" ry="12" fill="#F4E8B0" opacity="0.4" filter="blur(6px)"/>
          <path d="M30 0C30 0 38 15 38 25C38 32 34 38 30 40C26 38 22 32 22 25C22 15 30 0 30 0Z" fill="#5F7652" />
          <path d="M30 0C30 0 38 15 38 25C38 32 34 38 30 40C26 38 22 32 22 25C22 15 30 0 30 0Z" fill="url(#grad1)" fillOpacity="0.8"/>
          <path d="M22 15C15 15 10 22 10 30C10 35 15 38 22 38C26 38 30 35 30 30C30 22 22 15 22 15Z" fill="#6A805E" />
          <path d="M38 15C45 15 50 22 50 30C50 35 45 38 38 38C34 38 30 35 30 30C30 22 38 15 38 15Z" fill="#6A805E" />
          <path d="M15 25C8 25 3 30 3 35C3 38 8 40 15 40C18 40 22 38 22 35C22 30 15 25 15 25Z" fill="#889E79" />
          <path d="M45 25C52 25 57 30 57 35C57 38 52 40 45 40C42 40 38 38 38 35C38 30 45 25 45 25Z" fill="#889E79" />
          <path d="M16 38C24 43 36 43 44 38" stroke="#D3C185" strokeWidth="2" strokeLinecap="round"/>
          <path d="M28 20H32V24H28V20ZM30 18V26M26 22H34" stroke="#FFE9A6" strokeWidth="1.5" strokeLinecap="round"/>
          <defs>
            <linearGradient id="grad1" x1="30" y1="0" x2="30" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8DA381" />
              <stop offset="100%" stopColor="#4A5C3D" />
            </linearGradient>
          </defs>
        </svg>
        <span className="text-[26px] font-medium tracking-tight mt-1" style={{ fontFamily: "'Playfair Display', serif", color: '#1B8933' }}>
         Sanjeevni
        </span>
      </Link>
      
      <Card 
        className="w-full max-w-xl shadow-xl relative z-10 border-0 mb-8"
        style={{
          background: 'rgba(255, 255, 255, 0.45)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.7)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.06), inset 0 0 20px rgba(255,255,255,0.5)'
        }}
      >
        <CardHeader className="text-center pb-4 pt-8">
          <CardTitle 
            className="text-[26px] font-medium"
            style={{ fontFamily: "'Playfair Display', serif", color: '#344036', letterSpacing: '-0.01em' }}
          >
            Create an account
          </CardTitle>
          <p className="text-sm text-[#6d6b65] mt-2">Join Sanjeevni today</p>
        </CardHeader>
        <CardContent>
          {/* Role Toggle */}
          <div 
            className="flex p-1 rounded-full mb-6 relative w-[80%] mx-auto"
            style={{ 
              background: 'rgba(250, 248, 244, 0.7)',
              boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.06), 0 1px 0 rgba(255,255,255,0.8)',
              border: '1px solid rgba(255,255,255,0.5)'
            }}
          >
            <button
              type="button"
              className={`flex-1 py-1.5 text-sm rounded-full transition-all duration-300 z-10 ${role === "Patient" ? "text-white" : "text-[#7a7872] hover:text-[#504e4a]"}`}
              onClick={() => setRole("Patient")}
              style={role === "Patient" ? { 
                background: 'linear-gradient(to right, #6D7F5C, #5C6E4A)',
                boxShadow: '0 2px 8px rgba(92,110,74,0.3), inset 0 1px 0 rgba(255,255,255,0.2)'
              } : {}}
            >
              Patient
            </button>
            <button
              type="button"
              className={`flex-1 py-1.5 text-sm rounded-full transition-all duration-300 z-10 ${role === "Doctor" ? "text-white" : "text-[#7a7872] hover:text-[#504e4a]"}`}
              onClick={() => setRole("Doctor")}
              style={role === "Doctor" ? { 
                background: 'linear-gradient(to right, #6D7F5C, #5C6E4A)',
                boxShadow: '0 2px 8px rgba(92,110,74,0.3), inset 0 1px 0 rgba(255,255,255,0.2)'
              } : {}}
            >
              Doctor
            </button>
          </div>

          <form onSubmit={handleSignup} className="space-y-4">
            {error && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md font-medium">{error}</div>}
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-[13px] text-[#4a4741] font-medium ms-1">Full Name</Label>
                <Input id="name" name="name" placeholder="John Doe" value={formData.name} onChange={handleChange} required 
                  className="rounded-xl border-[#e2ddd3] text-[#4a4741] focus-visible:ring-[#6D7F5C]/30 bg-white/60" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="email" className="text-[13px] text-[#4a4741] font-medium ms-1">Email</Label>
                <Input id="email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleChange} required 
                  className="rounded-xl border-[#e2ddd3] text-[#4a4741] focus-visible:ring-[#6D7F5C]/30 bg-white/60" />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-[13px] text-[#4a4741] font-medium ms-1">Password</Label>
              <Input id="password" name="password" type="password" value={formData.password} onChange={handleChange} required 
                  className="rounded-xl border-[#e2ddd3] text-[#4a4741] focus-visible:ring-[#6D7F5C]/30 tracking-widest bg-white/60" 
                  placeholder="••••••••" />
              {formData.password && !validatePassword(formData.password) && (
                <p className="text-xs text-red-500 mt-1 ms-1">Password is too weak (min 6 chars).</p>
              )}
            </div>

            {role === "Patient" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="dob" className="text-[13px] text-[#4a4741] font-medium ms-1">Date of Birth</Label>
                  <Input id="dob" name="dob" type="date" value={formData.dob} onChange={handleChange} required 
                    className="rounded-xl border-[#e2ddd3] text-[#4a4741] focus-visible:ring-[#6D7F5C]/30 bg-white/60" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="phone" className="text-[13px] text-[#4a4741] font-medium ms-1">Phone Number</Label>
                  <Input id="phone" name="phone" placeholder="+1234567890" value={formData.phone} onChange={handleChange} required 
                    className="rounded-xl border-[#e2ddd3] text-[#4a4741] focus-visible:ring-[#6D7F5C]/30 bg-white/60" />
                </div>
                <div className="space-y-1.5 md:col-span-2">
                  <Label htmlFor="gender" className="text-[13px] text-[#4a4741] font-medium ms-1">Gender</Label>
                  <select 
                    id="gender" 
                    name="gender" 
                    value={formData.gender} 
                    onChange={handleChange}
                    className="flex h-10 w-full rounded-xl border border-[#e2ddd3] bg-white/60 px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6D7F5C]/30 text-[#4a4741]"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            )}

            {role === "Doctor" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label htmlFor="specialization" className="text-[13px] text-[#4a4741] font-medium ms-1">Specialization</Label>
                  <Input id="specialization" name="specialization" placeholder="Cardiologist" value={formData.specialization} onChange={handleChange} required 
                    className="rounded-xl border-[#e2ddd3] text-[#4a4741] focus-visible:ring-[#6D7F5C]/30 bg-white/60" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="experience" className="text-[13px] text-[#4a4741] font-medium ms-1">Experience (Years)</Label>
                  <Input id="experience" name="experience" type="number" placeholder="5" value={formData.experience} onChange={handleChange} required 
                    className="rounded-xl border-[#e2ddd3] text-[#4a4741] focus-visible:ring-[#6D7F5C]/30 bg-white/60" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="hospital" className="text-[13px] text-[#4a4741] font-medium ms-1">Hospital / Clinic Name</Label>
                  <Input id="hospital" name="hospital" placeholder="General Hospital" value={formData.hospital} onChange={handleChange} required 
                    className="rounded-xl border-[#e2ddd3] text-[#4a4741] focus-visible:ring-[#6D7F5C]/30 bg-white/60" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="licenseNumber" className="text-[13px] text-[#4a4741] font-medium ms-1">License Number</Label>
                  <Input id="licenseNumber" name="licenseNumber" placeholder="LIC12345" value={formData.licenseNumber} onChange={handleChange} required 
                    className="rounded-xl border-[#e2ddd3] text-[#4a4741] focus-visible:ring-[#6D7F5C]/30 bg-white/60" />
                </div>
              </div>
            )}
            
            <button
              type="submit"
              className="w-full mt-8 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-[#f9f7f4] text-[15px] font-medium transition-transform hover:scale-[1.01] active:scale-[0.99]"
              style={{
                background: 'linear-gradient(90deg, #4A5C3D 0%, #61774E 45%, #7D9264 100%)',
                boxShadow: '0 6px 16px rgba(104, 125, 84, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.25)',
                textShadow: '0 1px 2px rgba(0,0,0,0.15)'
              }}
            >
              Create Account
            </button>
          </form>

          <div className="mt-6 text-center text-[13px] text-[#73716a]">
            Already have an account?{" "}
            <Link to="/login" className="text-[#516143] font-medium hover:text-[#38452e] hover:underline transition-colors">
              Sign In
            </Link>
          </div>
        </CardContent>
      </Card>
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&display=swap');
      `}} />
    </div>
  );
}
