export type ServiceIconName = 'stethoscope' | 'shield-plus' | 'smile' | 'sparkles';

export type NavSectionId =
  | 'home'
  | 'services'
  | 'cases'
  | 'doctors'
  | 'pricing'
  | 'location'
  | 'booking';

export type InfoModalType = 'about' | 'faq' | 'privacy';

export interface ServiceItem {
  id: string;
  title: string;
  desc: string;
  price: string;
  duration: string;
  icon: ServiceIconName;
  img: string;
  steps: string[];
  summary: string;
}

export interface SmileCaseItem {
  id: string;
  categoryLabel: string;
  title: string;
  beforeImg: string;
  afterImg: string;
  doctorId: string;
  visitCount: string;
  summary: string;
  highlights: string[];
}

export interface PricingSubItem {
  id: string;
  title: string;
  price: string;
}

export interface PricingItem {
  id: string;
  title: string;
  price?: string;
  note?: string;
  subItems?: PricingSubItem[];
}

export interface PricingCategory {
  id: string;
  title: string;
  items: PricingItem[];
}

export interface ClinicLocationInfo {
  district: string;
  title: string;
  phone: string;
  address: string;
  hoursSummary: string;
  email: string;
  coords: { lat: number; lng: number };
  googleMapsUrl: string;
}

export interface DoctorItem {
  id: string;
  name: string;
  role: string;
  exp: string;
  img: string;
  styleClass: 'doctor-left' | 'doctor-center' | 'doctor-right';
  education: string;
  bio: string;
  languages: string[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  avatar: string;
  initials: string;
  avatarBgClass?: string;
  stars: number;
}

export interface SearchHit {
  kind: 'service' | 'doctor' | 'case' | 'pricing';
  id: string;
  type: 'Xizmat' | 'Shifokor' | 'Natija' | 'Narx';
  title: string;
  sub: string;
}

export type ModalState =
  | { type: 'service'; id: string }
  | { type: 'doctor'; id: string }
  | { type: 'case'; id: string }
  | { type: 'search' }
  | { type: InfoModalType }
  | null;

export interface BookingSubmission {
  name: string;
  phone: string;
  doctorName: string | null;
}
