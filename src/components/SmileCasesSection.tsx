import { ArrowLeftRight, ArrowRight } from 'lucide-react';
import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import type { SmileCaseItem } from '../types';
import { clampSplitPercent } from '../utils/clinic';

interface SmileCasesSectionProps {
  cases: SmileCaseItem[];
  onSelectCase: (id: string) => void;
}

interface CaseSliderCardProps {
  item: SmileCaseItem;
  onSelectCase: (id: string) => void;
}

function CaseSliderCard({ item, onSelectCase }: CaseSliderCardProps) {
  const [splitPercent, setSplitPercent] = useState(50);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const stage = stageRef.current;
    if (!stage) return;
    const rect = stage.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPercent(clampSplitPercent(rawPct));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSplitPercent((prev) => clampSplitPercent(prev - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSplitPercent((prev) => clampSplitPercent(prev + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSplitPercent(15);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSplitPercent(85);
    }
  };

  return (
    <article className="stagger-item flex flex-col">
      <div
        ref={stageRef}
        className="case-compare-stage relative rounded-2xl overflow-hidden bg-[#0c2b30]/8 select-none touch-none shadow-sm border border-[#0c2b30]/10 cursor-ew-resize"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <img
          src={item.afterImg}
          alt={`${item.title} — keyin`}
          draggable={false}
          className="w-full h-[220px] sm:h-[240px] object-cover object-center pointer-events-none block"
        />

        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
        >
          <img
            src={item.beforeImg}
            alt={`${item.title} — oldin`}
            draggable={false}
            className="w-full h-full object-cover object-center block"
          />
        </div>

        <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0c2b30]/82 backdrop-blur-sm text-white text-[10px] font-bold tracking-wider">
          OLDIN
        </span>
        <span className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#0f9b96] text-white text-[10px] font-bold tracking-wider shadow-sm">
          KEYIN
        </span>

        {/* Shared vertical divider rail + centered handle */}
        <div
          className="pointer-events-none absolute inset-y-0 w-0"
          style={{ left: `${splitPercent}%` }}
        >
          <div className="case-divider-line absolute inset-y-0 left-0 -translate-x-1/2 w-0.5 bg-white/95 shadow-[0_0_8px_rgba(0,0,0,0.35)]" />

          <div
            role="slider"
            tabIndex={0}
            aria-label={`${item.title}: oldin va keyin solishtirish slayderi`}
            aria-valuemin={5}
            aria-valuemax={95}
            aria-valuenow={splitPercent}
            onKeyDown={handleKeyDown}
            onClick={(e) => e.stopPropagation()}
            className="case-slider-handle pointer-events-auto absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-10 sm:h-10 rounded-full focus:outline-none group/handle"
          >
            <span className="case-slider-knob w-full h-full rounded-full bg-white text-[#0c2b30] border border-[#0c2b30]/15 shadow-lg flex items-center justify-center group-focus-visible/handle:ring-2 group-focus-visible/handle:ring-[#14b8a6]">
              <ArrowLeftRight className="w-4 h-4" />
            </span>
          </div>
        </div>
      </div>

      <div className="pt-4 flex flex-col flex-1">
        <div className="text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#516468]">
          {item.categoryLabel}
        </div>
        <h3 className="text-[19px] sm:text-[21px] font-bold tracking-tight text-[#0c2b30] mt-1">
          {item.title}
        </h3>
        <div className="mt-3 pt-1">
          <button
            type="button"
            onClick={() => onSelectCase(item.id)}
            className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#0c2b30] hover:text-[#0f9b96] pb-1 border-b border-[#0c2b30]/35 hover:border-[#0f9b96] transition-colors cursor-pointer group"
          >
            <span>Davolash tarixi</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function SmileCasesSection({ cases, onSelectCase }: SmileCasesSectionProps) {
  return (
    <section
      id="cases"
      className="section-card surface-card px-4 sm:px-8 lg:px-10 py-10 sm:py-14 reveal"
    >
      <div className="section-inner">
        <div className="max-w-[600px] mb-7 sm:mb-9">
          <span className="eyebrow-pill eyebrow-light">
            <span className="eyebrow-dot" />
            04 · Ishlar
          </span>
          <h2 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0c2b30] mt-3 leading-[1.08] text-balance">
            Tabassum — oldin va keyin
          </h2>
          <p className="text-[13.5px] sm:text-[14.5px] text-[#516468] mt-2.5 leading-relaxed">
            «Oldin» va «keyin» kadrlarni solishtirish uchun slayderni suring. Har bir holat
            tafsilotlari — davolash tarixida.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {cases.map((item) => (
            <CaseSliderCard key={item.id} item={item} onSelectCase={onSelectCase} />
          ))}
        </div>
      </div>
    </section>
  );
}
