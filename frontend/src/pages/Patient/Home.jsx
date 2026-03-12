export default function Home() {
  return (
    <div className="w-full h-[calc(100vh-80px)] px-6 md:px-16 flex flex-col md:flex-row items-center justify-between">
      
      {/* Left Text & Cards */}
      <div className="flex-1 max-w-[550px] space-y-8 z-10 pt-10 md:pt-0">
        <div className="space-y-4">
          <h1 
            className="text-[46px] leading-[1.25] text-[#1B8933] font-normal tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif", textShadow: '0 1px 1px rgba(255,255,255,0.8)' }}
          >
            Healthcare, Reimagined <br />
            with Intelligence
          </h1>
          <p className="text-[#1B8933] text-[16px] max-w-[420px] leading-relaxed opacity-90 pb-2">
            AI-powered medical assistance inspired by trust, <br />
            speed, and human-centered healing.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-2 gap-4 max-w-[360px]">
          
          {/* Card 1 */}
          <div className="bg-gradient-to-br from-[#ffffff] via-[#f9f8f4] to-[#f1ebd9] rounded-[1.25rem] p-4 border-t border-l border-white/80 border-b border-r border-[#e8e4d9]/50 flex flex-col items-center justify-center text-center shadow-[0_4px_15px_rgba(0,0,0,0.04),inset_0_1px_4px_rgba(255,255,255,0.7)] hover:shadow-[0_8px_20px_rgba(27,137,51,0.08)] transition-all cursor-pointer group">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1B8933] to-[#2B4B31] flex items-center justify-center mb-3 shadow-inner group-hover:scale-105 transition-transform">
               <svg className="w-[22px] h-[22px] text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
               </svg>
            </div>
            <h3 className="text-[#344036] text-[12.5px] font-bold mb-1 tracking-tight">Voice Call Assistant</h3>
            <p className="text-[9px] text-[#7a7872] leading-[1.3] mb-3 px-1">Consult with our AI doctor through voice chat for assistance.</p>
            <div className="w-[85%] h-[1px] bg-gradient-to-r from-transparent via-[#dcd8ce] to-transparent mb-2.5 opacity-60" />
            <button className="flex items-center justify-center text-[10px] text-[#4a4741] font-medium bg-gradient-to-b from-[#f2efeb] to-[#e4e0d4] border border-[#d8d3c5]/50 px-3 py-1.5 rounded-full w-[90%] group-hover:bg-[#e4dfd3] transition-colors shadow-sm">
              <span className="opacity-50 mr-1.5">›</span> Start Call <span className="opacity-0 w-3"></span>
            </button>
          </div>

          {/* Card 2 */}
          <div className="bg-gradient-to-br from-[#ffffff] via-[#f9f8f4] to-[#f1ebd9] rounded-[1.25rem] p-4 border-t border-l border-white/80 border-b border-r border-[#e8e4d9]/50 flex flex-col items-center justify-center text-center shadow-[0_4px_15px_rgba(0,0,0,0.04),inset_0_1px_4px_rgba(255,255,255,0.7)] hover:shadow-[0_8px_20px_rgba(27,137,51,0.08)] transition-all cursor-pointer group">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#8FD465] to-[#5BAD36] flex items-center justify-center mb-3 shadow-inner group-hover:scale-105 transition-transform">
               <svg className="w-[22px] h-[22px] text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
               </svg>
            </div>
            <h3 className="text-[#344036] text-[12.5px] font-bold mb-1 tracking-tight">Smart Triage</h3>
            <p className="text-[9px] text-[#7a7872] leading-[1.3] mb-3 px-1">Identify critical cases and prioritize care efficiently.</p>
            <div className="w-[85%] h-[1px] bg-gradient-to-r from-transparent via-[#dcd8ce] to-transparent mb-2.5 opacity-60" />
            <button className="flex items-center justify-center text-[10px] text-[#4a4741] font-medium bg-gradient-to-b from-[#f2efeb] to-[#e4e0d4] border border-[#d8d3c5]/50 px-3 py-1.5 rounded-full w-[90%] group-hover:bg-[#e4dfd3] transition-colors shadow-sm">
              <span className="opacity-50 mr-1.5">›</span> View Details <span className="opacity-50 ml-1.5">›</span>
            </button>
          </div>

          {/* Card 3 */}
          <div className="bg-gradient-to-br from-[#ffffff] via-[#f9f8f4] to-[#f1ebd9] rounded-[1.25rem] p-4 border-t border-l border-white/80 border-b border-r border-[#e8e4d9]/50 flex flex-col items-center justify-center text-center shadow-[0_4px_15px_rgba(0,0,0,0.04),inset_0_1px_4px_rgba(255,255,255,0.7)] hover:shadow-[0_8px_20px_rgba(27,137,51,0.08)] transition-all cursor-pointer group">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#EAF2E8] to-[#D5E6D0] border border-[#c2d9ba] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shadow-sm">
               <svg className="w-[20px] h-[20px] text-[#1B8933]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
               </svg>
            </div>
            <h3 className="text-[#344036] text-[12.5px] font-bold mb-1 tracking-tight">Doctor Dashboard</h3>
            <p className="text-[9px] text-[#7a7872] leading-[1.3] mb-3 px-1">AI generated summaries and smart solutions for doctors.</p>
            <div className="w-[85%] h-[1px] bg-gradient-to-r from-transparent via-[#dcd8ce] to-transparent mb-2.5 opacity-60" />
            <button className="flex items-center justify-center text-[10px] text-[#4a4741] font-medium bg-gradient-to-b from-[#f2efeb] to-[#e4e0d4] border border-[#d8d3c5]/50 px-3 py-1.5 rounded-full w-[90%] group-hover:bg-[#e4dfd3] transition-colors shadow-sm">
              <span className="opacity-50 mr-1.5">›</span> View Summary <span className="opacity-50 ml-1.5">›</span>
            </button>
          </div>

          {/* Card 4 */}
          <div className="bg-gradient-to-br from-[#ffffff] via-[#f9f8f4] to-[#f1ebd9] rounded-[1.25rem] p-4 border-t border-l border-white/80 border-b border-r border-[#e8e4d9]/50 flex flex-col items-center justify-center text-center shadow-[0_4px_15px_rgba(0,0,0,0.04),inset_0_1px_4px_rgba(255,255,255,0.7)] hover:shadow-[0_8px_20px_rgba(27,137,51,0.08)] transition-all cursor-pointer group">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#1B8933] to-[#125c22] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform shadow-inner">
               <svg className="w-[20px] h-[20px] text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                 <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
               </svg>
            </div>
            <h3 className="text-[#344036] text-[12.5px] font-bold mb-1 tracking-tight">Appointment Booking</h3>
            <p className="text-[9px] text-[#7a7872] leading-[1.3] mb-3 px-1">Book doctor appointments effortlessly and manage schedules.</p>
            <div className="w-[85%] h-[1px] bg-gradient-to-r from-transparent via-[#dcd8ce] to-transparent mb-2.5 opacity-60" />
            <button className="flex items-center justify-center text-[10px] text-[#4a4741] font-medium bg-gradient-to-b from-[#f2efeb] to-[#e4e0d4] border border-[#d8d3c5]/50 px-3 py-1.5 rounded-full w-[90%] group-hover:bg-[#e4dfd3] transition-colors shadow-sm">
              <span className="opacity-0 w-[0px]"></span> View Summary <span className="opacity-50 ml-1.5">›</span>
            </button>
          </div>
          
        </div>
      </div>

      {/* Right Hero Image / Orb Wrapper */}
      <div className="flex-1 relative h-full min-h-[500px] flex items-center justify-center right-[-5%] z-0 pointer-events-none scale-[1.1]">
        {/* Outer glowing ambiance */}
        <div className="w-[500px] h-[500px] rounded-full flex flex-col items-center justify-center relative">
           <div className="absolute inset-0 rounded-full opacity-40 mix-blend-screen" style={{ background: 'radial-gradient(circle, rgba(144,238,144,0.4) 0%, rgba(34,139,34,0.05) 50%, transparent 80%)' }} />
           
           {/* Stardust Rings Behind Orb */}
           <div className="absolute top-[5%] left-[5%] w-[90%] h-[90%] rounded-full border border-[#FFF8E1]/30 border-t-[#FFF8E1]/80 rotate-45" />
           <div className="absolute top-[10%] left-[10%] w-[80%] h-[80%] rounded-full border-[2px] border-[#FFF8E1]/20 border-l-[#FFF8E1]/70 -rotate-12" />
           <div className="absolute top-[18%] left-[18%] w-[64%] h-[64%] rounded-full border-[1.5px] border-[#aaffaa]/40 rotate-90" />
           
           {/* Inner glowing core globe */}
           <div className="w-[380px] h-[380px] rounded-full border-[3px] border-[#4caf50]/80 relative flex items-center justify-center bg-gradient-to-t from-[#013220] via-[#1b5e20] to-[#a5d6a7] shadow-[0_0_80px_rgba(76,175,80,0.6),inset_0_0_60px_rgba(255,255,255,0.4)] overflow-hidden">
             
             {/* Glass specular highlight on the top left of the orb */}
             <div className="absolute top-[5%] left-[10%] w-[70%] h-[40%] rounded-[50%] bg-[#ffffff]/30 rotate-[-15deg] blur-[8px]" />
             
             {/* Intense bottom light source */}
             <div className="absolute -bottom-[20%] w-[80%] h-[50%] bg-gradient-to-t from-[#ffffff] to-transparent blur-[30px] opacity-90" />

             {/* Intricate Lotus SVG Logo matching screenshot */}
             <svg width="220" height="220" viewBox="0 0 100 100" className="drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] z-10 filter drop-shadow(0px 0px 8px rgba(165,214,167,0.8))">
                <defs>
                   <linearGradient id="petalDark" x1="50" y1="10" x2="50" y2="90" gradientUnits="userSpaceOnUse">
                     <stop offset="0%" stopColor="#81c784" />
                     <stop offset="60%" stopColor="#2e7d32" />
                     <stop offset="100%" stopColor="#1b5e20" />
                   </linearGradient>
                   <linearGradient id="petalLight" x1="50" y1="10" x2="50" y2="90" gradientUnits="userSpaceOnUse">
                     <stop offset="0%" stopColor="#c8e6c9" />
                     <stop offset="60%" stopColor="#66bb6a" />
                     <stop offset="100%" stopColor="#388e3c" />
                   </linearGradient>
                   <linearGradient id="goldTrim" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
                     <stop offset="0%" stopColor="#fff59d" />
                     <stop offset="50%" stopColor="#fbc02d" />
                     <stop offset="100%" stopColor="#f57f17" />
                   </linearGradient>
                 </defs>

                 {/* Back Petals */}
                 <path d="M50 15 C75 35 95 60 90 75 C85 90 60 85 50 85 C40 85 15 90 10 75 C5 60 25 35 50 15 Z" fill="url(#petalDark)" stroke="url(#goldTrim)" strokeWidth="1"/>
                 
                 {/* Mid Petals */}
                 <path d="M50 20 C65 40 85 65 75 80 C65 85 55 80 50 80 C45 80 35 85 25 80 C15 65 35 40 50 20 Z" fill="url(#petalLight)" stroke="url(#goldTrim)" strokeWidth="1.5"/>
                 
                 {/* Main Front Petal */}
                 <path d="M50 25 C55 50 70 70 65 85 C55 85 50 80 50 80 C50 80 45 85 35 85 C30 70 45 50 50 25 Z" fill="#a5d6a7" stroke="url(#goldTrim)" strokeWidth="2"/>

                 {/* Medical Cross Center */}
                 <rect x="42" y="38" width="16" height="40" fill="#E8F5E9" rx="2" />
                 <rect x="30" y="50" width="40" height="16" fill="#E8F5E9" rx="2" />
                 
                 {/* Vitality line through the cross */}
                 <path d="M35 58 L42 58 L46 45 L54 70 L58 58 L65 58" fill="none" stroke="#2e7d32" strokeWidth="2" strokeLinejoin="round" />
             </svg>
           </div>
           
           {/* Detailed Bottom Podium */}
           <div className="absolute bottom-[2%] w-[420px] h-[55px] flex items-center justify-center">
             {/* Bottom base shadow */}
             <div className="absolute w-[440px] h-[60px] rounded-[100%] bg-black/40 blur-[10px]" />
             
             {/* Golden Ring */}
             <div className="absolute w-[420px] h-[50px] rounded-[100%] border-[4px] border-[#fbc02d] shadow-[0_0_20px_#fbc02d,inset_0_0_15px_#fbc02d] z-10" />
             
             {/* Dark Green Platform Floor */}
             <div className="absolute w-[410px] h-[45px] rounded-[100%] bg-gradient-to-t from-[#013220] to-[#2e7d32] border border-[#a5d6a7] z-[11] shadow-inner" />
             
             {/* Intense floor light reflection from orb */}
             <div className="absolute w-[200px] h-[20px] rounded-[100%] bg-white/80 blur-[8px] z-[12] top-[15px]" />
           </div>
           
           {/* Floating Sparkles around orb */}
           <div className="absolute top-[20%] left-[10%] w-1.5 h-1.5 bg-yellow-100 rounded-full shadow-[0_0_10px_#fff] animate-pulse" />
           <div className="absolute top-[60%] right-[5%] w-2 h-2 bg-yellow-200 rounded-full shadow-[0_0_15px_#fff] animate-ping" />
           <div className="absolute bottom-[25%] left-[20%] w-1 h-1 bg-white rounded-full shadow-[0_0_8px_#fff] animate-pulse" style={{ animationDelay: '0.5s'}} />
        </div>
      </div>
    </div>
  );
}
