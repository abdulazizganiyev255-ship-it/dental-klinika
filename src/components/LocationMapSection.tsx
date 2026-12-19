import {
  APILoadingStatus,
  APIProvider,
  AdvancedMarker,
  Map as GoogleMap,
  InfoWindow,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import {
  Clock,
  ExternalLink,
  LocateFixed,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ClinicLocationInfo } from '../types';
import { computeClinicOpenStatus } from '../utils/clinic';
import { ToothLogo } from './ToothLogo';

interface LocationMapSectionProps {
  location: ClinicLocationInfo;
  onBookClick: () => void;
  onActionNotice: (message: string) => void;
}

interface ClinicMapCanvasProps {
  location: ClinicLocationInfo;
}

function ClinicMarkerWithInfo({ location }: { location: ClinicLocationInfo }) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(false);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={location.coords}
        title={location.title}
        onClick={() => setInfoOpen((prev) => !prev)}
      >
        <div className="relative flex flex-col items-center cursor-pointer group">
          <span className="mb-1 px-2.5 py-0.5 rounded-full bg-[#0c2b30] text-white text-[10.5px] font-bold tracking-tight shadow-md whitespace-nowrap border border-[#5eead4]/40">
            Nur Dental
          </span>
          <div className="w-10 h-10 rounded-full bg-[#0c2b30] border-2 border-white shadow-lg flex items-center justify-center text-[#5eead4] group-hover:scale-105 transition-transform">
            <ToothLogo className="w-5 h-5" />
          </div>
          <div className="w-2.5 h-2.5 bg-[#0c2b30] border-r-2 border-b-2 border-white rotate-45 -mt-1.5" />
        </div>
      </AdvancedMarker>

      {infoOpen && marker && (
        <InfoWindow
          anchor={marker}
          maxWidth={240}
          onCloseClick={() => setInfoOpen(false)}
        >
          <div className="p-1 text-[#0c2b30]">
            <div className="text-[13px] font-bold leading-snug">{location.title}</div>
            <div className="text-[11.5px] text-[#516468] mt-1">{location.address}</div>
            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0f9b96] mt-2 hover:underline"
            >
              <span>Yo‘nalishni ochish</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function RecenterButton({ coords }: { coords: { lat: number; lng: number } }) {
  const map = useMap();

  const handleRecenter = () => {
    if (!map) return;
    map.panTo(coords);
    map.setZoom(16);
  };

  return (
    <button
      type="button"
      onClick={handleRecenter}
      aria-label="Klinika nuqtasiga markazlashtirish"
      title="Markazga qaytarish"
      className="absolute top-3.5 right-3.5 z-10 w-10 h-10 rounded-full bg-white/95 backdrop-blur-sm text-[#0c2b30] border border-[#0c2b30]/12 shadow-md hover:bg-[#0c2b30] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
    >
      <LocateFixed className="w-4 h-4" />
    </button>
  );
}

function ClinicMapInner({ location }: ClinicMapCanvasProps) {
  const status = useApiLoadingStatus();

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#edf4f4] text-[#0c2b30]">
        <MapPin className="w-8 h-8 text-[#0f9b96] mb-2" />
        <div className="text-[14px] font-semibold">Xaritani yuklab bo‘lmadi</div>
        <p className="text-[12.5px] text-[#516468] mt-1 max-w-xs">{location.address}</p>
        <a
          href={location.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#0c2b30] text-white text-[12px] font-semibold hover:bg-[#0f9b96] transition-colors"
        >
          <span>Google Maps’da ochish</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    );
  }

  if (status !== APILoadingStatus.LOADED) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#edf4f4] text-[#516468]">
        <div className="w-8 h-8 rounded-full border-2 border-[#0f9b96] border-t-transparent animate-spin mb-2.5" />
        <span className="text-[13px] font-medium">Xarita yuklanmoqda...</span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={location.coords}
        defaultZoom={16}
        gestureHandling="cooperative"
        disableDefaultUI
        zoomControl
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
      >
        <ClinicMarkerWithInfo location={location} />
      </GoogleMap>
      <RecenterButton coords={location.coords} />
    </div>
  );
}

