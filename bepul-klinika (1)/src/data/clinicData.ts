import type {
  CheckupPackage,
  Doctor,
  EquipmentItem,
  FaqItem,
  LabSampleResult,
  NewsItem,
  PharmacyItem,
  RoomItem,
  Service,
  TestimonialItem,
} from '../types/clinic';
import { getInitials } from '../utils/storage';

export const CLINIC_IMAGES = {
  lobby: '/src/assets/images/hero_clinic_lobby_1798272654380.jpg',
  mri: '/src/assets/images/hero_mri_diagnostics_1798272655516.jpg',
  surgery: '/src/assets/images/hero_surgery_suite_1798272656302.jpg',
  vipRoom: '/src/assets/images/clinic_vip_room_1798272656896.jpg',
  doctorMale: '/src/assets/images/doctor_portrait_male_1798272654941.jpg',
  doctorMaleSenior: '/src/assets/images/doctor_male_senior_1798273057527.jpg',
  doctorMaleYoung: '/src/assets/images/doctor_male_young_1798273060890.jpg',
  doctorMaleSurgeon: '/src/assets/images/doctor_male_surgeon_1798273059335.jpg',
  doctorFemale: '/src/assets/images/doctor_portrait_female_1798272655311.jpg',
  doctorFemaleYoung: '/src/assets/images/doctor_female_young_1798273059121.jpg',
  doctorFemaleGlasses: '/src/assets/images/doctor_female_glasses_1798273060538.jpg',
} as const;

const MALE_PORTRAITS = [
  CLINIC_IMAGES.doctorMale,
  CLINIC_IMAGES.doctorMaleSenior,
  CLINIC_IMAGES.doctorMaleSurgeon,
  CLINIC_IMAGES.doctorMaleYoung,
];

const FEMALE_PORTRAITS = [
  CLINIC_IMAGES.doctorFemale,
  CLINIC_IMAGES.doctorFemaleYoung,
  CLINIC_IMAGES.doctorFemaleGlasses,
];

export const HERO_SLIDES = [
  {
    src: CLINIC_IMAGES.lobby,
    alt: 'BEPUL KLINIKA bosh atriumi va qabul zali',
    caption: 'Bosh atrium va qabul zali',
  },
  {
    src: CLINIC_IMAGES.mri,
    alt: '3.0 Tesla MRT diagnostika xonasi',
    caption: '3.0 Tesla MRT diagnostika markazi',
  },
  {
    src: CLINIC_IMAGES.surgery,
    alt: 'Zamonaviy jarrohlik amaliyot xonasi',
    caption: 'Hybrid jarrohlik bo\'limi',
  },
  {
    src: CLINIC_IMAGES.vipRoom,
    alt: 'VIP tiklanish palatasi interyeri',
    caption: 'Shaxsiy tiklanish palatalari',
  },
];

export const SPECIALTIES = [
  'Terapevt',
  'Kardiolog',
  'Nevrolog',
  'Pediatr',
  'Jarroh',
  'Travmatolog',
  'Ginekolog',
  'Urolog',
  'Dermatolog',
  'Oftalmolog',
  'LOR',
  'Endokrinolog',
  'Stomatolog',
  'Onkolog',
  'Gastroenterolog',
  'Pulmonolog',
  'Nefrolog',
  'Allergolog',
];

