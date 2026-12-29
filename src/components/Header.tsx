import {useState, useEffect} from 'react';
import {Menu, X} from 'lucide-react';

interface HeaderProps {
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  {label: 'Servicios', href: '#servicios'},
  {label: 'Trabajo', href: '#trabajo'},
  {label: 'Planes', href: '#planes'},
  {label: 'Contacto', href: '#contacto'},
];

export function Header({onRequestQuote}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#141210]/95 backdrop-blur-sm border-b border-[#2F2A25]'
          : 'bg-[#141210] border-b border-[#2F2A25]/60'
      }`}
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#inicio"
          onClick={handleNavClick}
          className="font-display text-2xl font-semibold tracking-tight text-[#F6F3EC] whitespace-nowrap shrink-0"
        >
          NTP<span className="text-[#B84F2D]">.</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegación principal"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#B8B0A6]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#F6F3EC] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-0 after:bg-[#B84F2D] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestQuote();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#F6F3EC] bg-[#B84F2D] hover:bg-[#9E4224] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cotizar
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F6F3EC] border border-[#2F2A25] hover:border-[#B84F2D] transition-colors shrink-0 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#141210] border-t border-[#2F2A25] px-6 py-6">
          <nav
            aria-label="Navegación móvil"
            className="flex flex-col divide-y divide-[#2F2A25]"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="py-3.5 text-base font-medium text-[#F6F3EC] hover:text-[#D4704E] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onRequestQuote();
            }}
            className="mt-5 w-full py-3.5 text-sm font-medium text-[#F6F3EC] bg-[#B84F2D] hover:bg-[#9E4224] transition-colors cursor-pointer"
          >
            Solicitar cotización
          </button>
        </div>
      )}
    </header>
  );
}
