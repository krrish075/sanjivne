import { Outlet, Link, useLocation } from "react-router-dom";
import { User } from "lucide-react";

export default function PatientLayout() {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  const navLinks = [
    { name: "Home", path: "/patient" },
    { name: "Consultation", path: "/patient/consultation" },
    { name: "Report", path: "/patient/report" },
    { name: "Appointments", path: "/patient/appointments" },
    { name: "Remainder", path: "/patient/remainder" },
    { name: "Profile", path: "/patient/profile" }
  ];

  return (
    <div 
      className="min-h-screen flex flex-col font-sans relative overflow-x-hidden text-[#344036]"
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
        background: 'radial-gradient(circle at 10% -10%, rgba(255,255,255,0.8) 0%, transparent 40%), radial-gradient(circle at 90% 10%, rgba(255,255,255,0.5) 0%, transparent 40%)',
      }} />

      {/* Navbar */}
      <header className="relative z-20 w-full px-6 md:px-12 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/patient" className="flex items-center gap-2 group">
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
        
        {/* Nav Links */}
        <nav className="hidden md:flex items-center gap-[3.5rem] mt-2 mr-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group pb-1 flex flex-col items-center">
              <Link 
                to={link.path}
                className={`text-[17.5px] font-medium transition-colors ${isActive(link.path) ? "text-[#1B8933]" : "text-[#1B8933] opacity-80 hover:opacity-100"}`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {link.name}
              </Link>
              {isActive(link.path) && (
                <div className="absolute -bottom-[2px] w-[120%] h-[1px] bg-[#5D6B60] opacity-60" />
              )}
            </div>
          ))}
        </nav>

        {/* Action Button */}
        <Link to="/patient/consultation">
          <button 
            className="px-7 py-2.5 rounded-full text-[#1d3d23] mt-2 font-medium text-[16px] transition-transform hover:scale-105"
            style={{
              background: '#8BE376',
              boxShadow: '0 4px 14px rgba(139, 227, 118, 0.4), inset 0 2px 4px rgba(255, 255, 255, 0.5)',
              fontFamily: "'Playfair Display', serif"
            }}
          >
            Try Sanjeevni
          </button>
        </Link>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow w-full h-full">
        <Outlet />
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&display=swap');
      `}} />
    </div>
  );
}
