export type Language = 'en' | 'kh';

export type VaccineCategoryType = 
  | 'BCG'
  | 'OPV'
  | 'HIB'
  | 'PCV'
  | 'OTHER';

export type GenderType = 'male' | 'female';

export type BloodType = 
  | 'A+' 
  | 'A-' 
  | 'B+' 
  | 'B-' 
  | 'AB+' 
  | 'AB-' 
  | 'O+' 
  | 'O-' 
  | 'Unknown';

export interface VaccineDose {
  id: string;
  childId?: string;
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
  remainingTimeTillVaccinationDueDate?: number;
  completedDate?: string; // YYYY-MM-DD
  hospital?: string;
  lotNumber?: string;
  notes?: string;
  isCustom?: boolean;
}

export interface GrowthRecord {
  id: string;
  childId?: string;
  date: string; // YYYY-MM-DD
  recordDate?: string;
  ageMonths: number;
  weightKg: number;
  heightCm: number;
  headCircumferenceCm?: number | null;
  notes?: string | null;
}

export interface Child {
  id: string;
  parentId?: string;
  name: string; // English or default name
  nameKh?: string; // Khmer name
  gender: 'male' | 'female';
  photoUrl: string;
  birthDate: string; // YYYY-MM-DD
  birthTime?: string; // HH:mm
  birthLocation: string;
  bloodType: BloodType;
  allergies: string;
  colorTheme: string; // Hex color for calendar representation
  ageDays?: number;
  customVaccines?: any[];
  stats?: {
    completedVaccines: number;
    totalVaccines: number;
    nextDueVaccine?: {
      id: string;
      nameEn: string;
      nameKh?: string;
      dueDate: string;
      remainingTimeTillVaccinationDueDate?: number;
    } | null;
    latestGrowth?: {
      weightKg: number;
      heightCm: number;
      date: string;
    } | null;
  };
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
  id?: string;
  name: string; // English or default name
  nameKh?: string; // Khmer name
  photoUrl: string;
  phone: string;
  email: string;
  address: string;
  telegramId?: number;
  telegramUsername?: string;
  telegramChatId?: number | null;
  botConnected?: boolean;
  botConnectedAt?: string | null;
  preferredLanguage?: Language;
  hasAppPin?: boolean;
  createdAt?: string;
}

export interface TelegramUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  photo_url?: string;
  auth_date?: number;
  hash?: string;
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

export interface DueReminderItem {
  id: string;
  childId: string;
  childName: string;
  childNameKh?: string;
  childPhotoUrl?: string;
  colorTheme?: string;
  vaccineDoseId: string;
  vaccineNameEn: string;
  vaccineNameKh?: string;
  category: VaccineCategoryType;
  doseNumber: number;
  totalDoses: number;
  isCustom: boolean;
  dueDate: string;
  remainingTimeTillVaccinationDueDate: number;
  daysRemaining: number;
  isOverdue: boolean;
  isUrgent: boolean;
  reminderStatus?: {
    reminderId: string;
    isRead: boolean;
    readAt?: string | null;
    sentAt?: string | null;
  } | null;
}

export interface BotConnectivityStatus {
  telegramId: number;
  telegramUsername?: string | null;
  telegramChatId?: number | null;
  botConnected: boolean;
  botConnectedAt?: string | null;
  botUsername?: string;
}
