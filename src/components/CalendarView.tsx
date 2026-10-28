import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  CircleCheck,
  Syringe,
  ListFilter,
  PenLine,
} from 'lucide-react';
import { Child, Language, VaccineDose, getChildName } from '../types';
import { translations } from '../data/translations';
import { formatDate } from '../data/cambodiaVaccineSchedule';
import { KidAvatarFace } from './KidMascot';

interface CalendarViewProps {
  childrenList: Child[];
  language: Language;
  onCheckVaccine: (child: Child, vaccine: VaccineDose) => void;
  onSelectChild: (childId: string) => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  childrenList,
  language,
  onCheckVaccine,
  onSelectChild,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  // Toggle between List View (Reminders) and Calendar View (Defaults to calendar so it shows up automatically)
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('calendar');
  const [selectedChildFilter, setSelectedChildFilter] = useState<'all' | string>('all');

  // Calendar date state (opens on the current month, showing all events of the month)
  const [currentYear, setCurrentYear] = useState(() => new Date().getFullYear());
  const [currentMonth, setCurrentMonth] = useState(() => new Date().getMonth()); // 0-indexed
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === currentYear && today.getMonth() === currentMonth;

  const monthNamesEn = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const monthNamesKh = [
    'មករា', 'កុម្ភៈ', 'មីនា', 'មេសា', 'ឧសភា', 'មិថុនា',
    'កក្កដា', 'សីហា', 'កញ្ញា', 'តុលា', 'វិច្ឆិកា', 'ធ្នូ'
  ];

  const daysOfWeekEn = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const daysOfWeekKh = ['អាទិត្យ', 'ច័ន្ទ', 'អង្គារ', 'ពុធ', 'ព្រហស្បតិ៍', 'សុក្រ', 'សៅរ៍'];

