import { Menu, Search, X } from 'lucide-react';
import { useEffect, useLayoutEffect, useRef, type MouseEvent } from 'react';
import type { NavSectionId } from '../types';
import { ToothLogo } from './ToothLogo';

interface HeaderProps {
  activeNav: NavSectionId;
  isScrolled: boolean;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
  onOpenSearch: () => void;
  onNavigateSection: (sectionId: string) => void;
}

const DESKTOP_LINKS: { id: NavSectionId; label: string }[] = [
  { id: 'home', label: 'Bosh sahifa' },
  { id: 'services', label: 'Xizmatlar' },
  { id: 'cases', label: 'Ishlar' },
  { id: 'doctors', label: 'Shifokorlar' },
  { id: 'pricing', label: 'Narxlar' },
  { id: 'location', label: 'Manzil' },
  { id: 'booking', label: 'Aloqa' },
];

const MOBILE_LINKS: { id: string; label: string }[] = [
  { id: 'home', label: 'Bosh sahifa' },
  { id: 'about', label: 'Klinika haqida' },
  { id: 'services', label: 'Xizmatlar' },
  { id: 'cases', label: 'Oldin va keyin' },
  { id: 'doctors', label: 'Shifokorlar' },
  { id: 'pricing', label: 'Davolash narxi' },
  { id: 'testimonials', label: 'Bemorlar fikri' },
  { id: 'location', label: 'Klinika manzili' },
  { id: 'booking', label: 'Qabulga yozilish' },
];

export function Header({
  activeNav,
  isScrolled,
  mobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
  onOpenSearch,
  onNavigateSection,
}: HeaderProps) {
  const navRef = useRef<HTMLElement | null>(null);
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const linkRefs = useRef<Partial<Record<NavSectionId, HTMLAnchorElement | null>>>({});
  const hasInitializedPill = useRef(false);

  const syncPill = (instant = false) => {
    const pill = pillRef.current;
    const activeEl = linkRefs.current[activeNav];
    if (!pill || !activeEl) {
      return;
    }

    const x = activeEl.offsetLeft;
    const width = activeEl.offsetWidth;
    if (width === 0) {
      return;
    }

    if (instant || !hasInitializedPill.current) {
      pill.classList.add('no-transition');
      pill.style.width = `${width}px`;
      pill.style.transform = `translate3d(${x}px, 0, 0)`;
      pill.style.opacity = '1';
      // Force layout once so subsequent changes animate smoothly
      void pill.offsetWidth;
      pill.classList.remove('no-transition');
      hasInitializedPill.current = true;
      return;
    }

    pill.style.width = `${width}px`;
    pill.style.transform = `translate3d(${x}px, 0, 0)`;
    pill.style.opacity = '1';
  };

  useLayoutEffect(() => {
    syncPill(false);
    const onResize = () => syncPill(true);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, [activeNav]);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseMobileMenu();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen, onCloseMobileMenu]);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    onCloseMobileMenu();
    onNavigateSection(sectionId);
  };

  return (
    <>
      <header id="siteHeader" className={`hero-topbar${isScrolled ? ' is-scrolled' : ''}`}>
        <div className="section-inner flex items-center justify-between gap-3 w-full">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            className="flex items-center gap-2.5 text-[#0c2b30] no-underline group shrink-0"
            aria-label="Nur Dental Bosh sahifa"
          >
            <span className="w-9 h-9 rounded-xl bg-[#0c2b30] text-[#5eead4] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-200">
              <ToothLogo />
            </span>
            <div>
              <span className="font-bold text-[15px] sm:text-[16px] tracking-tight block leading-none whitespace-nowrap">
                Nur Dental
              </span>
              <span className="text-[10px] font-medium text-[#3b5d63] block mt-0.5 whitespace-nowrap">
                Klinika · Namuna
              </span>
            </div>
          </a>

          <nav
            ref={navRef}
            className="hidden lg:flex nav-pill-group"
            aria-label="Asosiy menyu"
          >
            <span ref={pillRef} className="nav-active-pill" aria-hidden="true" />
            {DESKTOP_LINKS.map((link) => (
              <a
                key={link.id}
                ref={(el) => {
                  linkRefs.current[link.id] = el;
                }}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`nav-link${activeNav === link.id ? ' active' : ''}`}
                data-nav={link.id}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              id="searchTrigger"
              onClick={onOpenSearch}
              className="w-11 h-11 lg:w-9 lg:h-9 rounded-full bg-white text-[#0c2b30] flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform duration-200 cursor-pointer"
              aria-label="Qidirish"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              type="button"
              id="mobileMenuTrigger"
              onClick={onToggleMobileMenu}
              className="lg:hidden w-11 h-11 rounded-full bg-white/95 text-[#0c2b30] flex items-center justify-center shadow-md active:scale-95 transition-transform duration-150 cursor-pointer"
              aria-label={mobileMenuOpen ? 'Menyuni yopish' : 'Menyuni ochish'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          aria-hidden="true"
          onClick={onCloseMobileMenu}
          className="lg:hidden fixed inset-0 z-40 bg-[#07161a]/25 backdrop-blur-[2px]"
        />
      )}

      <div
        id="mobileMenu"
        aria-hidden={!mobileMenuOpen}
        className={`mobile-menu-panel lg:hidden fixed top-[74px] left-4 right-4 sm:left-auto sm:right-6 sm:w-[320px] max-h-[calc(100dvh-90px)] overflow-y-auto z-50 bg-white/96 backdrop-blur-xl rounded-2xl p-3 shadow-2xl border border-[#0c2b30]/10${
          mobileMenuOpen ? ' is-open' : ''
        }`}
      >
        <div className="flex flex-col gap-1">
          {MOBILE_LINKS.map((link) => {
            const isActive = activeNav === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`mobile-nav-link min-h-[44px] flex items-center px-4 py-2.5 rounded-xl text-sm transition-all duration-200 ${
                  isActive
                    ? 'font-semibold bg-[#0c2b30] text-white'
                    : 'font-medium text-[#0f292e] hover:bg-teal-50'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </div>
      </div>
    </>
  );
}
