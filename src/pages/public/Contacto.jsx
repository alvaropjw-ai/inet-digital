import { useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';

export default function Contacto({ programas = [], onAgregarLead }) {
  const [formData, setFormData] = useState({
    nombre: '',
    whatsapp: '',
    correo: '',
    programa: programas[0]?.nombre || '',
    mensaje: '',
    autorizaLey1581: false,
  });
  const [errorForm, setErrorForm] = useState('');
  const [enviado, setEnviado] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.nombre.trim() ||
      !formData.whatsapp.trim() ||
      !formData.correo.trim() ||
      !formData.programa.trim()
    ) {
      setErrorForm('Por favor completa nombre, WhatsApp, correo y programa de interés.');
      return;
    }
    if (!formData.autorizaLey1581) {
      setErrorForm(
        'Debes autorizar el tratamiento de datos personales conforme a la Ley 1581.'
      );
      return;
    }

    setErrorForm('');
    if (onAgregarLead) {
      onAgregarLead({
        nombre: formData.nombre.trim(),
        whatsapp: formData.whatsapp.trim(),
        correo: formData.correo.trim(),
        programa: formData.programa,
        mensaje: formData.mensaje.trim(),
        origen: 'Formulario de Contacto',
        autorizaLey1581: true,
      });
    }
    setEnviado(true);
  };

  const whatsappDirectUrl = `https://wa.me/573136032938?text=${encodeURIComponent(
    `Hola INET Digital, soy ${formData.nombre || 'un aspirante'} y solicito información sobre ${
      formData.programa || 'sus programas académicos'
    }.`
  )}`;

  return (
    <section
      id="contacto"
      className="scroll-mt-24 border-t border-gray-100 bg-gray-50/70 pt-24 pb-20 sm:pb-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488]/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
            <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Contacto Institucional</span>
          </span>

          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#111827] sm:text-4xl">
            Visítanos o Escríbenos en Santa Marta
          </h2>

          <p className="mt-4 text-base text-gray-600">
            Resuelve tus dudas sobre horarios, matrícula, financiación o agenda
            tu preinscripción directamente con nuestro equipo de admisiones.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact & Pre-registration Form */}
          <div className="rounded-3xl border border-gray-200/80 bg-white p-7 shadow-sm sm:p-9 lg:col-span-7">
            <h3 className="text-2xl font-bold text-[#111827]">
              Formulario de Contacto y Preinscripción
            </h3>
            <p className="mt-1.5 text-sm text-gray-600">
              Déjanos tus datos y un asesor académico de INET te responderá a la
              mayor brevedad.
            </p>

            {enviado ? (
              <div className="mt-7 rounded-2xl border border-[#0D9488]/30 bg-[#0D9488]/5 p-6">
                <div className="flex items-center gap-2.5 text-[#0D9488]">
                  <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  <h4 className="text-lg font-bold text-[#111827]">
                    ¡Solicitud enviada con éxito!
                  </h4>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                  Gracias, <strong>{formData.nombre}</strong>. Registramos tu
                  interés en <strong>{formData.programa}</strong> y te
                  contactaremos al <strong>{formData.whatsapp}</strong>.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#16A34A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#15803D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Continuar por WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setEnviado(false);
                      setFormData({
                        nombre: '',
                        whatsapp: '',
                        correo: '',
                        programa: programas[0]?.nombre || '',
                        mensaje: '',
                        autorizaLey1581: false,
                      });
                    }}
                    className="rounded-full border border-gray-200 px-5 py-2.5 text-sm font-semibold text-[#111827] hover:bg-gray-50"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contacto-nombre"
                      className="block text-xs font-semibold uppercase tracking-wider text-gray-700"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="contacto-nombre"
                      type="text"
                      required
                      value={formData.nombre}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, nombre: e.target.value }))
                      }
                      placeholder="Tu nombre y apellido"
                      className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contacto-whatsapp"
                      className="block text-xs font-semibold uppercase tracking-wider text-gray-700"
                    >
                      Teléfono / WhatsApp
                    </label>
                    <input
                      id="contacto-whatsapp"
                      type="tel"
                      required
                      value={formData.whatsapp}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          whatsapp: e.target.value,
                        }))
                      }
                      placeholder="Ej. 313 603 2938"
                      className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contacto-correo"
                      className="block text-xs font-semibold uppercase tracking-wider text-gray-700"
                    >
                      Correo electrónico
                    </label>
                    <input
                      id="contacto-correo"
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

                  <div>
                    <label
                      htmlFor="contacto-programa"
                      className="block text-xs font-semibold uppercase tracking-wider text-gray-700"
                    >
                      Programa de interés
                    </label>
                    <select
                      id="contacto-programa"
                      value={formData.programa}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          programa: e.target.value,
                        }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-gray-300 bg-white px-4 py-3 text-sm text-[#111827] focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                    >
                      {programas.map((prog) => (
                        <option key={prog.id} value={prog.nombre}>
                          {prog.nombre}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contacto-mensaje"
                    className="block text-xs font-semibold uppercase tracking-wider text-gray-700"
                  >
                    Mensaje
                  </label>
                  <textarea
                    id="contacto-mensaje"
                    rows={4}
                    value={formData.mensaje}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, mensaje: e.target.value }))
                    }
                    placeholder="Cuéntanos en qué jornada te gustaría estudiar o qué información necesitas..."
                    className="mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-3 text-sm text-[#111827] placeholder:text-gray-400 focus:border-[#0D9488] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/20"
                  />
                </div>

                <div>
                  <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-gray-600">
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
                      Autorizo el tratamiento de mis datos personales de acuerdo
                      con la{' '}
                      <strong className="text-[#111827]">Ley 1581 de 2012</strong>{' '}
                      para recibir información académica y de admisiones de INET.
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
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0D9488] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Enviar mensaje y preinscripción</span>
                </button>
              </form>
            )}
          </div>

          {/* Official Info Card + Embedded Map */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-[#111827] p-7 text-white shadow-lg sm:p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0D9488]">
                Sede Principal
              </span>
              <h3 className="mt-2 text-2xl font-bold text-white">
                Información Oficial INET
              </h3>

              <ul className="mt-6 space-y-4 text-sm text-gray-200">
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0D9488]"
                    aria-hidden="true"
                  />
                  <span>Calle 11 #21-40 Barrio Los Olivos, Santa Marta</span>
                </li>

                <li className="flex items-center gap-3">
                  <Phone
                    className="h-5 w-5 shrink-0 text-[#0D9488]"
                    aria-hidden="true"
                  />
                  <a
                    href="https://wa.me/573136032938"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#0D9488]"
                  >
                    WhatsApp 313 603 2938
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <Mail
                    className="h-5 w-5 shrink-0 text-[#0D9488]"
                    aria-hidden="true"
                  />
                  <a
                    href="mailto:institutonacionaldeestetica@hotmail.com"
                    className="break-all transition-colors hover:text-[#0D9488]"
                  >
                    institutonacionaldeestetica@hotmail.com
                  </a>
                </li>

                <li className="flex items-center gap-3">
                  <Instagram
                    className="h-5 w-5 shrink-0 text-[#0D9488]"
                    aria-hidden="true"
                  />
                  <a
                    href="https://www.instagram.com/inetsantamarta/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-[#0D9488]"
                  >
                    Instagram @inetsantamarta
                  </a>
                </li>
              </ul>
            </div>

            {/* Embedded Map */}
            <div className="overflow-hidden rounded-3xl border border-gray-200/80 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-3.5">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#111827]">
                  Ubicación en Santa Marta
                </span>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Calle+11+21-40+Barrio+Los+Olivos+Santa+Marta"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D9488] hover:underline"
                >
                  <span>Abrir mapa</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
              <div className="aspect-[16/10] w-full bg-gray-100">
                <iframe
                  title="Ubicación INET - Calle 11 #21-40 Barrio Los Olivos, Santa Marta"
                  src="https://www.google.com/maps?q=Calle+11+21-40+Barrio+Los+Olivos+Santa+Marta+Colombia&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
