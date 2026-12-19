import { ArrowRight, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { PricingCategory } from '../types';
import { filterPricingGroups } from '../utils/clinic';

interface PricingSectionProps {
  categories: PricingCategory[];
  onBookService: (serviceNote?: string) => void;
}

export function PricingSection({ categories, onBookService }: PricingSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategoryId, setActiveCategoryId] = useState('all');

  const filtered = useMemo(
    () => filterPricingGroups(searchQuery, activeCategoryId, categories),
    [searchQuery, activeCategoryId, categories],
  );

  return (
    <section
      id="pricing"
      className="section-card surface-card px-4 sm:px-8 lg:px-10 py-10 sm:py-14 reveal"
    >
      <div className="section-inner">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-7">
          <div>
            <span className="eyebrow-pill eyebrow-light">
              <span className="eyebrow-dot" />
              06 · Narxlar
            </span>
            <h2 className="text-[28px] sm:text-[36px] font-bold tracking-tight text-[#0c2b30] mt-3 leading-[1.08]">
              Davolash narxi
            </h2>
          </div>

          <div className="relative w-full md:w-[320px] lg:w-[340px]">
            <Search
              className="w-4 h-4 text-[#516468] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="pricingSearchInput"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Implant, plomba, Air Flow..."
              aria-label="Muolaja narxlarini qidirish"
              className="w-full h-11 pl-10 pr-11 rounded-full bg-white border border-[#0c2b30]/14 text-[16px] sm:text-[13.5px] text-[#0c2b30] placeholder:text-[#788b8f] focus:outline-none focus:border-[#0f9b96] shadow-xs transition-colors"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Qidiruvni tozalash"
                className="w-9 h-9 rounded-full hover:bg-[#eaf2f1] text-[#516468] flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-2 mb-5 no-scrollbar"
          role="tablist"
          aria-label="Narxlar bo‘limlari"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategoryId === 'all'}
            onClick={() => setActiveCategoryId('all')}
            className={`pricing-tab-btn shrink-0 inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full text-[12.5px] font-semibold transition-all cursor-pointer ${
              activeCategoryId === 'all'
                ? 'bg-[#0c2b30] text-white shadow-sm'
                : 'bg-white text-[#243d42] border border-[#0c2b30]/12 hover:border-[#0f9b96]/45'
            }`}
          >
            <span>Barchasi</span>
            <span
              className={`text-[11px] font-medium tabular-nums ${
                activeCategoryId === 'all' ? 'text-[#99f6e4]' : 'text-[#73888c]'
              }`}
            >
              {filtered.totalItemCount}
            </span>
          </button>

          {categories.map((cat) => {
            const isActive = activeCategoryId === cat.id;
            const count = filtered.categoryCounts[cat.id] ?? 0;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategoryId(cat.id)}
                className={`pricing-tab-btn shrink-0 inline-flex items-center gap-2 min-h-[40px] px-4 py-2 rounded-full text-[12.5px] font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0c2b30] text-white shadow-sm'
                    : 'bg-white text-[#243d42] border border-[#0c2b30]/12 hover:border-[#0f9b96]/45'
                }`}
              >
                <span>{cat.title}</span>
                <span
                  className={`text-[11px] font-medium tabular-nums ${
                    isActive ? 'text-[#99f6e4]' : 'text-[#73888c]'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Pricing Table Card */}
        <div className="bg-white rounded-[22px] border border-[#0c2b30]/10 shadow-[0_14px_38px_-28px_rgba(12,43,48,0.28)] px-4 sm:px-8 py-5 sm:py-8">
          {filtered.categories.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-[14px] font-medium text-[#516468]">
                «{searchQuery}» bo‘yicha xizmat topilmadi.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategoryId('all');
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0f9b96] hover:underline cursor-pointer"
              >
                Barcha narxlarni ko‘rsatish
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {filtered.categories.map((cat) => (
                <div key={cat.id}>
                  <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[#0c2b30]/12 mb-2">
                    <h3 className="text-[11.5px] font-bold uppercase tracking-[0.09em] text-[#0f9b96]">
                      {cat.title}
                    </h3>
                    <span className="text-[11px] text-[#73888c] font-medium">Namuna narxlar</span>
                  </div>

                  <div className="divide-y divide-[#0c2b30]/6">
                    {cat.items.map((item) => {
                      const hasSubItems = Boolean(item.subItems && item.subItems.length > 0);
                      return (
                        <div key={item.id} className="py-3">
                          {hasSubItems ? (
                            <>
                              <div className="text-[14px] font-semibold text-[#0c2b30] mb-1.5">
                                {item.title}
                              </div>
                              <div className="space-y-2.5 pl-2 sm:pl-4">
                                {item.subItems!.map((sub) => (
                                  <div
                                    key={sub.id}
                                    className="flex items-baseline justify-between gap-2 text-[13px] sm:text-[13.5px] text-[#284247] relative pl-4"
                                  >
                                    <span
                                      aria-hidden="true"
                                      className="absolute left-0 top-0 bottom-2 w-2.5 border-l border-b border-[#0c2b30]/20 rounded-bl-[4px]"
                                    />
                                    <span className="min-w-0 leading-snug">{sub.title}</span>
                                    <span
                                      aria-hidden="true"
                                      className="hidden sm:block flex-1 border-b border-dotted border-[#0c2b30]/18 mx-1.5 min-w-[16px]"
                                    />
                                    <span className="shrink-0 whitespace-nowrap font-semibold text-[#0c2b30] tabular-nums ml-auto">
                                      {sub.price}{' '}
                                      <span className="text-[11px] sm:text-[11.5px] font-normal text-[#6d8286]">
                                        so‘m
                                      </span>
                                    </span>
                                  </div>
                                ))}
                              </div>
                            </>
                          ) : (
                            <div className="flex items-baseline justify-between gap-2 text-[13.5px] sm:text-[14px] text-[#1a3136]">
                              <span className="font-medium min-w-0 leading-snug">
                                {item.title}
                              </span>
                              <span
                                aria-hidden="true"
                                className="hidden sm:block flex-1 border-b border-dotted border-[#0c2b30]/18 mx-1.5 min-w-[16px]"
                              />
                              <span className="shrink-0 whitespace-nowrap font-semibold text-[#0c2b30] tabular-nums ml-auto">
                                {item.price}{' '}
                                <span className="text-[11px] sm:text-[11.5px] font-normal text-[#6d8286]">
                                  so‘m
                                </span>
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-6 pt-4 border-t border-[#0c2b30]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[12px] text-[#5c7175]">
              Barcha narxlar tanishuv uchun namuna sifatida keltirilgan — aniq reja shifokor
              ko‘rigidan so‘ng tuziladi.
            </p>
            <button
              type="button"
              onClick={() => onBookService()}
              className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0c2b30] hover:text-[#0f9b96] transition-colors cursor-pointer shrink-0"
            >
              <span>Bepul maslahatga yozilish</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
