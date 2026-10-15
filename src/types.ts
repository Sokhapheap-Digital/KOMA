export type Language = 'en' | 'kh';

export type VaccineCategoryType = 
  | 'BCG'
  | 'OPV'
  | 'HIB'
  | 'PCV'
  | 'OTHER';

export interface VaccineDose {
  id: string;
  category: VaccineCategoryType;
  nameEn: string;
  nameKh: string;
  doseNumber: number;
  totalDoses: number;
  recommendedAgeMonths: number;
  recommendedAgeLabelEn: string;
  recommendedAgeLabelKh: string;
  isCompleted: boolean;
  dueDate: string; // ISO date string YYYY-MM-DD
  completedDate?: string; // YYYY-MM-DD
  hospital?: string;
  lotNumber?: string;
  notes?: string;
}

export interface GrowthRecord {
  id: string;
  date: string; // YYYY-MM-DD
  ageMonths: number;
  weightKg: number;
  heightCm: number;
  headCircumferenceCm?: number;
  notes?: string;
}

export interface Child {
  id: string;
  name: string; // English or default name
  nameKh?: string; // Khmer name
  gender: 'male' | 'female';
  photoUrl: string;
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:mm
  birthLocation: string;
  bloodType: 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-' | 'Unknown';
  allergies: string;
  colorTheme: string; // Hex color for calendar representation
  vaccines: VaccineDose[];
  growthRecords: GrowthRecord[];
}

export function getChildName(child?: Partial<Child> | null, language?: string): string {
  if (!child) return '';
  if (language === 'kh' && child.nameKh && child.nameKh.trim()) {
    return child.nameKh.trim();
  }
  return child.name || child.nameKh || '';
}

export function getParentName(parent?: Partial<ParentProfile> | null, language?: string): string {
  if (!parent) return '';
  if (language === 'kh') {
    if (parent.nameKh && parent.nameKh.trim()) {
      return parent.nameKh.trim();
    }
    const n = (parent.name || '').trim();
    if (n.toLowerCase().includes('sokha')) return 'សុខា';
    return parent.nameKh || parent.name || '';
  }
  return parent.name || parent.nameKh || '';
}

export interface ParentProfile {
  name: string; // English or default name
  nameKh?: string; // Khmer name
  photoUrl: string;
  phone: string;
  email: string;
  address: string;
  telegramId?: number;
  telegramUsername?: string;
}

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
}

export interface NotificationItem {
  id: string;
  childId: string;
  childName: string;
  vaccineDoseId: string;
  vaccineNameEn: string;
  vaccineNameKh: string;
  dueDate: string;
  daysRemaining: number;
  isUrgent: boolean;
}