const BASE_DOCTORS: Array<{
  name: string;
  gender: 'male' | 'female';
  education: string;
  languages: string[];
}> = [
  {
    name: 'Aliyev Vali',
    gender: 'male',
    education: 'Toshkent Tibbiyot Akademiyasi, PhD',
    languages: ['O\'zbek', 'Rus', 'Ingliz'],
  },
  {
    name: 'Karimova Malika',
    gender: 'female',
    education: 'Sankt-Peterburg Tibbiyot Universiteti, MD',
    languages: ['O\'zbek', 'Rus', 'Ingliz'],
  },
  {
    name: 'Toshmatov Sardor',
    gender: 'male',
    education: 'Toshkent Tibbiyot Akademiyasi',
    languages: ['O\'zbek', 'Rus'],
  },
  {
    name: 'Rahimova Nodira',
    gender: 'female',
    education: 'Toshkent Pediatriya Tibbiyot Instituti',
    languages: ['O\'zbek', 'Rus'],
  },
  {
    name: 'Saidov Bekzod',
    gender: 'male',
    education: 'Charité Berlin — Malaka oshirish, MD',
    languages: ['O\'zbek', 'Rus', 'Nemis'],
  },
  {
    name: 'Umarova Zulfiya',
    gender: 'female',
    education: 'Toshkent Tibbiyot Akademiyasi',
    languages: ['O\'zbek', 'Rus'],
  },
  {
    name: 'Xolmatov Jasur',
    gender: 'male',
    education: 'Samarqand Davlat Tibbiyot Universiteti',
    languages: ['O\'zbek', 'Rus'],
  },
  {
    name: 'Ismoilova Dilnoza',
    gender: 'female',
    education: 'Seul Milliy Universiteti — Stajirovka',
    languages: ['O\'zbek', 'Ingliz'],
  },
  {
    name: 'Nazarov Otabek',
    gender: 'male',
    education: 'Toshkent Tibbiyot Akademiyasi',
    languages: ['O\'zbek', 'Rus'],
  },
  {
    name: 'Yo\'ldosheva Sevara',
    gender: 'female',
    education: 'Moskva Davlat Tibbiyot Universiteti',
    languages: ['O\'zbek', 'Rus'],
  },
  {
    name: 'Qodirov Rustam',
    gender: 'male',
    education: 'Anqara Tibbiyot Fakulteti',
    languages: ['O\'zbek', 'Turk', 'Rus'],
  },
  {
    name: 'Mirzayeva Kamola',
    gender: 'female',
    education: 'Toshkent Tibbiyot Akademiyasi',
    languages: ['O\'zbek', 'Rus', 'Ingliz'],
  },
];

const WEEK_DAYS = ['Dush', 'Sesh', 'Chor', 'Pay', 'Jum'];

let maleIdx = 0;
let femaleIdx = 0;

export const DEMO_DOCTORS: Doctor[] = Array.from({ length: 24 }, (_, i) => {
  const base = BASE_DOCTORS[i % BASE_DOCTORS.length];
  const specialty = SPECIALTIES[i % SPECIALTIES.length];
  const suffix = i >= 12 ? ` II` : '';
  const name = `${base.name}${suffix}`;
  const image =
    base.gender === 'male'
      ? MALE_PORTRAITS[maleIdx++ % MALE_PORTRAITS.length]
      : FEMALE_PORTRAITS[femaleIdx++ % FEMALE_PORTRAITS.length];

  return {
    id: i + 1,
    name,
    initials: getInitials(base.name),
    specialty,
    experience: i === 0 ? 18 : i === 1 ? 14 : 6 + ((i * 3) % 21),
    price: i === 0 ? 150000 : i === 1 ? 180000 : 60000 + ((i * 5) % 14) * 10000,
    image,
    gender: base.gender,
    room: 101 + i,
    available: i % 4 !== 0 || i === 0,
    days: WEEK_DAYS.filter((_, d) => (i + d) % 3 !== 0),
    education: base.education,
    languages: base.languages,
    bio: `${specialty} yo'nalishida xalqaro standartlar asosida tashxis qo'yish va kompleks davolash bo'yicha katta tajribaga ega mutaxassis. Har bir bemorga individual yondashuv va aniq klinik reja tuzadi.`,
    rating: (4.7 + ((i % 4) * 0.1)).toFixed(1),
    patientsServed: 850 + i * 140,
    featured: i < 2,
  };
});

