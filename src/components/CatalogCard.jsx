import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { getFallbackSvg } from '../utils/placeholderImages';

export default function CatalogCard({ item, onSelect }) {
  const [hovered, setHovered] = useState(false);
  const [origError, setOrigError] = useState(false);
  const [analizError, setAnalizError] = useState(false);

  const origSrc = origError
    ? getFallbackSvg(item, 'original')
    : item.imagenOriginal;
  const analizSrc = analizError
    ? getFallbackSvg(item, 'analizada')
    : item.imagenAnalizada;

  const activePlanes = [
    item.planos.plataforma && { label: 'Plataforma', color: '#E5C19C' },
    (item.planos.muroNorte ||
      item.planos.muroSur ||
      item.planos.muroEste ||
      item.planos.muroOeste) && { label: 'Muros', color: '#6BA4D9' },
    item.planos.cubierta && { label: 'Cubierta', color: '#76B5B0' },
  ].filter(Boolean);

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.25 }}
      onClick={() => onSelect(item)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group cursor-pointer border border-[#1A1A1A]/15 bg-white hover:border-[#1A1A1A] transition-colors flex flex-col justify-between"
    >
      {/* Cabecera técnica */}
      <div className="px-4 py-3 border-b border-[#1A1A1A]/10 flex items-center justify-between">
        <span className="font-mono text-xs font-medium tracking-wider text-[#1A1A1A]">
          Posibilidad {item.codigo}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 border border-[#1A1A1A]/15 text-[#6E6E6E]">
          {item.escala}
        </span>
      </div>

      {/* Imagen con efecto hover Original -> Analizada */}
      <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#EAE7DF]">
        <img
          src={origSrc}
          alt={`${item.nombre} — Original`}
          onError={() => setOrigError(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            hovered ? 'opacity-0' : 'opacity-100'
          }`}
        />
        <img
          src={analizSrc}
          alt={`${item.nombre} — Análisis de planos`}
          onError={() => setAnalizError(true)}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${
            hovered ? 'opacity-100' : 'opacity-0'
          }`}
        />

        {/* Indicador de estado hover */}
        <div className="absolute top-2.5 right-2.5 bg-[#121212]/80 text-[#F7F6F2] px-2 py-0.5 font-mono text-[10px] tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
          {hovered ? 'ANÁLISIS 3D' : 'ORIGINAL'}
        </div>
      </div>

      {/* Pie de tarjeta */}
      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-[#1A1A1A] leading-snug group-hover:underline decoration-1 underline-offset-4">
              {item.id}. {item.nombre}
            </h3>
            <ArrowUpRight className="w-4 h-4 shrink-0 text-[#6E6E6E] group-hover:text-[#1A1A1A] transition-colors" />
          </div>
          <p className="mt-1 text-xs text-[#6E6E6E] line-clamp-1">
            {item.ubicacion}
          </p>
        </div>

        {/* Etiquetas de planos activos */}
        <div className="pt-2 border-t border-[#1A1A1A]/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            {activePlanes.map((p) => (
              <span
                key={p.label}
                className="inline-flex items-center gap-1 font-mono text-[10px] text-[#1A1A1A] bg-[#F7F6F2] px-1.5 py-0.5 border border-[#1A1A1A]/10"
              >
                <span
                  className="w-2 h-2 inline-block"
                  style={{ backgroundColor: p.color }}
                />
                {p.label}
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] text-[#6E6E6E]">
            {item.grupo}
          </span>
        </div>
      </div>
    </motion.article>
  );
}
