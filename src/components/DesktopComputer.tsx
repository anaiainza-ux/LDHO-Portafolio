import React from 'react';

interface DesktopComputerProps {
  isHovered: boolean;
  isActive: boolean;
  onClick: () => void;
}

export const DesktopComputer: React.FC<DesktopComputerProps> = ({ isHovered, isActive, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="relative cursor-pointer transition-all duration-300 select-none group"
      style={{
        width: 180,
        height: 150,
        transform: isHovered || isActive ? 'scale(1.1) translateY(-8px)' : 'scale(1) translateY(0)',
        filter: isHovered || isActive 
          ? 'drop-shadow(0 0 16px rgba(134, 228, 242, 0.8)) drop-shadow(0 6px 14px rgba(0,0,0,0.65))' 
          : 'drop-shadow(0 4px 6px rgba(0,0,0,0.45))'
      }}
      id="desktop-computer-spacial"
    >
      {/* Table footprint shadow / custom neon glow underneath */}
      <div 
        className={`absolute bottom-2 left-10 right-10 h-4 bg-cyan-500/15 rounded-full blur-md transition-all duration-300 ${
          isHovered || isActive ? 'scale-125 bg-cyan-400/35' : 'scale-100'
        }`} 
      />
      
      {/* Pulsing glow ring beneath the workstation */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-24 h-4 border border-cyan-400/30 rounded-full bg-cyan-400/5 animate-pulse-ring pointer-events-none" />

      {/* SVG Isometric Design of an Extra Large 32" Widescreen Lab Monitor & Keyboard */}
      <svg
        viewBox="0 0 180 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="monitorBezel" x1="5" y1="5" x2="175" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E293B" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>

          <linearGradient id="monitorScreen" x1="10" y1="10" x2="170" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B0F19" />
            <stop offset="40%" stopColor="#0F3B40" />
            <stop offset="80%" stopColor="#115E59" />
            <stop offset="100%" stopColor="#05B3A1" />
          </linearGradient>

          <linearGradient id="chassisStand" x1="80" y1="85" x2="100" y2="125" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          <linearGradient id="glassReflection" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 0.18)" />
            <stop offset="35%" stopColor="rgba(255, 255, 255, 0.0)" />
            <stop offset="100%" stopColor="rgba(134, 228, 242, 0.1)" />
          </linearGradient>
        </defs>

        {/* ================= 1. THE STURDY COMPUTER STAND & BASE ================= */}
        {/* Support Stand Base (Flat rectangular prism resting on desk) */}
        <polygon points="66,122  114,122  122,128  58,128" fill="#1E293B" stroke="#0F172A" strokeWidth="0.8" />
        <polygon points="58,128  122,128  120,132  56,132" fill="#0F172A" />

        {/* Metallic Support Column (Goes straight up from base) */}
        <polygon points="84,88  96,88  98,124  82,124" fill="url(#chassisStand)" stroke="#1F2937" strokeWidth="0.5" />
        {/* Cable hook accent of stand */}
        <path d="M 86,98 L 94,98 L 94,108 L 86,108 Z" fill="#0F172A" opacity="0.6" />


        {/* ================= 2. EXTRA LARGE ULTRA-WIDE MONITOR ASSEMBLY ================= */}
        {/* Rear structural housing */}
        <polygon points="7,7  173,7  173,93  7,93" fill="#0F172A" />

        {/* Bezel (Extra large screen frame) */}
        <polygon points="5,5  175,5  175,91  5,91" fill="url(#monitorBezel)" stroke="#334155" strokeWidth="1" />
        
        {/* Glowing Science-Grade Liquid Crystal Panel */}
        <polygon points="10,10  170,10  170,86  10,86" fill="url(#monitorScreen)" stroke="#0D9488" strokeWidth="0.6" />

        {/* Glass screen reflection overlay */}
        <polygon points="10,10  170,10  170,86  10,86" fill="url(#glassReflection)" />

        {/* ================= 3. SCIENTIFIC SCREEN GRAPHICS ================= */}
        {/* Graphic grid lines representing spatial coordinates */}
        <line x1="10" y1="24" x2="170" y2="24" stroke="#FFFFFF" strokeWidth="0.4" opacity="0.08" />
        <line x1="10" y1="38" x2="170" y2="38" stroke="#FFFFFF" strokeWidth="0.4" opacity="0.08" />
        <line x1="10" y1="52" x2="170" y2="52" stroke="#FFFFFF" strokeWidth="0.4" opacity="0.08" />
        <line x1="10" y1="66" x2="170" y2="66" stroke="#FFFFFF" strokeWidth="0.4" opacity="0.08" />

        {/* Simulated LDHO molecular analysis histogram & curves */}
        {/* Dynamic Sine-wave spectrum peaks */}
        <path d="M 15,62 Q 25,24 40,55 T 80,65 T 120,38 T 165,58" stroke="#86E4F2" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.95" />
        <path d="M 15,62 Q 25,36 40,55 T 80,65 T 120,48 T 165,58" stroke="#10B981" strokeWidth="1.3" strokeLinecap="round" fill="none" opacity="0.75" />

        {/* Coordinate dot markers on molecular peaks */}
        <circle cx="32" cy="38" r="3" fill="#FFFFFF" className="animate-ping" />
        <circle cx="32" cy="38" r="1.5" fill="#86E4F2" />
        <line x1="32" y1="38" x2="32" y2="62" stroke="#86E4F2" strokeWidth="0.5" strokeDasharray="2,2" />

        <circle cx="120" cy="38" r="1.5" fill="#10B981" />

        {/* Bottom stats/terminal dashboard bar */}
        <rect x="14" y="72" width="152" height="11" rx="1.5" fill="#09080F" opacity="0.85" stroke="#1E293B" strokeWidth="0.5" />
        <text x="20" y="80" fill="#86E4F2" fontSize="5.5" fontFamily="monospace" letterSpacing="0.5">INVESTIGADORES LDHO // CONSOLA ACTIVA</text>
        <circle cx="160" cy="77.5" r="1.5" fill="#10B981" className="animate-pulse" />

        {/* Small molecular structural diagram drawing in the upper corners */}
        <rect x="135" y="14" width="30" height="22" rx="1.5" fill="#16202C" opacity="0.65" stroke="#F59E0B" strokeWidth="0.5" />
        <circle cx="145" cy="25" r="3.5" fill="none" stroke="#F59E0B" strokeWidth="0.8" />
        <circle cx="156" cy="20" r="2.5" fill="#F59E0B" />
        <line x1="148" y1="25" x2="153.5" y2="21.5" stroke="#F59E0B" strokeWidth="0.8" />

        {/* Top central web camera */}
        <circle cx="90" cy="7.5" r="1.2" fill="#475569" />


        {/* ================= 4. DESKTOP KEYBOARD (Resting on table below stand) ================= */}
        {/* Isometric representation of a sleek keyboard */}
        {/* Shadow */}
        <polygon points="46,131  134,131  128,139  40,139" fill="#06050a" opacity="0.55" />
        {/* Solid chassis */}
        <polygon points="46,129  134,129  132,131  44,131" stroke="#475569" strokeWidth="0.5" fill="#334155" />
        <polygon points="46,129  134,129  128,136  40,136" fill="#1E293B" stroke="#0F172A" strokeWidth="0.5" />
        {/* Keyboard keys stripes */}
        <line x1="52" y1="131" x2="124" y2="131" stroke="#64748B" strokeWidth="1" strokeDasharray="3,2" />
        <line x1="50" y1="133" x2="122" y2="133" stroke="#64748B" strokeWidth="1" strokeDasharray="4,2" />
        <line x1="48" y1="135" x2="120" y2="135" stroke="#64748B" strokeWidth="1" strokeDasharray="2,3" />


        {/* ================= 5. INTERACTIVE FLOATING HOVER NAME ================= */}
        {(isHovered || isActive) && (
          <g transform="translate(90, -4)">
            <rect x="-42" y="-12" width="84" height="15" rx="3" fill="#16141F" stroke="#86E4F2" strokeWidth="1" />
            <text x="0" y="-1" fontSize="7" fill="#86E4F2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">CONSOLA LDHO</text>
            <polygon points="-4,3 0,8 4,3" fill="#86E4F2" />
          </g>
        )}
      </svg>
    </div>
  );
};