export const DEMO_SERVICES: Service[] = [
  {
    id: 1,
    name: 'Terapevt ko\'rigi',
    desc: 'Umumiy sog\'liqni baholash, profilaktika va shaxsiy davolash rejasi.',
    price: 80000,
    duration: '30 daq',
    category: 'Konsultatsiya',
    iconName: 'Stethoscope',
    details: ['Anamnez va fizik tekshiruv', 'Qon bosimi va puls monitoringi', 'Individual tavsiyalar'],
  },
  {
    id: 2,
    name: 'Kardiolog ko\'rigi',
    desc: 'Yurak va qon tomirlari holatini chuqur tekshirish va EKG tahlili.',
    price: 120000,
    duration: '40 daq',
    category: 'Konsultatsiya',
    iconName: 'HeartPulse',
    details: ['Yurak ritmi tahlili', 'Xavf omillarini baholash', 'Profilaktik dastur'],
  },
  {
    id: 3,
    name: 'MRT 3.0 Tesla',
    desc: 'Yuqori aniqlikdagi magnit-rezonans tomografiya tekshiruvi.',
    price: 450000,
    duration: '45 daq',
    category: 'Diagnostika',
    iconName: 'Scan',
    details: ['Radiatsiyasiz xavfsiz tekshiruv', 'Raqamli xulosa va tasvirlar', 'Tezkor shifokor sharhi'],
  },
  {
    id: 4,
    name: 'KT 128-qatorli',
    desc: 'Ichki organlar va suyak tizimining tezkor kompyuter tomografiyasi.',
    price: 380000,
    duration: '30 daq',
    category: 'Diagnostika',
    iconName: 'CircleDot',
    details: ['Past nurlanish dozasi', '3D rekonstruksiya', '2 soat ichida xulosa'],
  },
  {
    id: 5,
    name: 'UTT diagnostika',
    desc: 'Barcha a\'zolar uchun ekspert darajadagi ultratovush tekshiruvi.',
    price: 150000,
    duration: '20 daq',
    category: 'Diagnostika',
    iconName: 'Waves',
    details: ['Dopplerografiya imkoniyati', 'Og\'riqsiz jarayon', 'Darhol natija'],
  },
  {
    id: 6,
    name: 'EKG va Xolter',
    desc: 'Elektrokardiogramma va kunlik yurak ritmi monitoringi.',
    price: 60000,
    duration: '15 daq',
    category: 'Diagnostika',
    iconName: 'Activity',
    details: ['12 kanalli EKG yozuvi', 'Kardiolog xulosasi', 'Raqamli arxiv'],
  },
  {
    id: 7,
    name: 'Laboratoriya tahlillari',
    desc: 'Avtomatlashtirilgan tahlil tizimi orqali qon va biokimyoviy tekshiruvlar.',
    price: 50000,
    duration: '15 daq',
    category: 'Laboratoriya',
    iconName: 'FlaskConical',
    details: ['Sertifikatlangan reaktivlar', 'Demo kabinetda natijalar', 'Tezkor ekspress panel'],
  },
  {
    id: 8,
    name: 'Stomatologiya',
    desc: 'Zamonaviy og\'riqsiz tish davolash, gigiyena va estetik tiklash.',
    price: 200000,
    duration: '60 daq',
    category: 'Davolash',
    iconName: 'Sparkles',
    details: ['3D rentgen nazorati', 'Steril muhit', 'Kafolatli restavratsiya'],
  },
  {
    id: 9,
    name: 'Fizioterapiya',
    desc: 'Operatsiyadan va jarohatlardan keyingi kompleks tiklanish kursi.',
    price: 90000,
    duration: '45 daq',
    category: 'Davolash',
    iconName: 'HandHeart',
    details: ['Manual va apparat terapiyasi', 'Individual mashqlar rejasi', 'Reabilitolog nazorati'],
  },
  {
    id: 10,
    name: 'To\'liq Check-up',
    desc: 'Bir kun ichida organizmning barcha asosiy tizimlarini tekshirish.',
    price: 350000,
    duration: '120 daq',
    category: 'Konsultatsiya',
    iconName: 'ClipboardCheck',
    details: ['Terapevt + Kardiolog', 'UTT, EKG va qon tahlillari', 'Yakuniy sog\'liq xulosasi'],
  },
];

