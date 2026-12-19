import { Instagram, Phone, Send, Youtube } from 'lucide-react';
import type { MouseEvent } from 'react';
import type { InfoModalType } from '../types';
import { ToothLogo } from './ToothLogo';

interface FooterProps {
  onNavigateSection: (sectionId: string) => void;
  onOpenInfoModal: (type: InfoModalType) => void;
  onSocialClick: (network: string) => void;
}

export function Footer({ onNavigateSection, onOpenInfoModal, onSocialClick }: FooterProps) {
  const handleAnchor = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    onNavigateSection(id);
  };

  return (
    <footer className="section-card bg-[#0b1a1e] text-white px-4 sm:px-8 lg:px-10 pt-11 pb-8">
      <div className="section-inner">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="lg:col-span-4 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-10 h-10 rounded-xl bg-white/10 text-[#5eead4] flex items-center justify-center">
                <ToothLogo />
              </span>
              <div>
                <div className="font-bold text-[18px] tracking-tight leading-none">Nur Dental</div>
                <div className="text-[11px] text-white/55 mt-1">
                  Sog‘lom tabassum · Zamonaviy parvarish
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-[12.5px] font-semibold text-white mb-3">Bo‘limlar</h3>
            <ul className="space-y-2 text-[12.5px] text-white/65">
              <li>
                <a
                  href="#home"
                  onClick={(e) => handleAnchor(e, 'home')}
                  className="hover:text-white transition-colors"
                >
                  Bosh sahifa
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleAnchor(e, 'services')}
                  className="hover:text-white transition-colors"
                >
                  Xizmatlar
                </a>
              </li>
              <li>
                <a
                  href="#cases"
                  onClick={(e) => handleAnchor(e, 'cases')}
                  className="hover:text-white transition-colors"
                >
                  Oldin va keyin
                </a>
              </li>
              <li>
                <a
                  href="#doctors"
                  onClick={(e) => handleAnchor(e, 'doctors')}
                  className="hover:text-white transition-colors"
                >
                  Shifokorlar
                </a>
              </li>
              <li>
                <a
                  href="#pricing"
                  onClick={(e) => handleAnchor(e, 'pricing')}
                  className="hover:text-white transition-colors"
                >
                  Davolash narxi
                </a>
              </li>
              <li>
                <a
                  href="#location"
                  onClick={(e) => handleAnchor(e, 'location')}
                  className="hover:text-white transition-colors"
                >
                  Klinika manzili
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[12.5px] font-semibold text-white mb-3">Ma’lumot</h3>
            <ul className="space-y-2 text-[12.5px] text-white/65">
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('faq')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Ko‘p beriladigan savollar
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Sterilizatsiya standartlari
                </button>
              </li>
              <li>
                <a
                  href="#booking"
                  onClick={(e) => handleAnchor(e, 'booking')}
                  className="hover:text-white transition-colors"
                >
                  Qabulga yozilish
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onOpenInfoModal('privacy')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Maxfiylik siyosati
                </button>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-[12.5px] font-semibold text-white mb-3">Ijtimoiy tarmoqlar</h3>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => onSocialClick('Telegram')}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Telegram"
              >
                <Send className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSocialClick('Instagram')}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSocialClick('YouTube')}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onSocialClick('Telefon')}
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Telefon"
              >
                <Phone className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-5 text-center text-[11px] text-white/50">
          © 2026 Nur Dental Clinic. Namuna dizayn — shifokor ismlari, raqamlar, narxlar va aloqa
          ma’lumotlari tasdiqlanmagan namuna sifatida keltirilgan.
        </div>
      </div>
    </footer>
  );
}
