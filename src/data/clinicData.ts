import avatarSardor from '../assets/images/avatar-sardor.jpg';
import case1After from '../assets/images/case-1-after.jpg';
import case1Before from '../assets/images/case-1-before.jpg';
import case2After from '../assets/images/case-2-after.jpg';
import case2Before from '../assets/images/case-2-before.jpg';
import case3After from '../assets/images/case-3-after.jpg';
import case3Before from '../assets/images/case-3-before.jpg';
import clinicInterior from '../assets/images/clinic-interior.jpg';
import doctorBekzod from '../assets/images/doctor-bekzod.jpg';
import doctorMalika from '../assets/images/doctor-malika.jpg';
import doctorRustam from '../assets/images/doctor-rustam.jpg';
import heroDentistCharacter from '../assets/images/hero_dentist_character_1797691717879.jpg';
import heroImage from '../assets/images/hero.jpg';
import serviceEstetik from '../assets/images/service-estetik.jpg';
import serviceImplantologiya from '../assets/images/service-implantologiya.jpg';
import serviceOrtodontiya from '../assets/images/service-ortodontiya.jpg';
import serviceTerapiya from '../assets/images/service-terapiya.jpg';
import type {
  ClinicLocationInfo,
  DoctorItem,
  PricingCategory,
  ServiceItem,
  SmileCaseItem,
  TestimonialItem,
} from '../types';

export const CLINIC_MEDIA = {
  heroImage,
  heroDentist: heroDentistCharacter,
  clinicInterior,
  avatarSardor,
};

export const NAV_SECTION_IDS = [
  'home',
  'services',
  'cases',
  'doctors',
  'pricing',
  'location',
  'booking',
] as const;

export const SERVICES: ServiceItem[] = [
  {
    id: 'terapiya',
    title: 'Terapiya',
    desc: 'Mikroskop ostida og‘riqsiz davolash.',
    price: '350 000 so‘mdan',
    duration: '40–60 daqiqa',
    icon: 'stethoscope',
    img: serviceTerapiya,
    steps: [
      'Boshlang‘ich ko‘rik va raqamli rentgen',
      'Zamonaviy anesteziya bilan og‘riqsiz tozalash',
      'Estetik kompozit plomba o‘rnatish',
      'Profilaktik tavsiyalar berish',
    ],
    summary:
      'Karies, pulpit va tish sezuvchanligini zamonaviy mikroskop hamda nozik materiallar yordamida ehtiyotkorlik bilan davolaymiz.',
  },
  {
    id: 'implantologiya',
    title: 'Implantologiya',
    desc: 'Uzoq muddatli titan implantlar.',
    price: '4 800 000 so‘mdan',
    duration: '1–2 bosqich',
    icon: 'shield-plus',
    img: serviceImplantologiya,
    steps: [
      '3D KT diagnostika va rejalashtirish',
      'Og‘riqsiz implant joylashtirish',
      'To‘qimalar tiklanish nazorati',
      'Tabiiy ko‘rinishdagi keramika toj',
    ],
    summary:
      'Yo‘qotilgan tishlarni tabiiy chaynash funksiyasi va estetikasi bilan qayta tiklash uchun ishonchli implant tizimlari.',
  },
  {
    id: 'ortodontiya',
    title: 'Ortodontiya',
    desc: 'Shaffof elaynerlar va breketlar.',
    price: '6 500 000 so‘mdan',
    duration: '8–18 oy (reja bo‘yicha)',
    icon: 'smile',
    img: serviceOrtodontiya,
    steps: [
      'Raqamli 3D skanerlash',
      'Individual tabassum simulyatsiyasi',
      'Elayner yoki breket o‘rnatish',
      'Har 4–6 haftada nazorat ko‘rigi',
    ],
    summary:
      'Tish qatorini tekislash va tishlashni to‘g‘rilash uchun qulay shaffof elaynerlar hamda zamonaviy breket tizimlari.',
  },
  {
    id: 'estetik',
    title: 'Estetik stomatologiya',
    desc: 'Vinirlar va xavfsiz oqartirish.',
    price: '1 200 000 so‘mdan',
    duration: '1–3 tashrif',
    icon: 'sparkles',
    img: serviceEstetik,
    steps: [
      'Tabassum dizayni va rang tanlash',
      'Emalni asragan holda oqartirish',
      'Yupqa keramika vinirlar sinovi',
      'Yakuniy sayqallash va parvarish',
    ],
    summary:
      'Tabiiy yorqinlikni saqlagan holda professional oqartirish, restavratsiya va ultrayupqa keramika vinirlar.',
  },
];

