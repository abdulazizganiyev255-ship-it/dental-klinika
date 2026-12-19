import { ArrowRight } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import type { DoctorItem } from '../types';

interface DoctorsSectionProps {
  doctors: DoctorItem[];
  onSelectDoctor: (id: string) => void;
}

export function DoctorsSection({ doctors, onSelectDoctor }: DoctorsSectionProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLElement>, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectDoctor(id);
    }
  };

  return (
    <section
      id="doctors"
      className="section-card doctors-card reveal px-4 sm:px-8 lg:px-10 py-11 sm:py-14"
    >
      <div className="section-inner">
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-4 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <div className="eyebrow-pill eyebrow-dark">
                <span className="eyebrow-dot" />
                <span>Jamoamiz</span>
              </div>
              <span className="sample-tag sample-tag-dark">Namuna</span>
            </div>

            <h2 className="text-[30px] sm:text-[36px] font-bold leading-[1.06] tracking-[-0.03em] mb-3.5">
              Tajribali
              <br />
              Shifokorlar
            </h2>

            <p className="text-[13.5px] leading-[1.6] text-white/80 mb-6 max-w-[290px]">
              Tabassumingiz salomatligi uchun doimiy malaka oshiradigan mutaxassislarimiz.
            </p>

            <button
              type="button"
              id="viewDoctorsBtn"
              onClick={() => doctors[1] && onSelectDoctor(doctors[1].id)}
              className="inline-flex items-center justify-center gap-2.5 min-h-[44px] bg-white text-[#0c2b30] text-[13px] font-semibold px-5 py-2.5 rounded-full shadow-lg hover:bg-[#e6fffa] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Shifokor tanlash</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="lg:col-span-8">
            <div id="doctorsShowcase" className="doctor-fan">
              {doctors.map((doctor) => (
                <article
                  key={doctor.id}
                  className={`doctor-item ${doctor.styleClass}`}
                  data-doctor-id={doctor.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${doctor.name} profili`}
                  onClick={() => onSelectDoctor(doctor.id)}
                  onKeyDown={(e) => handleKeyDown(e, doctor.id)}
                >
                  <img
                    src={doctor.img}
                    alt={doctor.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#06181c]/90 via-[#06181c]/15 to-transparent" />
                  <div
                    className={`absolute bottom-3.5 text-center text-white ${
                      doctor.styleClass === 'doctor-left'
                        ? 'left-2.5 right-4'
                        : doctor.styleClass === 'doctor-right'
                          ? 'left-4 right-2.5'
                          : 'inset-x-3'
                    }`}
                  >
                    <div className="text-[14px] font-bold leading-tight">{doctor.name}</div>
                    <div className="text-[10.5px] text-[#99f6e4] font-medium mt-0.5">
                      {doctor.role}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