  const handlePrevMonth = () => {
    setSelectedDay(null);
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    setSelectedDay(null);
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  // Filter children based on selection
  const relevantChildren = selectedChildFilter === 'all'
    ? childrenList
    : childrenList.filter((c) => c.id === selectedChildFilter);

  // Collect all vaccines with child reference
  interface VaccineItemWithChild {
    child: Child;
    vaccine: VaccineDose;
    daysOverdue?: number;
    daysDue?: number;
  }

  const now = new Date();

  const allVaccineItems: VaccineItemWithChild[] = [];
  relevantChildren.forEach((child) => {
    (child.vaccines ?? []).forEach((v) => {
      let daysOverdue: number | undefined;
      let daysDue: number | undefined;
      if (v.dueDate) {
        const [y, m, d] = v.dueDate.split('-').map(Number);
        const dueObj = new Date(y, m - 1, d);
        const diffDays = Math.round((now.getTime() - dueObj.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays > 0) {
          daysOverdue = diffDays;
        } else {
          daysDue = Math.abs(diffDays);
        }
      }
      allVaccineItems.push({
        child,
        vaccine: v,
        daysOverdue,
        daysDue,
      });
    });
  });

  // Filter for List View: Keep only the upcoming part and remind 1 week before
  const upcomingItems = allVaccineItems.filter((i) => {
    if (i.vaccine.isCompleted || !i.vaccine.dueDate) return false;
    const [y, m, d] = i.vaccine.dueDate.split('-').map(Number);
    const dueObj = new Date(y, m - 1, d);
    const diffDays = Math.ceil((dueObj.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diffDays <= 7;
  });

  upcomingItems.sort((a, b) => {
    if (!a.vaccine.dueDate) return 1;
    if (!b.vaccine.dueDate) return -1;
    return a.vaccine.dueDate.localeCompare(b.vaccine.dueDate);
  });

  // Calendar events
  interface CalendarEvent {
    child: Child;
    vaccine: VaccineDose;
    day: number;
    fullDateStr: string;
  }

  const monthEvents: CalendarEvent[] = [];
  relevantChildren.forEach((child) => {
    (child.vaccines ?? []).forEach((v) => {
      const dateTarget = v.completedDate || v.dueDate;
      if (dateTarget) {
        const [y, m, d] = dateTarget.split('-').map(Number);
        if (y === currentYear && m === currentMonth + 1) {
          monthEvents.push({
            child,
            vaccine: v,
            day: d,
            fullDateStr: dateTarget,
          });
        }
      }
    });
  });

  const displayedEvents = selectedDay !== null
    ? monthEvents.filter((e) => e.day === selectedDay)
    : monthEvents;

  displayedEvents.sort((a, b) => a.day - b.day);

  return (
    <div className="pb-24 pt-3 px-4 space-y-3.5 select-none w-full max-w-full min-w-0">
      {/* 1. Child Filter Capsules Row matching Images 2 & 3 */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1.5 px-1.5 pl-2">
        {/* All Pill */}
        <button
          type="button"
          onClick={() => setSelectedChildFilter('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-black transition-all shrink-0 border-2 border-black ${
            selectedChildFilter === 'all'
              ? 'bg-[#FABE2C] text-black shadow-xs ring-2 ring-black ring-offset-1'
              : 'bg-white text-black hover:bg-stone-50'
          }`}
        >
          {isKh ? 'ទាំងអស់' : 'All'}
        </button>

        {/* Children Pills (Oliver, Luna, Milo) */}
        {childrenList.map((kid) => {
          const isSelected = selectedChildFilter === kid.id;
          const isGirl = kid.gender === 'female';
          return (
            <button
              key={kid.id}
              type="button"
              onClick={() => setSelectedChildFilter(kid.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-black transition-all shrink-0 border-2 border-black ${
                isSelected
                  ? 'bg-[#FABE2C] text-black shadow-xs ring-2 ring-black ring-offset-1'
                  : 'bg-white text-black hover:bg-stone-50'
              }`}
            >
              <div className="w-5 h-5 rounded-full border border-black overflow-hidden bg-white shrink-0 flex items-center justify-center">
                <KidAvatarFace
                  variant={isGirl ? 'girl' : 'boy'}
                  className="w-5 h-5"
                  bg="transparent"
                />
              </div>
              <span>{getChildName(kid, language)}</span>
            </button>
          );
        })}

        {/* Far Right: Mode Toggle Button (Calendar <-> List) matching Images 2 & 3 */}
        <div className="ml-auto pl-1 shrink-0">
          {viewMode === 'list' ? (
            <button
              type="button"
              onClick={() => setViewMode('calendar')}
              className="w-9 h-9 rounded-full border-2 border-black bg-white hover:bg-stone-50 flex items-center justify-center text-black shadow-xs active:scale-95 transition-all"
              title={isKh ? 'មើលប្រតិទិន' : 'Calendar View'}
              aria-label="Switch to Calendar View"
            >
              <CalendarIcon className="w-4 h-4 stroke-[2.5]" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className="w-9 h-9 rounded-full border-2 border-black bg-white hover:bg-stone-50 flex items-center justify-center text-black shadow-xs active:scale-95 transition-all"
              title={isKh ? 'មើលបញ្ជី' : 'List View'}
              aria-label="Switch to List View"
            >
              <ListFilter className="w-4 h-4 stroke-[2.5]" />
            </button>
          )}
        </div>
      </div>

      {/* VIEW MODE 1: LIST VIEW - Reminders (Upcoming vaccinations due within 1 week) */}
      {viewMode === 'list' && (
        <div className="space-y-3">
          {/* List Title Header */}
          <div className="flex items-center justify-between px-1 pt-1">
            <h3 className="text-sm font-black text-black">
              {isKh ? 'វ៉ាក់សាំងត្រូវចាក់ក្នុងរយៈពេល ១ សប្តាហ៍' : 'Upcoming Vaccinations (Due within 1 week)'}
            </h3>
            <span className="text-xs font-semibold text-stone-400">
              {upcomingItems.length} {isKh ? 'មុខ' : 'items'}
            </span>
          </div>

          {/* List Items */}
          {upcomingItems.length === 0 ? (
            <div className="bg-white border-2 border-black rounded-3xl p-6 text-center text-stone-500">
              <p className="text-xs font-bold">
                {isKh ? 'មិនមានថ្នាំបង្ការដែលត្រូវចាក់ក្នុងរយៈពេល ១ សប្តាហ៍នេះទេ' : 'No upcoming vaccinations due within 1 week.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3 w-full">
              {upcomingItems.map((item, idx) => {
                return (
                  <div key={`${item.child.id}-${item.vaccine.id}-${idx}`} className="w-full">
                    {/* Card Container */}
                    <div className="w-full bg-white border-2 border-black rounded-2xl p-3 shadow-xs flex items-center justify-between gap-3 hover:translate-x-0.5 transition-transform">
                      {/* Left Circle Icon */}
                      <div className="w-10 h-10 rounded-full bg-[#20B26C] text-white flex items-center justify-center shrink-0 border border-black/20">
                        <Syringe className="w-5 h-5 stroke-[2.5]" />
                      </div>

                      {/* Middle Details */}
                      <div className="min-w-0 flex-1">
                        <h4 className="text-xs font-black text-black leading-tight truncate">
                          {isKh ? item.vaccine.nameKh : item.vaccine.nameEn}
                        </h4>
                        <p className="text-[10px] font-medium text-stone-500 mt-0.5 truncate">
                          {getChildName(item.child, language)} • {item.vaccine.isCompleted ? (isKh ? 'ចាក់រួច' : 'Completed') : (item.daysOverdue ? (isKh ? 'ហួសកាលកំណត់' : 'Overdue') : (isKh ? 'ជិតដល់ពេល' : 'Due Soon'))} (
                          {item.vaccine.completedDate
                            ? formatDate(item.vaccine.completedDate, language)
                            : item.vaccine.dueDate
                            ? formatDate(item.vaccine.dueDate, language)
                            : 'N/A'}
                          )
                        </p>
                      </div>

                      {/* Right Indicator / Action */}
                      {item.vaccine.isCompleted ? (
                        <div className="flex items-center gap-2 shrink-0">
                          <div className="w-7 h-7 rounded-full border-2 border-[#20B26C] flex items-center justify-center text-[#20B26C] shrink-0">
                            <CircleCheck className="w-4 h-4 stroke-[2.5]" />
                          </div>
                          <button
                            type="button"
                            onClick={() => onCheckVaccine(item.child, item.vaccine)}
                            className="w-7 h-7 rounded-xl border border-black bg-[#FAF7EE] hover:bg-stone-100 flex items-center justify-center text-black shadow-2xs active:translate-y-0.5 transition-all shrink-0 cursor-pointer"
                            title={isKh ? 'កែប្រែទិន្នន័យ' : 'Edit record'}
                            aria-label={isKh ? 'កែប្រែទិន្នន័យ' : 'Edit record'}
                          >
                            <PenLine className="w-3.5 h-3.5 stroke-[2.5]" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onCheckVaccine(item.child, item.vaccine)}
                          className="px-2.5 py-1 text-[11px] font-black text-white bg-[#20B26C] hover:bg-[#1A9A5D] rounded-xl border border-black shadow-xs active:translate-y-0.5 transition-all shrink-0 cursor-pointer"
                        >
                          {isKh ? 'កត់ត្រា' : 'Record'}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* VIEW MODE 2: CALENDAR VIEW (matching Image 3) */}
      {viewMode === 'calendar' && (
        <div className="space-y-4">
          {/* Calendar Card in neo-brutalist cartoon look matching Image 3 */}
          <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm">
            {/* Month Header: "2026 October" and < > circular buttons */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-base font-black text-black tracking-tight">
                {currentYear} {isKh ? monthNamesKh[currentMonth] : monthNamesEn[currentMonth]}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrevMonth}
                  className="w-8 h-8 rounded-full border-2 border-black bg-white hover:bg-stone-50 text-black flex items-center justify-center transition-colors active:translate-y-0.5 shadow-xs"
                  aria-label="Previous Month"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
                </button>
                <button
                  type="button"
                  onClick={handleNextMonth}
                  className="w-8 h-8 rounded-full border-2 border-black bg-white hover:bg-stone-50 text-black flex items-center justify-center transition-colors active:translate-y-0.5 shadow-xs"
                  aria-label="Next Month"
                >
                  <ChevronRight className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>
            </div>

            {/* Days of Week (SUN MON TUE WED THU FRI SAT) matching Image 3 */}
            <div className="grid grid-cols-7 text-center mb-2">
              {(isKh ? daysOfWeekKh : daysOfWeekEn).map((d, idx) => (
                <span
                  key={idx}
                  className="text-[10px] font-extrabold text-stone-400 py-1 truncate"
                >
                  {d}
                </span>
              ))}
            </div>

            {/* Grid cells matching Image 3 */}
            <div className="grid grid-cols-7 gap-1 sm:gap-1.5">
              {Array.from({ length: firstDayOfMonth }).map((_, i) => (
                <div key={`empty-${i}`} className="h-10" />
              ))}

              {Array.from({ length: daysInMonth }).map((_, i) => {
                const dayNum = i + 1;
                const dayEvents = monthEvents.filter((e) => e.day === dayNum);
                const isSelected = selectedDay === dayNum;
                const isToday = isCurrentMonth && today.getDate() === dayNum;

                // Unique children with scheduled items on this day
                const dayKidsMap = new Map<string, Child>();
                dayEvents.forEach((e) => {
                  if (!dayKidsMap.has(e.child.id)) {
                    dayKidsMap.set(e.child.id, e.child);
                  }
                });
                const dayKids = Array.from(dayKidsMap.values());

                return (
                  <button
                    key={`day-${dayNum}`}
                    type="button"
                    onClick={() => setSelectedDay(selectedDay === dayNum ? null : dayNum)}
                    className={`h-10 rounded-2xl flex flex-col items-center justify-center relative transition-all border ${
                      isSelected
                        ? 'bg-black text-white font-black border-2 border-black shadow-xs'
                        : isToday
                        ? 'bg-[#FEF3D6] hover:bg-[#FDECC0] text-black font-black border-2 border-[#FABE2C] shadow-2xs'
                        : 'bg-white hover:bg-stone-50 text-black font-semibold border-stone-200 shadow-2xs'
                    }`}
                    aria-current={isToday ? 'date' : undefined}
                  >
                    <span className="text-xs leading-none">{dayNum}</span>

                    {/* Dots for each child scheduled on this day with their chosen color */}
                    {dayKids.length > 0 && (
                      <div className="flex items-center justify-center gap-1 mt-1 max-w-full px-0.5">
                        {dayKids.map((kid) => (
                          <span
                            key={kid.id}
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              isSelected ? 'ring-1 ring-white' : ''
                            }`}
                            style={{ backgroundColor: kid.colorTheme || '#EE6748' }}
                          />
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Events List below Calendar matching Image 3 "Events on Day 3" */}
          <div className="space-y-2">
            <h4 className="text-xs font-black text-black px-1">
              {selectedDay !== null
                ? `${isKh ? 'ព្រឹត្តិការណ៍នៅថ្ងៃទី' : 'Events on Day'} ${selectedDay}`
                : `${isKh ? 'ព្រឹត្តិការណ៍ទាំងអស់' : 'All Events in'} ${isKh ? monthNamesKh[currentMonth] : monthNamesEn[currentMonth]}`}
            </h4>

            {displayedEvents.length === 0 ? (
              <div className="bg-white border-2 border-black rounded-2xl p-5 text-center text-stone-500">
                <p className="text-xs font-bold">
                  {isKh ? 'គ្មានព្រឹត្តិការណ៍សម្រាប់ថ្ងៃនេះទេ' : 'No events scheduled for this day.'}
                </p>
              </div>
            ) : (
              displayedEvents.map((ev, idx) => (
                <div
                  key={`${ev.child.id}-${ev.vaccine.id}-${idx}`}
                  className="bg-white border-2 border-black rounded-2xl p-3 shadow-xs flex items-center justify-between gap-3 hover:translate-x-0.5 transition-transform"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-full border-2 border-black overflow-hidden bg-[#FABE2C] flex items-center justify-center shrink-0">
                      <KidAvatarFace
                        variant={ev.child.gender === 'female' ? 'girl' : 'boy'}
                        className="w-8 h-8"
                        bg="transparent"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-black text-black truncate">{getChildName(ev.child, language)}</span>
                        <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full border border-black bg-[#FAF7EE]">
                          {ev.vaccine.category}
                        </span>
                      </div>
                      <p className="text-xs font-extrabold text-stone-800 leading-tight truncate mt-0.5">
                        {isKh ? ev.vaccine.nameKh : ev.vaccine.nameEn}
                      </p>
                      <p className="text-[10px] text-stone-500 font-medium mt-0.5">
                        {formatDate(ev.fullDateStr, language)}
                      </p>
                    </div>
                  </div>

                  {!ev.vaccine.isCompleted ? (
                    <button
                      type="button"
                      onClick={() => onCheckVaccine(ev.child, ev.vaccine)}
                      className="px-3 py-1.5 text-xs font-black text-white bg-[#20B26C] hover:bg-[#1A9A5D] rounded-xl border border-black shadow-xs active:translate-y-0.5 transition-all shrink-0"
                    >
                      {isKh ? 'កត់ត្រា' : 'Record'}
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 shrink-0">
                      <div className="w-7 h-7 rounded-full border-2 border-[#20B26C] flex items-center justify-center text-[#20B26C] shrink-0">
                        <CircleCheck className="w-4 h-4 stroke-[2.5]" />
                      </div>
                      <button
                        type="button"
                        onClick={() => onCheckVaccine(ev.child, ev.vaccine)}
                        className="w-7 h-7 rounded-xl border border-black bg-[#FAF7EE] hover:bg-stone-100 flex items-center justify-center text-black shadow-2xs active:translate-y-0.5 transition-all shrink-0 cursor-pointer"
                        title={isKh ? 'កែប្រែទិន្នន័យ' : 'Edit record'}
                        aria-label={isKh ? 'កែប្រែទិន្នន័យ' : 'Edit record'}
                      >
                        <PenLine className="w-3.5 h-3.5 stroke-[2.5]" />
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};
