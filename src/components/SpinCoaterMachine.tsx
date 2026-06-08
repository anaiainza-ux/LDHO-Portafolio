import React from 'react';

interface SpinCoaterMachineProps {
  isHovered: boolean;
  isActive: boolean;
  onClick: () => void;
}

export const SpinCoaterMachine: React.FC<SpinCoaterMachineProps> = ({ isHovered, isActive, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="relative cursor-pointer transition-all duration-300 select-none group"
      style={{
        width: 150,
        height: 140,
        transform: isHovered || isActive ? 'scale(1.1) translateY(-8px)' : 'scale(1) translateY(0)',
        filter: isHovered || isActive 
          ? 'drop-shadow(0 0 12px rgba(134, 228, 242, 0.7)) drop-shadow(0 4px 10px rgba(0,0,0,0.5))' 
          : 'drop-shadow(0 4px 6px rgba(0,0,0,0.4))'
      }}
      id="spin-coater-machine-spacial"
    >
      {/* Table footprint shadow/neon ripple */}
      <div 
        className={`absolute bottom-1 left-4 right-4 h-6 bg-cyan-500/10 rounded-full blur-sm transition-all duration-300 ${
          isHovered || isActive ? 'scale-125 bg-cyan-400/25' : 'scale-100'
        }`} 
      />
      
      {/* Pulsing glow ring beneath the machine */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-5 border border-cyan-400/30 rounded-full bg-cyan-400/5 animate-pulse-ring pointer-events-none" />

      {/* SVG Isometric Render of the Metallic Spin Coater / Spin-Coating Machine */}
      <svg
        viewBox="0 0 200 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Gradients for high-fidelity metal & design surfaces */}
          <linearGradient id="metalBody" x1="40" y1="40" x2="160" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="20%" stopColor="#ECEFF1" />
            <stop offset="70%" stopColor="#B0BEC5" />
            <stop offset="100%" stopColor="#78909C" />
          </linearGradient>

          <linearGradient id="metalSide" x1="120" y1="50" x2="200" y2="140" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ECEFF1" />
            <stop offset="50%" stopColor="#90A4AE" />
            <stop offset="100%" stopColor="#37474F" />
          </linearGradient>

          <linearGradient id="lidGradient" x1="70" y1="30" x2="160" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#ECEFF1" />
          </linearGradient>

          <linearGradient id="bluePanel" x1="50" y1="60" x2="100" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4184F3" />
            <stop offset="100%" stopColor="#1E4E9D" />
          </linearGradient>

          <linearGradient id="ledScreen" x1="68" y1="70" x2="95" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#101827" />
            <stop offset="100%" stopColor="#1F2937" />
          </linearGradient>
        </defs>

        {/* ================= 1. FEET (RUBBER STANDS) ================= */}
        {/* Foot Left */}
        <ellipse cx="38" cy="144" rx="4.5" ry="3.5" fill="#1e1b24" stroke="#0C0A12" strokeWidth="0.8" />
        <ellipse cx="38" cy="142" rx="4.5" ry="2.5" fill="#37474F" />

        {/* Foot Center */}
        <ellipse cx="106" cy="158" rx="5" ry="4" fill="#1e1b24" stroke="#0C0A12" strokeWidth="0.8" />
        <ellipse cx="106" cy="155" rx="5" ry="3" fill="#37474F" />

        {/* Foot Right */}
        <ellipse cx="178" cy="138" rx="4.5" ry="3.5" fill="#1e1b24" stroke="#0C0A12" strokeWidth="0.8" />
        <ellipse cx="178" cy="136" rx="4.5" ry="2.5" fill="#37474F" />

        {/* ================= 2. MAIN BODY ASSEMBLY ================= */}
        {/* Main slanted front panel (Left) */}
        <polygon 
          points="13,92  96,134  96,151  13,109" 
          fill="url(#metalBody)" 
          stroke="#455A64" 
          strokeWidth="1.2"
        />

        {/* Leftmost corner vertical support */}
        <polygon 
          points="13,92  28,52  13,109" 
          fill="#ECEFF1" 
          opacity="0.4"
        />

        {/* Under-slope vertical panel (slanted left face) */}
        <polygon 
          points="13,92  85,46  122,54  96,134" 
          fill="url(#metalBody)" 
          stroke="#455A64" 
          strokeWidth="1.2"
        />

        {/* Front slanted face where control panel sits */}
        <polygon 
          points="13,92  28,52  118,66  96,134" 
          fill="url(#metalBody)" 
          stroke="#455A64" 
          strokeWidth="1.2"
        />

        {/* Right side casing panel (Vertical & deep gray) */}
        <polygon 
          points="118,66  188,52  188,124  96,134" 
          fill="url(#metalSide)" 
          stroke="#37474F" 
          strokeWidth="1.2"
        />

        {/* Highlight strip on right panel's shoulder */}
        <polygon 
          points="118,66  188,52  188,58  118,71" 
          fill="#ECEFF1" 
          opacity="0.3"
        />

        {/* Top-facing horizontal plate (where lid is embedded) */}
        <polygon 
          points="28,52  110,40  188,52  118,66" 
          fill="url(#metalBody)" 
          stroke="#455A64" 
          strokeWidth="1.2"
        />

        {/* Subtle step-out / overhang outline on right vertical side for depth */}
        <polygon 
          points="118,66  118,74  188,60  188,52" 
          fill="#37474F" 
          opacity="0.65" 
        />

        {/* ================= 3. SPIN COATER LID (CHAMBER LID) ================= */}
        {/* Flat circular base recessed ring inside top plate */}
        <ellipse cx="112" cy="51" rx="46" ry="16" fill="#1C2127" stroke="#37474F" strokeWidth="1" />
        
        {/* The beautiful white acrylic circular dome lid */}
        <ellipse cx="112" cy="50" rx="44" ry="14.5" fill="url(#lidGradient)" stroke="#78909C" strokeWidth="0.8" />
        
        {/* Outer glass border sheen effect */}
        <ellipse cx="112" cy="49" rx="40" ry="12.5" fill="none" stroke="#FFFFFF" strokeWidth="1" opacity="0.8" />

        {/* Lid grab-handle (U-shape in perspective in the center of the lid) */}
        {/* Left post of handle */}
        <line x1="104" y1="46" x2="104" y2="34" stroke="#263238" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="104" y1="46" x2="104" y2="34" stroke="#90A4AE" strokeWidth="1" strokeLinecap="round" />
        {/* Right post of handle */}
        <line x1="120" y1="47.5" x2="120" y2="35.5" stroke="#263238" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="120" y1="47.5" x2="120" y2="35.5" stroke="#90A4AE" strokeWidth="1" strokeLinecap="round" />
        {/* Horizontal bar of handle */}
        <line x1="104" y1="34" x2="120" y2="35.5" stroke="#1A202C" strokeWidth="3" strokeLinecap="round" />
        <line x1="104" y1="34" x2="120" y2="35.5" stroke="#B0BEC5" strokeWidth="1.2" strokeLinecap="round" />

        {/* ================= 4. BLUE SLOPE DIGITAL CONTROL PANEL ================= */}
        {/* Blue Bezel base aligned with slant of the front face */}
        {/* Top-Left: (48, 68), Top-Right: (98, 77), Bottom-Right: (90, 115), Bottom-Left: (50, 105) */}
        <polygon 
          points="50,71  98,80  90,115  44,103" 
          fill="url(#bluePanel)" 
          stroke="#0D47A1" 
          strokeWidth="1.2"
          rx="4" 
        />

        {/* Display black OLED screen area */}
        <polygon 
          points="58,76  95,83  89,109  54,101" 
          fill="url(#ledScreen)" 
          stroke="#1E1E2F" 
          strokeWidth="1" 
        />

        {/* LED Text Readout (2500 RPM) */}
        {/* Emulating glowing segments */}
        <text 
          x="73" 
          y="92" 
          transform="rotate(10, 73, 92)"
          fontSize="11.5" 
          fontFamily="monospace" 
          fontWeight="black" 
          fill="#86E4F2" 
          textAnchor="middle" 
          style={{ letterSpacing: '0.4px', filter: 'drop-shadow(0px 0px 2px rgba(134,228,242,0.8))' }}
        >
          2500
        </text>
        <text 
          x="75" 
          y="100.5" 
          transform="rotate(10, 75, 100)"
          fontSize="5.5" 
          fontFamily="sans-serif" 
          fontWeight="bold" 
          fill="#FFFFFF" 
          opacity="0.9"
          textAnchor="middle" 
          style={{ letterSpacing: '0.3px' }}
        >
          RPM
        </text>

        {/* 3 Buttons vertically stacked on the left side of the blue bezel */}
        {/* Button 1: Up Arrow button at top left of display */}
        <ellipse cx="48" cy="76" rx="2.5" ry="2" fill="#1A202C" stroke="#455A64" strokeWidth="0.5" />
        <path d="M 48,74.5 L 49.5,76.8 L 46.5,76.8 Z" fill="#E2E8F0" />

        {/* Button 2: Select Square button at middle left */}
        <ellipse cx="46.5" cy="85" rx="2.5" ry="2" fill="#1A202C" stroke="#455A64" strokeWidth="0.5" />
        <rect x="45" y="84" width="3" height="2" rx="0.5" fill="#E2E8F0" />

        {/* Button 3: Down Arrow button at bottom left */}
        <ellipse cx="45" cy="94" rx="2.5" ry="2" fill="#1A202C" stroke="#455A64" strokeWidth="0.5" />
        <path d="M 45,95 L 46.5,92.5 L 43.5,92.5 Z" fill="#E2E8F0" />

        {/* Highlighting on metallic edges */}
        <line x1="14" y1="92" x2="95" y2="133" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />
        <line x1="28" y1="52" x2="118" y2="66" stroke="#FFFFFF" strokeWidth="1" opacity="0.45" />

        {/* ================= 5. CYAN ACTIVE INDICATOR AT TOP OF HOTSPOT BOX ================= */}
        {(isHovered || isActive) && (
          <g transform="translate(112, 5)">
            <rect x="-35" y="-12" width="70" height="15" rx="3" fill="#16141F" stroke="#86E4F2" strokeWidth="1" />
            <text x="0" y="-1" fontSize="7.5" fill="#86E4F2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">ACTIVO</text>
            <polygon points="-4,3 0,8 4,3" fill="#86E4F2" />
          </g>
        )}
      </svg>
    </div>
  );
};
