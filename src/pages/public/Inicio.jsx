import {
  ArrowRight,
  Award,
  Building2,
  Compass,
  Eye,
  HeartHandshake,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Target,
} from 'lucide-react';

const WHATSAPP_URL =
  'https://wa.me/573136032938?text=Hola%20INET%20Digital%2C%20quiero%20conocer%20m%C3%A1s%20sobre%20la%20instituci%C3%B3n.';

const PRINCIPLES_LIST = [
  'Responsabilidad',
  'Perseverancia',
  'Honestidad',
  'Solidaridad',
  'Respeto (intercultural/medio ambiente)',
  'Gratitud',
  'Tolerancia',
];

export default function Inicio() {
  return (
    <>
      {/* Hero Section */}
      <section
        id="inicio"
        className="relative scroll-mt-24 overflow-hidden border-b border-gray-100 bg-white"
      >
        {/* Subtle institutional background pattern */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#0D9488_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-[0.07]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#0D9488]/10 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 sm:pt-24 sm:pb-24 lg:px-8 lg:pt-28 lg:pb-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Official Slogan & CTAs */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0D9488]/25 bg-[#0D9488]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Instituto Nacional de Estudios Técnicos · INET</span>
              </div>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl lg:text-6xl lg:leading-[1.1]">
                Inicia tu camino al{' '}
                <span className="text-[#0D9488]">Éxito</span> con nosotros
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-lg">
                Institución de Educación para el Trabajo y Desarrollo Humano en
                Santa Marta, comprometida con la formación técnica de calidad, la
                inclusión y la mejora continua en infraestructura propia.
              </p>

              <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <a
                  href="#nosotros"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111827] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#111827]/90 focus:outline-none focus:ring-2 focus:ring-[#111827] focus:ring-offset-2"
                >
                  <span>Conoce nuestra identidad</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#0D9488] bg-white px-7 py-3.5 text-sm font-semibold text-[#0D9488] transition-all hover:bg-[#0D9488] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Hablar por WhatsApp</span>
                </a>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-gray-100 pt-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                  <span>Calle 11 #21-40 Barrio Los Olivos, Santa Marta</span>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-[#0D9488]" aria-hidden="true" />
                  <span>Infraestructura propia</span>
                </div>
              </div>
            </div>

            {/* Right Column: Institutional Highlights Panel */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl bg-[#111827] p-8 text-white shadow-xl sm:p-10">
                <div className="absolute right-6 top-6 h-12 w-12 rounded-2xl bg-[#0D9488]/20 flex items-center justify-center text-[#0D9488]">
                  <Compass className="h-6 w-6" aria-hidden="true" />
                </div>

                <span className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
                  INET Digital
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                  Formación con propósito y compromiso social
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-300">
                  Trabajamos con un equipo idóneo para responder con excelencia a
                  las necesidades de nuestra comunidad y población especial.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0D9488] text-white">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Calidad e Integridad
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-gray-300">
                        Procesos académicos enfocados en el servicio, la
                        responsabilidad y el cumplimiento.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0D9488] text-white">
                      <Building2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Infraestructura Propia y Moderna
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-gray-300">
                        Espacios propios diseñados para el aprendizaje técnico y
                        el desarrollo humano en Santa Marta.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0D9488] text-white">
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white">
                        Proyección 2030
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-gray-300">
                        Reconocimiento regional, nacional e internacional por
                        nuestra excelencia académica.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nosotros Section */}
      <section id="nosotros" className="scroll-mt-24 bg-gray-50/70 pt-24 pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-[#0D9488]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              Nosotros
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
              Nuestra Identidad Institucional
            </h2>
            <p className="mt-4 text-base text-gray-600">
              Los pilares que guían el quehacer educativo del Instituto Nacional
              de Estudios Técnicos (INET - Santa Marta).
            </p>
          </div>

          {/* Misión & Visión 2030 */}
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {/* Misión */}
            <article className="flex flex-col rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm transition-shadow hover:shadow-md sm:p-10">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0D9488] text-white shadow-sm">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                    Propósito
                  </span>
                  <h3 className="text-2xl font-bold text-[#111827]">Misión</h3>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-gray-700">
                Somos una Institución de Educación para el Trabajo y Desarrollo
                Humano, con infraestructura propia, que responde con calidad a
                las necesidades de la comunidad y población especial con un
                grupo idóneo y comprometido en aplicar los principios de la
                calidad, integridad, responsabilidad, espíritu, servicio y
                cumplimiento.
              </p>
            </article>

            {/* Visión 2030 */}
            <article className="flex flex-col rounded-3xl border border-[#111827]/10 bg-[#111827] p-8 text-white shadow-sm transition-shadow hover:shadow-md sm:p-10">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0D9488] text-white shadow-sm">
                  <Eye className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                    Horizonte Institucional
                  </span>
                  <h3 className="text-2xl font-bold text-white">Visión 2030</h3>
                </div>
              </div>

              <p className="mt-6 text-base leading-relaxed text-gray-200">
                Para el año 2030, el Instituto Nacional de Estudios Técnicos,
                será reconocido a nivel Regional, Nacional e Internacional por su
                excelente nivel académico en todos sus programas, contando con
                una infraestructura propia y moderna, un equipo de trabajo
                idóneo y comprometido con la satisfacción de nuestros
                estudiantes y la mejora continua de nuestros procesos.
              </p>
            </article>
          </div>

          {/* Principios */}
          <article className="mt-8 rounded-3xl border border-gray-200/80 bg-white p-8 shadow-sm sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0D9488]/10 text-[#0D9488]">
                    <HeartHandshake className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                      Valores Fundamentales
                    </span>
                    <h3 className="text-2xl font-bold text-[#111827]">
                      Principios
                    </h3>
                  </div>
                </div>

                <p className="mt-5 text-base font-medium leading-relaxed text-[#111827]">
                  Responsabilidad, Perseverancia, Honestidad, Solidaridad,
                  Respeto (intercultural/medio ambiente), Gratitud, Tolerancia.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5 lg:max-w-md lg:justify-end">
                {PRINCIPLES_LIST.map((principle) => (
                  <span
                    key={principle}
                    className="inline-flex items-center rounded-full border border-[#0D9488]/25 bg-[#0D9488]/5 px-4 py-1.5 text-xs font-semibold text-[#0D9488]"
                  >
                    {principle}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