export const CHECKUP_PACKAGES: CheckupPackage[] = [
  {
    id: 'basic',
    title: 'Asosiy Check-up',
    subtitle: 'Yillik profilaktik nazorat uchun',
    price: 350000,
    duration: '2 soat',
    idealFor: '18–35 yoshli faol insonlar',
    items: [
      'Terapevt konsultatsiyasi',
      'Umumiy qon va siydik tahlili',
      'Qon bosimi va BMI baholash',
      '12 kanalli EKG tekshiruvi',
      'Qorin bo\'shlig\'i UTT',
    ],
  },
  {
    id: 'cardio',
    title: 'Kardiologik Check-up',
    subtitle: 'Yurak-qon tomir tizimini chuqur baholash',
    price: 680000,
    duration: '3 soat',
    idealFor: 'Stress va yurak xavfi mavjud bemorlar',
    recommended: true,
    items: [
      'Bosh kardiolog qabuli',
      'ExoKG (Yurak UTT) va Doppler',
      'EKG va lipid profil tahlili',
      'Qand va biokimyoviy qon paneli',
      'Shaxsiy profilaktika rejasi',
    ],
  },
  {
    id: 'executive',
    title: 'Kompleks VIP Check-up',
    subtitle: 'To\'liq diagnostika va shaxsiy koordinator',
    price: 1250000,
    duration: '1 kun',
    idealFor: 'Barcha tizimlarni maksimal tekshirish',
    items: [
      'Terapevt, Kardiolog va Nevrolog',
      '1 hudud uchun MRT 3.0 Tesla',
      'Kengaytirilgan gormonal va vitamin panel',
      'UTT majmuasi va EKG',
      'Alohida dam olish xonasi va xulosa',
    ],
  },
];

export const EQUIPMENT_ITEMS: EquipmentItem[] = [
  {
    id: 'mri',
    name: 'MRT 3.0 Tesla',
    category: 'Radiologiya',
    year: '2026',
    description:
      'Ultra-tinch skaner kamerasi va keng tunnel dizayni tufayli tekshiruv qulay va yuqori aniqlikda o\'tkaziladi.',
    specs: [
      { label: 'Magnit kuchi', value: '3.0 Tesla' },
      { label: 'O\'rtacha vaqt', value: '25–40 daqiqa' },
      { label: 'Tunnel kengligi', value: '70 sm' },
      { label: 'Nurlanish', value: '0 mZv (Xavfsiz)' },
    ],
    image: CLINIC_IMAGES.mri,
  },
  {
    id: 'surgery',
    name: 'Hybrid Jarrohlik Bloki',
    category: 'Jarrohlik',
    year: '2025',
    description:
      'Laminar havo oqimi, soyasiz LED yoritish va real-vaqt tasvir tizimi bilan jihozlangan steril amaliyot xonasi.',
    specs: [
      { label: 'Sterillik klassi', value: 'ISO 5 Laminar' },
      { label: 'Yoritish tizimi', value: '160 000 Lux LED' },
      { label: 'Monitoring', value: '24/7 Anesteziologiya' },
      { label: 'Xonalar soni', value: '4 blok' },
    ],
    image: CLINIC_IMAGES.surgery,
  },
  {
    id: 'vip',
    name: 'Aqlli Tiklanish Palatalari',
    category: 'Statsionar',
    year: '2026',
    description:
      'Tabiiy yorug\'lik, ovoz izolyatsiyasi va hamshira chaqirish tugmasi bilan ta\'minlangan sokin muhit.',
    specs: [
      { label: 'Maydon', value: '32–48 m²' },
      { label: 'Nazorat', value: 'Hamshira 24/7' },
      { label: 'Iqlim nazorati', value: 'HEPA filtratsiya' },
      { label: 'Aloqa', value: 'Smart TV + Wi-Fi' },
    ],
    image: CLINIC_IMAGES.vipRoom,
  },
  {
    id: 'atrium',
    name: 'Tezkor Qabul Markazi',
    category: 'Infratuzilma',
    year: '2026',
    description:
      'Raqamli navbat va yagona koordinatsiya tizimi bemorlarga kutishsiz qabul va qulay navigatsiya beradi.',
    specs: [
      { label: 'Ro\'yxatga olish', value: '3 daqiqa' },
      { label: 'Ish rejimi', value: 'Dush–Yak 24/7' },
      { label: 'Til yordami', value: 'O\'zbek / Rus / Ingliz' },
      { label: 'Navigatsiya', value: 'Yagona atrium' },
    ],
    image: CLINIC_IMAGES.lobby,
  },
];

