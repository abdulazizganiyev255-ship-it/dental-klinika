import { Clock, MapPin, Phone } from 'lucide-react';
import { useState, type FormEvent, type RefObject } from 'react';
import type { BookingSubmission, DoctorItem } from '../types';
import { validateBookingInput } from '../utils/clinic';

interface BookingSectionProps {
  doctors: DoctorItem[];
  selectedDoctorId: string;
  onSelectDoctorId: (doctorId: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
  onSubmitted: (message: string) => void;
}

export function BookingSection({
  doctors,
  selectedDoctorId,
  onSelectDoctorId,
  nameInputRef,
  onSubmitted,
}: BookingSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<BookingSubmission | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateBookingInput(name, phone, selectedDoctorId, doctors);
    if (!result.ok) {
      setError(result.error);
      setConfirmation(null);
      return;
    }
    setError(null);
    setConfirmation(result.submission);
    onSubmitted('So‘rovingiz sahifada qabul qilindi (namuna).');
  };

  return (
    <section
      id="booking"
      className="section-card surface-card reveal px-4 sm:px-8 lg:px-10 py-10 sm:py-14"
    >
      <div className="section-inner">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 items-start">
          <div className="md:col-span-5">
            <div className="flex flex-wrap items-center gap-2 mb-3.5">
              <div className="eyebrow-pill eyebrow-light">
                <span className="eyebrow-dot" />
                <span>Qabul va aloqa</span>
              </div>
              <span className="sample-tag">Namuna kontaktlar</span>
            </div>

            <h2 className="text-[28px] sm:text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-[#0c2b30] mb-3.5">
              Ko‘rikka hoziroq
              <br />
              yoziling
            </h2>

            <p className="text-[13.5px] leading-[1.6] text-[#4c6064] mb-6 max-w-[340px]">
              Ismingiz va telefon raqamingizni qoldiring — administratorimiz siz bilan bog‘lanib
              qabul vaqtini kelishadi.
            </p>

            <div className="space-y-3">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#0c2b30]/5">
                <span className="w-9 h-9 rounded-full bg-[#eaf6f5] text-[#0f766e] flex items-center justify-center flex-shrink-0">
                  <Phone className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[11px] font-medium text-[#5d7175]">Telefon (namuna)</div>
                  <div className="text-[13.5px] font-bold text-[#0c2b30]">+998 90 000 00 00</div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#0c2b30]/5">
                <span className="w-9 h-9 rounded-full bg-[#eaf6f5] text-[#0f766e] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[11px] font-medium text-[#5d7175]">Manzil (namuna)</div>
                  <div className="text-[13.5px] font-semibold text-[#0c2b30]">
                    Toshkent sh., Yunusobod tumani, Namuna ko‘chasi, 14-uy
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-white border border-[#0c2b30]/5">
                <span className="w-9 h-9 rounded-full bg-[#eaf6f5] text-[#0f766e] flex items-center justify-center flex-shrink-0">
                  <Clock className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-[11px] font-medium text-[#5d7175]">Ish vaqti (namuna)</div>
                  <div className="text-[13.5px] font-semibold text-[#0c2b30]">
                    Dush – Shan: 09:00 – 20:00
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="md:col-span-7 bg-white rounded-[20px] border border-[#0c2b30]/6 shadow-[0_16px_38px_-26px_rgba(10,32,38,0.28)] p-5 sm:p-7">
            <form id="inlineBookingForm" onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  className="block text-[12.5px] font-semibold text-[#163339] mb-1.5"
                  htmlFor="bName"
                >
                  Ismingiz
                </label>
                <input
                  ref={nameInputRef}
                  type="text"
                  id="bName"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Masalan: Jasur Karimov"
                  className="w-full px-4 py-3 rounded-xl border border-[#0c2b30]/15 text-[16px] sm:text-[14px] focus:outline-none focus:border-[#0f9b96]"
                />
              </div>

              <div>
                <label
                  className="block text-[12.5px] font-semibold text-[#163339] mb-1.5"
                  htmlFor="bPhone"
                >
                  Telefon raqamingiz
                </label>
                <input
                  type="tel"
                  id="bPhone"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+998 90 123 45 67"
                  className="w-full px-4 py-3 rounded-xl border border-[#0c2b30]/15 text-[16px] sm:text-[14px] focus:outline-none focus:border-[#0f9b96]"
                />
              </div>

              <div>
                <label
                  className="block text-[12.5px] font-semibold text-[#163339] mb-1.5"
                  htmlFor="bDoctor"
                >
                  Shifokorni tanlash{' '}
                  <span className="font-normal text-[#64787c]">(ixtiyoriy)</span>
                </label>
                <select
                  id="bDoctor"
                  value={selectedDoctorId}
                  onChange={(e) => onSelectDoctorId(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-[#0c2b30]/15 text-[16px] sm:text-[14px] bg-white focus:outline-none focus:border-[#0f9b96]"
                >
                  <option value="">Shifokor tanlamaslik (bo‘sh qoldirish)</option>
                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.name} — {doctor.role}
                    </option>
                  ))}
                </select>
                <p className="text-[11px] text-[#64787c] mt-1">
                  Aniq shifokor bo‘lmasa, bo‘sh qoldiring — administratorimiz mos mutaxassisni
                  tavsiya qiladi.
                </p>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[13px]">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="w-full min-h-[48px] py-3.5 rounded-full bg-[#0c2b30] text-white text-[14px] font-semibold hover:bg-[#0f9b96] transition-colors cursor-pointer"
              >
                Administrator bog‘lansin →
              </button>

              <p className="text-[11.5px] text-[#64787c] text-center">
                Eslatma: bu namuna forma bo‘lib, ma’lumotlar faqat shu sahifa ichida ko‘rsatiladi.
              </p>
            </form>

            {confirmation && (
              <div
                id="bookingConfirmation"
                className="booking-confirm-enter mt-4 p-4 rounded-2xl bg-[#ecfdf5] border border-[#14b8a6]/30 text-[#0c3f3b] text-[13px]"
              >
                <div className="font-bold mb-1">✓ So‘rovingiz qabul qilindi (Namuna)</div>
                <div>
                  Rahmat, <strong>{confirmation.name}</strong>. Administratorimiz tez orada{' '}
                  <strong>{confirmation.phone}</strong> raqamiga bog‘lanadi.
                  {confirmation.doctorName ? (
                    <>
                      {' '}
                      Tanlangan shifokor: <strong>{confirmation.doctorName}</strong>.
                    </>
                  ) : (
                    ' Shifokor tanlanmadi — administratorimiz mos mutaxassisni tavsiya qiladi.'
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
