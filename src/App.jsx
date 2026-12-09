import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { analisisMackintosh } from './data/analisisMackintosh';
import HeroSection from './components/HeroSection';
import FilterBar from './components/FilterBar';
import CatalogCard from './components/CatalogCard';
import DetailModal from './components/DetailModal';

export default function App() {
  const [escalaActiva, setEscalaActiva] = useState('Todas');
  const [grupoActivo, setGrupoActivo] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredItems = useMemo(() => {
    const query = busqueda.trim().toLowerCase();
    return analisisMackintosh.filter((item) => {
      const matchEscala =
        escalaActiva === 'Todas' || item.escala === escalaActiva;
      const matchGrupo =
        grupoActivo === 'Todos' || item.grupo === grupoActivo;
      const matchQuery =
        !query ||
        item.nombre.toLowerCase().includes(query) ||
        item.codigo.toLowerCase().includes(query) ||
        String(item.id) === query ||
        item.ubicacion.toLowerCase().includes(query);

      return matchEscala && matchGrupo && matchQuery;
    });
  }, [escalaActiva, grupoActivo, busqueda]);

  const handleSelectEscalaFromHero = (escala) => {
    setEscalaActiva(escala);
    const el = document.getElementById('catalogo-filtros');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNavigateModal = (direction) => {
    if (!selectedItem || filteredItems.length === 0) return;
    const currentIndex = filteredItems.findIndex(
      (i) => i.id === selectedItem.id
    );
    if (currentIndex === -1) return;
    const nextIndex =
      (currentIndex + direction + filteredItems.length) % filteredItems.length;
    setSelectedItem(filteredItems[nextIndex]);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F2] text-[#1A1A1A] flex flex-col">
      {/* 1. Hero Section Editorial + Laboratorio 3D */}
      <HeroSection onSelectEscala={handleSelectEscalaFromHero} />

      {/* 2. Barra de Filtros Taxonómicos (Sticky) */}
      <FilterBar
        escalaActiva={escalaActiva}
        setEscalaActiva={setEscalaActiva}
        grupoActivo={grupoActivo}
        setGrupoActivo={setGrupoActivo}
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        totalResultados={filteredItems.length}
      />

      {/* 3. Catálogo Dinámico (Bento Grid) */}
      <main className="flex-1 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12 py-10">
        {filteredItems.length === 0 ? (
          <div className="border border-[#1A1A1A]/15 bg-white p-12 text-center space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest text-[#6E6E6E]">
              Sin resultados
            </p>
            <p className="text-base text-[#1A1A1A]">
              No se encontraron posibilidades que coincidan con los filtros
              actuales.
            </p>
            <button
              type="button"
              onClick={() => {
                setEscalaActiva('Todas');
                setGrupoActivo('Todos');
                setBusqueda('');
              }}
              className="mt-2 px-4 py-2 text-xs font-mono bg-[#121212] text-[#F7F6F2] hover:bg-[#1A1A1A]"
            >
              Restablecer filtros
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5"
          >
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <CatalogCard
                  key={item.id}
                  item={item}
                  onSelect={setSelectedItem}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </main>

      {/* Footer Editorial */}
      <footer className="border-t border-[#1A1A1A]/15 bg-[#121212] text-[#F7F6F2] py-8">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-white/60">
              Archivo Morfológico // Charles Rennie Mackintosh
            </p>
            <p className="text-sm text-white/90 mt-1">
              Willow Tearooms (1903–1904) · Análisis Espacial en 3 Escalas
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-xs">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 bg-[#E5C19C] inline-block" />
              Plataforma (Suelo)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 bg-[#6BA4D9] inline-block" />
              Muros (Verticales)
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 bg-[#76B5B0] inline-block" />
              Cubierta (Superior)
            </span>
          </div>
        </div>
      </footer>

      {/* Modal de Detalle: Tríada Analítica */}
      {selectedItem && (
        <DetailModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onNavigate={handleNavigateModal}
        />
      )}
    </div>
  );
}
