import { ArrowRight, HeartHandshake, ScanLine, ShieldCheck } from 'lucide-react';
import { CLINIC_MEDIA } from '../data/clinicData';

interface AboutSectionProps {
  onOpenAbout: () => void;
}

export function AboutSection({ onOpenAbout }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="section-card surface-card reveal px-4 sm:px-8 lg:px-10 py-10 sm:py-12"
    >
      <div className="section-inner">
        <div className="flex flex-wrap items-center gap-2 mb-5">
          <div className="eyebrow-pill eyebrow-light">
            <span className="eyebrow-dot" />
            <span>Klinika haqida</span>
          </div>
          <span className="sample-tag">Namuna ma’lumotlar</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-7 lg:gap-8 items-center">
          <div className="md:col-span-6 lg:col-span-4">
            <h2 className="text-[26px] sm:text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0c2b30] mb-4 text-balance">
              Ishonchli parvarish
              <br />
              va sokin muhit
            </h2>
            <p className="text-[13.5px] leading-[1.65] text-[#4c6064] mb-6 max-w-[360px]">
              Nur Dental — bemor qulayligi, Yevropa sterilizatsiya standartlari va raqamli
              davolash aniqligini birlashtirgan zamonaviy stomatologiya markazi.
            </p>
            <button
              type="button"
              onClick={onOpenAbout}
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] bg-[#0c2b30] text-white text-[13px] font-semibold px-5 py-2.5 rounded-full hover:bg-[#14434a] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Batafsil bilish</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="md:col-span-6 lg:col-span-5">
            <div className="relative rounded-[18px] overflow-hidden shadow-[0_18px_36px_-22px_rgba(10,32,38,0.35)] aspect-[16/11] bg-[#d8e5e6]">
              <img
                src={CLINIC_MEDIA.clinicInterior}
                alt="Nur Dental klinikasi qabulxonasi"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="md:col-span-12 lg:col-span-3 grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-3.5">
            <div className="stagger-item flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#0c2b30]/5 shadow-[0_8px_20px_-18px_rgba(10,32,38,0.22)]">
              <span className="w-10 h-10 rounded-full bg-[#eaf6f5] text-[#0f766e] flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-4 h-4" />
              </span>
              <span className="text-[13px] font-semibold leading-[1.3] text-[#0f292e]">
                Og‘riqsiz va
                <br />
                xavfsiz davolash
              </span>
            </div>

            <div className="stagger-item flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#0c2b30]/5 shadow-[0_8px_20px_-18px_rgba(10,32,38,0.22)]">
              <span className="w-10 h-10 rounded-full bg-[#eaf6f5] text-[#0f766e] flex items-center justify-center flex-shrink-0">
                <ScanLine className="w-4 h-4" />
              </span>
              <span className="text-[13px] font-semibold leading-[1.3] text-[#0f292e]">
                Zamonaviy 3D
                <br />
                diagnostika
              </span>
            </div>

            <div className="stagger-item flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-[#0c2b30]/5 shadow-[0_8px_20px_-18px_rgba(10,32,38,0.22)]">
              <span className="w-10 h-10 rounded-full bg-[#eaf6f5] text-[#0f766e] flex items-center justify-center flex-shrink-0">
                <HeartHandshake className="w-4 h-4" />
              </span>
              <span className="text-[13px] font-semibold leading-[1.3] text-[#0f292e]">
                Tajribali
                <br />
                shifokorlar jamoasi
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
