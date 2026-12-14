import { useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Layers,
  Sparkles,
} from 'lucide-react';
import {
  CATEGORIAS_PROGRAMAS,
  PROGRAMAS_DATA,
} from '../../data/programasData';

export default function Programas({
  programas = PROGRAMAS_DATA,
  onSelectPrograma,
}) {
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');

  const filtros = ['Todas', ...CATEGORIAS_PROGRAMAS];

  const programasFiltrados =
    categoriaActiva === 'Todas'
      ? programas
      : programas.filter((p) => p.categoria === categoriaActiva);

  const contarPorCategoria = (cat) =>
    cat === 'Todas'
      ? programas.length
      : programas.filter((p) => p.categoria === cat).length;

  return (
    <section
      id="programas"
      className="scroll-mt-24 border-t border-gray-100 bg-white pt-24 pb-20 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Oferta Académica</span>
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Programas de Formación INET
          </h2>

          <p className="mt-4 text-base text-gray-600">
            Explora nuestras rutas académicas diseñadas para el trabajo, el
            desarrollo humano y la actualización profesional en Santa Marta.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Categorías de programas académicos"
        >
          {filtros.map((categoria) => {
            const activa = categoriaActiva === categoria;
            return (
              <button
                key={categoria}
                type="button"
                role="tab"
                aria-selected={activa}
                onClick={() => setCategoriaActiva(categoria)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2 ${
                  activa
                    ? 'bg-[#0D9488] text-white shadow-sm'
                    : 'border border-gray-200 bg-white text-[#111827]/80 hover:border-[#0D9488]/40 hover:text-[#0D9488]'
                }`}
              >
                <span>{categoria}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                    activa
                      ? 'bg-white/20 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {contarPorCategoria(categoria)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Programs Grid */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programasFiltrados.map((programa) => (
            <article
              key={programa.id}
              className={`group flex flex-col justify-between rounded-3xl border bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md ${
                programa.destacado
                  ? 'border-[#0D9488]/40 ring-1 ring-[#0D9488]/15'
                  : 'border-gray-200/80 hover:border-[#0D9488]/40'
              }`}
            >
              <div>
                {/* Top badges */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-3 py-1 text-xs font-semibold text-[#0D9488]">
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{programa.categoria}</span>
                  </span>

                  {programa.destacado && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#111827] px-3 py-1 text-[11px] font-semibold text-white">
                      <Sparkles className="h-3 w-3 text-[#0D9488]" aria-hidden="true" />
                      <span>Destacado</span>
                    </span>
                  )}
                </div>

                {/* Title & Area */}
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {programa.area}
                </p>

                <h3 className="mt-1.5 text-xl font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0D9488]">
                  {programa.nombre}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600 line-clamp-3">
                  {programa.resumen}
                </p>
              </div>

              {/* Footer Meta & CTA */}
              <div className="mt-6 border-t border-gray-100 pt-5">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#111827]">
                    <Clock className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                    <span>{programa.duracion}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                    <span>Certificación INET</span>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPrograma(programa)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2"
                >
                  <span>Ver plan e inscripción</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
