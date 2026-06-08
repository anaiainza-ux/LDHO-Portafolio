import React from 'react';

export const LdhoLogo: React.FC<{ className?: string; size?: number }> = ({ className = '', size = 320 }) => {
  return (
    <div className={`relative flex flex-col items-center select-none ${className}`} style={{ width: size, height: size * 0.9 }}>
      {/* Dynamic 3D Isometric Stack Graphic in SVG */}
      <svg
        viewBox="0 0 600 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full drop-shadow-2xl"
      >
        <defs>
          {/* Subtle layer gradient for physical depth simulation */}
          <linearGradient id="layerGrad" x1="150" y1="50" x2="450" y2="350" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#E6E8ED" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#C4C9D6" stopOpacity="0.85" />
          </linearGradient>
          <linearGradient id="layerGradUnder" x1="150" y1="50" x2="450" y2="350" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.65" />
            <stop offset="60%" stopColor="#D2D7E3" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#AAB1C2" stopOpacity="0.5" />
          </linearGradient>
          {/* Node drop shadows */}
          <filter id="nodeShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#000000" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* ================= BACKGROUND STACK LAYERS ================= */}
        {/* Layer 5 (Bottom - dark grey translucent) */}
        <polygon
          points="300,320 480,240 300,160 120,240"
          fill="#3A3E47"
          opacity="0.9"
        />
        <polygon
          points="300,322 480,242 480,246 300,326"
          fill="#1D1F24"
        />
        <polygon
          points="300,322 120,242 120,246 300,326"
          fill="#2C2F36"
        />

        {/* Layer 4 */}
        <polygon
          points="300,285 480,205 300,125 120,205"
          fill="url(#layerGradUnder)"
          opacity="0.8"
        />
        <polygon
          points="300,287 480,207 480,211 300,291"
          fill="#8A92A3"
        />
        <polygon
          points="300,287 120,207 120,211 300,291"
          fill="#9EA7B8"
        />

        {/* Layer 3 */}
        <polygon
          points="300,250 480,170 300,90 120,170"
          fill="url(#layerGradUnder)"
          opacity="0.9"
        />
        <polygon
          points="300,252 480,172 480,176 300,256"
          fill="#9FA7B8"
        />
        <polygon
          points="300,252 120,172 120,176 300,256"
          fill="#B0B9C9"
        />

        {/* Layer 2 */}
        <polygon
          points="300,215 480,135 300,55 120,135"
          fill="url(#layerGradUnder)"
          opacity="0.95"
        />
        <polygon
          points="300,217 480,137 480,141 300,221"
          fill="#B5BDCD"
        />
        <polygon
          points="300,217 120,137 120,141 300,221"
          fill="#C2CBD9"
        />

        {/* Layer 1 (Top - crisp white/silver) */}
        <polygon
          points="300,180 480,100 300,20 120,100"
          fill="url(#layerGrad)"
        />
        {/* Diamond thickness rims for authentic 3D plate rendering */}
        <polygon
          points="300,182 480,102 480,107 300,187"
          fill="#94A3B8"
        />
        <polygon
          points="300,182 120,102 120,107 300,187"
          fill="#CBD5E1"
        />

        {/* ================= CENTRAL BRAND TEXT ================= */}
        {/* LDHO bold italics blue lettering exactly matching the logo template */}
        <text
          x="300"
          y="125"
          textAnchor="middle"
          fill="#4A75B4"
          fontWeight="900"
          fontSize="72"
          fontFamily="system-ui, -apple-system, sans-serif"
          fontStyle="italic"
          letterSpacing="2"
          style={{ filter: 'drop-shadow(2px 3px 0px rgba(0,0,0,0.15))' }}
        >
          LDHO
        </text>

        {/* ================= MOLECULAR COMPOUND NODE NETWORKS ================= */}
        
        {/* LEFT NODE SYSTEM */}
        <g id="left-network" stroke="#FFFFFF" strokeWidth="4">
          <line x1="126" y1="205" x2="80" y2="135" />
          <line x1="80" y1="135" x2="130" y2="105" />
          <line x1="80" y1="135" x2="110" y2="185" />
        </g>
        {/* Left Node circles */}
        <g id="left-nodes" fill="#121018" stroke="#FFFFFF" strokeWidth="4" filter="url(#nodeShadow)">
          <circle cx="126" cy="205" r="14" />
          <circle cx="80" cy="135" r="14" />
          <circle cx="130" cy="105" r="14" />
          <circle cx="110" cy="185" r="14" />
        </g>

        {/* RIGHT NODE SYSTEM */}
        <g id="right-network" stroke="#FFFFFF" strokeWidth="4">
          <line x1="480" y1="185" x2="520" y2="105" />
          <line x1="520" y1="105" x2="465" y2="108" />
          <line x1="520" y1="105" x2="522" y2="170" />
        </g>
        {/* Right Node circles */}
        <g id="right-nodes" fill="#121018" stroke="#FFFFFF" strokeWidth="4" filter="url(#nodeShadow)">
          <circle cx="480" cy="185" r="14" />
          <circle cx="520" cy="105" r="14" />
          <circle cx="465" cy="108" r="14" />
          <circle cx="522" cy="170" r="14" />
        </g>

        {/* BOTTOM ISO COMPACT SYSTEM ("Su.It.") */}
        <g id="bottom-network" stroke="#FFFFFF" strokeWidth="4">
          <line x1="300" y1="388" x2="260" y2="350" />
          <line x1="300" y1="388" x2="350" y2="338" />
        </g>
        {/* Bottom Node circles */}
        <g id="bottom-nodes" fill="#121018" stroke="#FFFFFF" strokeWidth="4" filter="url(#nodeShadow)">
          <circle cx="300" cy="388" r="14" />
          <circle cx="260" cy="350" r="14" />
          <circle cx="350" cy="338" r="14" />
        </g>

        {/* "Su.It." mini subscript in the bottom network */}
        <text
          x="300"
          y="354"
          textAnchor="middle"
          fill="#4A75B4"
          fontWeight="bold"
          fontSize="18"
          fontFamily="system-ui, -apple-system, sans-serif"
        >
          Su.It.
        </text>
      </svg>
    </div>
  );
};
