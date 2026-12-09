import React from 'react';
import { Search, X } from 'lucide-react';
import { ESCALAS, GRUPOS } from '../data/analisisMackintosh';

export default function FilterBar({
  escalaActiva,
  setEscalaActiva,
  grupoActivo,
  setGrupoActivo,
  busqueda,
  setBusqueda,
  totalResultados,
}) {
  return (
    <div
      id="catalogo-filtros"
      className="sticky top-0 z-30 bg-[#F7F6F2]/95 backdrop-blur-md border-b border-[#1A1A1A]/15"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 py-3.5 space-y-3">
        {/* Fila 1: Escalas + Buscador + Contador */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          {/* Filtro por Escala */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#6E6E6E] mr-2">
              Escala:
            </span>
            {ESCALAS.map((esc) => {
              const active = escalaActiva === esc;
              return (
                <button
                  key={esc}
                  type="button"
                  onClick={() => setEscalaActiva(esc)}
                  className={`px-3 py-1.5 text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-[#121212] text-[#F7F6F2] border-[#121212]'
                      : 'bg-white/70 text-[#1A1A1A] border-[#1A1A1A]/15 hover:border-[#1A1A1A]/40'
                  }`}
                >
                  {esc === 'Todas' ? 'Todas' : `Nivel ${esc}`}
                </button>
              );
            })}
          </div>

          {/* Buscador rápido + Contador */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 md:w-72">
              <Search className="w-3.5 h-3.5 text-[#6E6E6E] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar ej. 14, Tres Muros, Silla..."
                className="w-full pl-8 pr-8 py-1.5 text-xs bg-white border border-[#1A1A1A]/15 focus:border-[#1A1A1A] focus:outline-none placeholder:text-[#6E6E6E]/70"
              />
              {busqueda && (
                <button
                  type="button"
                  onClick={() => setBusqueda('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E6E6E] hover:text-[#1A1A1A]"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            <div className="font-mono text-xs text-[#6E6E6E] whitespace-nowrap">
              {String(totalResultados).padStart(2, '0')} / 23
            </div>
          </div>
        </div>

        {/* Fila 2: Filtro por Grupo Morfológico */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#6E6E6E] mr-2 shrink-0">
            Morfología:
          </span>
          {GRUPOS.map((grp) => {
            const active = grupoActivo === grp.id;
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => setGrupoActivo(grp.id)}
                className={`px-2.5 py-1 text-[11px] font-mono border shrink-0 transition-colors ${
                  active
                    ? 'bg-[#1A1A1A] text-[#F7F6F2] border-[#1A1A1A]'
                    : 'bg-transparent text-[#6E6E6E] border-[#1A1A1A]/15 hover:text-[#1A1A1A] hover:border-[#1A1A1A]/35'
                }`}
              >
                {grp.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
