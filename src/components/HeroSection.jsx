import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Box, Building2, Map, RotateCcw } from 'lucide-react';
import IsometricPlaneViewer from './IsometricPlaneViewer';

const PLANE_CONTROLS = [
  { key: 'plataforma', label: 'Plataforma (Suelo)', color: '#E5C19C' },
  { key: 'cubierta', label: 'Cubierta (Techo)', color: '#76B5B0' },
  { key: 'muroNorte', label: 'Muro Norte', color: '#6BA4D9' },
  { key: 'muroSur', label: 'Muro Sur', color: '#6BA4D9' },
  { key: 'muroEste', label: 'Muro Este', color: '#6BA4D9' },
  { key: 'muroOeste', label: 'Muro Oeste', color: '#6BA4D9' },
];

const SCALE_CARDS = [
  {
    escala: 'Objeto',
    codigo: 'ESC // 01',
    titulo: 'Nivel Objeto',
    desc: 'Mobiliario, sillas de respaldo alto y luminarias como micro-arquitecturas.',
    icon: Box,
  },
  {
    escala: 'Arquitectónico',
    codigo: 'ESC // 02',
    titulo: 'Nivel Arquitectónico',
    desc: 'Salones de té, galería, escalera y fachada como articulación de recintos.',
    icon: Building2,
  },
  {
    escala: 'Urbano',
    codigo: 'ESC // 03',
    titulo: 'Nivel Urbano',
    desc: 'Inserción en Sauchiehall Street, patios de luces y umbrales de la ciudad.',
    icon: Map,
  },
];

export default function HeroSection({ onSelectEscala }) {
  const [planes, setPlanes] = useState({
    plataforma: true,
    cubierta: false,
    muroNorte: true,
    muroSur: false,
    muroEste: true,
    muroOeste: true,
  });

  const togglePlane = (key) => {
    setPlanes((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeCount = Object.values(planes).filter(Boolean).length;

  const resetCube = () => {
    setPlanes({
      plataforma: true,
      cubierta: false,
      muroNorte: true,
      muroSur: false,
      muroEste: true,
      muroOeste: true,
    });
  };

  return (
    <section className="border-b border-[#1A1A1A]/15 bg-[#F7F6F2]">
      {/* Barra superior editorial */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 pt-6 pb-4 flex flex-wrap items-center justify-between gap-4 border-b border-[#1A1A1A]/10">
        <div className="flex items-center gap-3">
          <span className="inline-block h-2.5 w-2.5 bg-[#1A1A1A]" />
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#1A1A1A]">
            MACKINTOSH // WILLOW TEAROOMS (1903–1904)
          </span>
        </div>
        <div className="font-mono text-xs text-[#6E6E6E] tracking-wider">
          GLASGOW, ESCOCIA · CATÁLOGO 01/23 — 23/23
        </div>
      </div>

      {/* Contenido principal del Hero */}
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna izquierda: Título monumental y tarjetas de escala */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 border border-[#1A1A1A]/20 px-3 py-1 bg-white/60">
                <span className="font-mono text-[11px] uppercase tracking-widest text-[#6E6E6E]">
                  Análisis Espacial &amp; Configuración de Planos
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-semibold tracking-[-0.03em] leading-[1.04] text-[#1A1A1A]">
                Willow Tearooms:
                <span className="block font-light text-[#6E6E6E] mt-1">
                  23 Posibilidades del Espacio
                </span>
              </h1>

              <p className="max-w-2xl text-base sm:text-lg text-[#1A1A1A]/80 leading-relaxed font-normal">
                Reducción morfológica de la obra de Charles Rennie Mackintosh a
                configuraciones elementales de planos, analizada a través de tres
                escalas continuas: Objeto, Arquitectura y Ciudad.
              </p>
            </motion.div>

            {/* Tarjetas de acceso rápido a las 3 escalas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {SCALE_CARDS.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.button
                    key={card.escala}
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.1 + idx * 0.07 }}
                    onClick={() => onSelectEscala(card.escala)}
                    className="group text-left border border-[#1A1A1A]/15 bg-white/70 hover:bg-[#121212] hover:text-[#F7F6F2] p-4 transition-colors duration-200 flex flex-col justify-between min-h-[140px]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] tracking-widest text-[#6E6E6E] group-hover:text-[#F7F6F2]/60">
                        {card.codigo}
                      </span>
                      <Icon className="w-4 h-4 text-[#6E6E6E] group-hover:text-[#F7F6F2]" />
                    </div>
                    <div className="mt-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold text-sm tracking-tight">
                          {card.titulo}
                        </h3>
                        <ArrowDownRight className="w-4 h-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </div>
                      <p className="mt-1.5 text-xs text-[#6E6E6E] group-hover:text-[#F7F6F2]/75 leading-relaxed">
                        {card.desc}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>

          {/* Columna derecha: Mini-visor 3D interactivo de teoría */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-5 border border-[#1A1A1A]/15 bg-[#121212] text-[#F7F6F2] flex flex-col"
          >
            <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-white/60">
                  Laboratorio Teórico 3D
                </span>
                <p className="text-xs text-white/90 font-medium mt-0.5">
                  Cubo Base · {activeCount} {activeCount === 1 ? 'plano activo' : 'planos activos'}
                </p>
              </div>
              <button
                type="button"
                onClick={resetCube}
                title="Restablecer configuración"
                className="p-1.5 border border-white/15 hover:bg-white/10 text-white/70 hover:text-white transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Canvas 3D */}
            <div className="h-[270px] sm:h-[300px] w-full relative bg-gradient-to-b from-[#171717] to-[#121212]">
              <IsometricPlaneViewer
                plataforma={planes.plataforma}
                cubierta={planes.cubierta}
                muroNorte={planes.muroNorte}
                muroSur={planes.muroSur}
                muroEste={planes.muroEste}
                muroOeste={planes.muroOeste}
                autoRotate={true}
              />
              <div className="pointer-events-none absolute bottom-2.5 left-3 font-mono text-[10px] text-white/45 tracking-wider">
                ARRASTRA PARA ROTAR · SCROLL PARA ZOOM
              </div>
            </div>

            {/* Interruptores de los 6 planos */}
            <div className="p-4 border-t border-white/10 bg-[#161616]">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {PLANE_CONTROLS.map((ctrl) => {
                  const isActive = planes[ctrl.key];
                  return (
                    <button
                      key={ctrl.key}
                      type="button"
                      onClick={() => togglePlane(ctrl.key)}
                      className={`px-2.5 py-2 text-left border text-xs transition-all flex items-center gap-2 ${
                        isActive
                          ? 'border-white/40 bg-white/10 text-white'
                          : 'border-white/10 bg-transparent text-white/45 hover:text-white/75'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 shrink-0 border border-black/30"
                        style={{
                          backgroundColor: isActive ? ctrl.color : 'transparent',
                          borderColor: isActive ? ctrl.color : 'rgba(255,255,255,0.25)',
                        }}
                      />
                      <span className="truncate font-mono text-[11px]">
                        {ctrl.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
