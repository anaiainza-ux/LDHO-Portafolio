import React from 'react';

interface PipetteSensorSetProps {
  isHovered: boolean;
  isActive: boolean;
  onClick: () => void;
}

export const PipetteSensorSet: React.FC<PipetteSensorSetProps> = ({ isHovered, isActive, onClick }) => {
  return (
    <div 
      onClick={onClick}
      className="relative cursor-pointer transition-all duration-300 select-none group"
      style={{
        width: 140,
        height: 120,
        transform: isHovered || isActive ? 'scale(1.1) translateY(-8px)' : 'scale(1) translateY(0)',
        filter: isHovered || isActive 
          ? 'drop-shadow(0 0 12px rgba(134, 228, 242, 0.7)) drop-shadow(0 4px 10px rgba(0,0,0,0.5))' 
          : 'drop-shadow(0 4px 6px rgba(0,0,0,0.4))'
      }}
      id="pipette-sensor-spacial"
    >
      {/* Table footprint shadow/neon ripple */}
      <div 
        className={`absolute bottom-1 left-4 right-4 h-5 bg-cyan-500/10 rounded-full blur-md transition-all duration-300 ${
          isHovered || isActive ? 'scale-125 bg-cyan-400/25' : 'scale-100'
        }`} 
      />
      
      {/* Pulsing glow ring beneath the devices */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-20 h-5 border border-cyan-400/30 rounded-full bg-cyan-400/5 animate-pulse-ring pointer-events-none" />

      {/* SVG Isometric Render of the Micro-pipette and Gold IDE biosensors */}
      <svg
        viewBox="0 0 160 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Micro-pipette Gradients */}
          <linearGradient id="pipetteBody" x1="60" y1="10" x2="100" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FAFAFA" />
            <stop offset="40%" stopColor="#F1F5F9" />
            <stop offset="80%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>

          <linearGradient id="pipettePinkAccent" x1="70" y1="15" x2="85" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDA4AF" />
            <stop offset="50%" stopColor="#F43F5E" />
            <stop offset="100%" stopColor="#BE123C" />
          </linearGradient>

          <linearGradient id="pipettePlunger" x1="85" y1="5" x2="95" y2="15" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDA4AF" />
            <stop offset="100%" stopColor="#E11D48" />
          </linearGradient>

          {/* Biosensor Gold electrodes Gradients */}
          <linearGradient id="sensorGold" x1="15" y1="100" x2="60" y2="120" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FDE047" />
            <stop offset="30%" stopColor="#EAB308" />
            <stop offset="70%" stopColor="#CA8A04" />
            <stop offset="100%" stopColor="#A16207" />
          </linearGradient>

          <linearGradient id="sensorSubstrate" x1="10" y1="105" x2="50" y2="135" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="50%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* Glass slide Gradients */}
          <linearGradient id="glassSlideGradi" x1="80" y1="100" x2="130" y2="130" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="rgba(165, 243, 252, 0.55)" />
            <stop offset="40%" stopColor="rgba(165, 243, 252, 0.2)" />
            <stop offset="75%" stopColor="rgba(255, 255, 255, 0.1)" />
            <stop offset="100%" stopColor="rgba(165, 243, 252, 0.45)" />
          </linearGradient>
        </defs>

        {/* ================= 1. THE GLASS SLIDE SUBSTRATE (Bottom Right) ================= */}
        {/* Under-shadow of glass slide */}
        <polygon points="76,120  124,102  150,114  102,132" fill="#06050a" opacity="0.4" />
        
        {/* Isometric Glass slide edge depth */}
        <polygon points="76,117  124,99  124,102  76,120" fill="rgba(8, 145, 178, 0.7)" />
        <polygon points="124,102  150,114  150,111  124,99" fill="rgba(6, 182, 212, 0.6)" />
        
        {/* Main top surface of glass slide */}
        <polygon points="76,117  124,99  150,111  102,129" fill="url(#glassSlideGradi)" stroke="rgba(165, 243, 252, 0.8)" strokeWidth="0.8" />
        
        {/* Diagnostic shine lines across glass slide */}
        <line x1="88" y1="117" x2="132" y2="105" stroke="#ffffff" strokeWidth="0.8" opacity="0.4" />
        <line x1="96" y1="123" x2="140" y2="111" stroke="#ffffff" strokeWidth="1.2" opacity="0.5" />
        <line x1="104" y1="125" x2="144" y2="113" stroke="#ffffff" strokeWidth="0.6" opacity="0.3" />


        {/* ================= 2. INTERDIGITATED GOLD BIOSENSOR CHIP (Bottom Left) ================= */}
        {/* Under-shadow of sensor chip */}
        <polygon points="12,122  60,104  86,116  38,134" fill="#06050a" opacity="0.5" />

        {/* Ceramic/subtrate edge depth */}
        <polygon points="12,119  60,101  60,104  12,122" fill="#4B5563" />
        <polygon points="60,104  86,116  86,113  60,101" fill="#374151" />

        {/* Top substrate plate */}
        <polygon points="12,119  60,101  86,113  38,131" fill="url(#sensorSubstrate)" stroke="#1E293B" strokeWidth="0.5" />

        {/* Interdigitated Electrode (IDE) Microarray (Gold layer) */}
        {/* Sensor outline */}
        <polygon points="20,116  56,106  72,113  36,123" fill="none" stroke="url(#sensorGold)" strokeWidth="1.5" />

        {/* Connection pads (Golden blocks on bottom corner) */}
        <polygon points="24,118  34,115  38,117  28,120" fill="url(#sensorGold)" />
        <polygon points="30,119  40,116  44,118  34,121" fill="url(#sensorGold)" />

        {/* Golden parallel fingers/electrodes (isometric perspective lines) */}
        <line x1="42" y1="111.5" x2="54" y2="107.5" stroke="url(#sensorGold)" strokeWidth="1.2" />
        <line x1="45" y1="113" x2="57" y2="109" stroke="url(#sensorGold)" strokeWidth="1.2" strokeDasharray="3,2" />
        <line x1="48" y1="114.5" x2="60" y2="110.5" stroke="url(#sensorGold)" strokeWidth="1.2" />
        <line x1="51" y1="116" x2="63" y2="112" stroke="url(#sensorGold)" strokeWidth="1.2" strokeDasharray="3,2" />
        <line x1="54" y1="117.5" x2="66" y2="113.5" stroke="url(#sensorGold)" strokeWidth="1.2" />
        <line x1="57" y1="119" x2="69" y2="115" stroke="url(#sensorGold)" strokeWidth="1.2" strokeDasharray="3,2" />


        {/* ================= 3. MICROPETTE DEVICE (Left/Center diagonally floating down) ================= */}
        {/* Shadow of the floating pipette on table surface */}
        <polygon points="56,104  102,80  94,76  48,100" fill="#0C0A12" opacity="0.32" />

        <g transform="translate(10, -5)">
          {/* Main Pipette Shaft Tip (Precision transparent cone pointing down) */}
          {/* Tip adapter base */}
          <polygon points="56,110  61,108  63,111  58,113" fill="#CBD5E1" stroke="#475569" strokeWidth="0.5" />
          {/* Transparent fluid tip cone */}
          <polygon points="58,113  63,111  52,128  50,127" fill="rgba(255,255,255,0.7)" stroke="#94A3B8" strokeWidth="0.4" />
          {/* Fluid levels inside tip */}
          <polygon points="54,121  56,120  52,126  51,126" fill="#86E4F2" opacity="0.85" />

          {/* Lower shaft sleeve (Light white metal body tapering up) */}
          <polygon points="62,75  67,73  61,110  56,110" fill="#E2E8F0" stroke="#64748B" strokeWidth="0.5" />
          <line x1="60.5" y1="74" x2="57.5" y2="110" stroke="#ffffff" strokeWidth="0.8" opacity="0.6" />

          {/* Graduation ring */}
          <polygon points="61,84  66,82  65,85  60,87" fill="#F43F5E" />

          {/* Pipette Handle Body (Upper ergonomic controller block) */}
          <path d="M 62,75 L 67,73 Q 84,40 88,32 L 78,28 Q 72,36 56,110 Z" fill="none" /> {/* logic path */}
          
          {/* Actual isometric body polygons to style properly */}
          <polygon points="62,75  78,39  68,34  53,70" fill="url(#pipetteBody)" stroke="#475569" strokeWidth="0.6" />
          <polygon points="78,39  92,33  82,28  68,34" fill="url(#pipetteBody)" stroke="#475569" strokeWidth="0.6" />

          {/* Stylized colorful pink/coral ergonomic hand-resting curves */}
          <path d="M 78,39 Q 83,43 85,55 L 75,59 Q 74,48 68,34 Z" fill="url(#pipettePinkAccent)" stroke="#9F1239" strokeWidth="0.5" />
          
          {/* Core LCD Volume Readout Window ("200 µ") */}
          <polygon points="80,48  88,44  86,52  78,56" fill="#0F172A" stroke="#475569" strokeWidth="0.4" />
          
          {/* Micro text representation "200 µ" isometric styled */}
          <g transform="translate(83.5, 49.5) rotate(-22)">
            <text x="0" y="2" fill="#FDA4AF" fontSize="4.5" fontFamily="monospace" fontWeight="bold" textAnchor="middle">200µ</text>
          </g>

          {/* Plunger Adjustment Pin (Pink top slider) */}
          <polygon points="85,25  88,18  96,15  93,22" fill="url(#pipettePlunger)" stroke="#9F1239" strokeWidth="0.5" />
          
          {/* Tip Ejector Button on rear side */}
          <polygon points="74,31  77,25  81,27  78,33" fill="#64748B" stroke="#334155" strokeWidth="0.5" />
        </g>

        {/* Small scale alignment indicator ring for laser/tech look */}
        {(isHovered || isActive) && (
          <g transform="translate(80, 5)">
            <rect x="-35" y="-12" width="70" height="15" rx="3" fill="#16141F" stroke="#86E4F2" strokeWidth="1" />
            <text x="0" y="-1" fontSize="7.5" fill="#86E4F2" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">MIP / IDE</text>
            <polygon points="-4,3 0,8 4,3" fill="#86E4F2" />
          </g>
        )}
      </svg>
    </div>
  );
};
