import React from 'react';

export const LabBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full overflow-hidden select-none bg-[#09080E]">
      {/* 1. FUTURISTIC WALL & WALL CHAMBER DEPTH */}
      {/* Background radial cyan/teal glow for overall ambient illumination */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(134,228,242,0.08)_0%,transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_75%,rgba(16,185,129,0.04)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_75%,rgba(6,182,212,0.05)_0%,transparent_50%)] pointer-events-none" />

      {/* Main SVG Vector Laboratory Layout */}
      <svg
        viewBox="0 0 1000 562.5"
        className="w-full h-full object-cover"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Wall gradients */}
          <linearGradient id="wallPanel" x1="0" y1="0" x2="0" y2="400" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#12101B" />
            <stop offset="60%" stopColor="#0B0912" />
            <stop offset="100%" stopColor="#06050A" />
          </linearGradient>

          <linearGradient id="floorGrad" x1="0" y1="350" x2="0" y2="562.5" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0D0C14" />
            <stop offset="40%" stopColor="#08070D" />
            <stop offset="100%" stopColor="#040306" />
          </linearGradient>

          {/* Workbench metal and tops */}
          <linearGradient id="metalTableTop" x1="0" y1="380" x2="1000" y2="380" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2A2F42" />
            <stop offset="25%" stopColor="#232736" />
            <stop offset="50%" stopColor="#1B1E2B" />
            <stop offset="75%" stopColor="#232736" />
            <stop offset="100%" stopColor="#2A2F42" />
          </linearGradient>

          <linearGradient id="tableThickness" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
            <stop offset="0%" stopColor="#4A5568" />
            <stop offset="100%" stopColor="#1E293B" />
          </linearGradient>

          <linearGradient id="tableBackdrop" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#161521" />
            <stop offset="50%" stopColor="#12111A" />
            <stop offset="100%" stopColor="#1A1826" />
          </linearGradient>

          {/* Lab glass reflections */}
          <linearGradient id="glassReflect" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="rgba(134,228,242,0.15)" />
            <stop offset="30%" stopColor="rgba(134,228,242,0.02)" />
            <stop offset="70%" stopColor="rgba(255,255,255,0.0)" />
            <stop offset="100%" stopColor="rgba(134,228,242,0.1)" />
          </linearGradient>

          {/* Glowing accents */}
          <radialGradient id="cyanLaserGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#86E4F2" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#86E4F2" stopOpacity="0" />
          </radialGradient>

          {/* PVD Chamber metal gradients */}
          <linearGradient id="pvdSteel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="25%" stopColor="#94A3B8" />
            <stop offset="50%" stopColor="#E2E8F0" />
            <stop offset="75%" stopColor="#475569" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>
        </defs>

        {/* ================= A. WALL & FLOOR SYSTEM ================= */}
        {/* Wall Canvas */}
        <rect x="0" y="0" width="1000" height="390" fill="url(#wallPanel)" />
        
        {/* Floor Canvas */}
        <rect x="0" y="390" width="1000" height="172.5" fill="url(#floorGrad)" />

        {/* Cleanroom Wall Paneling Joints (Vertical & Horizontal lines) */}
        <g stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1">
          {/* Vertical joints */}
          <line x1="150" y1="0" x2="150" y2="390" />
          <line x1="300" y1="0" x2="300" y2="390" />
          <line x1="450" y1="0" x2="450" y2="390" />
          <line x1="550" y1="0" x2="550" y2="390" />
          <line x1="700" y1="0" x2="700" y2="390" />
          <line x1="850" y1="0" x2="850" y2="390" />
          {/* Horizontal height datum line */}
          <line x1="0" y1="120" x2="1000" y2="120" />
          <line x1="0" y1="280" x2="1000" y2="280" />
        </g>

        {/* Isometric perspective floor tiles/lines (thin and clean) */}
        <g stroke="#86E4F2" strokeOpacity="0.04" strokeWidth="1">
          {/* Angle projection lines mapping real-life space */}
          <line x1="-50" y1="390" x2="250" y2="562.5" />
          <line x1="150" y1="390" x2="450" y2="562.5" />
          <line x1="350" y1="390" x2="650" y2="562.5" />
          <line x1="550" y1="390" x2="850" y2="562.5" />
          <line x1="750" y1="390" x2="1050" y2="562.5" />
          {/* Horizontal dividers */}
          <line x1="0" y1="415" x2="1000" y2="415" />
          <line x1="0" y1="450" x2="1000" y2="450" />
          <line x1="0" y1="490" x2="1000" y2="490" />
          <line x1="0" y1="535" x2="1000" y2="535" />
        </g>


        {/* ================= B. CEILING LAMINAR FILTERS (ISO Clase 5) ================= */}
        {/* Left ventilation hood panel */}
        <rect x="180" y="5" width="220" height="28" rx="2" fill="#0F0D16" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1" />
        <line x1="180" y1="19" x2="400" y2="19" stroke="#86E4F2" strokeOpacity="0.15" strokeWidth="1" />
        <rect x="220" y="21" width="140" height="2" fill="#86E4F2" opacity="0.3" className="animate-pulse" />

        {/* Right ventilation hood panel */}
        <rect x="600" y="5" width="220" height="28" rx="2" fill="#0F0D16" stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1" />
        <line x1="600" y1="19" x2="820" y2="19" stroke="#86E4F2" strokeOpacity="0.15" strokeWidth="1" />
        <rect x="640" y="21" width="140" height="2" fill="#86E4F2" opacity="0.3" className="animate-pulse" />


        {/* ================= C. BACKGROUND STATIONS & WALL GEAR ================= */}

        {/* 1. CENTRAL WHITEBOARD RESEARCH CHART (Spot 1 - coords {50%, 44.5%}) */}
        <g transform="translate(370, 160)">
          {/* Outer whiteboard chassis */}
          <rect x="0" y="0" width="258" height="150" rx="4" fill="#14121F" stroke="#86E4F2" strokeOpacity="0.3" strokeWidth="1.5" />
          {/* Pure glass reflex area representing highly technical surface */}
          <rect x="4" y="4" width="250" height="142" rx="2" fill="#1B1927" />
          <rect x="4" y="4" width="250" height="142" rx="2" fill="url(#glassReflect)" />
          
          {/* Title bar of the Whiteboard */}
          <rect x="12" y="12" width="234" height="20" rx="2" fill="#12101B" stroke="#ffffff" strokeOpacity="0.05" />
          <text x="22" y="25" fill="#86E4F2" fontSize="7" fontWeight="bold" fontFamily="monospace" letterSpacing="1">LDHO RESEARCH BOARD // GRUPO SUSTAITA</text>
          
          {/* Simulated blueprint / chemistry diagram */}
          {/* Molecular core icon or structural drawing */}
          <circle cx="120" cy="85" r="14" fill="none" stroke="#86E4F2" strokeWidth="1" strokeDasharray="3,3" />
          <circle cx="120" cy="85" r="8" fill="none" stroke="#86E4F2" strokeWidth="1.5" />
          <line x1="120" y1="65" x2="120" y2="77" stroke="#86E4F2" strokeWidth="1" />
          <line x1="120" y1="93" x2="120" y2="105" stroke="#86E4F2" strokeWidth="1" />
          <line x1="100" y1="85" x2="112" y2="85" stroke="#86E4F2" strokeWidth="1" />
          <line x1="128" y1="85" x2="140" y2="85" stroke="#86E4F2" strokeWidth="1" />

          {/* Molecule nodes */}
          <circle cx="120" cy="65" r="2.5" fill="#10B981" />
          <circle cx="120" cy="105" r="2.5" fill="#3B82F6" />
          <circle cx="100" cy="85" r="2.5" fill="#EF4444" />
          <circle cx="140" cy="85" r="2.5" fill="#10B981" />

          <path d="M 60,65 L 85,65" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" strokeDasharray="2,2" />
          <path d="M 60,75 L 85,75" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1" />
          <text x="40" y="68" fill="#ffffff" fillOpacity="0.4" fontSize="6" fontFamily="monospace">MIP-SiO2</text>
          <text x="40" y="78" fill="#ffffff" fillOpacity="0.4" fontSize="6" fontFamily="monospace">SOL-GEL</text>

          {/* Left/Right graph lines simulating data analysis */}
          <path d="M 165,95 Q 175,75 185,85 T 205,65 T 225,55" fill="none" stroke="#86E4F2" strokeWidth="1.5" />
          <circle cx="225" cy="55" r="2" fill="#86E4F2" />
          <text x="165" y="110" fill="#ffffff" fillOpacity="0.3" fontSize="6.5" fontFamily="monospace">QUANTUM YEILD %</text>

          {/* Hanging markers at bottom */}
          <rect x="210" y="136" width="16" height="4" rx="1" fill="#FEF08A" opacity="0.6" />
          <rect x="230" y="136" width="12" height="4" rx="1" fill="#86E4F2" opacity="0.6" />
        </g>


        {/* 2. BACKGROUND CONTROL MONITOR (Spot 4 - coords {37%, 39.5%}) */}
        <g transform="translate(300, 150)">
          {/* Sleek support mounting bracket */}
          <line x1="55" y1="10" x2="55" y2="60" stroke="#2D3748" strokeWidth="4" />
          <rect x="40" y="0" width="30" height="10" fill="#4A5568" />
          
          {/* Main Monitor Screen Frame */}
          <rect x="0" y="35" width="105" height="66" rx="3" fill="#13111C" stroke="#4A5568" strokeWidth="1.5" />
          <rect x="3" y="38" width="99" height="60" rx="1.5" fill="#09080F" />
          <rect x="3" y="38" width="99" height="60" rx="1.5" fill="url(#glassReflect)" />
          
          {/* Control signals visual simulation */}
          <rect x="8" y="44" width="89" height="12" rx="1" fill="#111827" />
          <rect x="12" y="49" width="35" height="3" fill="#10B981" />
          <rect x="52" y="49" width="20" height="3" fill="#F59E0B" />
          <circle cx="86" cy="50" r="2" fill="#10B981" className="animate-pulse" />

          {/* Histogram bar charts */}
          <rect x="8" y="62" width="6" height="28" fill="#1A202C" />
          <rect x="8" y="74" width="6" height="16" fill="#86E4F2" />
          
          <rect x="16" y="62" width="6" height="28" fill="#1A202C" />
          <rect x="16" y="68" width="6" height="22" fill="#86E4F2" />

          <rect x="24" y="62" width="6" height="28" fill="#1A202C" />
          <rect x="24" y="80" width="6" height="10" fill="#10B981" />

          <rect x="32" y="62" width="6" height="28" fill="#1A202C" />
          <rect x="32" y="65" width="6" height="25" fill="#86E4F2" />

          {/* Digital Sine Waves */}
          <path d="M 45,78 Q 55,62 65,78 T 85,78 T 95,78" fill="none" stroke="#F59E0B" strokeWidth="1" strokeOpacity="0.75" />
          <path d="M 45,78 Q 55,90 65,78 T 85,78" fill="none" stroke="#86E4F2" strokeWidth="1" strokeOpacity="0.4" />
          
          {/* Technical labels */}
          <text x="45" y="90" fill="#ffffff" fillOpacity="0.3" fontSize="5" fontFamily="monospace">VACUUM: Ok</text>
        </g>


        {/* 3. PHYSICAL PVD VACUUM CHAMBER REPRODUCTION (Spot 3 - coords {71.5%, 52%}) */}
        <g transform="translate(680, 180)">
          {/* PVD chamber body cylindrical shape */}
          {/* Stand / legs */}
          <rect x="15" y="110" width="10" height="28" fill="#334155" />
          <rect x="50" y="110" width="10" height="28" fill="#334155" />
          <rect x="8" y="130" width="60" height="6" fill="#1E293B" rx="1" />

          {/* Chamber reactor base */}
          <polygon points="5,90  70,90  60,110  15,110" fill="#475569" stroke="#1E293B" strokeWidth="1" />

          {/* Main Metallic Stainless Steel Vessel */}
          <path d="M 5,25 Q 5,5 37.5,5 Q 70,5 70,25 L 70,90 L 5,90 Z" fill="url(#pvdSteel)" stroke="#1E293B" strokeWidth="1" />
          
          {/* Circular transparent inspection window glass */}
          <circle cx="37.5" cy="52" r="16" fill="#1E1B29" stroke="#334155" strokeWidth="2.5" />
          <circle cx="37.5" cy="52" r="14" fill="#0D9488" fillOpacity="0.25" />
          {/* Glass glare */}
          <path d="M 27,45 Q 36,40 46,45" fill="none" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" />

          {/* Glowing plasma gas inside window (PVD physical vapor visualization) */}
          <circle cx="37.5" cy="52" r="8" fill="#A855F7" fillOpacity="0.6" className="animate-pulse" />

          {/* Top manifold / valves */}
          <rect x="31" y="-5" width="13" height="10" fill="#4B5563" />
          <circle cx="37.5" cy="-8" r="4" fill="#10B981" />
          <line x1="25" y1="-2" x2="50" y2="-2" stroke="#374151" strokeWidth="2" />

          {/* Side high-pressure transport tube */}
          <path d="M 70,40 L 92,40 L 92,118" fill="none" stroke="#475569" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="92" cy="118" r="4.5" fill="#334155" />
        </g>


        {/* ================= D. WORKBENCHES WITH HIGH-CONTRAST TEXTURE ================= */}

        {/* 1. MESA DE PROCESAMIENTO TÉRMICO (Left workbench holding Drying Oven (Spot 2) */}
        <g transform="translate(80, 360)">
          {/* Rear Wall Desk Protector */}
          <rect x="0" y="0" width="310" height="24" fill="url(#tableBackdrop)" opacity="0.8" />
          <line x1="0" y1="24" x2="310" y2="24" stroke="#86E4F2" strokeOpacity="0.15" strokeWidth="1.2" />

          {/* Workbench heavy steel desktop top plate representing industrial strength */}
          <polygon points="0,24  320,24  300,56  -20,56" fill="url(#metalTableTop)" rx="2" />
          <polygon points="-20,56  300,56  300,64  -20,64" fill="url(#tableThickness)" />

          {/* Front highlighting chamfer on desktop edge */}
          <polygon points="-20,56  300,56  300,58  -20,58" fill="#64748B" />

          {/* Heavy leg supports / system framing (Left side) */}
          <rect x="-8" y="64" width="22" height="110" fill="#1A1825" stroke="#334155" strokeWidth="1" />
          <rect x="2" y="64" width="3" height="110" fill="#3B82F6" opacity="0.3" /> {/* Cyan style highlight on the leg */}
          
          {/* Heavy leg supports / system framing (Right side) */}
          <rect x="270" y="64" width="22" height="110" fill="#1A1825" stroke="#334155" strokeWidth="1" />
          <rect x="280" y="64" width="3" height="110" fill="#3B82F6" opacity="0.3" />

          {/* Structural shelf brace on bottom floor */}
          <polygon points="5,144  280,144  265,160  -10,160" fill="#111018" stroke="#1E1B29" strokeWidth="1" />

          {/* Storage / control units mounted under workbench left */}
          <rect x="25" y="64" width="70" height="50" rx="3" fill="#13121C" stroke="#2D3748" strokeWidth="1" />
          {/* Glowing drawer control interface */}
          <rect x="31" y="70" width="58" height="8" rx="1" fill="#0C0A12" />
          <circle cx="38" cy="74" r="1.5" fill="#10B981" />
          <circle cx="44" cy="74" r="1.5" fill="#86E4F2" />
          {/* Drawer handle */}
          <rect x="42" y="94" width="36" height="5" rx="1.5" fill="#1F2937" stroke="#4B5563" strokeWidth="0.5" />

          {/* Secondary safety gas storage canister standing on floor underneath table */}
          <g transform="translate(140, 76)">
            {/* Cylinder body */}
            <rect x="0" y="0" width="36" height="78" rx="6" fill="#4B5563" stroke="#1F2937" />
            <rect x="4" y="0" width="8" height="78" fill="#6B7280" opacity="0.15" />
            <rect x="0" y="24" width="36" height="12" fill="#EF4444" opacity="0.8" /> {/* Red flammable hazard stripe */}
            <text x="18" y="32" fill="#ffffff" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">GAS N2</text>
            
            {/* Pressure gauge */}
            <circle cx="18" cy="-10" r="7" fill="#E5E7EB" stroke="#1F2937" />
            <line x1="18" y1="-10" x2="22" y2="-14" stroke="#EF4444" strokeWidth="1.5" />
            {/* Valve key */}
            <line x1="10" y1="-5" x2="26" y2="-5" stroke="#1F2937" strokeWidth="3" />
            <path d="M 18,-5 L 18,0" stroke="#1F2937" strokeWidth="4" />
          </g>
        </g>


        {/* 2. MESA DE CONTROL Y DEPOSICIÓN (Right workbench holding Spin-Coater (Spot 5) & Laptop (Spot 6) */}
        <g transform="translate(560, 375)">
          {/* Rear Wall Desk Protector */}
          <rect x="0" y="0" width="360" height="24" fill="url(#tableBackdrop)" opacity="0.8" />
          <line x1="0" y1="24" x2="360" y2="24" stroke="#86E4F2" strokeOpacity="0.15" strokeWidth="1.2" />

          {/* Workbench desktop plate */}
          <polygon points="5,24  365,24  340,56  -20,56" fill="url(#metalTableTop)" rx="2" />
          <polygon points="-20,56  340,56  345,64  -15,64" fill="url(#tableThickness)" />

          {/* Front highlighting chamfer */}
          <polygon points="-20,56  340,56  342,58  -18,58" fill="#64748B" />

          {/* Leg supports */}
          <rect x="-6" y="64" width="22" height="100" fill="#1A1825" stroke="#334155" strokeWidth="1" />
          <rect x="4" y="64" width="3" height="100" fill="#10B981" opacity="0.3" />

          <rect x="314" y="64" width="22" height="100" fill="#1A1825" stroke="#334155" strokeWidth="1" />
          <rect x="324" y="64" width="3" height="100" fill="#10B981" opacity="0.3" />

          {/* Lower shelf panel */}
          <polygon points="5,134  320,134  305,150  -10,150" fill="#111018" stroke="#1E1B29" strokeWidth="1" />

          {/* Power strip / electrical sockets mounted on back splash and glowing */}
          <rect x="40" y="10" width="24" height="10" rx="1.5" fill="#111827" stroke="#374151" strokeWidth="0.5" />
          <circle cx="46" cy="15" r="1.5" fill="#0C0A12" />
          <circle cx="54" cy="15" r="1.5" fill="#0C0A12" />
          {/* Little green safety LED on plug outlet */}
          <circle cx="60" cy="12" r="1" fill="#10B981" className="animate-pulse" />

          {/* Secondary socket glowing orange further right */}
          <rect x="230" y="10" width="24" height="10" rx="1.5" fill="#111827" stroke="#374151" strokeWidth="0.5" />
          <circle cx="236" cy="15" r="1.5" fill="#0C0A12" />
          <circle cx="244" cy="15" r="1.5" fill="#0C0A12" />
          <circle cx="250" cy="12" r="1" fill="#F59E0B" />

          {/* Chemical solutions waste fluid safety container under table */}
          <g transform="translate(130, 76)">
            <rect x="0" y="0" width="40" height="54" rx="4" fill="#0D9488" fillOpacity="0.4" stroke="#0D9488" strokeWidth="1.5" />
            <rect x="10" y="-10" width="20" height="10" fill="#ffffff" stroke="#9CA3AF" />
            {/* Fluid level indication */}
            <rect x="1" y="24" width="38" height="29" rx="3" fill="#0D9488" opacity="0.6" />
            {/* Biohazard warning symbol */}
            <rect x="13" y="14" width="14" height="14" fill="#FEF08A" stroke="#CA8A04" strokeWidth="0.5" />
            <circle cx="20" cy="21" r="2" fill="#000000" />
            <text x="20" y="44" fill="#ffffff" fillOpacity="0.6" fontSize="6.5" fontWeight="bold" textAnchor="middle" fontFamily="monospace">WASTE LIQ</text>
          </g>

          {/* Tech cabinet box standing under table right */}
          <rect x="195" y="64" width="82" height="60" rx="3" fill="#13121C" stroke="#2D3748" />
          <line x1="236" y1="64" x2="236" y2="124" stroke="#2D3748" strokeWidth="1.2" />
          <circle cx="228" cy="94" r="3" fill="#4B5563" />
          <circle cx="244" cy="94" r="3" fill="#4B5563" />
        </g>

        {/* Dynamic laser scan trace effect moving horizontally across the floor to reinforce scientific/cleanroom aesthetics */}
        <g stroke="#86E4F2" strokeOpacity="0.1" strokeWidth="1.5">
          <line x1="50" y1="415" x2="950" y2="415" strokeDasharray="30, 20" />
          <line x1="120" y1="490" x2="880" y2="490" strokeDasharray="50, 45" />
        </g>
      </svg>
    </div>
  );
};