export const SMILE_CASES: SmileCaseItem[] = [
  {
    id: 'keramik-vinirlar',
    categoryLabel: 'ESTETIKA · 6 TISH',
    title: 'Keramik vinirlar',
    beforeImg: case1Before,
    afterImg: case1After,
    doctorId: 'bekzod-ali',
    visitCount: '2 tashrif · 7 kun (namuna)',
    summary:
      'Old tishlardagi rang notekisligi va mayda yoriqlarni emalni minimal ishlovdan o‘tkazgan holda ultrayupqa E.max keramik vinirlar bilan bartaraf etish (namuna holat).',
    highlights: [
      '3D raqamli tabassum dizayni va oldindan simulyatsiya',
      '6 ta old tishga tabiiy shaffoflikdagi keramika qoplama',
      'Og‘riqsiz tayyorlov va 10 yillik parvarish rejasi',
    ],
  },
  {
    id: 'tish-implantatsiyasi',
    categoryLabel: 'IMPLANTOLOGIYA · 1 JAG‘',
    title: 'Tish implantatsiyasi',
    beforeImg: case2Before,
    afterImg: case2After,
    doctorId: 'rustam-nazarov',
    visitCount: '2 bosqich · 3D navigatsiya (namuna)',
    summary:
      'Yuqori va pastki chaynash sohalaridagi yo‘qotilgan hamda yeyilgan tishlarni 3D jarrohlik shabloni va sirkoniy tojlar yordamida to‘liq tiklash (namuna holat).',
    highlights: [
      'Kompyuter tomografiyasi asosida aniq implant joylashuvi',
      'Chaynash yuklamasi muvozanatini to‘liq tiklash',
      'Tabiiy milk konturi bilan moslashgan sirkoniy konstruksiya',
    ],
  },
  {
    id: 'professional-oqartirish',
    categoryLabel: 'ESTETIKA · 1 TASHRIF',
    title: 'Tishlarni professional oqartirish',
    beforeImg: case3Before,
    afterImg: case3After,
    doctorId: 'malika-karimova',
    visitCount: '1 tashrif · 90 daqiqa (namuna)',
    summary:
      'Air Flow gigiyenasidan so‘ng emal tarkibini himoya qiluvchi sovuq LED texnologiyasi yordamida tish rangini 4–6 tonga yoritish (namuna holat).',
    highlights: [
      'Tosh va pigment qatlamlarini ehtiyotkor tozalash',
      'Sezuvchanlikni kamaytiruvchi remineralizatsiya geli',
      '1 tashrifda tabiiy va bir tekis yorqin natija',
    ],
  },
];

export const DOCTORS: DoctorItem[] = [
  {
    id: 'bekzod-ali',
    name: 'Dr. Bekzod Alimov',
    role: 'Terapevt-stomatolog',
    exp: '11 yil tajriba (namuna)',
    img: doctorBekzod,
    styleClass: 'doctor-left',
    education: 'Toshkent Davlat Stomatologiya Instituti (namuna)',
    bio: 'Mikroskop ostida murakkab ildiz kanallarini davolash va estetik restavratsiya bo‘yicha ixtisoslashgan.',
    languages: ['O‘zbek', 'Rus', 'Ingliz'],
  },
  {
    id: 'malika-karimova',
    name: 'Dr. Malika Karimova',
    role: 'Ortodont · Bosh shifokor',
    exp: '9 yil tajriba (namuna)',
    img: doctorMalika,
    styleClass: 'doctor-center',
    education: 'Xalqaro ortodontiya kurslari va TDStI (namuna)',
    bio: 'Kattalar va o‘smirlar uchun shaffof elaynerlar hamda raqamli 3D ortodontik rejalashtirish bo‘yicha mutaxassis.',
    languages: ['O‘zbek', 'Rus'],
  },
  {
    id: 'rustam-nazarov',
    name: 'Dr. Rustam Nazarov',
    role: 'Implantolog-jarroh',
    exp: '14 yil tajriba (namuna)',
    img: doctorRustam,
    styleClass: 'doctor-right',
    education: 'Yevropa implantologiya amaliyoti (namuna)',
    bio: 'Zamonaviy 3D navigatsiya yordamida og‘riqsiz implant o‘rnatish va jarrohlik stomatologiyasi bo‘yicha tajribali shifokor.',
    languages: ['O‘zbek', 'Rus'],
  },
];

