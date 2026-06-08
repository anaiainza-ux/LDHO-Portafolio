import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  FlaskConical, 
  Monitor, 
  Database, 
  Sparkles, 
  Settings, 
  Globe2, 
  ChevronRight, 
  Grid, 
  Smartphone, 
  MonitorPlay,
  ExternalLink,
  Linkedin,
  Compass,
  ArrowRight,
  X
} from 'lucide-react';
import { GlassModal } from './components/GlassModal';
import { LdhoLogo } from './components/LdhoLogo';
import { OvenMachine } from './components/OvenMachine';
import { SpinCoaterMachine } from './components/SpinCoaterMachine';
import { DesktopComputer } from './components/DesktopComputer';
import { LabBackground } from './components/LabBackground';
import { PipetteSensorSet } from './components/PipetteSensorSet';

// Laboratory Hotspots Interface
interface Hotspot {
  id: number;
  name: string;
  shortDesc: string;
  icon: React.ReactNode;
  coords: { x: number; y: number }; // Percentage placement on desktop image
  data: {
    id?: number;
    title: string;
    lead: string;
    linkedin?: string;
    simpleText: string;
    technicalText: string;
    externalLink?: string;
    externalLinkText?: string;
    researchers?: Array<{
      name: string;
      role: string;
      linkedin?: string;
    }>;
  };
}

