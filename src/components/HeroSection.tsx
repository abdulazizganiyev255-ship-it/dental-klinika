import { ArrowRight } from 'lucide-react';
import { CLINIC_MEDIA } from '../data/clinicData';

interface HeroSectionProps {
  onBookClick: () => void;
}

export function HeroSection({ onBookClick }: HeroSectionProps) {
  return (
    <section id="home" className="section-card hero-card">
      <img
        src={CLINIC_MEDIA.heroImage}
        alt="Nur Dental zamonaviy stomatologiya xonasi"
        referrerPolicy="no-referrer"
        className="hero-bg-img"
      />
      <div className="hero-overlay" />

      <div className="relative z-10 flex-1 flex flex-col justify-end px-4 sm:px-8 lg:px-11 pb-8 sm:pb-11 lg:pb-12 pt-24 sm:pt-28 lg:pt-32">
        <div className="section-inner flex flex-col justify-end w-full">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-6 lg:gap-8 items-end">
            {/* Left copy & CTA */}
            <div className="md:col-span-7 lg:col-span-6 xl:col-span-5">
              <div className="hero-enter hero-enter-1 eyebrow-pill eyebrow-dark mb-4 sm:mb-5">
                <span className="eyebrow-dot" />
                <span>Zamonaviy stomatologiya klinikasi</span>
              </div>

              <h1 className="hero-enter hero-enter-2 text-[38px] sm:text-[52px] md:text-[54px] lg:text-[64px] xl:text-[68px] font-bold leading-[0.98] tracking-[-0.035em] text-white mb-4 sm:mb-5 text-balance">
                Sog‘lom tabassum
                <br />
                <span className="hero-accent-text">Siz bilan</span>
              </h1>

              <p className="hero-enter hero-enter-3 text-[14px] sm:text-[15.5px] leading-[1.58] text-white/90 font-normal max-w-[420px] mb-6 sm:mb-7">
                Og‘riqsiz davolash, raqamli 3D diagnostika va har bir bemor uchun individual
                yondashuv.
              </p>

              <div className="hero-enter hero-enter-4 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  id="heroBookBtn"
                  onClick={onBookClick}
                  className="group inline-flex items-center justify-center gap-2.5 min-h-[46px] bg-white text-[#0c2b30] font-semibold text-[13.5px] px-6 py-3 rounded-full shadow-lg hover:bg-[#e6fffa] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer"
                >
                  <span>Qabulga yozilish</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </button>
              </div>
            </div>

            {/* Right: Dental Doctor Character + Compact Metrics */}
            <div className="md:col-span-5 lg:col-span-6 xl:col-span-7 flex flex-col lg:flex-row lg:items-end lg:justify-end gap-4 sm:gap-5">
              {/* Dentist character showcase */}
              <div className="hero-enter hero-enter-5 hero-character-frame relative w-full max-w-[320px] sm:max-w-[340px] md:max-w-full lg:w-[275px] xl:w-[310px] aspect-[4/3] sm:aspect-[4/4.2] lg:aspect-[3/3.9] mx-auto md:mx-0 rounded-[22px] overflow-hidden border border-[#99f6e4]/25 bg-gradient-to-b from-[#0e3239] to-[#081b20] shadow-[0_24px_54px_-18px_rgba(0,0,0,0.72)] shrink-0">
                <img
                  src={CLINIC_MEDIA.heroDentist}
                  alt="Nur Dental bosh stomatolog shifokori"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top block"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06181c]/90 via-[#06181c]/12 to-transparent" />
                <div className="absolute inset-x-4 bottom-3.5 text-white">
                  <div className="text-[13.5px] font-bold leading-snug tracking-tight">
                    Stomatolog maslahati
                  </div>
                  <div className="text-[11px] text-[#99f6e4] font-medium mt-0.5">
                    3D tashxis · Individual reja
                  </div>
                </div>
              </div>

              {/* Glass stats column (desktop) / row (tablet & mobile) */}
              <div className="hero-enter hero-enter-5 stat-glass-card w-full lg:w-[158px] grid grid-cols-3 lg:flex lg:flex-col items-center lg:justify-center gap-1.5 sm:gap-3 lg:gap-0 text-center shrink-0">
                <div className="lg:pb-3.5 lg:w-full lg:border-b lg:border-white/15">
                  <div className="text-[18px] sm:text-[19px] lg:text-[25px] font-bold text-white leading-tight tracking-tight tabular-nums whitespace-nowrap">
                    12+
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] text-white/80 font-medium mt-0.5">
                    Yillik tajriba
                  </div>
                </div>
                <div className="lg:py-3.5 lg:w-full lg:border-b lg:border-white/15">
                  <div className="text-[18px] sm:text-[19px] lg:text-[25px] font-bold text-white leading-tight tracking-tight tabular-nums whitespace-nowrap">
                    4 500+
                  </div>
                  <div className="text-[10.5px] sm:text-[11px] text-white/80 font-medium mt-0.5">
                    Mamnun bemor
                  </div>
                </div>
                <div className="lg:pt-3.5 flex flex-col items-center">
                  <div className="flex -space-x-2 mb-1.5 sm:mb-2">
                    <img
                      src={CLINIC_MEDIA.avatarSardor}
                      alt="Bemor"
                      referrerPolicy="no-referrer"
                      className="w-6 h-6 sm:w-7 sm:h-7 rounded-full object-cover border-[1.5px] border-white/80"
                    />
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-[1.5px] border-white/80 bg-gradient-to-br from-[#14b8a6] to-[#0f766e] text-[9px] sm:text-[10px] font-bold text-white flex items-center justify-center">
                      MD
                    </span>
                    <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border-[1.5px] border-white/80 bg-gradient-to-br from-[#38bdf8] to-[#0369a1] text-[9px] sm:text-[10px] font-bold text-white flex items-center justify-center">
                      JA
                    </span>
                  </div>
                  <div className="text-[10px] sm:text-[10.5px] text-white/90 leading-[1.3] font-medium mb-1 tabular-nums whitespace-nowrap">
                    4.9 / 5 baho
                  </div>
                  <span className="sample-tag sample-tag-dark">Namuna</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