export const SURGERY_DEPARTMENTS = [
  {
    name: 'Umumiy jarrohlik',
    code: '01',
    desc: 'Rejali va shoshilinch qorin bo\'shlig\'i hamda yumshoq to\'qima amaliyotlari.',
    details: 'Tajribali jarrohlar jamoasi va operatsiyadan keyingi 24/7 kuzatuv.',
  },
  {
    name: 'Laparoskopik jarrohlik',
    code: '02',
    desc: 'Minimal kesma orqali kam invaziv, tez tiklanishga yo\'naltirilgan operatsiyalar.',
    details: 'HD video nazorati va qisqa statsionar muddati (1–2 kun).',
  },
  {
    name: 'Travmatologiya',
    code: '03',
    desc: 'Suyak sinishlari, pay uzilishlari va sport jarohatlarini tiklash.',
    details: 'Zamonaviy osteosintez va shoshilinch rentgen nazorati.',
  },
  {
    name: 'Ortopediya',
    code: '04',
    desc: 'Tayanch-harakat tizimi kasalliklari va bo\'g\'imlarni rekonstruksiya qilish.',
    details: 'Operatsiyadan keyingi fizioterapiya kursi bilan birgalikda.',
  },
  {
    name: 'Neyroxirurgiya',
    code: '05',
    desc: 'Umurtqa pog\'onasi va periferik asab tizimi mikrojarrohligi.',
    details: 'Yuqori aniqlikdagi optik mikroskoplar yordamida amalga oshiriladi.',
  },
  {
    name: 'Reanimatsiya',
    code: '06',
    desc: 'Shoshilinch holatlarda hayotiy ko\'rsatkichlarni barqarorlashtirish bo\'limi.',
    details: '24/7 navbatchi shifokorlar va uzluksiz monitoring uskunalari.',
  },
];

export const DIAGNOSTIC_ITEMS = [
  { name: 'UTT diagnostika', price: 150000, duration: '20 daq', desc: 'Ichki organlar va qon tomirlari ultratovush tekshiruvi.' },
  { name: 'EKG va ritm tahlili', price: 60000, duration: '15 daq', desc: '12 kanalli elektrokardiogramma va kardiolog sharhi.' },
  { name: 'MRT 3.0 Tesla', price: 450000, duration: '45 daq', desc: 'Bosh miya, umurtqa va bo\'g\'imlarning aniq tasviri.' },
  { name: 'KT 128-qatorli', price: 380000, duration: '30 daq', desc: 'Tezkor kompyuter tomografiyasi va 3D modellashtirish.' },
  { name: 'Raqamli Rentgen', price: 100000, duration: '10 daq', desc: 'Minimal nurlanishli tezkor suyak va o\'pka tekshiruvi.' },
  { name: 'Endoskopiya', price: 250000, duration: '35 daq', desc: 'Qulay sedatsiya ostida ichki a\'zolar video tekshiruvi.' },
];

export const LAB_ITEMS = [
  { name: 'Umumiy qon tahlili', price: 50000, time: '2 soat', desc: 'Leukotsitlar, gemoglobin, eritrotsitlar va trombotsitlar.' },
  { name: 'Umumiy siydik tahlili', price: 40000, time: '2 soat', desc: 'Buyrak va siydik yo\'llari holatini tezkor baholash.' },
  { name: 'Biokimyoviy panel', price: 120000, time: '4 soat', desc: 'Jigar, buyrak ko\'rsatkichlari, glyukoza va xolesterin.' },
  { name: 'Gormonal tekshiruvlar', price: 180000, time: '1 kun', desc: 'Qalqonsimon bez va reproduktiv gormonlar profili.' },
  { name: 'Immunologik testlar', price: 150000, time: '1 kun', desc: 'Immunitet ko\'rsatkichlari va allergiya markerlari.' },
  { name: 'Vitaminlar profili', price: 160000, time: '1 kun', desc: 'Vitamin D, B12, ferritin va temir zaxiralari.' },
];