export default function App() {
  const [isMobile, setIsMobile] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [hoveredHotspot, setHoveredHotspot] = useState<number | null>(null);
  const [selectedMobileStation, setSelectedMobileStation] = useState<Hotspot | null>(null);

  // Responsive device view toggle (strictly for desktop evaluation utility)
  const [forceMobileMode, setForceMobileMode] = useState(false);

  // Toggle for instruction guiding panel
  const [showInstructions, setShowInstructions] = useState(true);

  // States for cleanroom gates (splash -> opening -> entered)
  const [cleanroomAccess, setCleanroomAccess] = useState<'splash' | 'opening' | 'entered'>('splash');

  // Auto-detect screen layout size based on width
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Transition from opening the micro doors to fully entered laboratory state
  useEffect(() => {
    if (cleanroomAccess === 'opening') {
      const timer = setTimeout(() => {
        setCleanroomAccess('entered');
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [cleanroomAccess]);

  // Pre-configured laboratory lines, instruments, and team mapping
  const hotspots: Hotspot[] = [
    {
      id: 1,
      name: "Pizarra de Investigación Group Plan",
      shortDesc: "LDHO Research Group Hub",
      icon: <Building2 className="w-5 h-5 text-[#B0BBD9]" />,
      coords: { x: 50, y: 41.5 },
      data: {
        title: "Laboratorio de Dispositivos Híbridos Optoelectrónicos (LDHO)",
        lead: "Dr. Alan Osiris Sustaita Narváez",
        simpleText: "El Laboratorio de Dispositivos Híbridos Optoelectrónicos (LDHO) se especializa en la nanomanufactura de dispositivos orgánicos flexibles y materiales avanzados en el Tecnológico de Monterrey. Integrado al Departamento de Mecánica y Materiales Avanzados, el grupo está liderado por el Dr. Alan Osiris Sustaita Narváez.",
        technicalText: "El grupo de investigación se centra en la síntesis controlada, deposición automatizada y caracterización a nanoescala de capas fotoactivas para electrónica y celdas solares híbridas duraderas.\n\nInfraestructura de punta integrada:\n- Salas de atmósfera controlada (Glovebox)\n- Equipos de caracterización espectral y eléctrica\n- Sistemas de recubrimiento y alineación micrométrica",
        externalLink: "https://ldhosuit.wixsite.com/misitio",
        externalLinkText: "Ver Sitio de Herramientas"
      }
    },
    {
      id: 2,
      name: "Estación Izquierda: Horno de Secado y Curado Térmico",
      shortDesc: "Horno de Secado y Curado",
      icon: <Sparkles className="w-5 h-5 text-[#86E4F2]" />,
      coords: { x: 29.5, y: 64.8 }, // Aligned further back to rest perfectly on the left desk surface
      data: {
        title: "Línea de Estudio: Dispositivos Orgánicos y Energía",
        lead: "Dr. Emanuel Segura",
        linkedin: "https://www.linkedin.com/search/results/all/?keywords=Emanuel%20Segura%20Tec%20de%20Monterrey",
        simpleText: "Horno de secado y curado térmico controlado para la cristalinidad óptima de películas activas poliméricas. Esencial en la impresión automatizada de celdas solares y recubrimientos ultra delgados sobre plástico flexible para atrapar energía limpia de manera económica.",
        technicalText: "Desarrollo de compuestos orgánicos para energías alternativas e impresión controlada de películas delgadas para sistemas híbridos optoelectrónicos.\n\nOptimización del spin-up, spin-off y procesos de curado térmico controlado para regular el grosor, cristalinidad y orientación molecular de películas fotovoltaicas poliméricas delgadas."
      }
    },
    {
      id: 3,
      name: "Estación Derecha: Cámara PVD",
      shortDesc: "Arquitecturas Híbridas y Memoria",
      icon: <Settings className="w-5 h-5 text-[#86E4F2]" />,
      coords: { x: 71.8, y: 41.5 }, // Aligned to physical PVD chamber inspection window
      data: {
        title: "Línea de Estudio: Arquitecturas Híbridas y Memoria Avanzada",
        lead: "Dra. Jackeline Iturbe Ek",
        linkedin: "https://www.linkedin.com/search/results/all/?keywords=Jackeline%20Iturbe%20Ek",
        simpleText: "Combinación a nanoescala de materiales orgánicos e inorgánicos para dar vida a la nueva generación de pantallas, sensores de alta respuesta y microchips de memoria avanzada.",
        technicalText: "Ensamblaje y deposición física de vapor (PVD) para arquitecturas híbridas orgánicas-inorgánicas. Desarrollo de dispositivos de memoria modular (WORM y borrables eléctricamente) empleando grafeno, óxidos metálicos y nanotubos de carbono."
      }
    },
    {
      id: 4,
      name: "Monitor de Control de Fondo",
      shortDesc: "Directorio e Impacto Global",
      icon: <Monitor className="w-5 h-5 text-[#B0BBD9]" />,
      coords: { x: 35.2, y: 38.7 }, // Centered over integrated background wall monitor
      data: {
        title: "Directorio de Investigadores y Colaboraciones Globales",
        lead: "Dr. Alan Osiris Sustaita Narváez (SNI Nivel 1)",
        simpleText: "Director del Laboratorio: Dr. Alan Osiris Sustaita Narváez.\n\nCuerpo de Investigadores Colaboradores:\n• Dr. Marcelo Lozano\n• Dr. Nicolás Ulloa\n• Dra. Imperio Anel\n• Dr. Alex Elías\n\nEl equipo conjunta esfuerzos multidisciplinares del Departamento de Mecánica y Materiales Avanzados del Tecnológico de Monterrey.",
        technicalText: "Red de Cooperación Científica Internacional activa con instituciones de vanguardia:\n- Massachusetts Institute of Technology (MIT)\n- University of Texas at San Antonio (UTSA)\n- Paul-Drude-Institute en Berlín, Alemania"
      }
    },
    {
      id: 5,
      name: "Estación de Procesamiento y Spin-Coater",
      shortDesc: "Spin-Coating y Biosensores con MIPs",
      icon: <FlaskConical className="w-5 h-5 text-[#86E4F2]" />,
      coords: { x: 64, y: 72 }, // Sitting on the left side of the right workbench
      data: {
        id: 5,
        title: "Formación Académica y Tesis de Biosensores",
        lead: "Irvin Veloz Martínez",
        linkedin: "https://www.linkedin.com/search/results/all/?keywords=Irvin%20Veloz%20Mart%C3%ADnez",
        simpleText: "Sustratos preparados por spin-coating con receptores poliméricos (MIPs) para superficies microscópicas inteligentes y sensores ópticos altamente eficientes capaces de encontrar y cuantificar agentes contaminantes dañinos en el agua.",
        technicalText: "Deposición uniforme controlada por spin-coating para desarrollo de receptores sintéticos poliméricos (MIPs) destinados a la detección selectiva de nitratos; optimización de superficies nanoestructuradas de dióxido de silicio funcionalizadas (SiO2-OTS) para la cosecha optimizada de agua atmosférica."
      }
    },
    {
      id: 6,
      name: "Consola de Consulta: Computadora de Escritorio",
      shortDesc: "Computadora Central del Grupo de Investigación LDHO",
      icon: <Monitor className="w-5 h-5 text-[#86E4F2]" />,
      coords: { x: 13, y: 62.2 }, // Pushed further back (upwards in isometric perspective) to sit perfectly on the table surface
      data: {
        id: 6,
        title: "Portal de Investigadores LDHO",
        lead: "Dr. Alan Osiris Sustaita Narváez",
        simpleText: "Computadora integrada de pantalla grande para control científico del grupo de investigación. Use la lista en pantalla y los botones laterales de contacto LinkedIn para interactuar directamente con el Cuerpo Académico del LDHO.",
        technicalText: "Consola unificada del Cuerpo Académico del Laboratorio de Dispositivos Híbridos Optoelectrónicos (LDHO).\n\nEnfoque Multidisciplinario:\n• Nanotecnología experimental\n• Fabricación de películas fotovoltaicas flexibles\n• Biosensores químicos avanzados",
        researchers: [
          { name: "Dr. Alan Osiris Sustaita Narváez", role: "Director de LDHO / Investigador SNI Nivel 1", linkedin: "https://www.linkedin.com/search/results/all/?keywords=Alan%20Osiris%20Sustaita%20Narv%C3%A1ez" },
          { name: "Dr. Emanuel Segura", role: "Líder de Dispositivos Orgánicos y Energía", linkedin: "https://www.linkedin.com/search/results/all/?keywords=Emanuel%20Segura%20Tec%20de%20Monterrey" },
          { name: "Dra. Jackeline Iturbe Ek", role: "Líder de Arquitecturas Híbridas y Memoria", linkedin: "https://www.linkedin.com/search/results/all/?keywords=Jackeline%20Iturbe%20Ek" },
          { name: "Irvin Veloz Martínez", role: "Investigador Clave & Tesis de Biosensores", linkedin: "https://www.linkedin.com/search/results/all/?keywords=Irvin%20Veloz%20Mart%C3%ADnez" },
          { name: "Dr. Marcelo Lozano", role: "Investigador Colaborador", linkedin: "https://www.linkedin.com/search/results/all/?keywords=Marcelo%20Lozano%20Tec%20de%20Monterrey" },
          { name: "Dr. Nicolás Ulloa", role: "Investigador Colaborador", linkedin: "https://www.linkedin.com/search/results/all/?keywords=Nicol%C3%A1s%20Ulloa%20Tec%20de%20Monterrey" },
          { name: "Dra. Imperio Anel", role: "Investigadora Asociada", linkedin: "https://www.linkedin.com/search/results/all/?keywords=Imperio%20Anel%20Tec%20de%20Monterrey" },
          { name: "Dr. Alex Elías", role: "Profesor Investigador Adscrito", linkedin: "https://www.linkedin.com/search/results/all/?keywords=Alex%20El%C3%ADas%20Tec%20de%20Monterrey" }
        ]
      }
    },
    {
      id: 7,
      name: "Kit de Dosificación y Sensor Mínimo MIP",
      shortDesc: "Micro-pipeteador y Electrodos de Oro (IDE) de 200 µL",
      icon: <FlaskConical className="w-5 h-5 text-[#86E4F2]" />,
      coords: { x: 78.5, y: 65.5 }, // Positioned further back and to the right on the bench surface
      data: {
        id: 7,
        title: "Micro-pipeteado y Fabricación de Biosensores (MIPs)",
        lead: "Irvin Veloz Martínez",
        linkedin: "https://www.linkedin.com/search/results/all/?keywords=Irvin%20Veloz%20Mart%C3%ADnez",
        simpleText: "Estación de dosificación micrométrica y diseño de biosensores basados en polímeros de impronta molecular (MIPs). Utiliza micro-pipetas de volumen ajustable de precisión para depositar capas microscópicas selectivas de nanopolímeros sobre la zona activa de electrodos interdigitados (IDE) de oro.",
        technicalText: "Proceso de síntesis por sol-gel acoplado a un transductor resistivo/electroquímico.\n\nMateriales Críticos:\n• Micro-pipeta manual de émbolo regulable (capacidad de trabajo: 200 µL)\n• Electrodos Interdigitados de Oro (IDE) autoensamblados sobre sustrato cerámico aislante\n• Sustratos de vidrio plano silanizados para el anclaje covalente y deposición uniforme\n• Polímero de Impronta Molecular (MIP) optimizado para la detección selectiva de nitratos en soluciones acuosas"
      }
    }
  ];

  const currentViewIsMobile = isMobile || forceMobileMode;

  return (
    <div className="min-h-screen bg-[#0c0a12] text-[#E2E8F0] relative flex flex-col font-sans selection:bg-[#86E4F2]/30 selection:text-white overflow-x-hidden">
      
      {/* BRAND HEADER BAR */}
      <header className="w-full h-16 bg-[#16141F] border-b border-white/5 px-4 md:px-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 z-30 sticky top-0 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 flex items-center justify-center select-none bg-black/30 border border-[#86E4F2]/15 rounded shadow-inner overflow-hidden">
            <LdhoLogo size={42} />
          </div>
          <div className="text-left">
            <h1 className="text-sm font-semibold tracking-wide uppercase font-display text-white">
              Portafolio de proyectos de LDHO
            </h1>
          </div>
        </div>

        {/* Action Controls & Responsiveness Simulators */}
        <div className="flex items-center justify-between sm:justify-end gap-6 self-stretch sm:self-auto pt-1 sm:pt-0">
          <a
            href="https://ldhosuit.wixsite.com/misitio"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 bg-white text-[#1D1A26] hover:bg-[#86E4F2] hover:text-[#1D1A26] text-xs font-bold rounded transition-colors flex items-center gap-1.5 cursor-pointer shadow-sm uppercase tracking-wide"
          >
            <span>Sitio Oficial</span>
            <ExternalLink size={12} />
          </a>

          {/* Desktop utility to toggle mobile rendering preview */}
          <button
            onClick={() => setForceMobileMode(!forceMobileMode)}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-[#1C1A24] border border-white/10 hover:border-[#86E4F2] rounded text-xs font-semibold text-white/90 hover:text-[#86E4F2] transition-all cursor-pointer"
            title="Simular visualización en dispositivos móviles"
          >
            {forceMobileMode ? <MonitorPlay size={13} /> : <Smartphone size={13} />}
            <span>{forceMobileMode ? "Vista Espacial" : "Probar Móvil"}</span>
          </button>
        </div>
      </header>

      {/* CORE EXPERIENCE COMPONENT LAYOUT */}
      <main className="flex-1 flex flex-col relative w-full h-full overflow-hidden" id="main-content">
        
        {/* DESKTOP LAYOUT (FULL CANVAS SCROLL UNLOCKED OR SCREEN ASPECT RESTRICTION) */}
        {!currentViewIsMobile ? (
          <div className="relative w-screen h-[calc(100vh-104px)] overflow-hidden bg-[#07050a] flex items-center justify-center">
            
            {/* Isometric Floor Grid Overlay matching theme instructions */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(rgba(134,228,242,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(134,228,242,0.3) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

            {/* INSTRUCTIONS ON CANVAS INTERACTION */}
            <AnimatePresence>
              {showInstructions ? (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="absolute top-4 left-6 z-20 pointer-events-auto bg-[#16141F]/90 backdrop-blur-md border border-white/10 rounded-lg p-4 max-w-sm shadow-md text-left"
                >
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2 text-[#86E4F2]">
                      <Compass className="w-4 h-4 animate-pulse text-[#86E4F2]/70" />
                      <span className="text-xs uppercase font-black tracking-widest font-display text-[#86E4F2]">
                        LABORATORIO VIRTUAL LDHO
                      </span>
                    </div>
                    <button 
                      onClick={() => setShowInstructions(false)}
                      className="w-6 h-6 rounded-full border border-white/10 hover:bg-red-500/10 hover:border-red-500/30 flex items-center justify-center transition-colors text-white/60 hover:text-red-400 cursor-pointer"
                      title="Ocultar guía"
                      id="close-instructions-btn"
                    >
                      <X size={12} />
                    </button>
                  </div>
                  <p className="text-xs text-white/80 leading-relaxed font-sans font-normal">
                    Navegue libremente por las instalaciones. Coloque el cursor o haga clic sobre las zonas resaltadas con anillos pulsantes <span className="text-[#86E4F2] font-semibold">cyan</span> para conocer los líderes de estudio, tesis en desarrollo y especificaciones técnicas.
                  </p>
                </motion.div>
              ) : (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => setShowInstructions(true)}
                  className="absolute top-4 left-6 z-20 p-3 bg-[#16141F]/90 hover:bg-[#86E4F2] border border-white/10 hover:border-[#86E4F2] text-[#86E4F2] hover:text-[#1D1A26] rounded-full shadow-md cursor-pointer transition-all flex items-center justify-center group animate-pulse"
                  id="restore-instructions-btn"
                  title="Mostrar guía de laboratorio"
                >
                  <Compass className="w-5 h-5 text-[#86E4F2] group-hover:text-[#1D1A26]" />
                  <span className="max-w-0 overflow-hidden group-hover:max-w-24 group-hover:ml-1.5 transition-all duration-300 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap">
                    Guía
                  </span>
                </motion.button>
              )}
            </AnimatePresence>

            {/* LATERAL HUD NAVIGATION FOR ACCESSIBILITY AND NOISELESS CARD INDEXING */}
            <div className="absolute top-4 right-6 z-20 bg-[#16141F]/90 backdrop-blur-md border border-white/10 rounded-lg p-4 w-72 shadow-md flex flex-col gap-2.5">
              <h3 className="text-xs font-black uppercase tracking-widest text-white border-b border-white/10 pb-2 font-display flex items-center gap-1.5">
                <Grid size={14} className="text-[#86E4F2]" />
                Zonas de Exploración
              </h3>
              <div className="flex flex-col gap-1.5">
                {hotspots.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveHotspot({ ...item, data: { ...item.data, id: item.id } })}
                    onMouseEnter={() => setHoveredHotspot(item.id)}
                    onMouseLeave={() => setHoveredHotspot(null)}
                    className={`flex items-center justify-between p-2 rounded-md text-left text-xs transition-all cursor-pointer ${
                      hoveredHotspot === item.id || activeHotspot?.id === item.id
                        ? "bg-[#86E4F2] text-[#1D1A26] font-bold"
                        : "bg-white/5 border border-transparent text-white/80 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="shrink-0">{item.icon}</span>
                      <span className="truncate">{item.shortDesc}</span>
                    </div>
                    <ChevronRight size={13} className="opacity-60" />
                  </button>
                ))}
              </div>
            </div>

            {/* SPACIAL MAP CANVAS WRAPPER - Centered, absolute scaling mathematically mapped to image dimensions */}
            <div 
              style={{
                width: '100vw',
                height: '56.25vw', // Standard 16:9 aspect ratio 
                minHeight: '100vh',
                minWidth: '177.78vh',
                transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
              id="cleanroom-canvas"
            >
              
              {/* PRIMARY BACKGROUND SOURCE GRAPHIC (BESPOKE VECTOR LAB ENVIRONMENT) */}
              <LabBackground />

              {/* FLOATING TEXT PANEL OVER CENTRAL WHITEBOARD STATION */}
              <div 
                style={{ left: '49.8%', top: '40.2%' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none flex flex-col items-center"
              >
                <div className="bg-[#16141F]/90 border border-[#86E4F2]/50 rounded px-3 py-1.5 shadow-lg shadow-black/80 backdrop-blur-sm animate-pulse">
                  <span className="text-[#86E4F2] font-mono text-[10px] md:text-xs font-bold tracking-widest uppercase">
                    LDHO Research Group
                  </span>
                </div>
                <div className="w-0.5 h-3 bg-[#86E4F2]/70 mt-0.5" />
              </div>

              {/* THE 5 ABSOLUTE HOTSPOT ZONE BUTTONS AND GLOWS */}
              {hotspots.map((spot) => {
                const isHovered = hoveredHotspot === spot.id;
                const isActive = activeHotspot?.id === spot.id;

                return (
                  <div
                    key={spot.id}
                    style={{ left: `${spot.coords.x}%`, top: `${spot.coords.y}%` }}
                    className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                    onMouseEnter={() => setHoveredHotspot(spot.id)}
                    onMouseLeave={() => setHoveredHotspot(null)}
                  >
                    {/* Glowing outer wave indicator */}
                    <div className="relative flex items-center justify-center">
                      {spot.id === 2 ? (
                        <OvenMachine 
                          isHovered={isHovered}
                          isActive={isActive}
                          onClick={() => setActiveHotspot({ ...spot, data: { ...spot.data, id: spot.id } })}
                        />
                      ) : spot.id === 5 ? (
                        <SpinCoaterMachine 
                          isHovered={isHovered}
                          isActive={isActive}
                          onClick={() => setActiveHotspot({ ...spot, data: { ...spot.data, id: spot.id } })}
                        />
                      ) : spot.id === 6 ? (
                        <DesktopComputer 
                          isHovered={isHovered}
                          isActive={isActive}
                          onClick={() => setActiveHotspot({ ...spot, data: { ...spot.data, id: spot.id } })}
                        />
                      ) : spot.id === 7 ? (
                        <PipetteSensorSet 
                          isHovered={isHovered}
                          isActive={isActive}
                          onClick={() => setActiveHotspot({ ...spot, data: { ...spot.data, id: spot.id } })}
                        />
                      ) : (
                        <>
                          <div className="absolute w-12 h-12 rounded-full border-2 border-[#86E4F2]/50 bg-[#86E4F2]/5 animate-pulse-ring pointer-events-none" />
                          
                          {/* Tactile focal spot trigger with Geometric Italic Numbers */}
                          <button
                            onClick={() => setActiveHotspot({ ...spot, data: { ...spot.data, id: spot.id } })}
                            className={`w-7 h-7 rounded-full flex items-center justify-center border-2 shadow-xl text-xs font-bold font-mono italic transition-all transform cursor-pointer ${
                              isHovered || isActive
                                ? "bg-[#86E4F2] border-[#1D1A26] text-[#1D1A26] scale-110"
                                : "bg-[#1D1A26] border-white text-[#86E4F2]"
                            }`}
                            aria-label={`Explorar ${spot.name}`}
                            id={`hotspot-trigger-${spot.id}`}
                          >
                            {spot.id}
                          </button>
                        </>
                      )}

                      {/* Tooltip Card pops on hover */}
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.9 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 10, scale: 0.9 }}
                            transition={{ duration: 0.2 }}
                            className="absolute bottom-8 w-60 bg-[#16141F]/95 border border-[#86E4F2]/40 shadow-2xl rounded-lg p-3 text-left pointer-events-none backdrop-blur-md z-30 text-white"
                          >
                            <div className="flex items-center gap-2 mb-1" id={`tooltip-title-${spot.id}`}>
                              <span className="p-1 rounded bg-[#86E4F2]/10 text-[#86E4F2] shrink-0">
                                {spot.icon}
                              </span>
                              <h4 className="text-xs font-bold text-white tracking-tight truncate leading-snug">
                                {spot.name}
                              </h4>
                            </div>
                            <p className="text-[11px] text-[#B0BBD9] line-clamp-2 leading-relaxed">
                              {spot.shortDesc}
                            </p>
                            <div className="mt-1.5 flex items-center gap-1 text-[10px] text-[#86E4F2] font-bold uppercase tracking-wider">
                              <span>Clic para interactuar</span>
                              <ArrowRight size={8} className="ml-0.5" />
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}

            </div>

          </div>
        ) : (
          
          /* MOBILE LAYOUT FALLBACK (SMART Grid list & interactive quick panels) */
          <div className="w-full flex-1 bg-[#0c0a12] p-4 flex flex-col gap-6" id="mobile-workspace-deck">
            
            {/* Header intro card for mobile */}
            <div className="bg-[#16141F] rounded-xl p-5 border border-white/10 shadow-sm relative overflow-hidden text-left">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#86E4F2]/10 via-[#B0BBD9]/5 to-transparent rounded-bl-full pointer-events-none" />
              <div className="flex items-center gap-2 text-[#86E4F2] mb-2">
                <Compass className="w-4 h-4 animate-pulse text-[#86E4F2]/75" />
                <span className="text-xs uppercase font-black tracking-widest font-display">
                  Guía de Laboratorio Móvil
                </span>
              </div>
              <h2 className="text-lg font-bold font-display text-white tracking-tight leading-snug">
                Explorador de Materiales Híbridos
              </h2>
              <p className="text-xs text-[#B0BBD9] mt-1.5 leading-relaxed">
                Navegue a través de la infraestructura y líneas de investigación del LDHO utilizando el siguiente panel estructurado para smartphones.
              </p>
            </div>

            {/* List and interactive dashboard metrics */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#86E4F2] border-b border-white/10 pb-2 ml-1 font-display flex items-center gap-2 text-left">
                <Grid size={13} className="text-[#86E4F2]/80" />
                Líneas y Estaciones de Trabajo
              </h3>

              <div className="grid grid-cols-1 gap-3.5" id="mobile-stations-list">
                {hotspots.map((spot) => {
                  const isSelected = selectedMobileStation?.id === spot.id;
                  
                  return (
                    <div 
                      key={spot.id}
                      className={`rounded-xl border transition-all duration-300 overflow-hidden text-left ${
                        isSelected 
                          ? "bg-[#16141F] border-[#86E4F2]/50 shadow-md" 
                          : "bg-[#16141F]/60 border-white/5 hover:border-white/20"
                      }`}
                    >
                      {/* Header interaction bar */}
                      <button
                        onClick={() => setSelectedMobileStation(isSelected ? null : spot)}
                        className="w-full p-4 text-left flex items-center justify-between gap-3 cursor-pointer"
                        id={`mobile-station-button-${spot.id}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all ${
                            isSelected ? "bg-[#86E4F2] text-[#1D1A26]" : "bg-black/30 text-white"
                          }`}>
                            {spot.icon}
                          </div>
                          <div>
                            <h4 className="text-sm font-bold text-white tracking-tight">
                              {spot.name}
                            </h4>
                            <p className="text-xs text-[#B0BBD9] mt-0.5 font-mono">
                              {spot.shortDesc}
                            </p>
                          </div>
                        </div>
                        <span className={`text-[10px] px-2 py-1 rounded font-bold uppercase tracking-wider ${
                          isSelected ? "bg-[#86E4F2] text-[#1D1A26]" : "bg-white/10 text-white/80"
                        }`}>
                          {isSelected ? "Ocultar" : "Ampliar"}
                        </span>
                      </button>

                      {/* Expanded visual card context fully loaded onto mobile flow */}
                      <AnimatePresence>
                        {isSelected && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.25, ease: "easeOut" }}
                            className="px-4 pb-4 border-t border-white/5 bg-black/25 text-[#E2E8F0] text-xs font-sans text-left"
                          >
                            <div className="mt-3.5 pt-1.5 space-y-4">
                              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                                <div>
                                  <span className="text-[10px] text-[#B0BBD9] block font-semibold">Líder Académico</span>
                                  <span className="font-bold text-white text-sm">{spot.data.lead}</span>
                                </div>
                                {spot.data.linkedin && (
                                  <a 
                                    href={spot.data.linkedin} 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="p-1 px-2.5 rounded bg-white text-[#1D1A26] hover:bg-[#86E4F2] hover:text-[#1D1A26] active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer text-[11px] font-bold uppercase tracking-wider"
                                  >
                                    <Linkedin size={13} />
                                    <span>LinkedIn</span>
                                  </a>
                                )}
                              </div>

                              <div className="space-y-1">
                                <span className="text-[10px] text-white/50 uppercase tracking-widest block font-bold">Resumen de Aplicación</span>
                                <p className="leading-relaxed bg-white/5 p-3 rounded-lg border border-white/10 text-[#E2E8F0]/90">
                                  {spot.data.simpleText}
                                </p>
                              </div>

                              <div className="space-y-1.5">
                                <span className="text-[10px] text-[#86E4F2] uppercase tracking-widest block font-extrabold font-display">Especificaciones del Proceso</span>
                                <p className="leading-relaxed font-mono text-[11px] bg-black/40 p-3 rounded-lg border border-white/5 text-[#86E4F2]/90 whitespace-pre-line">
                                  {spot.data.technicalText}
                                </p>
                              </div>

                              {spot.data.externalLink && (
                                <a 
                                  href={spot.data.externalLink} 
                                  target="_blank" 
                                  rel="noreferrer" 
                                  className="mt-3 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#86E4F2] text-[#1D1A26] hover:bg-white rounded font-bold cursor-pointer text-xs uppercase tracking-wider transition-all"
                                >
                                  <ExternalLink size={14} />
                                  <span>{spot.data.externalLinkText || "Ir al Portal de Herramientas"}</span>
                                </a>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Institution metadata card */}
            <div className="bg-[#16141F] p-4 rounded-lg border border-white/10 text-center mt-auto shadow-sm">
              <span className="text-[10px] font-mono tracking-widest block font-bold text-white uppercase">SOLUCIONES HÍBRIDAS TEC</span>
              <p className="text-[10px] text-[#B0BBD9] mt-1 font-mono">
                Laboratorio de Dispositivos Híbridos Optoelectrónicos (LDHO). Tec de Monterrey.
              </p>
            </div>

          </div>
        )}

      </main>

      {/* Bottom Status Bar matching design SPEC */}
      <footer className="h-10 bg-[#16141F] border-t border-white/5 flex items-center justify-between px-8 text-[10px] font-mono uppercase tracking-widest text-[#86E4F2] z-10 shrink-0 select-none">
        <div className="flex items-center gap-4">
          <span className="text-white/40">Grupo de Investigación LDHO</span>
        </div>
        <div className="flex gap-6 text-white/40">
          <span>Session ID: <span className="text-[#86E4F2]">LDHO_24883</span></span>
          <span>User: <span className="text-white/70">Guest_Researcher</span></span>
        </div>
      </footer>

      {/* UNIVERSAL GLASS MODAL POPUP (DESKTOP ACTIVE SPOT WINDOW TRIGGERS) */}
      <GlassModal 
        isOpen={activeHotspot !== null} 
        onClose={() => setActiveHotspot(null)} 
        data={activeHotspot ? activeHotspot.data : null} 
      />

      {/* IMMERSIVE CLEANROOM LANDING WITH MINIATURE CONTROL DOORS */}
      <AnimatePresence>
        {cleanroomAccess !== 'entered' && (
          <motion.div
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center bg-[#07060A]"
          >
            {/* Elegant dark backing with a subtle high-contrast radial light behind the logo */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(134,228,242,0.06)_0%,transparent_70%)] pointer-events-none" />

            {/* Welcome Gate Interactive Content */}
            <div className="relative z-30 max-w-xl px-6 flex flex-col items-center text-center -mt-8 md:-mt-12">
              <motion.div
                key="splash-content"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center"
              >
                {/* Highly Scalable Vector LDHO Logo Placed center-top */}
                <div className="mb-6 select-none opacity-90">
                  <LdhoLogo size={220} className="my-2 select-none" />
                </div>

                {/* Main Welcoming Text - Moved below the logo, elevated and centered */}
                <div className="mb-8 max-w-xl text-center">
                  <h3 className="text-base md:text-lg font-bold tracking-widest uppercase font-mono text-[#86E4F2] leading-relaxed">
                    Laboratorio de Dispositivos Híbridos Optoelectrónicos
                  </h3>
                  <p className="text-xs md:text-sm text-[#B0BBD9] opacity-90 font-normal leading-relaxed mt-3 max-w-md mx-auto">
                    Grupo de investigación del Tecnológico de Monterrey. Nanomanufactura, materiales híbridos y biosensores avanzados.
                  </p>
                </div>

                {/* SLID-FREE HIGH-TECH ACCESS BUTTON */}
                <div className="mt-4 flex flex-col items-center gap-2">
                  <button
                    onClick={() => {
                      if (cleanroomAccess === 'splash') {
                        setCleanroomAccess('opening');
                      }
                    }}
                    className={`group relative w-72 h-14 border rounded-xl flex items-center justify-center cursor-pointer transition-all duration-300 select-none active:scale-95 ${
                      cleanroomAccess === 'opening' 
                        ? 'bg-emerald-500/20 border-emerald-400 shadow-[0_0_25px_rgba(52,211,153,0.3)]' 
                        : 'bg-[#1C1A24] border-[#86E4F2]/30 hover:border-[#86E4F2] hover:bg-[#86E4F2]/5 shadow-[0_0_20px_rgba(134,228,242,0.1)]'
                    }`}
                    id="cleanroom-access-button"
                  >
                    <span className="font-bold text-xs uppercase tracking-widest transition-all duration-300">
                      {cleanroomAccess === 'opening' ? (
                        <span className="flex items-center gap-2 text-emerald-400 font-extrabold animate-pulse">
                          Acceso Concedido
                          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                        </span>
                      ) : (
                        <span className="text-white group-hover:text-[#86E4F2] transition-colors">
                          Ingresar
                        </span>
                      )}
                    </span>
                  </button>

                  <span className="text-[9px] text-[#B0BBD9]/40 font-mono tracking-widest mt-2 uppercase select-none">
                    Hacer clic para ingresar al sistema
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
