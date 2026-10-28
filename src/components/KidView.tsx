import React, { useState, useRef, useEffect } from 'react';
import {
  SquarePen,
  CircleCheck,
  Calendar,
  Building2,
  ShieldCheck,
  Plus,
  FileText,
  TriangleAlert,
  Trash2,
  BookOpen,
} from 'lucide-react';
import { EditVaccineDueDateModal } from './EditVaccineDueDateModal';
import { ResponsiveContainer, AreaChart, Area, Line, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { Child, GrowthRecord, Language, VaccineCategoryType, VaccineDose, getChildName } from '../types';
import { saveErrorMessage } from '../lib/errors';
import { translations } from '../data/translations';
import { calculateAge, formatDate } from '../data/cambodiaVaccineSchedule';
import { WHO_GROWTH_STANDARDS } from '../data/growthStandards';
import { KidMascot, KidAvatarFace, MascotAction } from './KidMascot';

interface KidViewProps {
  child: Child;
  allChildren: Child[];
  onSelectChild: (id: string) => void;
  onEditKidProfile: (child: Child) => void;
  onEditKidDetail: (child: Child) => void;
  onCheckVaccine: (child: Child, vaccine: VaccineDose) => void;
  onOpenPhysicalCard: (child: Child) => void;
  onAddGrowthRecord: (child: Child) => void;
  onAddVaccine: (child: Child) => void;
  onUpdateVaccineDueDate: (child: Child, vaccine: VaccineDose, dueDate: string) => Promise<void>;
  onDeleteGrowthRecord: (child: Child, record: GrowthRecord) => Promise<void>;
  onDeleteCustomVaccine: (child: Child, vaccine: VaccineDose) => Promise<void>;
  language: Language;
}

export const KidView: React.FC<KidViewProps> = ({
  child,
  allChildren,
  onSelectChild,
  onEditKidProfile,
  onEditKidDetail,
  onCheckVaccine,
  onOpenPhysicalCard,
  onAddGrowthRecord,
  onAddVaccine,
  onUpdateVaccineDueDate,
  onDeleteGrowthRecord,
  onDeleteCustomVaccine,
  language,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  // Section tabs: 'health' (Screen 3) | 'vaccination' (Screen 2) | 'detail'
  const [activeSection, setActiveSection] = useState<'health' | 'vaccination' | 'detail'>('health');

  // Vaccine filter tab matching Screen 2: 'all' | 'upcoming' | 'complete'
  const [vaccineFilter, setVaccineFilter] = useState<'all' | 'upcoming' | 'complete'>('all');

  // Growth chart metric toggle: weight vs height
  const [growthMetric, setGrowthMetric] = useState<'weight' | 'height'>('weight');

  // ----- New state for editing vaccine due date -----
  const [editingVaccine, setEditingVaccine] = useState<VaccineDose | null>(null);


  const age = calculateAge(child.birthDate);

  // Group child's vaccines into categories
  const categories: { type: VaccineCategoryType; label: string; desc: string }[] = [
    { type: 'BCG', label: t.catBCG || 'BCG', desc: 'Tuberculosis' },
    { type: 'OPV', label: t.catOPV || 'OPV', desc: 'Oral Polio Vaccine' },
    { type: 'HIB', label: t.catHIB || 'HIB', desc: 'Pentavalent (DTP-HepB-Hib)' },
    { type: 'PCV', label: t.catPCV || 'PCV', desc: 'Pneumococcal Conjugate' },
    { type: 'OTHER', label: t.catOTHER || 'OTHER', desc: 'MR, JE, IPV, HepB' },
  ];

  // Stats calculation
  const sortedAllKids = [...allChildren].sort(
    (a, b) => new Date(a.birthDate).getTime() - new Date(b.birthDate).getTime()
  );
  const childRank = sortedAllKids.findIndex((k) => k.id === child.id) + 1;

  const safeVaccines = child.vaccines || [];
  const safeGrowthRecords = [...(child.growthRecords || [])].sort((a, b) => a.date.localeCompare(b.date));
  const notRecorded = isKh ? 'មិនទាន់កត់ត្រា' : 'Not recorded';

  const completedVaccines = safeVaccines.filter((v) => v.isCompleted);
  const totalVaccines = safeVaccines.length;
  const completionPercent = totalVaccines > 0 ? Math.round((completedVaccines.length / totalVaccines) * 100) : 0;
  const healthScore = Math.min(100, Math.max(60, 70 + Math.round(completionPercent * 0.3)));

  // Latest growth values
  const latestGrowth = safeGrowthRecords[safeGrowthRecords.length - 1];
  const currentWeight = latestGrowth ? `${latestGrowth.weightKg} kg` : '— kg';
  const currentHeight = latestGrowth ? `${latestGrowth.heightCm} cm` : '— cm';

  // Mascot interactive state & idle animation loop (matching Home tab)
  const [mascotAction, setMascotAction] = useState<MascotAction>('idle');
  const [mascotBubble, setMascotBubble] = useState<string | null>(null);
  const actionTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMascotClick = () => {
    if (actionTimeoutRef.current) clearTimeout(actionTimeoutRef.current);
    setMascotAction('hello');
    setMascotBubble(isKh ? 'សួស្តី! 👋' : 'Hello! 👋');
    actionTimeoutRef.current = setTimeout(() => {
      setMascotAction('idle');
      setMascotBubble(null);
    }, 2500);
  };

  useEffect(() => {
    const idleActions: MascotAction[] = ['sparkling-eyes', 'scared-shot', 'heart-hands'];
    const interval = setInterval(() => {
      setMascotAction((current) => {
        if (current !== 'idle') return current;
        const chosen = idleActions[Math.floor(Math.random() * idleActions.length)];
        if (actionTimeoutRef.current) clearTimeout(actionTimeoutRef.current);
        actionTimeoutRef.current = setTimeout(() => {
          setMascotAction('idle');
          setMascotBubble(null);
        }, 2500);
        return chosen;
      });
    }, 8500);

    return () => {
      clearInterval(interval);
      if (actionTimeoutRef.current) clearTimeout(actionTimeoutRef.current);
    };
  }, []);

  // Chart data: WHO reference ages plus the age of every measurement, so no record is left off the curve
  const roundAge = (months: number) => Math.round(months * 10) / 10;
  const chartAges = Array.from(
    new Set([...WHO_GROWTH_STANDARDS.map((w) => w.ageMonths), ...safeGrowthRecords.map((r) => roundAge(r.ageMonths))])
  ).sort((a, b) => a - b);
  const chartData = chartAges.map((ageMonths) => {
    const who = WHO_GROWTH_STANDARDS.find((w) => w.ageMonths === ageMonths);
    const kidRecord = [...safeGrowthRecords].reverse().find((r) => roundAge(r.ageMonths) === ageMonths);
    return {
      ageMonths,
      ageLabel: `${ageMonths}m`,
      standardMedian: who ? (growthMetric === 'weight' ? who.weightP50 : who.heightP50) : undefined,
      childActual: kidRecord ? (growthMetric === 'weight' ? kidRecord.weightKg : kidRecord.heightCm) : undefined,
    };
  });

  const handleDeleteGrowth = async (record: GrowthRecord) => {
    const message = isKh
      ? `លុបរង្វាស់ថ្ងៃទី ${formatDate(record.date, language)} មែនទេ?`
      : `Delete the measurement from ${formatDate(record.date, language)}?`;
    if (!window.confirm(message)) return;
    try {
      await onDeleteGrowthRecord(child, record);
    } catch (err) {
      console.error('Failed to delete growth record:', err);
      window.alert(saveErrorMessage(err, isKh));
    }
  };

  const handleDeleteVaccine = async (vaccine: VaccineDose) => {
    const name = isKh ? vaccine.nameKh : vaccine.nameEn;
    if (!window.confirm(isKh ? `លុបវ៉ាក់សាំង "${name}" មែនទេ?` : `Delete the custom vaccine "${name}"?`)) return;
    try {
      await onDeleteCustomVaccine(child, vaccine);
    } catch (err) {
      console.error('Failed to delete custom vaccine:', err);
      window.alert(saveErrorMessage(err, isKh));
    }
  };

  // Filtered vaccines for vaccine tab
  const filteredVaccines = safeVaccines.filter((v) => {
    if (vaccineFilter === 'complete') return v.isCompleted;
    if (vaccineFilter === 'upcoming') return !v.isCompleted;
    return true; // 'all'
  });

  return (
    <div className="pb-24 pt-3 px-4 space-y-4 w-full max-w-full min-w-0">
      {/* 1. Horizontal Child Switcher Bar matching Images 2, 3, 5 */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1.5 px-1.5 pl-2">
        {allChildren.map((k) => {
          const isSelected = k.id === child.id;
          const isGirl = k.gender === 'female';
          return (
            <button
              key={k.id}
              onClick={() => onSelectChild(k.id)}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-black transition-all shrink-0 border-2 border-black ${
                isSelected
                  ? 'bg-[#FABE2C] text-black shadow-xs ring-2 ring-black ring-offset-1'
                  : 'bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              <div className="w-5 h-5 rounded-full border border-black overflow-hidden bg-white shrink-0 flex items-center justify-center">
                <KidAvatarFace
                  variant={isGirl ? 'girl' : 'boy'}
                  className="w-5 h-5"
                  bg="transparent"
                />
              </div>
              <span>{getChildName(k, language)}</span>
            </button>
          );
        })}
      </div>

      {/* 2. Top Profile Summary Card */}
      <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="relative shrink-0">
            <div className="w-14 h-14 rounded-full border-2 border-black overflow-hidden bg-[#FABE2C] flex items-center justify-center">
              {child.photoUrl ? (
                <img
                  src={child.photoUrl}
                  alt={getChildName(child, language)}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <KidAvatarFace
                  variant={child.gender === 'female' ? 'girl' : 'boy'}
                  className="w-12 h-12"
                  bg="transparent"
                />
              )}
            </div>
            <span
              className="absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-black shadow-2xs"
              style={{ backgroundColor: child.colorTheme || '#36B37E' }}
            />
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-black text-black leading-tight truncate">
              {getChildName(child, language)}
            </h2>
            <p className="text-xs text-stone-500 font-bold mt-0.5 truncate">
              {child.gender === 'female' ? (isKh ? 'កុមារី' : 'Girl') : (isKh ? 'កុមារា' : 'Boy')} • {isKh ? age.labelKh : age.labelEn}
            </p>
          </div>
        </div>

        <button
          id="btn-edit-kid-profile"
          type="button"
          onClick={() => onEditKidProfile(child)}
          className="text-xs font-black text-black bg-[#FAF7EE] hover:bg-stone-100 border-2 border-black px-3 py-1.5 rounded-full inline-flex items-center gap-1 shadow-xs active:translate-y-0.5 transition-all shrink-0"
        >
          <SquarePen className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>{t.editProfile || 'Edit'}</span>
        </button>
      </div>

      {/* 3. Section Selector Segmented Tabs */}
      <div className="grid grid-cols-3 gap-2 p-1 -m-1 mb-2.5">
        <button
          type="button"
          onClick={() => setActiveSection('health')}
          className={`min-h-[44px] py-1.5 px-1 flex items-center justify-center text-center rounded-2xl border-2 border-black font-black text-[10.5px] sm:text-xs leading-tight transition-all active:translate-y-0.5 shadow-xs ${
            activeSection === 'health'
              ? 'bg-[#FABE2C] text-black ring-2 ring-black ring-offset-1'
              : 'bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          <span>{isKh ? 'សុខភាព & លូតលាស់' : 'Health & Growth'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('vaccination')}
          className={`min-h-[44px] py-1.5 px-1 flex items-center justify-center text-center rounded-2xl border-2 border-black font-black text-[10.5px] sm:text-xs leading-tight transition-all active:translate-y-0.5 shadow-xs ${
            activeSection === 'vaccination'
              ? 'bg-[#FABE2C] text-black ring-2 ring-black ring-offset-1'
              : 'bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          <span>{isKh ? 'កាលវិភាគវ៉ាក់សាំង' : 'Vaccine Schedule'}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('detail')}
          className={`min-h-[44px] py-1.5 px-1 flex items-center justify-center text-center rounded-2xl border-2 border-black font-black text-[10.5px] sm:text-xs leading-tight transition-all active:translate-y-0.5 shadow-xs ${
            activeSection === 'detail'
              ? 'bg-[#FABE2C] text-black ring-2 ring-black ring-offset-1'
              : 'bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          <span>{isKh ? 'ព័ត៌មានលម្អិត' : 'Kid Details'}</span>
        </button>
      </div>

      {/* SECTION 1: HEALTH & GROWTH (Screen 3 style) */}
      {activeSection === 'health' && (
        <div className="space-y-4 pt-1.5">
          {/* Vaccines Hero Card with Circular Gauge (replacing Health Score) */}
          <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm relative">
            <div className="mb-3">
              <h3 className="text-base font-black text-black">
                {isKh ? 'វ៉ាក់សាំង' : 'Vaccines'}
              </h3>
            </div>

            <div className="flex items-center justify-between">
              {/* Left: Circular Vaccine Completion Donut Gauge */}
              <div className="flex flex-col items-center">
                <div className="relative w-28 h-28 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    {/* Background track */}
                    <path
                      className="text-stone-100"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    {/* Colored progress stroke */}
                    <path
                      stroke="#36B37E"
                      strokeWidth="3.8"
                      strokeDasharray={`${completionPercent}, 100`}
                      strokeLinecap="round"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-2xl font-black text-black leading-none">
                      {completionPercent}%
                    </span>
                    <span className="text-[11px] font-black text-[#1E7B53] mt-0.5">
                      {completedVaccines.length}/{totalVaccines} {isKh ? 'បានចាក់' : 'done'}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveSection('vaccination')}
                  className="mt-2 flex items-center gap-1 text-[11px] font-bold text-[#1E7B53] hover:underline cursor-pointer"
                >
                  <ShieldCheck className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{isKh ? 'មើលកាលវិភាគ' : 'View Schedule'} →</span>
                </button>
              </div>

              {/* Right: Kid Mascot Illustration with Interaction */}
              <div className="w-32 flex justify-center relative">
                {mascotBubble && (
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-black px-2.5 py-1 rounded-full border-2 border-black shadow-md whitespace-nowrap animate-bounce z-20">
                    {mascotBubble}
                    <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 bg-white border-b-2 border-r-2 border-black rotate-45" />
                  </div>
                )}
                <KidMascot
                  variant={child.gender === 'female' ? 'girl' : 'boy'}
                  number={childRank}
                  action={mascotAction}
                  onClick={handleMascotClick}
                  className="w-28 h-36 drop-shadow-xs hover:scale-105 active:scale-95 transition-transform cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* Growth & Weight Chart Card matching Screen 3 bottom section */}
          <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-2xl font-black text-black leading-none">
                  {growthMetric === 'weight' ? currentWeight : currentHeight}
                </h4>
                <p className="text-xs text-stone-500 font-bold mt-1">
                  {growthMetric === 'weight' ? (isKh ? 'ទម្ងន់បច្ចុប្បន្ន' : 'Current weight') : (isKh ? 'កម្ពស់បច្ចុប្បន្ន' : 'Current height')}
                </p>
              </div>

              {/* Metric Toggle Dropdown/Pills */}
              <div className="flex items-center gap-2">
                <div className="inline-flex bg-[#FAF7EE] border-2 border-black rounded-xl p-0.5">
                  <button
                    type="button"
                    onClick={() => setGrowthMetric('weight')}
                    className={`px-2.5 py-1 text-xs font-black rounded-lg transition-colors ${
                      growthMetric === 'weight' ? 'bg-[#FABE2C] text-black' : 'text-stone-600 hover:text-black'
                    }`}
                  >
                    kg
                  </button>
                  <button
                    type="button"
                    onClick={() => setGrowthMetric('height')}
                    className={`px-2.5 py-1 text-xs font-black rounded-lg transition-colors ${
                      growthMetric === 'height' ? 'bg-[#FABE2C] text-black' : 'text-stone-600 hover:text-black'
                    }`}
                  >
                    cm
                  </button>
                </div>

                <button
                  id="btn-add-growth-record"
                  type="button"
                  onClick={() => onAddGrowthRecord(child)}
                  className="bg-[#36B37E] hover:bg-[#2FA270] text-white border-2 border-black px-2.5 py-1.5 rounded-xl font-black text-xs flex items-center gap-1 shadow-xs active:translate-y-0.5"
                >
                  <Plus className="w-3.5 h-3.5 stroke-[3]" />
                  <span>{isKh ? 'កត់ត្រា' : 'Add'}</span>
                </button>
              </div>
            </div>

            {/* Smooth Recharts Area / Curve matching Screen 3 */}
            <div className="w-full h-44 bg-[#FAF7EE] border-2 border-black rounded-2xl p-2 overflow-hidden">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                  <defs>
                    <linearGradient id="growthGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#FABE2C" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#FABE2C" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                  <XAxis dataKey="ageLabel" tick={{ fontSize: 9, fontWeight: 700 }} stroke="#A3A3A3" />
                  <YAxis tick={{ fontSize: 9, fontWeight: 700 }} stroke="#A3A3A3" />
                  <Tooltip
                    labelFormatter={(val) => {
                      const num = String(val).replace(/m$/, '');
                      return isKh ? `${num} ខែ` : `${num} months`;
                    }}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '2px solid #a8a29e',
                      borderRadius: '12px',
                      fontSize: '11px',
                      fontWeight: 'bold',
                    }}
                  />
                  {/* WHO Median Guide */}
                  <Line
                    type="monotone"
                    dataKey="standardMedian"
                    stroke="#A3A3A3"
                    strokeDasharray="4 4"
                    dot={false}
                    strokeWidth={1.5}
                    connectNulls
                    name="WHO Median"
                  />
                  {/* Child's Measurement Curve */}
                  <Area
                    type="monotone"
                    dataKey="childActual"
                    stroke="#FABE2C"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#growthGradient)"
                    dot={{ r: 4, fill: '#18181B', stroke: '#FABE2C', strokeWidth: 2 }}
                    activeDot={{ r: 6 }}
                    connectNulls
                    name={child.name}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Growth Records Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b-2 border-black text-stone-500">
                    <th className="py-1.5 font-black">{isKh ? 'អាយុ' : 'Age'}</th>
                    <th className="py-1.5 font-black">{isKh ? 'ទម្ងន់' : 'Weight'}</th>
                    <th className="py-1.5 font-black">{isKh ? 'កម្ពស់' : 'Height'}</th>
                    <th className="py-1.5 font-black">{isKh ? 'កាលបរិច្ឆេទ' : 'Date'}</th>
                    <th className="py-1.5 font-black sr-only">{isKh ? 'លុប' : 'Delete'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {safeGrowthRecords.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-3 text-center text-stone-500 font-bold">
                        {isKh ? 'មិនទាន់មានរង្វាស់នៅឡើយទេ' : 'No measurements recorded yet.'}
                      </td>
                    </tr>
                  )}
                  {safeGrowthRecords.map((rec) => (
                    <tr key={rec.id} className="text-black font-bold">
                      <td className="py-1.5">{rec.ageMonths} {isKh ? 'ខែ' : 'months'}</td>
                      <td className="py-1.5 text-black">{rec.weightKg} kg</td>
                      <td className="py-1.5 text-black">{rec.heightCm} cm</td>
                      <td className="py-1.5 text-stone-500 font-medium">{formatDate(rec.date, language)}</td>
                      <td className="py-1.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDeleteGrowth(rec)}
                          className="p-1 rounded-full text-stone-400 hover:text-[#EE6748] hover:bg-[#FDF0ED] transition-colors cursor-pointer"
                          title={isKh ? 'លុបរង្វាស់' : 'Delete measurement'}
                          aria-label={isKh ? 'លុបរង្វាស់' : 'Delete measurement'}
                        >
                          <Trash2 className="w-3.5 h-3.5 stroke-[2.5]" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: VACCINE SCHEDULE (Screen 2 style) */}
      {activeSection === 'vaccination' && (
        <div className="space-y-3">
          {/* Top Filter Tabs matching Screen 2: "All", "Upcoming", "Complete" (Due tab removed) */}
          <div className="flex items-center justify-between border-b-2 border-black pb-2 px-1">
            <div className="flex items-center gap-4 text-xs font-black">
              <button
                type="button"
                onClick={() => setVaccineFilter('all')}
                className={`transition-colors ${vaccineFilter === 'all' ? 'text-black border-b-2 border-black pb-1' : 'text-stone-400'}`}
              >
                {isKh ? 'ទាំងអស់' : 'All'}
              </button>
              <button
                type="button"
                onClick={() => setVaccineFilter('upcoming')}
                className={`transition-colors ${vaccineFilter === 'upcoming' ? 'text-black border-b-2 border-black pb-1' : 'text-stone-400'}`}
              >
                {isKh ? 'ខាងមុខ' : 'Upcoming'}
              </button>
              <button
                type="button"
                onClick={() => setVaccineFilter('complete')}
                className={`transition-colors ${vaccineFilter === 'complete' ? 'text-black border-b-2 border-black pb-1' : 'text-stone-400'}`}
              >
                {isKh ? 'បានចាក់រួច' : 'Complete'}
              </button>
            </div>

            <button
              id="btn-open-physical-booklet"
              type="button"
              onClick={() => onOpenPhysicalCard(child)}
              className="text-[11px] font-black text-black bg-white hover:bg-stone-50 border-2 border-black px-2.5 py-1 rounded-xl shadow-xs active:translate-y-0.5 flex items-center gap-1"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{isKh ? 'សៀវភៅលឿង' : 'MOH Book'}</span>
            </button>
          </div>

          {/* Timeline style list matching Screen 2 */}
          <div className="space-y-2.5 pt-1">
            {filteredVaccines.length === 0 ? (
              <div className="bg-white border-2 border-black rounded-2xl p-6 text-center">
                <p className="text-xs font-black text-black">
                  {isKh ? 'គ្មានវ៉ាក់សាំងក្នុងផ្នែកនេះទេ' : 'No vaccines in this filter.'}
                </p>
              </div>
            ) : (
              filteredVaccines.map((vac) => {
                return (
                  <div
                    key={vac.id}
                    className="bg-white border-2 border-black rounded-2xl p-3 shadow-xs flex items-center justify-between gap-3 hover:translate-x-0.5 transition-transform"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Circle category icon matching Screen 2 */}
                      <div
                        className={`w-10 h-10 rounded-full border-2 border-black flex items-center justify-center text-white shrink-0 ${
                          vac.isCompleted ? 'bg-[#36B37E]' : 'bg-[#4AAEE8]'
                        }`}
                      >
                        {vac.isCompleted ? (
                          <CircleCheck className="w-5 h-5 stroke-[2.5]" />
                        ) : (
                          <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-black text-black truncate font-bold">
                            {isKh ? vac.nameKh : vac.nameEn}
                          </h4>
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded-full border border-black bg-[#FAF7EE] text-black shrink-0">
                            {vac.category}
                          </span>
                        </div>

                        <p className="text-[11px] text-stone-500 font-bold mt-0.5">
                          {isKh ? vac.recommendedAgeLabelKh : vac.recommendedAgeLabelEn}
                        </p>

                      <div className="flex items-center gap-2 mt-0.5 text-[10px] text-stone-500 font-medium">
                        <Calendar className="w-3 h-3 text-stone-400 shrink-0" />
                        <span>
                          {vac.isCompleted ? (isKh ? 'បានចាក់៖ ' : 'Administered: ') : (isKh ? 'កាលបរិច្ឆេទ៖ ' : 'Due: ')}
                          <strong className="text-black">
                            {formatDate(vac.completedDate || vac.dueDate, language)}
                          </strong>
                        </span>
                        {/* Edit due date button (only pending doses have a due date to move) */}
                        {!vac.isCompleted && (
                          <button
                            type="button"
                            onClick={() => setEditingVaccine(vac)}
                            className="p-1 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-50"
                            title={isKh ? 'កែកាលបរិច្ឆេទកំណត់' : 'Change due date'}
                            aria-label={isKh ? 'កែកាលបរិច្ឆេទកំណត់' : 'Change due date'}
                          >
                            <SquarePen className="w-4 h-4 stroke-[2.5]" />
                          </button>
                        )}
                        {vac.isCustom && (
                          <button
                            type="button"
                            onClick={() => handleDeleteVaccine(vac)}
                            className="p-1 rounded-full border border-black bg-[#FAF7EE] text-[#EE6748] hover:bg-[#FDF0ED]"
                            title={isKh ? 'លុបវ៉ាក់សាំងផ្ទាល់ខ្លួន' : 'Delete custom vaccine'}
                            aria-label={isKh ? 'លុបវ៉ាក់សាំងផ្ទាល់ខ្លួន' : 'Delete custom vaccine'}
                          >
                            <Trash2 className="w-4 h-4 stroke-[2.5]" />
                          </button>
                        )}
                      </div>

                        {vac.hospital && (
                          <p className="flex items-center gap-1 text-[10px] text-[#1E7B53] font-bold mt-0.5">
                            <Building2 className="w-3 h-3 shrink-0" />
                            <span className="truncate">{vac.hospital}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Action Button */}
                    {!vac.isCompleted ? (
                      <button
                        type="button"
                        onClick={() => onCheckVaccine(child, vac)}
                        className="px-3 py-1.5 text-xs font-black text-white bg-[#36B37E] hover:bg-[#2FA270] rounded-xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all shrink-0"
                      >
                        <span>{isKh ? 'កត់ត្រា' : 'Record'}</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="p-1 rounded-full text-[#36B37E] shrink-0">
                          <CircleCheck className="w-6 h-6 stroke-[2.5]" />
                        </div>
                        <button
                          type="button"
                          onClick={() => onCheckVaccine(child, vac)}
                          className="w-7 h-7 rounded-xl border border-black bg-[#FAF7EE] hover:bg-stone-100 flex items-center justify-center text-black shadow-2xs active:translate-y-0.5 transition-all shrink-0 cursor-pointer"
                          title={isKh ? 'កែប្រែទិន្នន័យ' : 'Edit record'}
                          aria-label={isKh ? 'កែប្រែទិន្នន័យ' : 'Edit record'}
                        >
                          <SquarePen className="w-3.5 h-3.5 stroke-[2.5]" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* "+ Add Custom Vaccine" Pill Button matching Screen 2 "+ Add Reminder" */}
          <div className="pt-2">
            <button
              id="btn-add-vaccine-custom"
              type="button"
              onClick={() => onAddVaccine(child)}
              className="w-full py-3 px-4 bg-[#36B37E] hover:bg-[#2FA270] text-white font-black text-sm rounded-full border-2 border-black shadow-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>{isKh ? 'បន្ថែមវ៉ាក់សាំងផ្ទាល់ខ្លួន' : 'Add Custom Vaccine'}</span>
            </button>
          </div>
        </div>
      )}

      {/* SECTION 3: CHILD DETAILS */}
      {activeSection === 'detail' && (
        <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between border-b-2 border-black pb-2.5">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-black stroke-[2.5]" />
              <h3 className="text-sm font-black text-black">
                {isKh ? `ព័ត៌មានលម្អិតរបស់ ${getChildName(child, language)}` : `${getChildName(child, language)}'s Details`}
              </h3>
            </div>
          </div>

          <div className="space-y-2.5 text-xs">
            {/* Birthday */}
            <div className="p-3 rounded-2xl bg-[#FAF7EE] border-2 border-black">
              <span className="font-bold text-stone-500 block text-[10px] uppercase tracking-wider mb-0.5">
                {t.birthday || 'Birthday'}
              </span>
              <p className="font-black text-black text-sm">
                {child.birthTime ? `${child.birthTime} • ` : ''}{formatDate(child.birthDate, language)}
              </p>
            </div>

            {/* Birth Location */}
            <div className="p-3 rounded-2xl bg-[#FAF7EE] border-2 border-black">
              <span className="font-bold text-stone-500 block text-[10px] uppercase tracking-wider mb-0.5">
                {t.birthLocation || 'Birth Location'}
              </span>
              <p className="font-bold text-black text-sm">
                {child.birthLocation || notRecorded}
              </p>
            </div>

            {/* Blood Type */}
            <div className="p-3 rounded-2xl bg-[#FAF7EE] border-2 border-black">
              <span className="font-bold text-stone-500 block text-[10px] uppercase tracking-wider mb-0.5">
                {t.bloodType || 'Blood Type'}
              </span>
              <p className="font-black text-black text-sm">
                {!child.bloodType || child.bloodType === 'Unknown' ? (isKh ? 'មិនស្គាល់' : 'Unknown') : child.bloodType}
              </p>
            </div>

            {/* Allergies */}
            <div className="p-3 rounded-2xl bg-[#FAF7EE] border-2 border-black">
              <span className="font-bold text-stone-500 block text-[10px] uppercase tracking-wider mb-0.5">
                {t.allergy || 'Allergies'}
              </span>
              <p className="font-bold text-black text-sm flex items-center gap-1.5">
                {child.allergies && child.allergies !== 'None recorded' ? (
                  <span className="text-black bg-[#FABE2C] border border-black px-2 py-0.5 rounded-lg inline-flex items-center gap-1">
                    <TriangleAlert className="w-3.5 h-3.5 stroke-[2.5]" />
                    {child.allergies}
                  </span>
                ) : (
                  <span className="text-stone-500 italic">
                    {isKh ? 'គ្មានប្រតិកម្មអាឡែហ្ស៊ីកត់ត្រាទុក' : 'No known allergies recorded'}
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      {editingVaccine && (
        <EditVaccineDueDateModal
          child={child}
          vaccine={editingVaccine}
          language={language}
          onClose={() => setEditingVaccine(null)}
          onSave={(dueDate) => onUpdateVaccineDueDate(child, editingVaccine, dueDate)}
        />
      )}
    </div>
  );
};