export const SAMPLE_LAB_RESULTS: LabSampleResult[] = [
  { id: 'L-101', test: 'Gemoglobin (HGB)', value: '142', unit: 'g/L', normalRange: '120–160', status: 'Norma', date: '2026-02-18' },
  { id: 'L-102', test: 'Glyukoza (och qoringa)', value: '5.1', unit: 'mmol/L', normalRange: '3.9–5.5', status: 'Norma', date: '2026-02-18' },
  { id: 'L-103', test: 'Vitamin D (25-OH)', value: '27', unit: 'ng/mL', normalRange: '30–100', status: 'Nazorat', date: '2026-02-18' },
  { id: 'L-104', test: 'Umumiy xolesterin', value: '4.6', unit: 'mmol/L', normalRange: '3.2–5.2', status: 'Norma', date: '2026-02-18' },
];

export const DEMO_PHARMACY: PharmacyItem[] = [
  { id: 1, name: 'Paracetamol 500mg', desc: 'Isitma va yengil og\'riqni kamaytirish uchun demo yozuv.', price: 12000, category: 'Og\'riq qoldiruvchi', form: 'Tabletka · 10 dona', inStock: true },
  { id: 2, name: 'Vitamin C 1000mg', desc: 'Immunitet va antioksidant qo\'llab-quvvatlash.', price: 45000, category: 'Vitaminlar', form: 'Eriydigan · 20 dona', inStock: true },
  { id: 3, name: 'Aspirin Cardio 100mg', desc: 'Yurak-qon tomir profilaktikasi katalog pozitsiyasi.', price: 18000, category: 'Yurak', form: 'Tabletka · 28 dona', inStock: true },
  { id: 4, name: 'Omeprazol 20mg', desc: 'Oshqozon shilliq qavatini himoya qilish katalog pozitsiyasi.', price: 32000, category: 'Oshqozon', form: 'Kapsula · 14 dona', inStock: true },
  { id: 5, name: 'Magniy B6', desc: 'Asab tizimi va mushaklar muvozanati uchun.', price: 54000, category: 'Vitaminlar', form: 'Tabletka · 50 dona', inStock: true },
  { id: 6, name: 'Omega-3 1000mg', desc: 'Yurak va miya faoliyatini qo\'llab-quvvatlovchi kompleks.', price: 89000, category: 'Vitaminlar', form: 'Kapsula · 60 dona', inStock: false },
];

export const DEMO_ROOMS: RoomItem[] = [
  {
    id: 1,
    name: 'Standart palata',
    tier: 'Standart',
    area: '18 m²',
    price: 150000,
    features: ['1 kishi', 'TV', 'Wi-Fi', 'Shaxsiy yuvinish xonasi'],
    busy: false,
  },
  {
    id: 2,
    name: 'Ikki kishilik palata',
    tier: 'Oilaviy',
    area: '24 m²',
    price: 220000,
    features: ['2 kishi', 'TV', 'Wi-Fi', 'Muzlatgich', 'Ajratuvchi parda'],
    busy: true,
  },
  {
    id: 3,
    name: 'Bir kishilik Comfort',
    tier: 'Comfort',
    area: '28 m²',
    price: 350000,
    features: ['1 kishi', 'Smart TV', 'Wi-Fi', 'Muzlatgich', 'Katta oyna'],
    busy: false,
  },
  {
    id: 4,
    name: 'VIP palata',
    tier: 'VIP Suite',
    area: '46 m²',
    price: 600000,
    features: ['1 kishi', 'Smart TV', 'Wi-Fi', 'Muzlatgich', 'Mehmonxona zonasi', 'Hamshira 24/7'],
    image: CLINIC_IMAGES.vipRoom,
    busy: false,
  },
];

export const PATIENT_JOURNEY = [
  {
    step: '01',
    title: 'Onlayn yozilish',
    desc: 'Kerakli mutaxassis va qulay vaqtni 1 daqiqa ichida tanlang.',
  },
  {
    step: '02',
    title: 'Aniq diagnostika',
    desc: 'MRT, KT, UTT va laboratoriya tahlillari bitta binoda bajariladi.',
  },
  {
    step: '03',
    title: 'Shaxsiy reja',
    desc: 'Shifokor barcha natijalarni tushuntirib, aniq davolash dasturini tuzadi.',
  },
  {
    step: '04',
    title: 'Doimiy nazorat',
    desc: 'Bemor kabineti va onlayn maslahat orqali sog\'lig\'ingiz kuzatib boriladi.',
  },
];

