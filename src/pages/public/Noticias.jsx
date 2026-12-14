import { useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Megaphone,
  MessageCircle,
  Tag,
  X,
} from 'lucide-react';
import { NOTICIAS_DATA } from '../../data/noticiasData';

function formatearFecha(fechaIso) {
  if (!fechaIso) return '';
  const fecha = new Date(`${fechaIso}T12:00:00`);
  if (Number.isNaN(fecha.getTime())) return fechaIso;
  return fecha.toLocaleDateString('es-CO', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function Noticias({ noticias = NOTICIAS_DATA }) {
  const [noticiaActiva, setNoticiaActiva] = useState(null);

  return (
    <section
      id="noticias"
      className="scroll-mt-24 border-t border-gray-100 bg-white pt-24 pb-20 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            <Megaphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Noticias y Convocatorias</span>
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Novedades Académicas en Santa Marta
          </h2>

          <p className="mt-4 text-base text-gray-600">
            Mantente al día con nuestras convocatorias de matrícula, talleres
            cortos especializados y actividades institucionales.
          </p>
        </div>

        {/* News Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {noticias.map((noticia) => (
            <article
              key={noticia.id}
              className="group flex flex-col justify-between rounded-3xl border border-gray-200/80 bg-white p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#0D9488]/40 hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-3 py-1 font-semibold text-[#0D9488]">
                    <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{noticia.categoria}</span>
                  </span>

                  <span className="inline-flex items-center gap-1.5 font-medium text-gray-500">
                    <Calendar className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                    <time dateTime={noticia.fecha}>
                      {formatearFecha(noticia.fecha)}
                    </time>
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-bold leading-snug text-[#111827] transition-colors group-hover:text-[#0D9488]">
                  {noticia.titulo}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-gray-600">
                  {noticia.resumen}
                </p>
              </div>

              <div className="mt-6 border-t border-gray-100 pt-5">
                <button
                  type="button"
                  onClick={() => setNoticiaActiva(noticia)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#0D9488] transition-colors hover:text-[#0F766E]"
                >
                  <span>Leer noticia completa</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* News Detail Modal */}
      {noticiaActiva && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={noticiaActiva.titulo}
          onClick={() => setNoticiaActiva(null)}
        >
          <div
            className="relative w-full max-w-2xl rounded-3xl bg-white p-7 shadow-2xl sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setNoticiaActiva(null)}
              aria-label="Cerrar noticia"
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-[#111827] transition-colors hover:bg-[#0D9488] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-3.5 py-1 font-semibold text-[#0D9488]">
                <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{noticiaActiva.categoria}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-medium text-gray-500">
                <Calendar className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                <time dateTime={noticiaActiva.fecha}>
                  {formatearFecha(noticiaActiva.fecha)}
                </time>
              </span>
            </div>

            <h3 className="mt-4 pr-8 text-2xl font-extrabold leading-snug text-[#111827]">
              {noticiaActiva.titulo}
            </h3>

            <p className="mt-4 text-sm font-medium leading-relaxed text-[#0D9488]">
              {noticiaActiva.resumen}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-gray-700 sm:text-base">
              {noticiaActiva.contenido}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-5">
              <a
                href={`https://wa.me/573136032938?text=${encodeURIComponent(
                  `Hola INET Digital, deseo más información sobre: "${noticiaActiva.titulo}".`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Consultar por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => setNoticiaActiva(null)}
                className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-semibold text-[#111827] hover:bg-gray-50"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
