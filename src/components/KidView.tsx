import React, { useState } from 'react';
import {
  Edit,
  CheckCircle2,
  Calendar,
  Building2,
  ShieldCheck,
  TrendingUp,
  Plus,
  FileText,
  AlertTriangle,
  Info,
  Clock,
  ChevronRight,
  BookOpen,
  ArrowUpRight,
  HeartPulse
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import { Child, Language, VaccineCategoryType, VaccineDose } from '../types';
import { translations } from '../data/translations';
import { calculateAge, formatDate } from '../data/cambodiaVaccineSchedule';
import { WHO_GROWTH_STANDARDS } from '../data/growthStandards';
import { KidMascot, KidAvatarFace } from './KidMascot';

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
  language,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  // Section tabs: 'health' (Screen 3) | 'vaccination' (Screen 2) | 'detail'
  const [activeSection, setActiveSection] = useState<'health' | 'vaccination' | 'detail'>('health');

  // Vaccine filter tab matching Screen 2: 'upcoming' | 'due' | 'complete'
  const [vaccineFilter, setVaccineFilter] = useState<'all' | 'upcoming' | 'due' | 'complete'>('all');

  // Growth chart metric toggle: weight vs height
  const [growthMetric, setGrowthMetric] = useState<'weight' | 'height'>('weight');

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

  const completedVaccines = child.vaccines.filter((v) => v.isCompleted);
  const totalVaccines = child.vaccines.length;
  const completionPercent = totalVaccines > 0 ? Math.round((completedVaccines.length / totalVaccines) * 100) : 0;
  const healthScore = Math.min(100, Math.max(60, 70 + Math.round(completionPercent * 0.3)));

  // Latest growth values
  const latestGrowth = child.growthRecords[child.growthRecords.length - 1];
  const currentWeight = latestGrowth?.weightKg || 12.5;
  const currentHeight = latestGrowth?.heightCm || 82;

  // Chart data
  const chartData = WHO_GROWTH_STANDARDS.map((who) => {
    const kidRecord = child.growthRecords.find((r) => Math.round(r.ageMonths) === who.ageMonths);
    return {
      ageMonths: who.ageMonths,
      ageLabel: `${who.ageMonths}m`,
      standardMedian: growthMetric === 'weight' ? who.weightP50 : who.heightP50,
      standardLow: growthMetric === 'weight' ? who.weightP3 : who.heightP3,
      standardHigh: growthMetric === 'weight' ? who.weightP97 : who.heightP97,
      childActual: kidRecord ? (growthMetric === 'weight' ? kidRecord.weightKg : kidRecord.heightCm) : undefined,
    };
  });

  // Filtered vaccines for vaccine tab
  const now = new Date();
  const filteredVaccines = child.vaccines.filter((v) => {
    if (vaccineFilter === 'complete') return v.isCompleted;
    if (vaccineFilter === 'due') {
      if (v.isCompleted || !v.dueDate) return false;
      const [y, m, d] = v.dueDate.split('-').map(Number);
      const dueObj = new Date(y, m - 1, d);
      return dueObj.getTime() <= now.getTime() + 7 * 24 * 60 * 60 * 1000;
    }
    if (vaccineFilter === 'upcoming') {
      if (v.isCompleted || !v.dueDate) return false;
      const [y, m, d] = v.dueDate.split('-').map(Number);
      const dueObj = new Date(y, m - 1, d);
      return dueObj.getTime() > now.getTime();
    }
    return true; // 'all'
  });

  return (
    <div className="pb-24 pt-3 px-4 space-y-4">
      {/* 1. Horizontal Child Switcher Bar matching Images 2, 3, 5 */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
        <button
          type="button"
          className="px-3 py-1.5 rounded-full text-xs font-black bg-white text-stone-700 hover:bg-stone-50 border-2 border-black shrink-0"
        >
          {isKh ? 'ទាំងអស់' : 'All'}
        </button>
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
              <span>{k.name}</span>
            </button>
          );
        })}
      </div>

      {/* 2. Top Profile Summary Card */}
      <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3.5 min-w-0">
          <div className="relative shrink-0">
            <div className="w-14 h-14 rounded-full border-2 border-black overflow-hidden bg-[#FABE2C] flex items-center justify-center">
              <KidAvatarFace
                variant={child.gender === 'female' ? 'girl' : 'boy'}
                className="w-12 h-12"
                bg="transparent"
              />
            </div>
            <span
              className="absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-black shadow-2xs"
              style={{ backgroundColor: child.colorTheme || '#36B37E' }}
            />
          </div>

          <div className="min-w-0">
            <h2 className="text-lg font-black text-black leading-tight truncate">
              {child.name}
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
          <Edit className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>{t.editProfile || 'Edit'}</span>
        </button>
      </div>

      {/* 3. Section Selector Segmented Tabs */}
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          onClick={() => setActiveSection('health')}
          className={`py-2 px-1 text-center rounded-2xl border-2 border-black font-black text-xs transition-all active:translate-y-0.5 shadow-xs ${
            activeSection === 'health'
              ? 'bg-[#FABE2C] text-black ring-2 ring-black ring-offset-1'
              : 'bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          {isKh ? 'សុខភាព & លូតលាស់' : 'Health & Growth'}
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('vaccination')}
          className={`py-2 px-1 text-center rounded-2xl border-2 border-black font-black text-xs transition-all active:translate-y-0.5 shadow-xs ${
            activeSection === 'vaccination'
              ? 'bg-[#FABE2C] text-black ring-2 ring-black ring-offset-1'
              : 'bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          {isKh ? 'កាលវិភាគវ៉ាក់សាំង' : 'Vaccine Schedule'}
        </button>

        <button
          type="button"
          onClick={() => setActiveSection('detail')}
          className={`py-2 px-1 text-center rounded-2xl border-2 border-black font-black text-xs transition-all active:translate-y-0.5 shadow-xs ${
            activeSection === 'detail'
              ? 'bg-[#FABE2C] text-black ring-2 ring-black ring-offset-1'
              : 'bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          {isKh ? 'ព័ត៌មានលម្អិត' : 'Kid Details'}
        </button>
      </div>

      {/* SECTION 1: HEALTH & GROWTH (Screen 3 style) */}
      {activeSection === 'health' && (
        <div className="space-y-4">
          {/* Health Score Hero Card matching Image 5 */}
          <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm relative">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-base font-black text-black">
                {isKh ? 'ពិន្ទុស្ថានភាពសុខភាព' : 'Health Score'}
              </h3>
              <button
                type="button"
                onClick={() => onEditKidProfile(child)}
                className="flex items-center gap-1 text-xs font-bold text-stone-600 hover:text-black transition-colors"
              >
                <Edit className="w-3.5 h-3.5" />
                <span>{isKh ? 'កែប្រែប្រវត្តិរូប' : 'Edit profile'}</span>
              </button>
            </div>

            <div className="flex items-center justify-between">
              {/* Left: Donut score gauge matching Screen 3 */}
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
                      strokeDasharray={`${healthScore}, 100`}
                      strokeLinecap="round"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-2xl font-black text-black leading-none">
                      {healthScore}
                      <span className="text-xs text-stone-400 font-bold">/100</span>
                    </span>
                    <span className="text-[11px] font-black text-[#1E7B53] mt-0.5">
                      {healthScore >= 80 ? (isKh ? 'ល្អប្រសើរ' : 'Good') : (isKh ? 'មធ្យម' : 'Fair')}
                    </span>
                  </div>
                </div>

                <div className="mt-2 flex items-center gap-1 text-[11px] font-bold text-[#1E7B53]">
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[3]" />
                  <span>{isKh ? '+ ៤ ពិន្ទុក្នុងសប្តាហ៍នេះ' : '+4 points this week'}</span>
                </div>
              </div>

              {/* Right: Kid Mascot Illustration */}
              <div className="w-32 flex justify-center">
                <KidMascot
                  variant={child.gender === 'female' ? 'girl' : 'boy'}
                  number={childRank}
                  className="w-28 h-36 drop-shadow-xs"
                />
              </div>
            </div>
          </div>

          {/* Category Cards (Vaccines & Growth - Nutrition & Vitamin removed) */}
          <div className="grid grid-cols-2 gap-3">
            {/* 1. Vaccines (Interactable - Links to Complete Vaccine Schedule) */}
            <button
              id="btn-health-vaccines-card"
              type="button"
              onClick={() => setActiveSection('vaccination')}
              className="bg-white hover:bg-[#FAF7EE] border-2 border-black rounded-2xl p-3 flex flex-col justify-between text-left shadow-xs active:translate-y-0.5 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between w-full">
                <div className="w-9 h-9 rounded-full border border-black bg-[#E8F8F0] flex items-center justify-center text-[#36B37E] group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
                </div>
                <span className="text-[10px] font-black text-stone-500 group-hover:text-black flex items-center gap-0.5 bg-[#FAF7EE] group-hover:bg-white border border-black/20 px-2 py-0.5 rounded-full transition-colors">
                  <span>{isKh ? 'មើលកាលវិភាគ' : 'View Schedule'}</span>
                  <ChevronRight className="w-3 h-3 stroke-[3] group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>

              <div className="mt-2.5">
                <span className="text-xs font-bold text-stone-600 block leading-tight">
                  {isKh ? 'វ៉ាក់សាំង' : 'Vaccines'}
                </span>
                <div className="flex items-baseline justify-between mt-0.5">
                  <span className="text-lg font-black text-black">
                    {completionPercent}%
                  </span>
                  <span className="text-[10px] font-bold text-stone-400">
                    {completedVaccines.length}/{totalVaccines} {isKh ? 'បានចាក់' : 'done'}
                  </span>
                </div>
              </div>

              <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden mt-2 border border-black/10">
                <div
                  className="bg-[#36B37E] h-full transition-all duration-300"
                  style={{ width: `${completionPercent}%` }}
                />
              </div>
            </button>

            {/* 2. Growth */}
            <div className="bg-white border-2 border-black rounded-2xl p-3 flex flex-col justify-between shadow-xs">
              <div className="flex items-center justify-between w-full">
                <div className="w-9 h-9 rounded-full border border-black bg-[#FDF0ED] flex items-center justify-center text-[#EE6748]">
                  <TrendingUp className="w-5 h-5 stroke-[2.5]" />
                </div>
                <span className="text-[10px] font-black text-[#1E7B53] bg-[#E8F8F0] border border-black/20 px-2 py-0.5 rounded-full">
                  {isKh ? 'ស្តង់ដារ' : 'Normal'}
                </span>
              </div>

              <div className="mt-2.5">
                <span className="text-xs font-bold text-stone-600 block leading-tight">
                  {isKh ? 'ការលូតលាស់' : 'Growth'}
                </span>
                <div className="flex items-baseline justify-between mt-0.5">
                  <span className="text-lg font-black text-black">
                    {currentWeight} kg
                  </span>
                  <span className="text-[10px] font-bold text-stone-400">
                    {currentHeight} cm
                  </span>
                </div>
              </div>

              <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden mt-2 border border-black/10">
                <div className="bg-[#EE6748] h-full" style={{ width: '90%' }} />
              </div>
            </div>
          </div>

          {/* Growth & Weight Chart Card matching Screen 3 bottom section */}
          <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-2xl font-black text-black leading-none">
                  {growthMetric === 'weight' ? `${currentWeight} kg` : `${currentHeight} cm`}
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
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '2px solid #18181B',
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
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {child.growthRecords.map((rec) => (
                    <tr key={rec.id} className="text-black font-bold">
                      <td className="py-1.5">{rec.ageMonths}m</td>
                      <td className="py-1.5 text-black">{rec.weightKg} kg</td>
                      <td className="py-1.5 text-black">{rec.heightCm} cm</td>
                      <td className="py-1.5 text-stone-500 font-medium">{formatDate(rec.date, language)}</td>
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
          {/* Top Filter Tabs matching Screen 2: "Upcoming", "Due", "Complete" */}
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
                onClick={() => setVaccineFilter('due')}
                className={`transition-colors ${vaccineFilter === 'due' ? 'text-black border-b-2 border-black pb-1' : 'text-stone-400'}`}
              >
                {isKh ? 'ត្រូវចាក់' : 'Due'}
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
                          <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                        ) : (
                          <ShieldCheck className="w-5 h-5 stroke-[2.5]" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-black text-black truncate">
                            {isKh ? vac.nameKh : vac.nameEn}
                          </p>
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
                        </div>

                        {vac.isCompleted && vac.hospital && (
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
                        className="px-3 py-1.5 text-xs font-black text-white bg-[#36B37E] hover:bg-[#2FA270] rounded-xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all shrink-0 flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                        <span>{isKh ? 'កត់ត្រា' : 'Record'}</span>
                      </button>
                    ) : (
                      <div className="p-1 rounded-full text-[#36B37E]">
                        <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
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
              <span>{isKh ? '+ បន្ថែមវ៉ាក់សាំងផ្ទាល់ខ្លួន' : '+ Add Custom Vaccine'}</span>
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
                {isKh ? `ព័ត៌មានលម្អិតរបស់ ${child.name}` : `${child.name}'s Details`}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onEditKidDetail(child)}
              className="text-xs font-black text-black bg-[#FABE2C] border-2 border-black px-2.5 py-1 rounded-xl shadow-xs active:translate-y-0.5"
            >
              {isKh ? 'កែប្រែ' : 'Edit'}
            </button>
          </div>

          <div className="space-y-2.5 text-xs">
            {/* Birthday */}
            <div className="p-3 rounded-2xl bg-[#FAF7EE] border-2 border-black">
              <span className="font-bold text-stone-500 block text-[10px] uppercase tracking-wider mb-0.5">
                {t.birthday || 'Birthday'}
              </span>
              <p className="font-black text-black text-sm">
                {child.birthTime || '08:30'} • {formatDate(child.birthDate, language)}
              </p>
            </div>

            {/* Birth Location */}
            <div className="p-3 rounded-2xl bg-[#FAF7EE] border-2 border-black">
              <span className="font-bold text-stone-500 block text-[10px] uppercase tracking-wider mb-0.5">
                {t.birthLocation || 'Birth Location'}
              </span>
              <p className="font-bold text-black text-sm">
                {child.birthLocation || 'Phnom Penh, Cambodia'}
              </p>
            </div>

            {/* Blood Type */}
            <div className="p-3 rounded-2xl bg-[#FAF7EE] border-2 border-black flex items-center justify-between">
              <div>
                <span className="font-bold text-stone-500 block text-[10px] uppercase tracking-wider mb-0.5">
                  {t.bloodType || 'Blood Type'}
                </span>
                <p className="font-black text-black text-sm">
                  {child.bloodType || 'O+'}
                </p>
              </div>
              <span className="px-3 py-1 bg-[#EE6748] text-white border-2 border-black rounded-xl font-black text-xs">
                {child.bloodType || 'O+'}
              </span>
            </div>

            {/* Allergies */}
            <div className="p-3 rounded-2xl bg-[#FAF7EE] border-2 border-black">
              <span className="font-bold text-stone-500 block text-[10px] uppercase tracking-wider mb-0.5">
                {t.allergy || 'Allergies'}
              </span>
              <p className="font-bold text-black text-sm flex items-center gap-1.5">
                {child.allergies && child.allergies !== 'None recorded' ? (
                  <span className="text-black bg-[#FABE2C] border border-black px-2 py-0.5 rounded-lg inline-flex items-center gap-1">
                    <AlertTriangle className="w-3.5 h-3.5 stroke-[2.5]" />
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
    </div>
  );
};