export function LocationMapSection({
  location,
  onBookClick,
  onActionNotice,
}: LocationMapSectionProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const [openStatus, setOpenStatus] = useState(() => computeClinicOpenStatus(new Date()));

  useEffect(() => {
    const timer = window.setInterval(() => {
      setOpenStatus(computeClinicOpenStatus(new Date()));
    }, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      id="location"
      className="section-card surface-card px-4 sm:px-8 lg:px-10 py-10 sm:py-14 reveal"
    >
      <div className="section-inner">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Left Contact Card */}
          <div className="md:col-span-5 bg-white rounded-[22px] border border-[#0c2b30]/10 shadow-[0_14px_38px_-28px_rgba(12,43,48,0.28)] p-5 sm:p-7 flex flex-col justify-between min-w-0">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="eyebrow-pill eyebrow-light">
                  <span className="eyebrow-dot" />
                  {location.district}
                </span>
                <span className="sample-tag">Namuna</span>
              </div>

              <h2 className="text-[24px] sm:text-[26px] font-bold tracking-tight text-[#0c2b30] leading-tight mb-5">
                {location.title}
              </h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#0f9b96] mt-1 shrink-0" />
                  <div>
                    <div className="text-[11px] font-medium text-[#64787c]">Telefon</div>
                    <a
                      href={`tel:${location.phone.replace(/\s+/g, '')}`}
                      className="text-[14px] font-bold text-[#0c2b30] hover:text-[#0f9b96] transition-colors"
                    >
                      {location.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#0f9b96] mt-1 shrink-0" />
                  <div>
                    <div className="text-[11px] font-medium text-[#64787c]">Manzil</div>
                    <div className="text-[13.5px] font-medium text-[#1b3439] leading-snug">
                      {location.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#0f9b96] mt-1 shrink-0" />
                  <div>
                    <div className="text-[11px] font-medium text-[#64787c]">Ish vaqti</div>
                    <div className="text-[13.5px] font-medium text-[#1b3439]">
                      {location.hoursSummary}
                    </div>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span
                        className={`w-2 h-2 rounded-full shrink-0 ${
                          openStatus.isOpen ? 'bg-[#10b981]' : 'bg-[#94a3b8]'
                        }`}
                        aria-hidden="true"
                      />
                      <span className="text-[10.5px] font-semibold tracking-wide text-[#5a6f73] uppercase">
                        {openStatus.label}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#0f9b96] mt-1 shrink-0" />
                  <div>
                    <div className="text-[11px] font-medium text-[#64787c]">E-mail</div>
                    <a
                      href={`mailto:${location.email}`}
                      className="text-[13.5px] font-semibold text-[#0c2b30] hover:text-[#0f9b96] transition-colors"
                    >
                      {location.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 mt-5 border-t border-[#0c2b30]/10">
              <button
                type="button"
                id="locationBookBtn"
                onClick={onBookClick}
                className="w-full min-h-[46px] py-3 rounded-full bg-[#0c2b30] hover:bg-[#0f9b96] text-white text-[13.5px] font-semibold transition-colors shadow-sm cursor-pointer"
              >
                Yozilish
              </button>

              <div className="grid grid-cols-2 gap-2.5 mt-3">
                <button
                  type="button"
                  onClick={() => onActionNotice('Nur Dental — Yandex Go marshruti (namuna)')}
                  className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#0b1f24] hover:bg-[#143740] text-white text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#5eead4]" />
                  <span>Yandex Go</span>
                </button>
                <button
                  type="button"
                  onClick={() => onActionNotice('Nur Dental — 2GIS xaritasi (namuna)')}
                  className="min-h-[44px] py-2.5 px-3 rounded-xl bg-[#e3f5f3] hover:bg-[#d2eeeb] text-[#0c2b30] text-[12.5px] font-bold flex items-center justify-center gap-1.5 border border-[#0f9b96]/20 transition-colors cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-[#0f9b96]" />
                  <span>2GIS</span>
                </button>
              </div>

              <div className="mt-5">
                <div className="text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#64787c] text-center mb-2.5">
                  Fikr qoldirish
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(['Google', 'Yandex', '2GIS'] as const).map((platform) => (
                    <button
                      key={platform}
                      type="button"
                      onClick={() =>
                        onActionNotice(`Nur Dental — ${platform} sharhlar bo‘limi (namuna)`)
                      }
                      className="min-h-[42px] py-2 px-2.5 rounded-xl bg-[#f4f8f7] hover:bg-[#e8f2f1] border border-[#0c2b30]/8 text-[12px] font-semibold text-[#0c2b30] transition-colors cursor-pointer"
                    >
                      {platform}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Google Map */}
          <div className="md:col-span-7 relative rounded-[22px] overflow-hidden border border-[#0c2b30]/10 shadow-[0_14px_38px_-28px_rgba(12,43,48,0.28)] h-[340px] sm:h-[420px] md:h-full md:min-h-[480px] lg:min-h-[520px] bg-[#e9f1f1]">
            <a
              href={location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute top-3.5 left-3.5 z-10 inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-full bg-white/95 backdrop-blur-sm border border-[#0c2b30]/10 text-[12px] font-semibold text-[#0c2b30] shadow-md hover:bg-[#0c2b30] hover:text-white transition-colors"
            >
              <span>Google Maps’da ochish</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            {apiKey ? (
              <APIProvider apiKey={apiKey} libraries={['marker']} language="uz" region="UZ">
                <ClinicMapInner location={location} />
              </APIProvider>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-[#516468]">
                <MapPin className="w-8 h-8 text-[#0f9b96] mb-2" />
                <div className="text-[14px] font-semibold text-[#0c2b30]">
                  Google Xarita kaliti sozlanmagan
                </div>
                <p className="text-[12.5px] mt-1 max-w-xs">{location.address}</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
