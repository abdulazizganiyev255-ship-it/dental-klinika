/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BookingSection } from './components/BookingSection';
import { DoctorsSection } from './components/DoctorsSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationMapSection } from './components/LocationMapSection';
import { Modal } from './components/Modal';
import { PricingSection } from './components/PricingSection';
import { ServicesSection } from './components/ServicesSection';
import { SmileCasesSection } from './components/SmileCasesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { Toast } from './components/Toast';
import {
  CLINIC_LOCATION,
  DOCTORS,
  PRICING_CATEGORIES,
  SERVICES,
  SMILE_CASES,
  TESTIMONIALS,
} from './data/clinicData';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useScrollSpy } from './hooks/useScrollSpy';
import type { InfoModalType, ModalState } from './types';
import { wrapIndex } from './utils/clinic';

export default function App() {
  const { activeNav, isScrolled, smoothScrollToSection } = useScrollSpy();
  useScrollReveal();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [testimonialState, setTestimonialState] = useState<{
    index: number;
    direction: 1 | -1;
  }>({ index: 0, direction: 1 });
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [modal, setModal] = useState<ModalState>(null);
  const [toast, setToast] = useState<{ message: string; visible: boolean }>({
    message: '',
    visible: false,
  });

  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const focusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const onQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast({ message, visible: true });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
    };
  }, []);

  const jumpToBooking = useCallback(
    (doctorId = '') => {
      setModal(null);
      setMobileMenuOpen(false);
      setSelectedDoctorId(doctorId);
      smoothScrollToSection('booking');
      if (focusTimerRef.current !== null) {
        window.clearTimeout(focusTimerRef.current);
      }
      focusTimerRef.current = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 360);
    },
    [smoothScrollToSection],
  );

  const openInfoModal = useCallback((type: InfoModalType) => {
    setModal({ type });
  }, []);

  const openServiceModal = useCallback((id: string) => {
    setModal({ type: 'service', id });
  }, []);

  const openDoctorModal = useCallback((id: string) => {
    setModal({ type: 'doctor', id });
  }, []);

  const openCaseModal = useCallback((id: string) => {
    setModal({ type: 'case', id });
  }, []);

  return (
    <>
      <Header
        activeNav={activeNav}
        isScrolled={isScrolled}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onCloseMobileMenu={() => setMobileMenuOpen(false)}
        onOpenSearch={() => setModal({ type: 'search' })}
        onNavigateSection={smoothScrollToSection}
      />

      {quotaExceeded && (
        <div
          role="alert"
          className="fixed top-[64px] left-0 right-0 z-40 bg-amber-50 border-b border-amber-200 px-4 py-2.5 text-center text-sm text-amber-800 shadow-sm"
        >
          Google Maps API daily limit reached. Use your own Google Cloud API key — see the{' '}
          <a
            href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline hover:text-amber-900"
          >
            maps developer site
          </a>{' '}
          for instructions.
        </div>
      )}

      <main className="page-shell">
        <HeroSection onBookClick={() => jumpToBooking()} />

        <AboutSection onOpenAbout={() => openInfoModal('about')} />

        <ServicesSection services={SERVICES} onSelectService={openServiceModal} />

        <SmileCasesSection cases={SMILE_CASES} onSelectCase={openCaseModal} />

        <DoctorsSection doctors={DOCTORS} onSelectDoctor={openDoctorModal} />

        <PricingSection
          categories={PRICING_CATEGORIES}
          onBookService={() => jumpToBooking()}
        />

        <TestimonialsSection
          testimonials={TESTIMONIALS}
          currentIndex={testimonialState.index}
          direction={testimonialState.direction}
          onPrev={() =>
            setTestimonialState((prev) => ({
              index: wrapIndex(prev.index, -1, TESTIMONIALS.length),
              direction: -1,
            }))
          }
          onNext={() =>
            setTestimonialState((prev) => ({
              index: wrapIndex(prev.index, 1, TESTIMONIALS.length),
              direction: 1,
            }))
          }
        />

        <LocationMapSection
          location={CLINIC_LOCATION}
          onBookClick={() => jumpToBooking()}
          onActionNotice={showToast}
        />

        <BookingSection
          doctors={DOCTORS}
          selectedDoctorId={selectedDoctorId}
          onSelectDoctorId={setSelectedDoctorId}
          nameInputRef={nameInputRef}
          onSubmitted={showToast}
        />

        <Footer
          onNavigateSection={smoothScrollToSection}
          onOpenInfoModal={openInfoModal}
          onSocialClick={(network) => showToast(`Nur Dental — ${network} (namuna havola)`)}
        />
      </main>

      <Modal
        modal={modal}
        services={SERVICES}
        doctors={DOCTORS}
        cases={SMILE_CASES}
        pricingCategories={PRICING_CATEGORIES}
        onClose={() => setModal(null)}
        onOpenService={openServiceModal}
        onOpenDoctor={openDoctorModal}
        onOpenCase={openCaseModal}
        onNavigateSection={smoothScrollToSection}
        onBook={jumpToBooking}
      />

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}