export const PRICING_CATEGORIES: PricingCategory[] = [
  {
    id: 'umumiy',
    title: 'Umumiy xizmatlar',
    items: [
      { id: 'u-korik', title: 'Shifokor qabul va ko‘rik', price: '200 000' },
      { id: 'u-rentgen', title: 'Rentgen tasvirini olish', price: '100 000' },
      { id: 'u-toplam', title: 'Bir martalik to‘plam', price: '150 000' },
      {
        id: 'u-anesteziya',
        title: 'Anesteziya',
        subItems: [
          {
            id: 'u-karpulali',
            title: 'Karpulali (bir martalik kartrijlar) — 1 ampula',
            price: '100 000',
          },
          { id: 'u-lidokain', title: 'Lidokain — 1 shprits', price: '100 000' },
        ],
      },
      { id: 'u-kofferdam', title: 'Kofferdam', price: '100 000' },
      {
        id: 'u-3d-kt',
        title: '3D Kompyuter tomografiyasi (yuqori va pastki jag‘)',
        price: '250 000',
      },
      {
        id: 'u-2d-pan',
        title: '2D Panoram tasviri (markaziy okklyuziyada)',
        price: '200 000',
      },
    ],
  },
  {
    id: 'terapiya',
    title: 'Terapevtik muolajalar',
    items: [
      { id: 't-plomba', title: 'Estetik kompozit plomba (sirt kariesi)', price: '350 000' },
      {
        id: 't-chuqur-karies',
        title: 'Chuqur kariesni mikroskop ostida davolash',
        price: '520 000',
      },
      { id: 't-kanal-1', title: 'Ildiz kanallarini davolash (1 kanal)', price: '480 000' },
      {
        id: 't-kanal-multi',
        title: 'Ko‘p kanalli tish endodontiyasi (2–3 kanal)',
        price: '890 000',
      },
      { id: 't-airflow', title: 'Air Flow professional tish tozalash', price: '420 000' },
      { id: 't-ultratovush', title: 'Ultratovush bilan toshlardan tozalash', price: '360 000' },
    ],
  },
  {
    id: 'estetik',
    title: 'Estetik stomatologiya',
    items: [
      { id: 'e-oqartirish', title: 'Tishlarni klinik xavfsiz oqartirish', price: '1 400 000' },
      { id: 'e-vinir', title: 'E.max keramika vinir (1 tish)', price: '2 800 000' },
      { id: 'e-restavratsiya', title: 'Kompozit badiiy restavratsiya', price: '650 000' },
      { id: 'e-ftorlash', title: 'Tishlarni sayqallash va ftorlash', price: '240 000' },
    ],
  },
  {
    id: 'ortopediya',
    title: 'Ortopedik muolajalar',
    items: [
      { id: 'o-sirkoniy', title: 'Sirkoniy dioksid toj (1 tish)', price: '2 400 000' },
      { id: 'o-metallokeramika', title: 'Metallokeramika toj', price: '1 150 000' },
      { id: 'o-3d-skan', title: 'Raqamli 3D skanerlash va vaqtinchalik toj', price: '320 000' },
      { id: 'o-elayner', title: 'Shaffof ortodontik elaynerlar to‘plami', price: '6 500 000' },
      { id: 'o-breket', title: 'Keramik breket tizimi (1 jag‘)', price: '5 800 000' },
    ],
  },
  {
    id: 'jarrohlik',
    title: 'Jarrohlik',
    items: [
      { id: 'j-oddiy', title: 'Oddiy tish olish', price: '280 000' },
      { id: 'j-aql-tishi', title: 'Murakkab aql tishini olish (retensiya)', price: '680 000' },
      { id: 'j-lazer', title: 'Frenulotomiya (lazer yordamida)', price: '540 000' },
      { id: 'j-sinus', title: 'Suyak to‘qimasini o‘stirish (sinus-lifting)', price: '3 900 000' },
    ],
  },
  {
    id: 'parodontologiya',
    title: 'Parodontologiya',
    items: [
      { id: 'p-vektor', title: 'Milk cho‘ntaklarini vektor tozalash', price: '620 000' },
      { id: 'p-kiretaj', title: 'Parodontologik kiretaj (1 soha)', price: '450 000' },
      { id: 'p-terapiya', title: 'Milk yallig‘lanishiga qarshi terapiya', price: '310 000' },
    ],
  },
  {
    id: 'implantologiya',
    title: 'Implantologiya',
    items: [
      { id: 'i-koreya', title: 'Titan dental implant o‘rnatish (Koreya)', price: '4 800 000' },
      {
        id: 'i-shveytsariya',
        title: 'Shveytsariya premium implanti (Straumann)',
        price: '8 900 000',
      },
      {
        id: 'i-abutment',
        title: 'Shaxsiylashtirilgan abutment va sirkoniy toj',
        price: '3 100 000',
      },
      { id: 'i-shablon', title: '3D jarrohlik shabloni tayyorlash', price: '950 000' },
    ],
  },
];

