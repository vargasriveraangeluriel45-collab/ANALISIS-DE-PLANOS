import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Layers,
  MoveHorizontal,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import IsometricPlaneViewer from './IsometricPlaneViewer';
import { getFallbackSvg } from '../utils/placeholderImages';

/**
 * Módulo A — Comparador Interactivo (Antes / Después) con slider arrastrable.
 */
function BeforeAfterComparator({ item }) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [origError, setOrigError] = useState(false);
  const [analizError, setAnalizError] = useState(false);
  const containerRef = useRef(null);

  // Reiniciar errores de imagen al cambiar de ficha
  useEffect(() => {
    setOrigError(false);
    setAnalizError(false);
    setSliderPos(50);
  }, [item.id]);

  const updatePosition = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const origSrc = origError
    ? getFallbackSvg(item, 'original')
    : item.imagenOriginal;
  const analizSrc = analizError
    ? getFallbackSvg(item, 'analizada')
    : item.imagenAnalizada;

  return (
    <div className="flex flex-col h-full">
      <div className="px-4 py-2.5 border-b border-[#1A1A1A]/15 bg-[#F7F6F2] flex items-center justify-between">
        <span className="font-mono text-[11px] uppercase tracking-wider text-[#1A1A1A]">
          Módulo A // Comparador Antes / Después
        </span>
        <span className="font-mono text-[10px] text-[#6E6E6E]">
          ARRASTRA EL DIVISOR
        </span>
      </div>

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative aspect-[16/11] w-full overflow-hidden touch-none select-none cursor-ew-resize bg-[#EAE7DF]"
      >
        {/* Capa base: Imagen Analizada (Después) */}
        <img
          src={analizSrc}
          alt={`${item.nombre} — Analizada`}
          onError={() => setAnalizError(true)}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />

        {/* Capa superior recortada: Imagen Original (Antes) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
        >
          <img
            src={origSrc}
            alt={`${item.nombre} — Original`}
            onError={() => setOrigError(true)}
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
        </div>

        {/* Etiquetas flotantes */}
        <div className="pointer-events-none absolute top-3 left-3 bg-[#F7F6F2]/90 text-[#1A1A1A] px-2 py-0.5 font-mono text-[10px] border border-[#1A1A1A]/20">
          ORIGINAL
        </div>
        <div className="pointer-events-none absolute top-3 right-3 bg-[#121212]/90 text-[#F7F6F2] px-2 py-0.5 font-mono text-[10px] border border-white/20">
          ANÁLISIS PLANOS
        </div>

        {/* Línea divisoria vertical y tirador */}
        <div
          className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.45)]"
          style={{ left: `${sliderPos}%` }}
        >
          <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-[#121212] text-[#F7F6F2] border border-white/40 flex items-center justify-center shadow-md">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DetailModal({ item, onClose, onNavigate }) {
  const [exploded, setExploded] = useState(false);

  useEffect(() => {
    setExploded(false);
  }, [item?.id]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate(1);
      if (e.key === 'ArrowLeft') onNavigate(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNavigate]);

  if (!item) return null;

  const { planos } = item;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#121212]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-6xl bg-[#F7F6F2] border border-[#1A1A1A] shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        >
          {/* Barra superior del Modal */}
          <div className="px-5 py-3.5 bg-[#121212] text-[#F7F6F2] flex items-center justify-between gap-4 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs px-2 py-0.5 border border-white/25 text-white/90 shrink-0">
                Posibilidad {item.codigo}
              </span>
              <h2 className="text-sm sm:text-base font-semibold truncate">
                {item.id}. {item.nombre}
              </h2>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate(-1)}
                title="Anterior (←)"
                className="p-1.5 border border-white/15 hover:bg-white/10 text-white/80 hover:text-white transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate(1)}
                title="Siguiente (→)"
                className="p-1.5 border border-white/15 hover:bg-white/10 text-white/80 hover:text-white transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                title="Cerrar (Esc)"
                className="ml-2 p-1.5 border border-white/15 hover:bg-white/15 text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Cuerpo scrollable: Tríada Analítica */}
          <div className="overflow-y-auto flex-1">
            {/* Fila superior: Módulo A (Comparador) + Módulo B (Visor 3D) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#1A1A1A]/15">
              {/* Módulo A */}
              <div className="lg:col-span-7 border-b lg:border-b-0 lg:border-r border-[#1A1A1A]/15 bg-white">
                <BeforeAfterComparator item={item} />
              </div>

              {/* Módulo B */}
              <div className="lg:col-span-5 bg-[#121212] text-[#F7F6F2] flex flex-col">
                <div className="px-4 py-2.5 border-b border-white/10 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-white/80">
                    Módulo B // Visor 3D Paramétrico
                  </span>
                  <button
                    type="button"
                    onClick={() => setExploded((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono border transition-colors ${
                      exploded
                        ? 'bg-[#F7F6F2] text-[#121212] border-[#F7F6F2]'
                        : 'bg-transparent text-white/80 border-white/25 hover:border-white'
                    }`}
                  >
                    <Layers className="w-3.5 h-3.5" />
                    {exploded ? 'Vista Compacta' : 'Vista Explosionada'}
                  </button>
                </div>

                <div className="flex-1 min-h-[280px] lg:min-h-[320px] relative">
                  <IsometricPlaneViewer
                    plataforma={planos.plataforma}
                    cubierta={planos.cubierta}
                    muroNorte={planos.muroNorte}
                    muroSur={planos.muroSur}
                    muroEste={planos.muroEste}
                    muroOeste={planos.muroOeste}
                    exploded={exploded}
                  />
                  <div className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[10px] text-white/45">
                    ROTAR: CLIC + ARRASTRAR · ZOOM: SCROLL
                  </div>
                </div>
              </div>
            </div>

            {/* Módulo C — Ficha Técnica y Análisis Espacial */}
            <div className="p-6 sm:p-8 bg-[#F7F6F2]">
              <div className="mb-4 flex items-center justify-between flex-wrap gap-2">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E6E6E]">
                  Módulo C // Ficha Técnica y Análisis Espacial
                </span>
                <div className="flex items-center gap-2 font-mono text-xs">
                  <span className="px-2 py-0.5 bg-white border border-[#1A1A1A]/15">
                    {item.grupo} ({item.numPlanos}{' '}
                    {item.numPlanos === 1 ? 'Plano' : 'Planos'})
                  </span>
                  <span className="px-2 py-0.5 bg-[#121212] text-[#F7F6F2]">
                    Escala: {item.escala}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Columna de metadatos */}
                <div className="md:col-span-4 space-y-4 border border-[#1A1A1A]/15 bg-white p-4">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#6E6E6E]">
                      Ubicación en Willow Tearooms
                    </div>
                    <div className="mt-1 flex items-start gap-2 text-sm font-medium text-[#1A1A1A]">
                      <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#6E6E6E]" />
                      <span>{item.ubicacion}</span>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#1A1A1A]/10">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-[#6E6E6E] mb-2">
                      Planos Activos en Cubo Base
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 border border-[#1A1A1A]/20"
                          style={{
                            backgroundColor: planos.plataforma
                              ? '#E5C19C'
                              : 'transparent',
                          }}
                        />
                        <span className={planos.plataforma ? 'text-[#1A1A1A]' : 'text-[#6E6E6E]/50'}>
                          Plataforma
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 border border-[#1A1A1A]/20"
                          style={{
                            backgroundColor: planos.cubierta
                              ? '#76B5B0'
                              : 'transparent',
                          }}
                        />
                        <span className={planos.cubierta ? 'text-[#1A1A1A]' : 'text-[#6E6E6E]/50'}>
                          Cubierta
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 border border-[#1A1A1A]/20"
                          style={{
                            backgroundColor: planos.muroNorte
                              ? '#6BA4D9'
                              : 'transparent',
                          }}
                        />
                        <span className={planos.muroNorte ? 'text-[#1A1A1A]' : 'text-[#6E6E6E]/50'}>
                          Muro Norte
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 border border-[#1A1A1A]/20"
                          style={{
                            backgroundColor: planos.muroSur
                              ? '#6BA4D9'
                              : 'transparent',
                          }}
                        />
                        <span className={planos.muroSur ? 'text-[#1A1A1A]' : 'text-[#6E6E6E]/50'}>
                          Muro Sur
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 border border-[#1A1A1A]/20"
                          style={{
                            backgroundColor: planos.muroEste
                              ? '#6BA4D9'
                              : 'transparent',
                          }}
                        />
                        <span className={planos.muroEste ? 'text-[#1A1A1A]' : 'text-[#6E6E6E]/50'}>
                          Muro Este
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="w-2.5 h-2.5 border border-[#1A1A1A]/20"
                          style={{
                            backgroundColor: planos.muroOeste
                              ? '#6BA4D9'
                              : 'transparent',
                          }}
                        />
                        <span className={planos.muroOeste ? 'text-[#1A1A1A]' : 'text-[#6E6E6E]/50'}>
                          Muro Oeste
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Columna de descripción espacial */}
                <div className="md:col-span-8">
                  <div className="border border-[#1A1A1A]/15 bg-white p-5 h-full">
                    <h4 className="font-mono text-[11px] uppercase tracking-wider text-[#6E6E6E] mb-2">
                      Descripción Espacial
                    </h4>
                    <p className="text-sm text-[#1A1A1A] leading-relaxed">
                      {item.descripcionTeorica}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
