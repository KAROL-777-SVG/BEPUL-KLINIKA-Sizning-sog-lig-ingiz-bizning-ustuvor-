export type PageId =
  | 'home'
  | 'doctors'
  | 'services'
  | 'surgery'
  | 'diagnostics'
  | 'laboratory'
  | 'pricing'
  | 'checkup'
  | 'telemedicine'
  | 'calculator'
  | 'emergency'
  | 'pharmacy'
  | 'rooms'
  | 'about'
  | 'news'
  | 'contact'
  | 'booking'
  | 'faq'
  | 'dashboard'
  | 'admin'
  | 'notfound';

export interface Doctor {
  id: number;
  name: string;
  initials: string;
  specialty: string;
  experience: number;
  price: number;
  image?: string;
  gender: 'male' | 'female';
  room: number;
  available: boolean;
  days: string[];
  education: string;
  languages: string[];
  bio: string;
  rating: string;
  patientsServed: number;
  featured?: boolean;
}

export interface Service {
  id: number;
  name: string;
  desc: string;
  price: number;
  duration: string;
  category: 'Konsultatsiya' | 'Diagnostika' | 'Laboratoriya' | 'Davolash';
  iconName: string;
  details: string[];
}

export interface CheckupPackage {
  id: string;
  title: string;
  subtitle: string;
  price: number;
  duration: string;
  idealFor: string;
  items: string[];
  recommended?: boolean;
}

export interface EquipmentItem {
  id: string;
  name: string;
  category: string;
  year: string;
  description: string;
  specs: { label: string; value: string }[];
  image: string;
}

export interface PharmacyItem {
  id: number;
  name: string;
  desc: string;
  price: number;
  category: string;
  form: string;
  inStock: boolean;
}

export interface RoomItem {
  id: number;
  name: string;
  price: number;
  area: string;
  features: string[];
  image?: string;
  busy: boolean;
  tier: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  text: string;
  outcome: string;
  stars: number;
}

export interface FaqItem {
  id: number;
  category: string;
  q: string;
  a: string;
}

export interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: string;
  readTime: string;
  excerpt: string;
  content: string[];
  image?: string;
}

export interface LabSampleResult {
  id: string;
  test: string;
  value: string;
  unit: string;
  normalRange: string;
  status: 'Norma' | 'Nazorat';
  date: string;
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  specialty: string;
  doctorName?: string;
  serviceName?: string;
  date: string;
  time: string;
  type: 'Klinika qabuli' | 'Video maslahat' | 'Check-up' | 'Palata so\'rovi';
  status: 'Tasdiqlangan' | 'Kutilmoqda' | 'Bekor qilingan';
  notes?: string;
  createdAt: number;
}

export interface UserProfile {
  name: string;
  phone: string;
  birthYear: string;
  bloodGroup: string;
}

export interface ToastItem {
  id: number;
  message: string;
  tone: 'default' | 'warning' | 'success';
}

export interface BookingPrefill {
  specialty?: string;
  doctorName?: string;
  serviceName?: string;
  type?: Booking['type'];
}