export const CLINIC_LOCATION: ClinicLocationInfo = {
  district: 'Yunusobod tumani',
  title: 'NUR DENTAL stomatologiyasi',
  phone: '+998 90 000 00 00',
  address: 'Toshkent sh., Yunusobod tumani, Namuna ko‘chasi, 14-uy',
  hoursSummary: 'Dush – Shan: 09:00 – 20:00, Yak — dam olish kuni',
  email: 'info@nurdental.uz',
  coords: { lat: 41.3455, lng: 69.2845 },
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=41.3455,69.2845',
};

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Sardor Toshmatov',
    role: 'Bemor · Terapiya (namuna)',
    quote:
      '«Birinchi marta stomatologga xavotirsiz keldim. Dr. Bekzod hammasini sodda tushuntirdi va davolash umuman og‘riqsiz o‘tdi.»',
    avatar: avatarSardor,
    initials: 'ST',
    stars: 5,
  },
  {
    name: 'Dilnoza Rahimova',
    role: 'Bemor · Ortodontiya (namuna)',
    quote:
      '«Elaynerlar juda qulay ekan. Natijani 3D ekranda oldindan ko‘rganim menga katta ishonch berdi, jamoaga rahmat!»',
    avatar: '',
    initials: 'DR',
    avatarBgClass: 'bg-gradient-to-br from-[#14b8a6] to-[#0f766e]',
    stars: 5,
  },
  {
    name: 'Azizbek Qodirov',
    role: 'Bemor · Implantologiya (namuna)',
    quote:
      '«Klinika juda toza va sokin. Qabulga oldindan yozilish oson, kutish vaqti deyarli bo‘lmadi.»',
    avatar: '',
    initials: 'AQ',
    avatarBgClass: 'bg-gradient-to-br from-[#0c2b30] to-[#1e525c]',
    stars: 5,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'Dastlabki ko‘rik qanday o‘tadi?',
    answer:
      'Shifokor tish va milk holatini baholab, kerak bo‘lsa 3D diagnostika asosida davolash rejasini tuzadi.',
  },
  {
    question: 'Davolash og‘riqsizmi?',
    answer:
      'Ha, zamonaviy lokal anesteziya va mikroskop texnologiyalari noqulaylikni minimal darajaga tushiradi.',
  },
  {
    question: 'Saytdagi narxlar haqiqiymi?',
    answer:
      'Yo‘q, barcha narx va ma’lumotlar namuna sifatida ko‘rsatilgan — real klinikada ular ko‘rikdan so‘ng aniqlanadi.',
  },
];
