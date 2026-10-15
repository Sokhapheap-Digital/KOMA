import { Child, ParentProfile } from '../types';
import { generateVaccineSchedule } from './cambodiaVaccineSchedule';

export const DEFAULT_PARENT: ParentProfile = {
  name: '',
  nameKh: '',
  photoUrl: '',
  phone: '',
  email: '',
  address: '',
};

export const DEMO_PARENT: ParentProfile = {
  name: 'Sokha',
  nameKh: 'សុខា',
  photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
  phone: '+855 12 345 678',
  email: 'demo.parent@koma.health.kh',
  address: 'Phnom Penh, Cambodia',
};

export function createInitialChildren(): Child[] {
  return [];
}

export function createDemoChildren(): Child[] {
  const now = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  const formatDateStr = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

  // Child 1: 6 months old
  const d1_0 = new Date(now.getFullYear(), now.getMonth() - 6, now.getDate());
  const d1_2 = new Date(now.getFullYear(), now.getMonth() - 4, now.getDate());
  const d1_6 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const birthDate1 = formatDateStr(d1_0);

  // Child 2: 1 month old
  const d2_0 = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
  const d2_1 = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const birthDate2 = formatDateStr(d2_0);

  const vaccines1 = generateVaccineSchedule(birthDate1);
  // Mark infancy vaccines completed for 6-month-old Dara Chan
  for (let i = 0; i <= 12 && i < vaccines1.length; i++) {
    vaccines1[i].isCompleted = true;
  }
  // Next upcoming vaccine (Measles-Rubella 1, JE, IPV 2) scheduled in about 1-2 months (~45 days from today)
  const upcomingDate1 = formatDateStr(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 45));
  if (vaccines1.length > 13) vaccines1[13].dueDate = upcomingDate1;
  if (vaccines1.length > 14) vaccines1[14].dueDate = upcomingDate1;
  if (vaccines1.length > 15) vaccines1[15].dueDate = upcomingDate1;

  const vaccines2 = generateVaccineSchedule(birthDate2);
  if (vaccines2.length > 0) vaccines2[0].isCompleted = true; // BCG
  if (vaccines2.length > 1) vaccines2[1].isCompleted = true; // HepB
  // Next upcoming vaccines for 1-month-old Bopha Chan scheduled in about 1 month (~30 days from today)
  const upcomingDate2 = formatDateStr(new Date(now.getFullYear(), now.getMonth(), now.getDate() + 30));
  if (vaccines2.length > 2) vaccines2[2].dueDate = upcomingDate2;
  if (vaccines2.length > 3) vaccines2[3].dueDate = upcomingDate2;
  if (vaccines2.length > 4) vaccines2[4].dueDate = upcomingDate2;
  if (vaccines2.length > 5) vaccines2[5].dueDate = upcomingDate2;

  return [
    {
      id: 'demo-child-1',
      name: 'Dara Chan',
      nameKh: 'ចាន់ តារា',
      gender: 'male',
      photoUrl: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=150&auto=format&fit=crop&q=80',
      birthDate: birthDate1,
      birthTime: '08:30',
      birthLocation: 'National Pediatric Hospital, Phnom Penh',
      bloodType: 'O+',
      allergies: 'None recorded',
      colorTheme: '#10b981',
      vaccines: vaccines1,
      growthRecords: [
        { id: 'g1', date: formatDateStr(d1_0), ageMonths: 0, weightKg: 3.2, heightCm: 50 },
        { id: 'g2', date: formatDateStr(d1_2), ageMonths: 2, weightKg: 5.4, heightCm: 58 },
        { id: 'g3', date: formatDateStr(d1_6), ageMonths: 6, weightKg: 7.8, heightCm: 66 },
      ],
    },
    {
      id: 'demo-child-2',
      name: 'Bopha Chan',
      nameKh: 'ចាន់ បុប្ផា',
      gender: 'female',
      photoUrl: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=150&auto=format&fit=crop&q=80',
      birthDate: birthDate2,
      birthTime: '14:15',
      birthLocation: 'Calmette Hospital, Phnom Penh',
      bloodType: 'A+',
      allergies: 'Mild milk sensitivity',
      colorTheme: '#3b82f6',
      vaccines: vaccines2,
      growthRecords: [
        { id: 'g20', date: formatDateStr(d2_0), ageMonths: 0, weightKg: 3.0, heightCm: 49 },
        { id: 'g21', date: formatDateStr(d2_1), ageMonths: 1, weightKg: 4.2, heightCm: 54 },
      ],
    },
  ];
}
