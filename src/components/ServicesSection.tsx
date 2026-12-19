import { ArrowRight, ShieldPlus, Smile, Sparkles, Stethoscope } from 'lucide-react';
import type { KeyboardEvent } from 'react';
import type { ServiceIconName, ServiceItem } from '../types';

interface ServicesSectionProps {
  services: ServiceItem[];
  onSelectService: (id: string) => void;
}

function ServiceIcon({ name }: { name: ServiceIconName }) {
  switch (name) {
    case 'stethoscope':
      return <Stethoscope className="w-4 h-4" />;
    case 'shield-plus':
      return <ShieldPlus className="w-4 h-4" />;
    case 'smile':
      return <Smile className="w-4 h-4" />;
    case 'sparkles':
      return <Sparkles className="w-4 h-4" />;
  }
}

export function ServicesSection({ services, onSelectService }: ServicesSectionProps) {
  const handleKeyDown = (e: KeyboardEvent<HTMLElement>, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelectService(id);
    }
  };

  return (
    <section
      id="services"
      className="section-card surface-card reveal px-4 sm:px-8 lg:px-10 py-10 sm:py-12"
    >
      <div className="section-inner">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <div className="eyebrow-pill eyebrow-light">
                <span className="eyebrow-dot" />
                <span>Xizmatlarimiz</span>
              </div>
              <span className="sample-tag">Namuna narxlar</span>
            </div>
            <h2 className="text-[28px] sm:text-[32px] font-bold tracking-[-0.03em] leading-[1.1] text-[#0c2b30]">
              Nimalarni taklif qilamiz
            </h2>
          </div>

          <button
            type="button"
            id="allServicesBtn"
            onClick={() => services[0] && onSelectService(services[0].id)}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0c2b30] hover:text-[#0f9b96] transition-colors cursor-pointer"
          >
            <span>Batafsil ko‘rish</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div id="servicesGrid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service) => (
            <article
              key={service.id}
              className="service-card stagger-item flex flex-col"
              data-service-id={service.id}
              tabIndex={0}
              role="button"
              aria-label={`${service.title} haqida`}
              onClick={() => onSelectService(service.id)}
              onKeyDown={(e) => handleKeyDown(e, service.id)}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#e7efef]">
                <img
                  src={service.img}
                  alt={service.title}
                  className="service-img w-full h-full object-cover"
                />
              </div>
              <div className="relative px-4 pt-6 pb-5 flex-1 flex flex-col">
                <span className="service-icon-badge w-9 h-9 rounded-full bg-white shadow-md border border-[#0c2b30]/10 flex items-center justify-center text-[#0f766e] absolute -top-[18px] left-4">
                  <ServiceIcon name={service.icon} />
                </span>
                <h3 className="text-[14.5px] font-bold tracking-[-0.015em] text-[#0c2b30] mb-1">
                  {service.title}
                </h3>
                <p className="text-[12px] text-[#556a6e] leading-[1.45] mb-3 flex-1">
                  {service.desc}
                </p>
                <div className="text-[11.5px] font-bold text-[#0f766e]">{service.price}</div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
