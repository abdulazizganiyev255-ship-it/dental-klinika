import { Banknote, CheckCircle2, Clock, Search, Stethoscope, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CLINIC_MEDIA, FAQ_ITEMS } from '../data/clinicData';
import type {
  DoctorItem,
  ModalState,
  PricingCategory,
  ServiceItem,
  SmileCaseItem,
} from '../types';
import { filterSearchItems } from '../utils/clinic';

interface ModalProps {
  modal: ModalState;
  services: ServiceItem[];
  doctors: DoctorItem[];
  cases: SmileCaseItem[];
  pricingCategories: PricingCategory[];
  onClose: () => void;
  onOpenService: (id: string) => void;
  onOpenDoctor: (id: string) => void;
  onOpenCase: (id: string) => void;
  onNavigateSection: (sectionId: string) => void;
  onBook: (doctorId?: string) => void;
}

export function Modal({
  modal,
  services,
  doctors,
  cases,
  pricingCategories,
  onClose,
  onOpenService,
  onOpenDoctor,
  onOpenCase,
  onNavigateSection,
  onBook,
}: ModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!modal) {
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);

    let focusTimer: number | null = null;
    if (modal.type === 'search') {
      setSearchQuery('');
      focusTimer = window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      if (focusTimer !== null) {
        window.clearTimeout(focusTimer);
      }
    };
  }, [modal, onClose]);

  if (!modal) {
    return null;
  }

  let title = '';
  let body: React.ReactNode = null;

  if (modal.type === 'service') {
    const service = services.find((item) => item.id === modal.id);
    if (!service) return null;
    title = service.title;
    body = (
      <>
        <img
          src={service.img}
          alt={service.title}
          className="w-full h-48 object-cover rounded-2xl mb-4"
        />
        <p className="text-[14px] leading-relaxed text-[#3e5357] mb-4">{service.summary}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-[#e9f6f5] text-[#0d6e6a] px-3 py-1 rounded-full">
            <Banknote className="w-3.5 h-3.5" />
            {service.price} (namuna)
          </span>
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold bg-[#f0f4f5] text-[#28454b] px-3 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5" />
            {service.duration}
          </span>
        </div>
        <h4 className="text-[13px] font-bold text-[#0c2b30] mb-2">Davolash bosqichlari</h4>
        <ul className="space-y-2 mb-6">
          {service.steps.map((step) => (
            <li key={step} className="flex items-center gap-2.5 text-[13px] text-[#354c50]">
              <CheckCircle2 className="w-4 h-4 text-[#14b8a6] flex-shrink-0" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          id="modalBookService"
          onClick={() => onBook()}
          className="w-full py-3 rounded-full bg-[#0c2b30] text-white text-[13.5px] font-semibold hover:bg-[#0f9b96] transition-colors cursor-pointer"
        >
          «{service.title}» bo‘yicha qabulga yozilish →
        </button>
      </>
    );
  } else if (modal.type === 'case') {
    const smileCase = cases.find((item) => item.id === modal.id);
    if (!smileCase) return null;
    const doctor = doctors.find((d) => d.id === smileCase.doctorId);
    title = `${smileCase.title} — davolash tarixi`;
    body = (
      <>
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="relative rounded-xl overflow-hidden border border-[#0c2b30]/10">
            <img
              src={smileCase.beforeImg}
              alt={`${smileCase.title} oldin`}
              className="w-full h-32 sm:h-36 object-cover"
            />
            <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#0c2b30]/85 text-white text-[10px] font-bold">
              OLDIN
            </span>
          </div>
          <div className="relative rounded-xl overflow-hidden border border-[#0c2b30]/10">
            <img
              src={smileCase.afterImg}
              alt={`${smileCase.title} keyin`}
              className="w-full h-32 sm:h-36 object-cover"
            />
            <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-[#0f9b96] text-white text-[10px] font-bold">
              KEYIN
            </span>
          </div>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold bg-[#e9f6f5] text-[#0d6e6a] px-3 py-1 rounded-full">
            {smileCase.categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold bg-[#f0f4f5] text-[#28454b] px-3 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5" />
            {smileCase.visitCount}
          </span>
        </div>
        <p className="text-[13.5px] leading-relaxed text-[#3e5357] mb-4">{smileCase.summary}</p>
        <h4 className="text-[13px] font-bold text-[#0c2b30] mb-2">Amalga oshirilgan ishlar</h4>
        <ul className="space-y-2 mb-5">
          {smileCase.highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-2.5 text-[13px] text-[#354c50]">
              <CheckCircle2 className="w-4 h-4 text-[#14b8a6] flex-shrink-0" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
        {doctor && (
          <div className="flex items-center gap-3 p-3 rounded-xl bg-[#f2f8f7] border border-[#0c2b30]/8 mb-5">
            <Stethoscope className="w-4 h-4 text-[#0f9b96] shrink-0" />
            <div className="text-[12.5px] text-[#254045]">
              Mas’ul shifokor: <strong className="text-[#0c2b30]">{doctor.name}</strong> ({doctor.role})
            </div>
          </div>
        )}
        <button
          type="button"
          id="modalBookCase"
          onClick={() => onBook(smileCase.doctorId)}
          className="w-full py-3 rounded-full bg-[#0c2b30] text-white text-[13.5px] font-semibold hover:bg-[#0f9b96] transition-colors cursor-pointer"
        >
          Shunday natija uchun qabulga yozilish →
        </button>
      </>
    );
  } else if (modal.type === 'doctor') {
    const doctor = doctors.find((item) => item.id === modal.id);
    if (!doctor) return null;
    title = doctor.name;
    body = (
      <>
        <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start mb-4">
          <img
            src={doctor.img}
            alt={doctor.name}
            className="w-28 h-36 rounded-2xl object-cover object-top flex-shrink-0 shadow-md"
          />
          <div>
            <span className="sample-tag mb-2">Namuna profil</span>
            <h4 className="text-[19px] font-bold text-[#0c2b30] leading-tight">{doctor.name}</h4>
            <div className="text-[13px] font-semibold text-[#0f766e] mt-0.5">{doctor.role}</div>
            <div className="text-[12px] text-[#556a6e] mt-1">{doctor.exp}</div>
            <div className="text-[12px] text-[#556a6e] mt-1">{doctor.education}</div>
          </div>
        </div>
        <p className="text-[13.5px] leading-relaxed text-[#3e5357] mb-4">{doctor.bio}</p>
        <div className="flex flex-wrap gap-2 mb-5">
          {doctor.languages.map((lang) => (
            <span
              key={lang}
              className="px-3 py-1 rounded-full bg-[#eaf6f5] text-[#0d5f5b] text-[11px] font-semibold"
            >
              {lang} tili
            </span>
          ))}
        </div>
        <button
          type="button"
          id="modalBookDoctor"
          onClick={() => onBook(doctor.id)}
          className="w-full py-3 rounded-full bg-[#0c2b30] text-white text-[13.5px] font-semibold hover:bg-[#0f9b96] transition-colors cursor-pointer"
        >
          Shu shifokor qabuliga yozilish →
        </button>
      </>
    );
  } else if (modal.type === 'search') {
    const hits = filterSearchItems(searchQuery, services, doctors, cases, pricingCategories);
    title = 'Qidiruv — Nur Dental';
    body = (
      <>
        <div className="relative mb-4">
          <input
            ref={searchInputRef}
            id="liveSearchInput"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Xizmat, shifokor, narx yoki natija qidiring..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#0c2b30]/15 text-[16px] sm:text-[14px] focus:outline-none focus:border-[#0f9b96]"
          />
          <Search className="w-4 h-4 text-[#5e7377] absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>
        <div id="searchResults" className="space-y-2 max-h-[300px] overflow-y-auto">
          {hits.length === 0 ? (
            <div className="text-center py-8 text-[13px] text-[#5e7377]">
              «{searchQuery}» bo‘yicha natija topilmadi.
            </div>
          ) : (
            hits.map((hit) => (
              <button
                key={`${hit.kind}-${hit.id}`}
                type="button"
                onClick={() => {
                  if (hit.kind === 'service') {
                    onOpenService(hit.id);
                  } else if (hit.kind === 'doctor') {
                    onOpenDoctor(hit.id);
                  } else if (hit.kind === 'case') {
                    onOpenCase(hit.id);
                  } else {
                    onClose();
                    onNavigateSection('pricing');
                  }
                }}
                className="w-full text-left flex items-center justify-between p-3 rounded-xl hover:bg-[#eef6f6] transition-colors cursor-pointer"
              >
                <div>
                  <div className="text-[13.5px] font-semibold text-[#0c2b30]">{hit.title}</div>
                  <div className="text-[11.5px] text-[#5e7377]">{hit.sub}</div>
                </div>
                <span className="text-[10.5px] font-semibold px-2.5 py-0.5 rounded-full bg-[#e3f2f1] text-[#0d6e6a] shrink-0 ml-2">
                  {hit.type}
                </span>
              </button>
            ))
          )}
        </div>
      </>
    );
  } else if (modal.type === 'about') {
    title = 'Klinika va sterilizatsiya (Namuna)';
    body = (
      <>
        <img
          src={CLINIC_MEDIA.clinicInterior}
          alt="Klinika"
          className="w-full h-44 object-cover rounded-2xl mb-4"
        />
        <p className="text-[14px] leading-relaxed text-[#3e5357] mb-3">
          Nur Dental — zamonaviy stomatologiya klinikasi uchun yaratilgan namuna veb-sayt.
          Ko‘rsatilgan barcha raqamlar, mutaxassislar profillari, narxlar va aloqa ma’lumotlari
          namoyish maqsadida keltirilgan.
        </p>
        <div className="grid grid-cols-3 gap-2.5 text-center mt-4">
          <div className="rounded-xl bg-[#eef6f6] p-3">
            <div className="text-[19px] font-bold text-[#0c2b30]">12+</div>
            <div className="text-[11px] text-[#556a6e]">Yillik tajriba</div>
          </div>
          <div className="rounded-xl bg-[#eef6f6] p-3">
            <div className="text-[19px] font-bold text-[#0c2b30]">4 500+</div>
            <div className="text-[11px] text-[#556a6e]">Bemorlar</div>
          </div>
          <div className="rounded-xl bg-[#eef6f6] p-3">
            <div className="text-[19px] font-bold text-[#0c2b30]">4.9</div>
            <div className="text-[11px] text-[#556a6e]">Baho (namuna)</div>
          </div>
        </div>
      </>
    );
  } else if (modal.type === 'faq') {
    title = 'Ko‘p beriladigan savollar';
    body = (
      <div className="space-y-4 text-[13.5px]">
        {FAQ_ITEMS.map((item) => (
          <div key={item.question}>
            <h4 className="font-bold text-[#0c2b30] mb-1">{item.question}</h4>
            <p className="text-[#516468]">{item.answer}</p>
          </div>
        ))}
      </div>
    );
  } else if (modal.type === 'privacy') {
    title = 'Maxfiylik siyosati';
    body = (
      <p className="text-[13.5px] leading-relaxed text-[#516468] mb-3">
        Bu sahifa interaktiv namuna (demo) hisoblanadi. Qabulga yozilish shaklida kiritilgan
        ma’lumotlar hech qanday serverga yuborilmaydi va faqat joriy brauzer oynasida ko‘rsatiladi.
      </p>
    );
  }

  return (
    <div
      id="modalBackdrop"
      className="modal-backdrop open"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#0c2b30]/10">
          <div className="flex items-center gap-2">
            <span className="eyebrow-dot" />
            <h3 id="modalTitle" className="text-[16px] font-bold tracking-tight">
              {title}
            </h3>
          </div>
          <button
            type="button"
            id="closeModalBtn"
            onClick={onClose}
            className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-[#edf3f3] hover:bg-[#dce8e8] flex items-center justify-center text-[#0c2b30] transition-colors cursor-pointer shrink-0"
            aria-label="Yopish"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div id="modalBody" className="p-6">
          {body}
        </div>
      </div>
    </div>
  );
}
