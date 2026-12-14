import {
  MapPin,
  Phone,
  Mail,
  GraduationCap,
  Instagram,
  Facebook,
  Share2,
  MessageCircle,
} from 'lucide-react';

const QUICK_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Programas', href: '#programas' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Noticias', href: '#noticias' },
  { label: 'Contacto', href: '#contacto' },
];

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    handle: '@inetsantamarta',
    href: 'https://www.instagram.com/inetsantamarta/',
    icon: Instagram,
  },
  {
    name: 'Facebook',
    handle: '@inetsantamarta',
    href: 'https://www.facebook.com/inetsantamarta/',
    icon: Facebook,
  },
  {
    name: 'Redes Sociales',
    handle: '@inetsantamarta',
    href: 'https://www.tiktok.com/@inetsantamarta',
    icon: Share2,
  },
];

export default function Footer({ onNavigate, onGoAdmin }) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e, href) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="border-t border-gray-800 bg-[#111827] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Institutional Identity */}
          <div className="lg:col-span-4">
            <a
              href="#inicio"
              onClick={(e) => handleNavClick(e, '#inicio')}
              className="inline-flex items-center gap-3"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D9488] text-white">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <span className="block text-lg font-extrabold tracking-tight text-white leading-none">
                  INET <span className="text-[#0D9488]">Digital</span>
                </span>
                <span className="mt-1 block text-xs text-gray-400">
                  Instituto Nacional de Estudios Técnicos
                </span>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-300">
              Inicia tu camino al Éxito con nosotros. Educación para el Trabajo y
              Desarrollo Humano con calidad e infraestructura propia en Santa
              Marta.
            </p>

            <div className="mt-6">
              <a
                href="https://wa.me/573136032938"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0D9488] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#0F766E]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Escríbenos por WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-sm text-gray-300 transition-colors hover:text-[#0D9488]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              Contacto Institucional
            </h3>
            <ul className="mt-4 space-y-4 text-sm text-gray-300">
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
                  href="tel:+573136032938"
                  className="transition-colors hover:text-[#0D9488]"
                >
                  313 603 2938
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
            </ul>
          </div>

          {/* Social Networks */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0D9488]">
              Síguenos
            </h3>
            <ul className="mt-4 space-y-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <li key={social.name}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2.5 text-sm text-gray-300 transition-colors hover:text-[#0D9488]"
                    >
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 text-[#0D9488]">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>{social.handle}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-gray-400 sm:flex-row">
          <p>
            © {currentYear} Instituto Nacional de Estudios Técnicos (INET) ·
            Santa Marta. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-gray-400">
            <p>
              Plataforma Institucional{' '}
              <span className="font-medium text-[#0D9488]">INET Digital</span>
            </p>
            {onGoAdmin && (
              <a
                href="/admin/login"
                onClick={(e) => {
                  e.preventDefault();
                  onGoAdmin();
                }}
                className="text-xs font-medium text-gray-400 underline-offset-4 transition-colors hover:text-[#0D9488] hover:underline"
              >
                Acceso Administrativo
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
