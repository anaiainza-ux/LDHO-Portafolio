import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Linkedin, FileText, Binary, ExternalLink } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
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
  } | null;
}

export const GlassModal: React.FC<ModalProps> = ({ isOpen, onClose, data }) => {
  // Generate a realistic module ID index matching the styling spec
  const moduleId = data && data.id ? `HV-EXP-MOD-0${data.id}` : 'HV-DEP-MOD-04';

  return (
    <AnimatePresence>
      {isOpen && data && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1D1A26]/40 backdrop-blur-[2px]">
          {/* Clickable backdrop keyframe-animated with framer motion */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 cursor-pointer"
            id="modal-backdrop"
          />

          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            id="glass-modal-container"
            className="relative z-50 w-full max-w-[640px] h-fit max-h-[90vh] overflow-hidden bg-[#16141F]/95 backdrop-blur-xl border border-white/10 shadow-2xl rounded-2xl flex flex-col text-white"
          >
            {/* Modal Header */}
            <div className="px-8 py-6 border-b border-white/5 flex justify-between items-center bg-black/40" id="modal-header">
              <div>
                <h3 className="text-xl font-black text-white tracking-tight uppercase font-display leading-tight">{data.title}</h3>
                <p className="text-sm text-[#86E4F2]/70 font-semibold mt-1">Líder: {data.lead}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {data.linkedin && (
                  <a 
                    href={data.linkedin} 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-8 h-8 rounded-full bg-white text-[#1D1A26] hover:bg-[#86E4F2] hover:text-[#1D1A26] flex items-center justify-center transition-all shadow-sm"
                    id="modal-linkedin-link"
                    title="LinkedIn del Líder"
                  >
                    <Linkedin size={15} />
                  </a>
                )}
                <button 
                  onClick={onClose} 
                  className="w-8 h-8 rounded-full border border-white/10 hover:bg-white/10 flex items-center justify-center transition-colors text-white cursor-pointer"
                  id="modal-close-button"
                  title="Cerrar modal"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Scrollable Container for content to avoid cutoffs */}
            <div className="overflow-y-auto max-h-[65vh]">
              {data.id === 6 ? (
                /* Custom view for Researchers Console: direct view of members without explanation cards */
                <div className="p-8 text-left bg-gradient-to-br from-[#86E4F2]/5 to-transparent" id="modal-body">
                  <div className="mb-6 p-4 rounded-xl border border-white/10 bg-white/5 shadow-inner">
                    <h4 className="text-xs uppercase font-extrabold tracking-wider text-[#86E4F2] flex items-center gap-2 mb-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#86E4F2] animate-pulse" />
                      Conoce a nuestros investigadores
                    </h4>
                    <p className="text-xs text-white/80 leading-relaxed">
                      El Cuerpo Académico del Laboratorio de Dispositivos Híbridos Optoelectrónicos (LDHO) reúne un equipo multidisciplinario enfocado en nanotecnología avanzada, películas fotovoltaicas moleculares y novedosos biosensores de precisión.
                    </p>
                  </div>

                  {data.researchers && data.researchers.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {data.researchers.map((res, idx) => (
                        <div 
                          key={idx}
                          className="flex items-center justify-between p-3.5 bg-white/5 border border-white/5 hover:border-[#86E4F2]/40 rounded-xl hover:bg-white/10 transition-all duration-200 group"
                        >
                          <div className="truncate pr-2 text-left">
                            <span className="font-bold text-sm block text-white truncate group-hover:text-[#86E4F2] transition-colors">{res.name}</span>
                            <span className="text-[10px] text-white/50 block font-mono truncate uppercase mt-0.5">{res.role}</span>
                          </div>
                          {res.linkedin && (
                            <a 
                              href={res.linkedin}
                              target="_blank"
                              rel="noreferrer"
                              className="px-3 py-1.5 bg-[#0077b5] text-white hover:bg-[#0077b5]/85 active:scale-95 transition-all text-[10px] font-bold rounded flex items-center gap-1.5 shrink-0 shadow-sm"
                            >
                              <Linkedin size={12} className="fill-white stroke-none" />
                              <span>LINKEDIN</span>
                            </a>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <>
                  {/* Modal Content Grid */}
                  <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6 bg-gradient-to-br from-[#86E4F2]/5 to-transparent text-left" id="modal-body">
                    
                    {/* Simple Explanation Card */}
                    <div className="bg-white/5 p-5 rounded-xl border border-white/10 shadow-inner flex flex-col justify-between min-h-[160px]">
                      <div>
                        <div className="flex items-center gap-2 mb-3 text-[#86E4F2]">
                          <FileText size={16} />
                          <span className="text-[10px] font-bold uppercase tracking-widest text-[#86E4F2]/90">Explicación Simple</span>
                        </div>
                        <p className="text-sm leading-relaxed text-white/90 font-normal whitespace-pre-line">{data.simpleText}</p>
                      </div>
                      
                      {/* Secondary Action Link for Wix site if present in data */}
                      {data.externalLink && (
                        <div className="mt-4 pt-3 border-t border-white/5">
                          <a 
                            href={data.externalLink} 
                            target="_blank" 
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 bg-white text-[#1D1A26] hover:bg-[#86E4F2] transition-all rounded-lg text-xs font-bold shadow-sm"
                            id="modal-external-link"
                          >
                            <ExternalLink size={13} />
                            <span>{data.externalLinkText || "Ver Sitio de Herramientas"}</span>
                          </a>
                        </div>
                      )}
                    </div>
                    
                    {/* Technical Specification Card */}
                    <div className="bg-black/40 p-5 rounded-xl border border-white/5 backdrop-blur-md min-h-[160px]">
                      <div className="flex items-center gap-2 mb-3 text-[#86E4F2]">
                        <Binary size={16} />
                        <span className="text-[10px] font-bold uppercase tracking-widest">Especificación Técnica</span>
                      </div>
                      <p className="text-[11px] leading-relaxed font-mono text-[#86E4F2]/90 whitespace-pre-line">{data.technicalText}</p>
                    </div>

                  </div>

                  {/* If we have researchers, show them in a beautiful custom grid list! */}
                  {data.researchers && data.researchers.length > 0 && (
                    <div className="px-8 pb-8 text-left">
                      <div className="border-t border-white/5 pt-6">
                        <h4 className="text-xs uppercase font-extrabold tracking-widest text-[#86E4F2] mb-4 flex items-center gap-2">
                          <Linkedin size={14} className="text-[#86E4F2]" />
                          Miembros del Grupo de Investigación & Enlaces de Contacto
                        </h4>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                          {data.researchers.map((res, idx) => (
                            <div 
                              key={idx}
                              className="flex items-center justify-between p-3.5 bg-white/5 border border-white/5 hover:border-[#86E4F2]/30 rounded-xl hover:bg-white/10 transition-all duration-200 group"
                            >
                              <div className="truncate pr-2 text-left">
                                <span className="font-bold text-sm block text-white truncate group-hover:text-[#86E4F2] transition-colors">{res.name}</span>
                                <span className="text-[10px] text-white/50 block font-mono truncate uppercase mt-0.5">{res.role}</span>
                              </div>
                              {res.linkedin && (
                                  <a 
                                    href={res.linkedin}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="px-3 py-1.5 bg-[#0077b5] text-white hover:bg-[#0077b5]/85 active:scale-95 transition-all text-[10px] font-bold rounded flex items-center gap-1.5 shrink-0 shadow-sm"
                                  >
                                    <Linkedin size={12} className="fill-white stroke-none" />
                                    <span>LINKEDIN</span>
                                  </a>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-8 py-4 bg-black/60 border-t border-white/5 flex justify-between items-center shrink-0">
              <div className="flex gap-4">
                <div className="flex flex-col text-left">
                   <span className="text-[8px] text-[#86E4F2]/50 uppercase font-mono tracking-wider">Module ID</span>
                   <span className="text-[10px] text-[#86E4F2] font-mono font-bold">{moduleId}</span>
                </div>
              </div>
              <div className="text-[10px] text-white/40 uppercase tracking-widest italic font-bold font-display">
                LDHO High Tech Research Unit
              </div>
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
