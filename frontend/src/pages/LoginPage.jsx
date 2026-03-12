import { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Mail, Lock, User, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const [role, setRole] = useState("Patient");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const user = await login(email, password);
      if (user.role !== role) {
        setError(`Cannot login as ${role} with this account.`);
        return;
      }
      navigate(user.role === "Doctor" ? "/doctor" : "/patient");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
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

      {/* The main card */}
      <div 
        className="relative z-10 w-full max-w-[28rem] rounded-[2rem] p-8 pb-8 flex flex-col items-center"
        style={{
          background: 'rgba(255, 255, 255, 0.45)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.7)',
          boxShadow: '0 20px 50px rgba(0,0,0,0.06), inset 0 0 20px rgba(255,255,255,0.5)'
        }}
      >
        {/* Lotus Logo */}
        <div className="mb-4 relative">
          <svg width="70" height="50" viewBox="0 0 60 45" fill="none" xmlns="http://www.w3.org/2000/svg">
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
        </div>

        {/* Role Toggle */}
        <div 
          className="flex p-1 rounded-full mb-6 relative"
          style={{ 
            background: 'rgba(250, 248, 244, 0.7)',
            boxShadow: 'inset 0 1px 4px rgba(0,0,0,0.06), 0 1px 0 rgba(255,255,255,0.8)',
            border: '1px solid rgba(255,255,255,0.5)'
          }}
        >
          <button
            type="button"
            className={`relative px-8 py-1.5 text-sm rounded-full transition-all duration-300 z-10 ${role === "Patient" ? "text-white" : "text-[#7a7872] hover:text-[#504e4a]"}`}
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
            className={`relative px-8 py-1.5 text-sm rounded-full transition-all duration-300 z-10 ${role === "Doctor" ? "text-white" : "text-[#7a7872] hover:text-[#504e4a]"}`}
            onClick={() => setRole("Doctor")}
            style={role === "Doctor" ? { 
              background: 'linear-gradient(to right, #6D7F5C, #5C6E4A)',
              boxShadow: '0 2px 8px rgba(92,110,74,0.3), inset 0 1px 0 rgba(255,255,255,0.2)'
            } : {}}
          >
            Doctor
          </button>
        </div>

        {/* Header */}
        <h1 
          className="text-[28px] mb-1.5 text-center font-medium" 
          style={{ 
            fontFamily: "'Playfair Display', serif", 
            color: '#344036', 
            letterSpacing: '-0.01em',
            textShadow: '0 1px 1px rgba(255,255,255,0.9)'
          }}
        >
          Welcome Back
        </h1>
        <p className="text-[#6d6b65] text-[13px] mb-8 text-center px-4">
          Enter your details to access your planner
        </p>

        <form onSubmit={handleLogin} className="w-full space-y-4">
          {error && <div className="p-2.5 bg-red-50/80 text-red-600 border border-red-200/50 text-xs rounded-xl font-medium text-center">{error}</div>}
          
          <div className="space-y-1.5 w-full">
            <label className="text-[13px] text-[#4a4741] font-medium block pl-1">Email</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Mail className="h-4 w-4 text-[#8a8882] group-focus-within:text-[#6D7F5C] transition-colors" />
              </div>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#e2ddd3] text-[#4a4741] text-[13px] placeholder:text-[#a8a59d] focus:outline-none focus:border-[#6D7F5C]/50 focus:ring-4 focus:ring-[#718260]/10 transition-all"
                style={{ background: 'rgba(250, 248, 245, 0.6)' }}
              />
            </div>
          </div>
          
          <div className="space-y-1.5 w-full">
            <label className="text-[13px] text-[#4a4741] font-medium block pl-1">Password</label>
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                <Lock className="h-4 w-4 text-[#8a8882] group-focus-within:text-[#6D7F5C] transition-colors" />
              </div>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#e2ddd3] text-[#4a4741] text-[13px] tracking-widest placeholder:text-[#a8a59d] placeholder:tracking-normal focus:outline-none focus:border-[#6D7F5C]/50 focus:ring-4 focus:ring-[#718260]/10 transition-all"
                style={{ background: 'rgba(250, 248, 245, 0.6)' }}
              />
            </div>
          </div>
          
          <button
            type="submit"
            className="w-full mt-2 flex items-center justify-center gap-1.5 py-3 rounded-xl text-[#f9f7f4] text-[15px] font-medium transition-transform hover:scale-[1.01] active:scale-[0.99]"
            style={{
              background: 'linear-gradient(90deg, #4A5C3D 0%, #61774E 45%, #7D9264 100%)',
              boxShadow: '0 6px 16px rgba(104, 125, 84, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.25)',
              textShadow: '0 1px 2px rgba(0,0,0,0.15)'
            }}
          >
            Sign In <ArrowRight className="w-[18px] h-[18px] ml-1 opacity-90 stroke-[2.5]" />
          </button>
        </form>

        <div className="flex items-center w-full my-5 opacity-80">
          <div className="flex-grow border-t border-[#d8d3c7]"></div>
          <span className="flex-shrink-0 px-3 text-[#94918a] text-[13px]">Or</span>
          <div className="flex-grow border-t border-[#d8d3c7]"></div>
        </div>

        <button
          onClick={() => navigate('/guest')}
          type="button"
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-[#514f49] text-[14px] font-medium border border-[#dbd6ca] transition-colors hover:bg-white/60 mb-6"
          style={{ background: 'rgba(252, 250, 247, 0.5)' }}
        >
          <User className="w-[18px] h-[18px] opacity-70" /> Continue as Guest
        </button>

        <div className="text-[13px] text-[#73716a]">
          Don't have an account?{" "}
          <Link to="/signup" className="text-[#516143] font-medium hover:text-[#38452e] hover:underline transition-colors">
            Sign Up
          </Link>
        </div>

      </div>

      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&display=swap');
      `}} />
    </div>
  );
}
