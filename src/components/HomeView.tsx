import React, { useState } from 'react';
import {
  Search,
  Plus,
  Scale,
  ShieldCheck,
  Calendar as CalendarIcon,
  CheckCircle2,
  Square,
  Cake,
  ChevronRight,
  MoreVertical
} from 'lucide-react';
import { Child, Language, ParentProfile, VaccineDose } from '../types';
import { translations } from '../data/translations';
import { calculateAge, formatDate } from '../data/cambodiaVaccineSchedule';
import { KidMascot, KidAvatarFace } from './KidMascot';

interface HomeViewProps {
  parent: ParentProfile;
  childrenList: Child[];
  selectedChildId: string;
  onSelectChild: (childId: string) => void;
  onNavigateToKid: (childId: string) => void;
  onAddNewChild: () => void;
  onEditParent: () => void;
  onCheckVaccine: (child: Child, vaccine: VaccineDose) => void;
  onTriggerBirthdayWish: (child: Child) => void;
  language: Language;
}

export const HomeView: React.FC<HomeViewProps> = ({
  parent,
  childrenList,
  selectedChildId,
  onSelectChild,
  onNavigateToKid,
  onAddNewChild,
  onEditParent,
  onCheckVaccine,
  onTriggerBirthdayWish,
  language,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  const [searchQuery, setSearchQuery] = useState('');

  // Sort children from oldest to youngest
  const sortedKids = [...childrenList].sort((a, b) => {
    return new Date(a.birthDate).getTime() - new Date(b.birthDate).getTime();
  });

  // Selected child object
  const activeChild = sortedKids.find((c) => c.id === selectedChildId) || sortedKids[0];
  const activeChildRank = sortedKids.findIndex((k) => k.id === activeChild?.id) + 1;
  const age = activeChild ? calculateAge(activeChild.birthDate) : { labelEn: '', labelKh: '' };

  // Calculate stats for active child
  const completedVaccinesCount = activeChild ? activeChild.vaccines.filter((v) => v.isCompleted).length : 0;
  const totalVaccinesCount = activeChild ? activeChild.vaccines.length : 0;
  const nextVaccine = activeChild?.vaccines.find((v) => !v.isCompleted);
  const latestGrowth = activeChild?.growthRecords[activeChild.growthRecords.length - 1];

  // Upcoming reminders due in 1 week
  const now = new Date();
  interface DueReminderItem {
    child: Child;
    vaccine: VaccineDose;
    daysDiff: number;
  }

  const dueReminders: DueReminderItem[] = [];
  sortedKids.forEach((child) => {
    child.vaccines.forEach((v) => {
      if (!v.isCompleted && v.dueDate) {
        const [y, m, d] = v.dueDate.split('-').map(Number);
        const dueDateObj = new Date(y, m - 1, d);
        const diffDays = Math.ceil((dueDateObj.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays >= 0 && diffDays <= 7) {
          dueReminders.push({
            child,
            vaccine: v,
            daysDiff: diffDays,
          });
        }
      }
    });
  });
  dueReminders.sort((a, b) => a.daysDiff - b.daysDiff);

  // Filtered reminders based on search
  const filteredReminders = dueReminders.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.child.name.toLowerCase().includes(q) ||
      item.vaccine.nameEn.toLowerCase().includes(q) ||
      item.vaccine.nameKh.toLowerCase().includes(q)
    );
  });

  // Capsule card background colors (matching screenshot's yellow, mint, coral)
  const capsuleColors = [
    { bg: '#FABE2C', text: '#000000', label: 'bg-black/10' },
    { bg: '#5DBB94', text: '#FFFFFF', label: 'bg-white/20' },
    { bg: '#EE6748', text: '#FFFFFF', label: 'bg-white/20' },
    { bg: '#4AAEE8', text: '#FFFFFF', label: 'bg-white/20' },
  ];

  return (
    <div className="pb-24 pt-3 px-4 space-y-4">
      {/* 1. Parent Profile moved down into Home page body */}
      <div
        onClick={onEditParent}
        className="flex items-center gap-3 px-1 py-1 cursor-pointer select-none group"
      >
        <div className="w-12 h-12 rounded-full border-2 border-black overflow-hidden bg-[#5CB8E4] flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform">
          {parent?.photoUrl ? (
            <img
              src={parent.photoUrl}
              alt={parent.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : (
            <KidAvatarFace variant="boy" className="w-9 h-9" bg="transparent" />
          )}
        </div>
        <div>
          <h1 className="text-base font-black text-black leading-tight">
            {isKh ? 'សួស្តី,' : 'Hi,'} {parent?.name ? parent.name.split(' ')[0] : 'Sokha'}
          </h1>
          <p className="text-xs text-stone-500 font-semibold leading-none mt-1">
            {isKh ? 'ទិវាសួស្តី' : 'Good afternoon,'}
          </p>
        </div>
      </div>

      {/* 2. "My kids (3)" section matching Screen 1 */}
      <div>
        <div className="flex items-center justify-between mb-2 px-1">
          <h2 className="text-sm font-black text-black tracking-tight">
            {isKh ? `កូនៗរបស់ខ្ញុំ (${sortedKids.length})` : `My kids (${sortedKids.length})`}
          </h2>
          <span className="text-[11px] font-semibold text-stone-500">
            {isKh ? 'ជ្រើសរើសដើម្បីមើល' : 'Tap to switch'}
          </span>
        </div>

        {/* Horizontal Capsules Row matching Image 1 */}
        <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar py-1">
          {sortedKids.map((kid, idx) => {
            const isSelected = kid.id === activeChild?.id;
            const isGirl = kid.gender === 'female';
            // Colors matching Image 1: Oliver Yellow (#FABE2C), Luna Mint (#5DBB94 / #A8E6CF), Milo Coral Pink (#FFAAA6 / #EE6748)
            const capsuleBg = idx === 0 ? '#FABE2C' : idx === 1 ? '#A8E6CF' : '#FFB6C1';

            return (
              <div
                key={kid.id}
                id={`child-pill-${kid.id}`}
                onClick={() => onSelectChild(kid.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-2xl border-2 border-black cursor-pointer shrink-0 transition-transform active:scale-95 shadow-xs ${
                  isSelected ? 'ring-2 ring-black ring-offset-2 scale-[1.02]' : 'hover:scale-[1.01]'
                }`}
                style={{
                  backgroundColor: isSelected ? '#FABE2C' : capsuleBg,
                  color: '#000000',
                }}
              >
                <div className="w-9 h-9 rounded-full border-2 border-black overflow-hidden bg-white shrink-0 flex items-center justify-center">
                  <KidAvatarFace
                    variant={isGirl ? 'girl' : 'boy'}
                    className="w-8 h-8"
                    bg="transparent"
                  />
                </div>

                <div className="text-left pr-1">
                  <p className="text-xs font-black leading-tight truncate max-w-[70px]">
                    {kid.name}
                  </p>
                  <p className="text-[10px] font-bold text-stone-700 leading-none mt-0.5">
                    {isGirl ? (isKh ? 'ស្រី' : 'Girl') : (isKh ? 'ប្រុស' : 'Boy')}
                  </p>
                </div>
              </div>
            );
          })}

          {/* Quick Add Pill matching Image 1 */}
          <div
            id="btn-add-kid-pill"
            onClick={onAddNewChild}
            className="flex items-center gap-1.5 px-3 py-2 rounded-2xl border-2 border-dashed border-black bg-white hover:bg-stone-50 cursor-pointer shrink-0 transition-transform active:scale-95 shadow-xs"
          >
            <div className="w-8 h-8 rounded-full border-2 border-black bg-[#FAF7EE] flex items-center justify-center text-black">
              <Plus className="w-4 h-4 stroke-[3]" />
            </div>
            <span className="text-xs font-black text-black whitespace-nowrap">
              {isKh ? 'បន្ថែម' : 'Add'}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Featured Hero Card matching Screen 1 large card */}
      {activeChild && (
        <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm relative">
          <div className="flex items-start justify-between">
            {/* Left: Mascot Character Illustration */}
            <div className="w-28 shrink-0 flex items-center justify-center pt-1">
              <KidMascot
                variant={activeChild.gender === 'female' ? 'girl' : 'boy'}
                number={activeChildRank}
                className="w-28 h-40 drop-shadow-xs"
              />
            </div>

            {/* Right: Child details, tags & status */}
            <div className="flex-1 pl-3 min-w-0">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-black text-black leading-tight truncate">
                    {activeChild.name}
                  </h3>
                  <p className="text-[11px] font-bold text-stone-500 mt-0.5">
                    {activeChild.gender === 'female' ? (isKh ? 'កុមារី' : 'Female') : (isKh ? 'កុមារា' : 'Male')} • {activeChild.bloodType || 'Khmer'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateToKid(activeChild.id)}
                  className="p-1 text-stone-400 hover:text-black"
                  aria-label="Child details"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>

              {/* Age badge */}
              <div className="mt-2.5">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-[#FEF3D6] border border-black/15 text-stone-900 text-[11px] font-bold rounded-full">
                  <CalendarIcon className="w-3 h-3 text-[#FABE2C] stroke-[2.5]" />
                  <span>{isKh ? age.labelKh : age.labelEn}</span>
                </span>
              </div>

              {/* "Healthy / Immunized" Status pill matching screenshot */}
              <div
                onClick={() => onNavigateToKid(activeChild.id)}
                className="mt-2.5 p-2 bg-[#E8F8F0] border border-[#36B37E]/40 rounded-2xl flex items-center justify-between cursor-pointer hover:bg-[#DDF4E8] transition-colors"
              >
                <div className="flex items-center gap-1.5 min-w-0">
                  <div className="w-5 h-5 rounded-full bg-[#36B37E] flex items-center justify-center text-white shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#1E7B53] leading-none">
                      {isKh ? 'សុខភាពល្អ' : 'Healthy'}
                    </p>
                    <p className="text-[10px] text-stone-500 font-medium leading-none mt-0.5 truncate">
                      {isKh ? 'វ៉ាក់សាំងទាន់សម័យ' : 'Vaccines on track'}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#36B37E] stroke-[2.5] shrink-0" />
              </div>
            </div>
          </div>

          {/* 3 mini stat boxes in 1 container with 2px black border (Weight, Vaccines, Next Dose) */}
          <div className="mt-4 border-2 border-black rounded-2xl p-2.5 bg-[#FAF7EE] grid grid-cols-3 divide-x-2 divide-black/10">
            {/* 1. Weight */}
            <div className="flex flex-col items-center justify-center px-1">
              <Scale className="w-4 h-4 text-[#EE6748] stroke-[2.5] mb-1" />
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-tight">
                {isKh ? 'ទម្ងន់' : 'Weight'}
              </span>
              <span className="text-xs font-black text-black mt-0.5">
                {latestGrowth ? `${latestGrowth.weightKg} kg` : '4.5 kg'}
              </span>
              <span className="mt-1 px-1.5 py-0.2 text-[9px] font-black text-[#EE6748] border border-[#EE6748] rounded-full bg-white">
                {isKh ? 'ស្តង់ដារ' : 'Normal'}
              </span>
            </div>

            {/* 2. Vaccines */}
            <div className="flex flex-col items-center justify-center px-1">
              <ShieldCheck className="w-4 h-4 text-[#4AAEE8] stroke-[2.5] mb-1" />
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-tight">
                {isKh ? 'វ៉ាក់សាំង' : 'Vaccines'}
              </span>
              <span className="text-xs font-black text-black mt-0.5">
                {completedVaccinesCount}/{totalVaccinesCount}
              </span>
              <span className="mt-1 px-1.5 py-0.2 text-[9px] font-black text-[#1D79AD] border border-[#4AAEE8] rounded-full bg-white">
                {completedVaccinesCount > 0 ? (isKh ? 'ទាន់ពេល' : 'On Track') : (isKh ? 'ថ្មី' : 'New')}
              </span>
            </div>

            {/* 3. Next Dose */}
            <div className="flex flex-col items-center justify-center px-1">
              <CalendarIcon className="w-4 h-4 text-[#FABE2C] stroke-[2.5] mb-1" />
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-tight">
                {isKh ? 'ដូសបន្ទាប់' : 'Next Dose'}
              </span>
              <span className="text-xs font-black text-black mt-0.5 truncate max-w-[70px]">
                {nextVaccine ? (isKh ? nextVaccine.nameKh : nextVaccine.nameEn) : (isKh ? 'រួចរាល់' : 'Complete')}
              </span>
              <span className="mt-1 px-1.5 py-0.2 text-[9px] font-black text-[#8C6400] border border-[#FABE2C] rounded-full bg-white">
                {isKh ? 'គ្រោងទុក' : 'Scheduled'}
              </span>
            </div>
          </div>

          {/* Big "View Full Profile" CTA Button matching Screen 1 */}
          <button
            id="btn-view-full-profile"
            type="button"
            onClick={() => onNavigateToKid(activeChild.id)}
            className="mt-3.5 w-full bg-[#FABE2C] hover:bg-[#F5B51B] text-black font-black text-sm py-3 rounded-2xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all text-center block"
          >
            {isKh ? 'មើលប្រវត្តិរូបពេញលេញ' : 'View Full Profile'}
          </button>
        </div>
      )}

      {/* 4. Upcoming Reminders Due Section matching Screen 2 style */}
      <div className="space-y-3 pt-1">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-black text-black">
              {isKh ? 'ការរំលឹកកាលវិភាគ' : 'Due This Week'}
            </h2>
            <span className="text-[11px] font-black text-white bg-[#EE6748] border border-black px-2 py-0.2 rounded-full">
              {filteredReminders.length}
            </span>
          </div>
        </div>

        {filteredReminders.length === 0 ? (
          <div className="bg-white border-2 border-black rounded-2xl p-4 text-center">
            <p className="text-xs font-black text-[#1E7B53]">
              {t.noDueVaccines || 'No vaccines due this week!'}
            </p>
            <p className="text-[11px] text-stone-500 mt-0.5">
              {isKh
                ? 'កាលវិភាគចាក់ថ្នាំបង្ការរបស់កូនៗទាំងអស់ស្ថិតក្នុងស្ថានភាពទាន់សម័យ។'
                : 'All scheduled vaccinations are completely up to date.'}
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredReminders.map((item, idx) => {
              return (
                <div
                  key={`${item.child.id}-${item.vaccine.id}-${idx}`}
                  id={`reminder-card-${item.child.id}-${idx}`}
                  className="bg-white border-2 border-black rounded-2xl p-3 shadow-xs flex items-center justify-between gap-3 hover:translate-x-0.5 transition-transform"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Circle icon badge (Green for vaccines) */}
                    <div className="w-10 h-10 rounded-full border-2 border-black bg-[#36B37E] flex items-center justify-center text-white shrink-0">
                      <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-black text-black truncate">
                        {isKh ? item.vaccine.nameKh : item.vaccine.nameEn}
                      </p>
                      <p className="text-[11px] text-stone-500 font-bold truncate">
                        {item.child.name} • {item.daysDiff === 0 ? (isKh ? 'ថ្ងៃនេះ' : 'Today') : (isKh ? `នៅសល់ ${item.daysDiff} ថ្ងៃ` : `${item.daysDiff}d left`)}
                      </p>
                      <p className="text-[10px] text-stone-400 font-medium">
                        {formatDate(item.vaccine.dueDate, language)}
                      </p>
                    </div>
                  </div>

                  {/* Complete checkbox action */}
                  <button
                    id={`checkbox-complete-${item.child.id}-${item.vaccine.id}`}
                    type="button"
                    onClick={() => onCheckVaccine(item.child, item.vaccine)}
                    className="p-1.5 rounded-xl border-2 border-black bg-[#FAF7EE] hover:bg-[#36B37E] hover:text-white transition-colors text-black shrink-0"
                    title={t.completeAction || 'Mark Complete'}
                  >
                    <Square className="w-5 h-5 stroke-[2.2]" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. Birthday Celebration Banner */}
      <div className="bg-[#FEF3D6] border-2 border-black rounded-2xl p-3.5 shadow-xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[#FABE2C] border-2 border-black flex items-center justify-center text-black shrink-0">
            <Cake className="w-5 h-5 stroke-[2.2]" />
          </div>
          <div>
            <h4 className="text-xs font-black text-black">
              {isKh ? 'អបអរថ្ងៃខួបកំណើតកុមារ' : "Child's Birthday Feature"}
            </h4>
            <p className="text-[11px] text-stone-600 font-medium">
              {isKh ? 'ជូនពរសុខភាពល្អ និងសុវត្ថិភាពនៅថ្ងៃខួបកំណើត' : 'Digital animated wishes on their special day'}
            </p>
          </div>
        </div>

        <button
          id="btn-test-birthday"
          type="button"
          onClick={() => {
            if (activeChild) onTriggerBirthdayWish(activeChild);
          }}
          className="text-xs font-black text-black bg-white hover:bg-stone-50 border-2 border-black px-3 py-1.5 rounded-xl shadow-xs active:translate-y-0.5 transition-all shrink-0"
        >
          {t.testBirthdayMode || 'Test'}
        </button>
      </div>
    </div>
  );
};
