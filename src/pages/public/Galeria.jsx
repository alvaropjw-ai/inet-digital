import { useEffect, useState } from 'react';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X,
} from 'lucide-react';
import { CATEGORIAS_GALERIA, GALERIA_DATA } from '../../data/galeriaData';

export default function Galeria({ galeria = GALERIA_DATA }) {
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');
  const [indiceModal, setIndiceModal] = useState(null);

  const filtros = ['Todas', ...CATEGORIAS_GALERIA];

  const itemsFiltrados =
    categoriaActiva === 'Todas'
      ? galeria
      : galeria.filter((item) => item.categoria === categoriaActiva);

  const itemSeleccionado =
    indiceModal !== null ? itemsFiltrados[indiceModal] ?? null : null;

  useEffect(() => {
    if (indiceModal === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIndiceModal(null);
      } else if (e.key === 'ArrowRight') {
        setIndiceModal((prev) =>
          prev === null ? null : (prev + 1) % itemsFiltrados.length
        );
      } else if (e.key === 'ArrowLeft') {
        setIndiceModal((prev) =>
          prev === null
            ? null
            : (prev - 1 + itemsFiltrados.length) % itemsFiltrados.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [indiceModal, itemsFiltrados.length]);

  const handleFilterChange = (categoria) => {
    setCategoriaActiva(categoria);
    setIndiceModal(null);
  };

  return (
    <section
      id="galeria"
      className="scroll-mt-24 border-t border-gray-100 bg-gray-50/70 pt-24 pb-20 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Galería Multimedia</span>
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Nuestras Instalaciones y Prácticas
          </h2>

          <p className="mt-4 text-base text-gray-600">
            Conoce los espacios propios, laboratorios estéticos, equipos y
            jornadas prácticas de nuestra comunidad educativa en Santa Marta.
          </p>
        </div>

        {/* Category Filters */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filtros de galería"
        >
          {filtros.map((categoria) => {
            const activa = categoriaActiva === categoria;
            return (
              <button
                key={categoria}
                type="button"
                role="tab"
                aria-selected={activa}
                onClick={() => handleFilterChange(categoria)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2 ${
                  activa
                    ? 'bg-[#0D9488] text-white shadow-sm'
                    : 'border border-gray-200 bg-white text-[#111827]/80 hover:border-[#0D9488]/40 hover:text-[#0D9488]'
                }`}
              >
                {categoria}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {itemsFiltrados.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndiceModal(idx)}
              className="group flex flex-col overflow-hidden rounded-3xl border border-gray-200/80 bg-white text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0D9488]/40 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0D9488]"
            >
              <div className="relative aspect-[10/7] w-full overflow-hidden bg-[#111827]">
                <img
                  src={item.imagenUrl}
                  alt={item.titulo}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111827]/70 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#111827] shadow-sm transition-transform group-hover:scale-105">
                  <Maximize2 className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                </span>
                <span className="absolute bottom-3 left-3.5 rounded-full bg-[#0D9488] px-3 py-1 text-[11px] font-semibold text-white shadow-xs">
                  {item.categoria}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-lg font-bold text-[#111827] transition-colors group-hover:text-[#0D9488]">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600 line-clamp-2">
                  {item.descripcion}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {itemSeleccionado && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={itemSeleccionado.titulo}
          onClick={() => setIndiceModal(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIndiceModal(null)}
              aria-label="Cerrar vista ampliada"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#111827]/80 text-white transition-colors hover:bg-[#0D9488]"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative bg-[#111827]">
              <img
                src={itemSeleccionado.imagenUrl}
                alt={itemSeleccionado.titulo}
                className="max-h-[68vh] w-full object-contain"
              />

              {itemsFiltrados.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setIndiceModal(
                        (indiceModal - 1 + itemsFiltrados.length) %
                          itemsFiltrados.length
                      )
                    }
                    aria-label="Imagen anterior"
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#111827] shadow-md transition-colors hover:bg-[#0D9488] hover:text-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setIndiceModal((indiceModal + 1) % itemsFiltrados.length)
                    }
                    aria-label="Siguiente imagen"
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#111827] shadow-md transition-colors hover:bg-[#0D9488] hover:text-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 sm:p-7">
              <span className="inline-block rounded-full bg-[#0D9488]/10 px-3 py-1 text-xs font-semibold text-[#0D9488]">
                {itemSeleccionado.categoria}
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#111827]">
                {itemSeleccionado.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {itemSeleccionado.descripcion}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
