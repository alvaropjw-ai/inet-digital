import { useState } from 'react';
import { Menu, X, MessageCircle, GraduationCap } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Programas', href: '#programas' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Noticias', href: '#noticias' },
  { label: 'Contacto', href: '#contacto' },
];

const WHATSAPP_URL =
  'https://wa.me/573136032938?text=Hola%20INET%20Digital%2C%20deseo%20recibir%20informaci%C3%B3n%20institucional.';

export default function Navbar({ onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (e, href) => {
    setMenuOpen(false);
    if (onNavigate) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#inicio"
          onClick={(e) => handleLinkClick(e, '#inicio')}
          className="flex items-center gap-3 focus:outline-none"
          aria-label="INET Digital - Inicio"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D9488] text-white shadow-sm">
            <GraduationCap className="h-5 w-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-[#111827] leading-none">
              INET <span className="text-[#0D9488]">Digital</span>
            </span>
            <span className="mt-0.5 text-[11px] font-medium text-gray-500 leading-none">
              Santa Marta
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-medium text-[#111827]/80 transition-colors hover:text-[#0D9488]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop WhatsApp CTA */}
        <div className="hidden items-center lg:flex">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0F766E] hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#0D9488] focus:ring-offset-2"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp · 313 603 2938</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-[#111827] transition-colors hover:bg-gray-100 lg:hidden"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div className="border-t border-gray-100 bg-white px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col space-y-1" aria-label="Navegación móvil">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="rounded-lg px-3 py-2.5 text-base font-medium text-[#111827] transition-colors hover:bg-[#0D9488]/10 hover:text-[#0D9488]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 border-t border-gray-100 pt-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0F766E]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp · 313 603 2938</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
