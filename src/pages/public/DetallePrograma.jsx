import { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  CreditCard,
  FileDown,
  FileText,
  GraduationCap,
  Layers,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { descargarPensumPdf } from '../../services/pensumPdf';

export default function DetallePrograma({ programa, onBack, onAgregarLead }) {
  const [tabActiva, setTabActiva] = useState('plan');
  const [pdfDescargado, setPdfDescargado] = useState(false);

  const [formData, setFormData] = useState({
    nombre: '',
    whatsapp: '',
    correo: '',
    autorizaLey1581: false,
  });
  const [enviado, setEnviado] = useState(false);
  const [errorForm, setErrorForm] = useState('');

  if (!programa) return null;

  const whatsappMensaje = encodeURIComponent(
    `Hola INET Digital, deseo recibir información detallada sobre el programa "${programa.nombre}" (${programa.categoria}).`
  );
  const whatsappUrl = `https://wa.me/573136032938?text=${whatsappMensaje}`;

  const handleDescargarPdf = () => {
    descargarPensumPdf(programa);
    setPdfDescargado(true);
    setTimeout(() => setPdfDescargado(false), 3500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre.trim() || !formData.whatsapp.trim() || !formData.correo.trim()) {
      setErrorForm('Por favor completa todos los campos obligatorios.');
      return;
    }
    if (!formData.autorizaLey1581) {
      setErrorForm(
        'Debes autorizar el tratamiento de datos personales conforme a la Ley 1581 de 2012.'
      );
      return;
    }
    setErrorForm('');
    if (onAgregarLead) {
      onAgregarLead({
        nombre: formData.nombre.trim(),
        whatsapp: formData.whatsapp.trim(),
        correo: formData.correo.trim(),
        programa: programa.nombre,
        mensaje: 'Preinscripción directa desde ficha de programa.',
        origen: 'Detalle de Programa',
        autorizaLey1581: true,
      });
    }
    setEnviado(true);
  };

  const whatsappPreinscripcionUrl = `https://wa.me/573136032938?text=${encodeURIComponent(
    `Hola INET Digital, acabo de enviar mi preinscripción para "${programa.nombre}". Nombre: ${formData.nombre}, WhatsApp: ${formData.whatsapp}, Correo: ${formData.correo}.`
  )}`;

  return (
    <div className="bg-white">
      {/* Landing Hero */}
      <section className="scroll-mt-24 border-b border-gray-100 bg-gradient-to-b from-gray-50/80 to-white pt-24 pb-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-[#111827] shadow-xs transition-colors hover:border-[#0D9488] hover:text-[#0D9488]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Volver a Programas</span>
          </button>

          <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{programa.categoria}</span>
                </span>
                <span className="rounded-full bg-[#111827] px-3.5 py-1 text-xs font-medium text-white">
                  {programa.area}
                </span>
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                {programa.nombre}
              </h1>

              <p className="mt-5 max-w-3xl text-base leading-relaxed text-gray-600 sm:text-lg">
                {programa.resumen}
              </p>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={handleDescargarPdf}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#0D9488] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0F766E] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {pdfDescargado ? 'Pensum PDF descargado' : 'Descargar Pensum (PDF)'}
                  </span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#16A34A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#15803D] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#16A34A] focus:ring-offset-2"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Información por WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Key Summary Card */}
            <div className="lg:col-span-4">
              <div className="rounded-3xl bg-[#111827] p-7 text-white shadow-xl">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
                  Ficha Rápida
                </h2>
                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-gray-400">Duración</dt>
                      <dd className="font-semibold text-white">{programa.duracion}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GraduationCap
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-xs text-gray-400">Modalidad</dt>
                      <dd className="leading-relaxed text-gray-200">{programa.modalidad}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]" aria-hidden="true" />
                    <div>
                      <dt className="text-xs text-gray-400">Sede</dt>
                      <dd className="text-gray-200">
                        Calle 11 #21-40 Barrio Los Olivos, Santa Marta
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Tabs + Pre-registration Form */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Column: Tabs (Plan de Estudios / Inversión y Requisitos) */}
            <div className="lg:col-span-7">
              <div
                className="inline-flex w-full rounded-2xl border border-gray-200 bg-gray-50 p-1.5 sm:w-auto"
                role="tablist"
                aria-label="Detalles del programa"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={tabActiva === 'plan'}
                  onClick={() => setTabActiva('plan')}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all sm:flex-initial ${
                    tabActiva === 'plan'
                      ? 'bg-[#0D9488] text-white shadow-sm'
                      : 'text-[#111827]/80 hover:text-[#0D9488]'
                  }`}
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Plan de Estudios</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={tabActiva === 'inversion'}
                  onClick={() => setTabActiva('inversion')}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold transition-all sm:flex-initial ${
                    tabActiva === 'inversion'
                      ? 'bg-[#0D9488] text-white shadow-sm'
                      : 'text-[#111827]/80 hover:text-[#0D9488]'
                  }`}
                >
                  <CreditCard className="h-4 w-4" aria-hidden="true" />
                  <span>Inversión y Requisitos</span>
                </button>
              </div>

              {/* Tab 1: Plan de Estudios */}
              {tabActiva === 'plan' && (
                <div className="mt-8 space-y-6">
                  <div className="rounded-2xl border border-[#0D9488]/20 bg-[#0D9488]/5 p-5">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                      Modalidad Formativa
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-[#111827]">
                      {programa.modalidad}
                    </p>
                  </div>

                  <div className="space-y-5">
                    {programa.planEstudios.map((bloque, idx) => (
                      <div
                        key={bloque.titulo}
                        className="rounded-3xl border border-gray-200/80 bg-white p-6 shadow-xs sm:p-7"
                      >
                        <div className="flex items-start gap-4">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#111827] text-sm font-bold text-white">
                            {idx + 1}
                          </span>
                          <div className="flex-1">
                            <h3 className="text-lg font-bold text-[#111827]">
                              {bloque.titulo}
                            </h3>
                            {bloque.detalle && (
                              <p className="mt-1 text-sm text-gray-600">
                                {bloque.detalle}
                              </p>
                            )}

                            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                              {bloque.materias.map((materia) => (
                                <li
                                  key={materia}
                                  className="flex items-center gap-2.5 rounded-xl border border-gray-100 bg-gray-50/80 px-3.5 py-2.5 text-sm font-medium text-[#111827]"
                                >
                                  <CheckCircle2
                                    className="h-4 w-4 shrink-0 text-[#0D9488]"
                                    aria-hidden="true"
                                  />
                                  <span>{materia}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Inversión y Requisitos */}
              {tabActiva === 'inversion' && (
                <div className="mt-8 space-y-8">
                  <div>
                    <h3 className="flex items-center gap-2 text-xl font-bold text-[#111827]">
                      <CreditCard className="h-5 w-5 text-[#0D9488]" aria-hidden="true" />
                      <span>Opciones de Inversión</span>
                    </h3>
                    {programa.inversion?.nota && (
                      <p className="mt-2 text-sm text-gray-600">
                        {programa.inversion.nota}
                      </p>
                    )}

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      {programa.inversion?.items?.map((item) => (
                        <div
                          key={item.concepto}
                          className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-xs"
                        >
                          <span className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
                            {item.concepto}
                          </span>
                          <p className="mt-1.5 text-lg font-bold text-[#111827]">
                            {item.valor}
                          </p>
                          <p className="mt-1.5 text-xs leading-relaxed text-gray-600">
                            {item.detalle}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-gray-200/80 bg-gray-50/70 p-6 sm:p-8">
                    <h3 className="flex items-center gap-2 text-xl font-bold text-[#111827]">
                      <FileText className="h-5 w-5 text-[#0D9488]" aria-hidden="true" />
                      <span>Requisitos de Matrícula</span>
                    </h3>

                    <ul className="mt-5 space-y-3">
                      {programa.requisitos?.map((req) => (
                        <li
                          key={req}
                          className="flex items-start gap-3 rounded-xl bg-white px-4 py-3 text-sm font-medium text-[#111827] shadow-2xs"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]"
                            aria-hidden="true"
                          />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Pre-registration Form */}
            <aside className="lg:col-span-5">
              <div className="sticky top-28 rounded-3xl border border-gray-200 bg-white p-7 shadow-lg sm:p-8">
                <div className="flex items-center gap-2.5 text-[#0D9488]">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <span className="text-xs font-semibold uppercase tracking-wider">
                    Admisiones INET
                  </span>
                </div>

                <h2 className="mt-2 text-2xl font-extrabold text-[#111827]">
                  Formulario de Preinscripción
                </h2>
                <p className="mt-1.5 text-sm text-gray-600">
                  Registra tus datos para recibir asesoría personalizada sobre{' '}
                  <strong className="text-[#111827]">{programa.nombre}</strong>.
                </p>

                {enviado ? (
                  <div className="mt-6 rounded-2xl border border-[#0D9488]/30 bg-[#0D9488]/5 p-6">
                    <div className="flex items-center gap-2.5 text-[#0D9488]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                      <h3 className="text-lg font-bold text-[#111827]">
                        ¡Preinscripción registrada!
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-gray-700">
                      Gracias, <strong>{formData.nombre}</strong>. Hemos recibido tu
                      solicitud para <strong>{programa.nombre}</strong>. Nuestro
                      equipo de admisiones se comunicará contigo al{' '}
                      <strong>{formData.whatsapp}</strong>.
                    </p>

                    <div className="mt-5 flex flex-col gap-3">
                      <a
                        href={whatsappPreinscripcionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#16A34A] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Confirmar por WhatsApp ahora</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => {
                          setEnviado(false);
                          setFormData({
                            nombre: '',
                            whatsapp: '',
                            correo: '',
                            autorizaLey1581: false,
                          });
                        }}
                        className="text-xs font-semibold text-[#0D9488] hover:underline"
                      >
                        Enviar otra preinscripción
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                    <div>
                      <label
                        htmlFor="pre-nombre"
                        className="block text-xs font-semibold uppercase tracking-wider text-gray-700"
                      >
                        Nombre completo
                      </label>
                      <input
                        id="pre-nombre"
                        type="text"
                        required
                        value={formData.nombre}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, nombre: e.target.value }))
                        }
                        placeholder="Ej. María Fernanda Gómez"
                        className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pre-whatsapp"
                        className="block text-xs font-semibold uppercase tracking-wider text-gray-700"
                      >
                        WhatsApp
                      </label>
                      <input
                        id="pre-whatsapp"
                        type="tel"
                        required
                        value={formData.whatsapp}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, whatsapp: e.target.value }))
                        }
                        placeholder="Ej. 300 123 4567"
                        className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pre-correo"
                        className="block text-xs font-semibold uppercase tracking-wider text-gray-700"
                      >
                        Correo electrónico
                      </label>
                      <input
                        id="pre-correo"
                        type="email"
                        required
                        value={formData.correo}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, correo: e.target.value }))
                        }
                        placeholder="correo@ejemplo.com"
                        className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                      />
                    </div>

                    <div className="pt-1">
                      <label className="flex items-start gap-3 text-xs leading-relaxed text-gray-600 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.autorizaLey1581}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              autorizaLey1581: e.target.checked,
                            }))
                          }
                          className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#0D9488] focus:ring-[#0D9488]"
                        />
                        <span>
                          Autorizo de manera previa, expresa e informada el
                          tratamiento de mis datos personales conforme a la{' '}
                          <strong className="text-[#111827]">Ley 1581 de 2012</strong>{' '}
                          para fines académicos e informativos de INET.
                        </span>
                      </label>
                    </div>

                    {errorForm && (
                      <p
                        role="alert"
                        className="rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
                      >
                        {errorForm}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#111827] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Enviar preinscripción</span>
                    </button>
                  </form>
                )}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
