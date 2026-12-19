import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef } from 'react';
import type { TestimonialItem } from '../types';

interface TestimonialsSectionProps {
  testimonials: TestimonialItem[];
  currentIndex: number;
  direction: 1 | -1;
  onPrev: () => void;
  onNext: () => void;
}

export function TestimonialsSection({
  testimonials,
  currentIndex,
  direction,
  onPrev,
  onNext,
}: TestimonialsSectionProps) {
  const hasInteractedRef = useRef(false);
  const item = testimonials[currentIndex] ?? testimonials[0];

  const handlePrev = () => {
    hasInteractedRef.current = true;
    onPrev();
  };

  const handleNext = () => {
    hasInteractedRef.current = true;
    onNext();
  };

  const animClass = hasInteractedRef.current
    ? direction >= 0
      ? 'testimonial-enter-next'
      : 'testimonial-enter-prev'
    : '';

  return (
    <section
      id="testimonials"
      className="section-card surface-card reveal px-4 sm:px-8 lg:px-10 py-10 sm:py-12"
    >
      <div className="section-inner">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4">
            <div className="flex flex-wrap items-center gap-2 mb-3.5">
              <div className="eyebrow-pill eyebrow-light">
                <span className="eyebrow-dot" />
                <span>Bemorlar fikri</span>
              </div>
              <span className="sample-tag">Namuna</span>
            </div>
            <h2 className="text-[26px] sm:text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0c2b30]">
              Biz haqimizda
              <br />
              nima deyishadi
            </h2>
          </div>

          <div className="md:col-span-8 relative">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {testimonials.map((_, idx) => (
                  <span
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === currentIndex
                        ? 'w-6 bg-[#0c2b30]'
                        : 'w-1.5 bg-[#0c2b30]/20'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  id="prevTestimonial"
                  onClick={handlePrev}
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white border border-[#0c2b30]/10 text-[#0c2b30] flex items-center justify-center shadow-sm hover:bg-[#0c2b30] hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
                  aria-label="Oldingi fikr"
                >
                  <ArrowLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                </button>
                <button
                  type="button"
                  id="nextTestimonial"
                  onClick={handleNext}
                  className="w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-white border border-[#0c2b30]/10 text-[#0c2b30] flex items-center justify-center shadow-sm hover:bg-[#0c2b30] hover:text-white active:scale-95 transition-all duration-200 cursor-pointer"
                  aria-label="Keyingi fikr"
                >
                  <ArrowRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                </button>
              </div>
            </div>

            <div className="bg-white rounded-[18px] border border-[#0c2b30]/5 shadow-[0_14px_30px_-24px_rgba(10,32,38,0.28)] p-5 sm:p-6 overflow-hidden">
              <div
                key={currentIndex}
                id="testimonialContent"
                className={`testimonial-body flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-5 ${animClass}`}
              >
                {item.avatar ? (
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#eaf3f2] shadow-sm flex-shrink-0"
                  />
                ) : (
                  <span
                    className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-lg font-bold flex-shrink-0 shadow-sm ${
                      item.avatarBgClass ?? 'bg-gradient-to-br from-[#14b8a6] to-[#0f766e]'
                    }`}
                  >
                    {item.initials}
                  </span>
                )}

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <div className="text-[14.5px] font-bold text-[#0c2b30] leading-tight">
                        {item.name}
                      </div>
                      <div className="text-[11.5px] text-[#5e7377] mt-0.5">{item.role}</div>
                    </div>
                    <div
                      className="flex items-center gap-0.5 flex-shrink-0"
                      aria-label={`${item.stars} yulduz`}
                    >
                      {Array.from({ length: item.stars }).map((_, idx) => (
                        <svg
                          key={idx}
                          className="w-3.5 h-3.5 text-[#f5b400] fill-[#f5b400]"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <p className="text-[13px] sm:text-[13.5px] leading-[1.58] text-[#213a3f] font-medium">
                    {item.quote}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
