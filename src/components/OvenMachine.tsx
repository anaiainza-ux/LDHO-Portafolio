import React from 'react';

interface OvenMachineProps {
  isHovered: boolean;
  isActive: boolean;
  onClick: () => void;
}

export const OvenMachine: React.FC<OvenMachineProps> = ({ isHovered, isActive, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="relative cursor-pointer transition-all duration-300 select-none group"
      style={{
        width: 150,
        height: 140,
        transform: isHovered || isActive ? 'scale(1.1) translateY(-8px)' : 'scale(1) translateY(0)',
        filter: isHovered || isActive 
          ? 'drop-shadow(0 0 12px rgba(134, 228, 242, 0.6)) drop-shadow(0 4px 10px rgba(0,0,0,0.5))' 
          : 'drop-shadow(0 4px 6px rgba(0,0,0,0.4))'
      }}
      id="oven-machine-spacial"
    >
      {/* Table footprint shadow/neon ripple */}
      <div 
        className={`absolute bottom-1 left-4 right-4 h-6 bg-cyan-500/10 rounded-full blur-sm transition-all duration-300 ${
          isHovered || isActive ? 'scale-125 bg-cyan-400/25' : 'scale-100'
        }`} 
      />
      
      {/* Pulsing glow ring beneath the machine */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-5 border border-cyan-400/30 rounded-full bg-cyan-400/5 animate-pulse-ring pointer-events-none" />

      {/* SVG Isometric Render of the Blue Laboratory Thermo-Oven */}
      <svg
        viewBox="0 0 200 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Metallic gradients for hyper-realistic look */}
          <linearGradient id="ovenTop" x1="100" y1="10" x2="100" y2="70" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ECEFF1" />
            <stop offset="100%" stopColor="#CFD8DC" />
          </linearGradient>
          <linearGradient id="ovenSide" x1="120" y1="50" x2="200" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#90A4AE" />
            <stop offset="100%" stopColor="#455A64" />
          </linearGradient>
          <linearGradient id="ovenLeftPanel" x1="40" y1="50" x2="10" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#ECEFF1" />
          </linearGradient>
          <linearGradient id="ovenBlueDoor" x1="40" y1="50" x2="120" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4A90E2" />
            <stop offset="50%" stopColor="#357ABD" />
            <stop offset="100%" stopColor="#1F4E79" />
          </linearGradient>
          <linearGradient id="glassReflection" x1="50" y1="70" x2="110" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#102A43" stopOpacity="0.95" />
            <stop offset="30%" stopColor="#1F3A52" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#84C5F4" stopOpacity="0.4" />
            <stop offset="70%" stopColor="#102A43" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#0B1A24" stopOpacity="0.95" />
          </linearGradient>
        </defs>

        {/* ================= 1. EXTRA SHADOWS (INNER BASE) ================= */}
        <polygon points="12,128 122,158 188,124 78,98" fill="#0C0A12" opacity="0.3" />

        {/* ================= 2. RIGHT-BACK SIDE PANEL (Recedence to Right) ================= */}
        {/* Visible side casing panel */}
        <polygon 
          points="120,53 186,41 186,113 120,131" 
          fill="url(#ovenSide)" 
          stroke="#37474F" 
          strokeWidth="1.2"
        />
        {/* Rear ventilation lines for realism */}
        <line x1="135" y1="62" x2="135" y2="110" stroke="#263238" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
        <line x1="145" y1="60" x2="145" y2="107" stroke="#263238" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
        <line x1="155" y1="58" x2="155" y2="104" stroke="#263238" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />
        <line x1="165" y1="56" x2="165" y2="101" stroke="#263238" strokeWidth="1" strokeDasharray="3,3" opacity="0.6" />

        {/* ================= 3. TOP OF CABINET ================= */}
        <polygon 
          points="12,41 120,53 186,41 78,31" 
          fill="url(#ovenTop)" 
          stroke="#455A64" 
          strokeWidth="1.2"
        />
        {/* Subtle physical safety catch/latch on top edge */}
        <polygon points="135,43 145,41 148,44 138,46" fill="#1C1A24" stroke="#000" strokeWidth="0.5" />

        {/* ================= 4. FRONT LEFT INSTRUMENT CONTROL PANEL (Recedence to Left-Front) ================= */}
        {/* White side-panel housing */}
        <polygon 
          points="12,41 42,44 42,120 12,112" 
          fill="url(#ovenLeftPanel)" 
          stroke="#37474F" 
          strokeWidth="1.2"
        />

        {/* Two Mini Digital LCD display screens with buttons under */}
        {/* Display Screen 1 (Green/Cyan illuminated readout) */}
        <polygon points="16,58 38,60 38,69 16,66" fill="#0F1F15" stroke="#78909C" strokeWidth="0.8" />
        <polygon points="17,59 37,61 37,68 17,65" fill="#C5E1A5" opacity="0.9" />
        <text x="27" y="65" fontSize="5" fontFamily="monospace" fontWeight="bold" fill="#2E7D32" textAnchor="middle" style={{ letterSpacing: '0.2px' }}>180.0°</text>

        {/* Display Screen 2 (Green/Cyan timing status readout) */}
        <polygon points="16,71 38,73 38,82 16,79" fill="#0F1F15" stroke="#78909C" strokeWidth="0.8" />
        <polygon points="17,72 37,74 37,81 17,78" fill="#C5E1A5" opacity="0.9" />
        <text x="27" y="78" fontSize="5" fontFamily="monospace" fontWeight="bold" fill="#2E7D32" textAnchor="middle" style={{ letterSpacing: '0.2px' }}>42:15</text>

        {/* Mini Buttons beneath the screen */}
        <circle cx="18" cy="85.5" r="1.2" fill="#E53935" stroke="#000" strokeWidth="0.3" /> {/* Red set/reset button */}
        <circle cx="23" cy="86" r="1" fill="#455A64" stroke="#000" strokeWidth="0.3" />
        <circle cx="27" cy="86.5" r="1" fill="#455A64" stroke="#000" strokeWidth="0.3" />
        <circle cx="31" cy="87" r="1" fill="#455A64" stroke="#000" strokeWidth="0.3" />

        {/* Rotary Dial / Large Knob */}
        <ellipse cx="27" cy="101" rx="5" ry="4" fill="#607D8B" stroke="#37474F" strokeWidth="0.8" />
        <ellipse cx="27" cy="100.2" rx="4.2" ry="3.2" fill="#37474F" />
        {/* Indicator mark on knob */}
        <line x1="27" y1="100" x2="24" y2="98" stroke="#ECEFF1" strokeWidth="1" />

        {/* Big Green Power Rocker Switch at bottom */}
        <polygon points="21,110 32,111 32,116 21,114" fill="#1B5E20" stroke="#000" strokeWidth="0.5" />
        <polygon points="22,109.5 31,110.5 31,114.5 22,113.5" fill="#81C784" />
        <text x="26.5" y="113.5" fontSize="4.5" color="#fff" fill="#1B5E20" fontWeight="bold" fontFamily="monospace" textAnchor="middle">I/O</text>

        {/* ================= 5. MAIN OVEN DOOR (Blue & Glass Window) ================= */}
        {/* Main Blue Door Base */}
        <polygon 
          points="42,44 120,53 120,131 42,120" 
          fill="url(#ovenBlueDoor)" 
          stroke="#2C5282" 
          strokeWidth="1.2"
        />

        {/* Rounded-Corner Window Ring Frame */}
        <polygon 
          points="55,59 107,65 107,113 55,107" 
          fill="#1A365D" 
          stroke="#1F2421" 
          strokeWidth="1.2"
        />

        {/* Interior Glass Plate with Racks / Trays Visual */}
        <polygon 
          points="57,61 105,66 105,111 57,105" 
          fill="url(#glassReflection)" 
        />

        {/* Steel Shelves Inside / Glass Reflection overlays closely matching the photo */}
        {/* Shelf Level 1 Container (Top Rack) */}
        <polygon points="57,75 105,80 105,81 57,76" fill="#90A4AE" opacity="0.4" />
        <line x1="57" y1="78" x2="105" y2="83.5" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.75" />
        {/* Shelf items or grid slats */}
        <line x1="65" y1="77" x2="65" y2="80" stroke="#ECEFF1" strokeWidth="0.5" opacity="0.6" />
        <line x1="75" y1="78.2" x2="75" y2="81.2" stroke="#ECEFF1" strokeWidth="0.5" opacity="0.6" />
        <line x1="85" y1="79.3" x2="85" y2="82.3" stroke="#ECEFF1" strokeWidth="0.5" opacity="0.6" />
        <line x1="95" y1="80.5" x2="95" y2="83.5" stroke="#ECEFF1" strokeWidth="0.5" opacity="0.6" />

        {/* Shelf Level 2 Container (Bottom Rack) */}
        <polygon points="57,91 105,96 105,97 57,92" fill="#90A4AE" opacity="0.4" />
        <line x1="57" y1="94" x2="105" y2="99.5" stroke="#FFFFFF" strokeWidth="0.8" opacity="0.75" />
        {/* Shelf items or grid slats */}
        <line x1="65" y1="93" x2="65" y2="96" stroke="#ECEFF1" strokeWidth="0.5" opacity="0.6" />
        <line x1="75" y1="94.2" x2="75" y2="97.2" stroke="#ECEFF1" strokeWidth="0.5" opacity="0.6" />
        <line x1="85" y1="95.3" x2="85" y2="98.3" stroke="#ECEFF1" strokeWidth="0.5" opacity="0.6" />
        <line x1="95" y1="96.5" x2="95" y2="99.5" stroke="#ECEFF1" strokeWidth="0.5" opacity="0.6" />

        {/* Highly polished glass glare shine across the panel diagonally */}
        <polygon points="65,62 105,67 85,108 57,105" fill="#FFFFFF" opacity="0.12" />
        <polygon points="75,63 85,64 70,107 60,105" fill="#FFFFFF" opacity="0.1" />

        {/* ================= 6. LARGE VERTICAL DOOR HANDLE ON THE ELEVATED SEAM ================= */}
        {/* Handles are attached vertically on the left edge of the blue door */}
        {/* Leftmost edge of door is at x=42. Handle will sit around x=44-48 */}
        
        {/* Handle background shadow */}
        <path d="M 44,65 L 48,65 L 48,95 L 44,95 Z" fill="#1A202C" opacity="0.4" />
        
        {/* Solid Handle body */}
        <path 
          d="M 44,63 L 47,63.2 L 47,95 L 44,94.5 Z" 
          fill="#37474F" 
          stroke="#1F2937" 
          strokeWidth="0.8" 
        />
        {/* Inner handle grip space */}
        <ellipse cx="44" cy="79" rx="1.5" ry="12" fill="#1C1A24" stroke="#000" strokeWidth="0.4" />
        {/* Handle highlight */}
        <path d="M 45,64.2 L 45.5,64.2 L 45.5,93.5 L 45,93 Z" fill="#90A4AE" opacity="0.6" />

        {/* ================= 7. CYAN FOCUS ARROW/INDICATOR TAG INSIDE HOTSPOT BOX ================= */}
        {(isHovered || isActive) && (
          <g transform="translate(100, -10)">
            <rect x="-35" y="-12" width="70" height="15" rx="3" fill="#16141F" stroke="#86E4F2" strokeWidth="1" />
            <text x="0" y="-1" fontSize="7.5" fill="#86E4F2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">ACTIVO</text>
            <polygon points="-4,3 0,8 4,3" fill="#86E4F2" />
          </g>
        )}
      </svg>
    </div>
  );
};