export const EMERGENCY_STEPS = [
  { step: '01', title: 'Qo\'ng\'iroq yoki qabul', time: '0–2 daq', desc: 'Shoshilinch navbatchi shifokor holatni tezkor baholaydi.' },
  { step: '02', title: 'Birlamchi triaj', time: '2–5 daq', desc: 'Qon bosimi, puls, EKG va kislorod saturatsiyasi o\'lchanadi.' },
  { step: '03', title: 'Ekspress diagnostika', time: '10–20 daq', desc: 'Zarur bo\'lsa KT, rentgen yoki shoshilinch qon tahlili bajariladi.' },
  { step: '04', title: 'Barqarorlashtirish', time: '24/7', desc: 'Mutaxassislar jamoasi kerakli yordam va kuzatuvni ta\'minlaydi.' },
];

export const DEMO_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    name: 'Aziza Karimova',
    role: 'Toshkent · Kardiologik check-up',
    text: 'Kutishsiz ro\'yxatdan o\'tdim, barcha tahlillar va kardiolog xulosasi bir kunning o\'zida tayyor bo\'ldi.',
    outcome: '3 soatda to\'liq diagnostika',
    stars: 5,
  },
  {
    id: 2,
    name: 'Bobur Toshmatov',
    role: 'Toshkent · MRT va nevrolog',
    text: '3.0 Tesla MRT xonasi juda tinch va keng ekan. Shifokor natijalarni sodda tilda batafsil tushuntirib berdi.',
    outcome: '1 kunda aniq tashxis',
    stars: 5,
  },
  {
    id: 3,
    name: 'Dilnoza Rahimova',
    role: 'Samarqand · Telemeditsina',
    text: 'Shahar tashqarisidan turib video maslahat oldim. Vaqtim va yo\'l xarajatlarim tejaldi.',
    outcome: 'Masofaviy shifokor nazorati',
    stars: 5,
  },
];

export const DEMO_FAQ: FaqItem[] = [
  {
    id: 1,
    category: 'Qabul',
    q: 'Qabulga qanday yozilsam bo\'ladi?',
    a: 'Saytdagi "Qabulga yozilish" tugmasi orqali mutaxassislik, sana va vaqtni tanlab onlayn yozilishingiz mumkin. Shuningdek, video maslahat bo\'limidan ham foydalansangiz bo\'ladi.',
  },
  {
    id: 2,
    category: 'Narxlar',
    q: 'Narxlar qanday belgilanadi?',
    a: 'Barcha namunaviy narxlar "Narxlar" bo\'limida ochiq ko\'rsatilgan. Interaktiv narx hisoblagichi orqali bir nechta xizmatning umumiy summasini oldindan bilishingiz mumkin.',
  },
  {
    id: 3,
    category: 'Tahlillar',
    q: 'Tahlil natijalarini qanday ko\'raman?',
    a: 'Demo kabinet bo\'limida namunaviy laboratoriya natijalari jadvalini ko\'rishingiz mumkin. Haqiqiy klinikada natijalar himoyalangan server orqali taqdim etiladi.',
  },
  {
    id: 4,
    category: 'Qabul',
    q: 'Band qilingan qabulni bekor qilsam bo\'ladimi?',
    a: 'Ha. Bemor kabineti ("Kabinet") bo\'limida o\'z qabullaringizni ko\'rishingiz va demo bronni bekor qilishingiz mumkin.',
  },
  {
    id: 5,
    category: 'Telemeditsina',
    q: 'Onlayn video maslahat qanday ishlaydi?',
    a: 'Telemeditsina bo\'limida shifokor va qulay vaqtni tanlaysiz. Demo rejimda bron mahalliy xotirada saqlanadi va tasdiqlanadi.',
  },
  {
    id: 6,
    category: 'Umumiy',
    q: 'Sug\'urta qabul qilinadimi?',
    a: 'Bu namoyish (demo) loyiha. Haqiqiy klinikada korporativ va shaxsiy sug\'urta shartlari shartnoma asosida belgilanadi.',
  },
];

