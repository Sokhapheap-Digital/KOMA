import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Building2,
  Calendar,
  Hash,
  Syringe,
  Edit3,
  RotateCcw,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  FileText,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { Child, Language, VaccineDose, getChildName } from '../types';
import { translations } from '../data/translations';
import { CAMBODIAN_HOSPITALS } from '../data/cambodiaVaccineSchedule';
import { KidAvatarFace } from './KidMascot';
import { getVaccineInfo } from '../data/vaccineInfoData';

interface CompletionConfirmModalProps {
  child: Child;
  vaccine?: VaccineDose;
  allChildren?: Child[];
  language: Language;
  onConfirm: (
    administeredDate: string,
    hospital: string,
    lotNumber?: string,
    notes?: string,
    targetChildId?: string,
    targetVaccineId?: string,
    markIncomplete?: boolean
  ) => void;
  onClose: () => void;
}

const formatToDDMMYYYY = (isoDate?: string): string => {
  if (!isoDate) return '';
  const parts = isoDate.split('-');
  if (parts.length === 3 && parts[0].length === 4) {
    const [y, m, d] = parts;
    return `${d.padStart(2, '0')}/${m.padStart(2, '0')}/${y}`;
  }
  return isoDate;
};

export const CompletionConfirmModal: React.FC<CompletionConfirmModalProps> = ({
  child: initialChild,
  vaccine: initialVaccine,
  allChildren,
  language,
  onConfirm,
  onClose,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  // Current child selection (supports switching child when allChildren is provided)
  const [selectedChildId, setSelectedChildId] = useState(initialChild.id);
  const currentChild = allChildren?.find((c) => c.id === selectedChildId) || initialChild;

  // Vaccines available for the current child
  const availableVaccines = currentChild.vaccines || [];
  const defaultVaccine =
    (initialVaccine && currentChild.id === initialChild.id ? initialVaccine : undefined) ||
    availableVaccines.find((v) => !v.isCompleted) ||
    availableVaccines[0];

  const [selectedVaccineId, setSelectedVaccineId] = useState(defaultVaccine?.id || '');
  const currentVaccine =
    availableVaccines.find((v) => v.id === selectedVaccineId) || defaultVaccine;

  const isEditingCompleted = Boolean(currentVaccine?.isCompleted);

  // If editing a completed vaccine, prefill its saved completion date.
  // If recording an uncompleted vaccine, keep blank so the parent fills it in!
  const [date, setDate] = useState(
    currentVaccine?.isCompleted ? (currentVaccine.completedDate || '') : ''
  );
  const [hospital, setHospital] = useState(currentVaccine?.hospital || '');
  const [isHospitalOpen, setIsHospitalOpen] = useState(false);
  const hospitalDropdownRef = useRef<HTMLDivElement>(null);
  const [lotNumber, setLotNumber] = useState(currentVaccine?.lotNumber || '');
  const [notes, setNotes] = useState(currentVaccine?.notes || '');
  const [errorMsg, setErrorMsg] = useState('');
  const [viewMode, setViewMode] = useState<'form' | 'info'>('form');

  const vaccineInfoRaw = getVaccineInfo(
    currentVaccine?.nameEn,
    currentVaccine?.nameKh,
    currentVaccine?.category
  );
  const currentAdvantages = isKh ? vaccineInfoRaw.advantagesKh : vaccineInfoRaw.advantagesEn;
  const currentRisks = isKh ? vaccineInfoRaw.risksKh : vaccineInfoRaw.risksEn;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (hospitalDropdownRef.current && !hospitalDropdownRef.current.contains(event.target as Node)) {
        setIsHospitalOpen(false);
      }
    };
    if (isHospitalOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isHospitalOpen]);

  const hospitalOptions = CAMBODIAN_HOSPITALS.map((h) =>
    typeof h === 'string' ? h : (isKh ? h.kh : h.en)
  );

  const handleSelectChild = (childId: string) => {
    setSelectedChildId(childId);
    const kid = allChildren?.find((c) => c.id === childId);
    const vacs = kid?.vaccines || [];
    const nextVac = vacs.find((v) => !v.isCompleted) || vacs[0];
    if (nextVac) {
      setSelectedVaccineId(nextVac.id);
      setDate(nextVac.isCompleted ? (nextVac.completedDate || '') : '');
      setHospital(nextVac.hospital || '');
      setLotNumber(nextVac.lotNumber || '');
      setNotes(nextVac.notes || '');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date.trim()) {
      setErrorMsg(isKh ? 'សូមបញ្ចូលកាលបរិច្ឆេទចាក់ថ្នាំ។' : 'Please select or enter the administration date.');
      return;
    }
    if (!hospital.trim()) {
      setErrorMsg(isKh ? 'សូមបញ្ចូល ឬជ្រើសរើសមន្ទីរពេទ្យ/មណ្ឌលសុខភាព។' : 'Please select or enter the hospital/health center.');
      return;
    }
    if (!currentVaccine) return;
    setErrorMsg('');
    onConfirm(date, hospital, lotNumber, notes, currentChild.id, currentVaccine.id);
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto overflow-x-hidden touch-pan-y overscroll-x-none"
    >
      <div
        id="completion-confirm-modal"
        className="w-full max-w-md max-h-[92vh] bg-white rounded-3xl p-4 sm:p-5 shadow-2xl border-2 border-black relative my-auto animate-in fade-in zoom-in-95 duration-150 overflow-y-auto overflow-x-hidden touch-pan-y select-none"
      >
        {/* VIEW MODE: Vaccination Info (Image 2 - Screen 2) */}
        {viewMode === 'info' ? (
          <div className="space-y-3.5 animate-in fade-in duration-150">
            {/* Info View Header */}
            <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-full border-2 border-black bg-[#E8F8F0] text-[#36B37E] flex items-center justify-center shrink-0 shadow-xs">
                  <FileText className="w-5 h-5 stroke-[2.5]" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-black leading-tight">
                    {isKh ? 'ព័ត៌មានវ៉ាក់សាំង' : 'Vaccination Info'}
                  </h3>
                  <p className="text-xs text-stone-500 font-bold mt-0.5">
                    {getChildName(currentChild, language)} • {currentVaccine ? (isKh ? currentVaccine.nameKh : currentVaccine.nameEn) : 'Vaccine'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewMode('form')}
                className="w-9 h-9 rounded-full border-2 border-black bg-[#FAF7EE] hover:bg-stone-100 flex items-center justify-center text-black shadow-xs transition-transform active:scale-95 shrink-0"
                title={isKh ? 'ត្រឡប់ទៅកត់ត្រា' : 'Go back to save record'}
                aria-label="Go back to save record"
              >
                <ChevronLeft className="w-5 h-5 stroke-[2.8]" />
              </button>
            </div>

            {/* Advantage Section */}
            <div className="space-y-1.5">
              <h4 className="text-sm font-black text-[#2E7D32] flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 stroke-[2.5]" />
                <span>{isKh ? 'អត្ថប្រយោជន៍ (Advantage)' : 'Advantage'}</span>
              </h4>
              <div className="p-3.5 bg-white border-2 border-black rounded-2xl shadow-xs space-y-2">
                {currentAdvantages.map((adv, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs">
                    <span className="text-[#2E7D32] font-black shrink-0 mt-0.5">•</span>
                    <p className="text-stone-800 font-medium leading-relaxed">{adv}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Risks Section */}
            <div className="space-y-1.5 pt-1">
              <h4 className="text-sm font-black text-[#D32F2F] flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 stroke-[2.5]" />
                <span>{isKh ? 'ហានិភ័យ / ផលរំខាន (Risks)' : 'Risks'}</span>
              </h4>
              <div className="p-3.5 bg-white border-2 border-black rounded-2xl shadow-xs space-y-2">
                {currentRisks.map((rsk, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs">
                    <span className="text-[#D32F2F] font-black shrink-0 mt-0.5">•</span>
                    <p className="text-stone-800 font-medium leading-relaxed">{rsk}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Return to Form Button */}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setViewMode('form')}
                className="w-full py-2.5 px-4 bg-[#36B37E] hover:bg-[#2FA270] text-white border-2 border-black rounded-2xl font-black text-xs active:translate-y-0.5 transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.8]" />
                <span>{isKh ? 'ត្រឡប់ទៅកត់ត្រាការចាក់វ៉ាក់សាំង' : 'Return to Save Record'}</span>
              </button>
            </div>
          </div>
        ) : (
          /* VIEW MODE: Record Vaccination Form (Image 2 - Screen 1) */
          <>
            {/* Header Banner matching Image 2 */}
            <div className="flex items-center justify-between p-3 bg-[#FAF7EE] border-2 border-black rounded-2xl mb-3 shadow-xs">
              <div className="flex items-center gap-2.5">
                <div className={`w-10 h-10 rounded-full border-2 border-black flex items-center justify-center shrink-0 ${isEditingCompleted ? 'bg-white text-black' : 'bg-[#E8F8F0] text-[#36B37E]'
                  }`}>
                  {isEditingCompleted ? (
                    <Edit3 className="w-5 h-5 stroke-[2.5]" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
                  )}
                </div>
                <div>
                  <h3 className="text-sm font-black text-black leading-tight">
                    {isEditingCompleted
                      ? (isKh ? 'កែប្រែទិន្នន័យវ៉ាក់សាំង' : 'Edit Vaccination Record')
                      : (isKh ? 'កត់ត្រាការចាក់វ៉ាក់សាំង' : 'Record Vaccination')}
                  </h3>
                  <p className="text-xs text-stone-500 font-bold mt-0.5">
                    {getChildName(currentChild, language)} • {currentVaccine ? (isKh ? currentVaccine.nameKh : currentVaccine.nameEn) : 'Vaccine'}
                  </p>
                </div>
              </div>

              {/* ( > ) Arrow Button to Open Vaccine Info */}
              <button
                type="button"
                onClick={() => setViewMode('info')}
                className="w-8 h-8 rounded-full border-2 border-black bg-white hover:bg-[#FEF3D6] text-black flex items-center justify-center shadow-xs transition-transform active:scale-95 cursor-pointer shrink-0"
                title={isKh ? 'មើលព័ត៌មាន និងអត្ថប្រយោជន៍វ៉ាក់សាំង' : 'View Vaccine Info (Advantage & Risks)'}
                aria-label="View Vaccine Info"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.8]" />
              </button>
            </div>

            {/* Child Selector Pills for Parent (only when allChildren is provided from Quick Actions) */}
            {allChildren && allChildren.length > 1 && (
              <div className="mb-2">
                <label className="block text-[11px] font-black text-black mb-1.5">
                  {isKh ? 'ជ្រើសរើសកូនដើម្បីកត់ត្រា' : 'Select Child to Record'}
                </label>
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 px-1">
                  {allChildren.map((c) => {
                    const isSelected = c.id === currentChild.id;
                    const isGirl = c.gender === 'female';
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => handleSelectChild(c.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border-2 border-black transition-all shrink-0 cursor-pointer ${isSelected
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
                        <span>{getChildName(c, language)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* 2. Vaccine Dose Selection Dropdown */}
              <div>
                <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
                  <Syringe className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                  <span>{isKh ? 'ជ្រើសរើសវ៉ាក់សាំង' : 'Select Vaccine'}</span>
                </label>
                <select
                  value={selectedVaccineId}
                  onChange={(e) => {
                    const vid = e.target.value;
                    setSelectedVaccineId(vid);
                    const vac = availableVaccines.find((v) => v.id === vid);
                    if (vac) {
                      setDate(vac.isCompleted ? (vac.completedDate || '') : '');
                      if (vac.hospital) setHospital(vac.hospital);
                      setLotNumber(vac.lotNumber || '');
                      setNotes(vac.notes || '');
                    }
                  }}
                  className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
                >
                  {availableVaccines.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.isCompleted ? '✓ ' : '○ '}
                      {isKh ? v.nameKh : v.nameEn} ({isKh ? v.recommendedAgeLabelKh : v.recommendedAgeLabelEn})
                    </option>
                  ))}
                </select>
              </div>

              {/* 3. Administered Date */}
              <div className="w-full min-w-0 max-w-full">
                <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                  <span>{t.adminDate || 'Administration Date'}</span>
                </label>
                <div className="relative w-full min-w-0 max-w-full group">
                  <div className="w-full min-w-0 max-w-full box-border px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl font-bold text-black flex items-center justify-between pointer-events-none group-focus-within:bg-white group-focus-within:ring-2 group-focus-within:ring-black">
                    <span className={date ? 'text-black font-bold' : 'text-stone-400 font-bold'}>
                      {date ? formatToDDMMYYYY(date) : 'dd/mm/yyyy'}
                    </span>
                    <Calendar className="w-4 h-4 text-black stroke-[2.5] shrink-0 ml-2" />
                  </div>
                  <input
                    id="admin-date-input"
                    type="date"
                    required
                    value={date}
                    onChange={(e) => {
                      setDate(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    onClick={(e) => {
                      try {
                        (e.currentTarget as any).showPicker?.();
                      } catch {}
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
                        try {
                          (e.currentTarget as any).showPicker?.();
                        } catch {}
                      }
                    }}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10 text-[16px]"
                  />
                </div>
              </div>

              {/* 4. Hospital / Health Center (Dropdown & Typing) */}
              <div ref={hospitalDropdownRef} className="relative">
                <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                  <span>{t.hospitalLabel || 'Hospital / Health Center'}</span>
                </label>
                <div className="relative">
                  <input
                    id="hospital-input"
                    type="text"
                    required
                    placeholder={t.hospitalPlaceholder || 'e.g. Kantha Bopha Hospital or Health Center'}
                    value={hospital}
                    onChange={(e) => {
                      setHospital(e.target.value);
                      setIsHospitalOpen(true);
                    }}
                    onFocus={() => setIsHospitalOpen(true)}
                    className="w-full px-3 py-2 pr-8 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
                  />
                  <button
                    type="button"
                    onClick={() => setIsHospitalOpen(!isHospitalOpen)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-black hover:text-stone-600 p-0.5 cursor-pointer"
                    aria-label="Toggle hospital options"
                  >
                    <ChevronDown className={`w-3.5 h-3.5 stroke-[2.5] transition-transform duration-200 ${isHospitalOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>

                {isHospitalOpen && (() => {
                  const matches = hospitalOptions.filter(
                    (h) => !hospital || h.toLowerCase().includes(hospital.toLowerCase())
                  );
                  if (matches.length === 0) return null;
                  return (
                    <div className="absolute left-0 right-0 top-full mt-1 bg-white border-2 border-black rounded-2xl shadow-xl max-h-40 overflow-y-auto z-50 py-1 divide-y divide-black/10">
                      {matches.map((h, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            setHospital(h);
                            setIsHospitalOpen(false);
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-bold text-black hover:bg-[#FEF3D6] transition-colors truncate block cursor-pointer"
                        >
                          {h}
                        </button>
                      ))}
                    </div>
                  );
                })()}
              </div>

              {/* 5. Lot Number (Optional) */}
              <div>
                <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
                  <Hash className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                  <span>{isKh ? 'លេខឡូត៍វ៉ាក់សាំង (Lot / Batch #)' : 'Vaccine Lot / Batch #'}</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g. VAC-2026-X89"
                  value={lotNumber}
                  onChange={(e) => setLotNumber(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-bold text-[#EE6748] text-center bg-[#FDF0ED] p-2 rounded-xl border border-[#EE6748]">
                  {errorMsg}
                </p>
              )}

              {/* Actions */}
              <div className="flex items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 px-3 bg-white hover:bg-stone-50 text-black border-2 border-black rounded-2xl font-black text-xs active:translate-y-0.5 transition-all cursor-pointer"
                >
                  {t.cancel || 'Cancel'}
                </button>
                <button
                  id="btn-confirm-save-vaccine"
                  type="submit"
                  className="flex-1 py-2.5 px-3 bg-[#36B37E] hover:bg-[#2FA270] text-white border-2 border-black rounded-2xl font-black text-xs active:translate-y-0.5 transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>
                    {isEditingCompleted
                      ? (isKh ? 'រក្សាទុកការកែប្រែ' : 'Save Changes')
                      : (isKh ? 'កត់ត្រារួចរាល់' : 'Save Record')}
                  </span>
                </button>
              </div>

              {isEditingCompleted && (
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (currentVaccine) {
                        onConfirm('', '', undefined, undefined, currentChild.id, currentVaccine.id, true);
                      }
                    }}
                    className="w-full py-2 px-3 bg-[#FDF0ED] hover:bg-[#FCE3DD] text-[#EE6748] border-2 border-[#EE6748] rounded-2xl font-bold text-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 stroke-[2.5]" />
                    <span>{isKh ? 'សម្គាល់ថាមិនទាន់ចាក់ (ត្រឡប់ទៅវិញ)' : 'Mark as Incomplete (Revert)'}</span>
                  </button>
                </div>
              )}
            </form>
          </>
        )}
      </div>
    </div>
  );
};