export const DEMO_NEWS: NewsItem[] = [
  {
    id: 1,
    title: 'Yangi 3.0 Tesla MRT uskunasi ishga tushirildi',
    date: '2026-01-15',
    category: 'Texnologiya',
    readTime: '3 daq',
    excerpt: 'Klinikamizda yuqori aniqlikdagi va radiatsiyasiz yangi avlod MRT skaneri o\'rnatildi.',
    content: [
      'BEPUL KLINIKA diagnostika bo\'limida yangi avlod 3.0 Tesla MRT tizimi foydalanishga topshirildi. Uskuna keng tunnel dizayniga ega bo\'lib, bemorlar uchun maksimal qulaylik yaratadi.',
      'Tekshiruv vaqti avvalgi tizimlarga nisbatan 30% ga qisqardi. Bosh miya, umurtqa pog\'onasi va bo\'g\'imlarning yuqori aniqlikdagi tasvirlari radiologlar tomonidan qisqa muddatda tahlil qilinadi.',
      'Uskuna haqida batafsil ma\'lumotni Diagnostika sahifasida ko\'rishingiz va onlayn qabulga yozilishingiz mumkin.',
    ],
    image: CLINIC_IMAGES.mri,
  },
  {
    id: 2,
    title: 'Bahorgi profilaktik Check-up haftaligi',
    date: '2026-02-04',
    category: 'Aksiya',
    readTime: '2 daq',
    excerpt: 'Asosiy va Kardiologik check-up dasturlari uchun maxsus qulay qabul jadvali ochildi.',
    content: [
      'Sog\'liqni oldindan asrash eng to\'g\'ri qaror. Shu sababli klinikamizda yillik profilaktik ko\'rikdan o\'tish uchun yangilangan Check-up paketlari taqdim etildi.',
      'Paketlar terapevt va kardiolog ko\'rigi, EKG, UTT hamda asosiy laboratoriya tahlillarini bir joyda, navbatsiz topshirish imkonini beradi.',
      'Check-up bo\'limida uchta paketni solishtirib, o\'zingizga mos dasturni tanlashingiz mumkin.',
    ],
    image: CLINIC_IMAGES.lobby,
  },
  {
    id: 3,
    title: 'Yangi Hybrid jarrohlik bloki haqida',
    date: '2026-02-20',
    category: 'Yangilik',
    readTime: '4 daq',
    excerpt: 'Minimal invaziv amaliyotlar va steril havo tizimiga ega yangi jarrohlik xonasi ochildi.',
    content: [
      'Yangi Hybrid jarrohlik bloki laminar havo filtrlash tizimi, soyasiz LED chiroqlar va integratsiyalashgan monitoring uskunalari bilan jihozlangan.',
      'Bu laparoskopik va mikrojarrohlik amaliyotlarini yuqori xavfsizlik darajasida o\'tkazish hamda tiklanish davrini qisqartirish imkonini beradi.',
      'Barcha jarrohlik qarorlari faqat malakali mutaxassisning shaxsiy ko\'rigidan so\'ng qabul qilinadi.',
    ],
    image: CLINIC_IMAGES.surgery,
  },
];

export const GALLERY_ITEMS = [
  { src: CLINIC_IMAGES.lobby, title: 'Bosh atrium va qabul zali', category: 'Arxitektura' },
  { src: CLINIC_IMAGES.mri, title: '3.0 Tesla MRT xonasi', category: 'Diagnostika' },
  { src: CLINIC_IMAGES.surgery, title: 'Hybrid jarrohlik bloki', category: 'Jarrohlik' },
  { src: CLINIC_IMAGES.vipRoom, title: 'VIP tiklanish palatasi', category: 'Statsionar' },
];

export const TIME_SLOTS = ['09:00', '10:00', '11:00', '12:00', '14:00', '15:00', '16:00', '17:00'];

export const MARQUEE_ITEMS = [
  'Kardiologiya',
  'Nevrologiya',
  'MRT 3.0 Tesla',
  'Jarrohlik',
  'Pediatriya',
  'Laboratoriya',
  'Endokrinologiya',
  'Telemeditsina',
  'Check-up Dasturlari',
  'Fizioterapiya',
  'Oftalmologiya',
  'Stomatologiya',
];
