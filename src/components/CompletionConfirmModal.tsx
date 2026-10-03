import React, { useState } from 'react';
import { X, CheckCircle2, Building2, Calendar, Hash, Syringe } from 'lucide-react';
import { Child, Language, VaccineDose } from '../types';
import { translations } from '../data/translations';
import { CAMBODIAN_HOSPITALS } from '../data/cambodiaVaccineSchedule';
import { KidAvatarFace } from './KidMascot';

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
    targetVaccineId?: string
  ) => void;
  onClose: () => void;
}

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
  const todayStr = new Date().toISOString().split('T')[0];

  // Child selection state
  const [selectedChildId, setSelectedChildId] = useState(initialChild.id);
  const currentChild = allChildren?.find((c) => c.id === selectedChildId) || initialChild;

  // Vaccines available for the current child
  const availableVaccines = currentChild.vaccines || [];
  const defaultVaccine =
    initialVaccine ||
    availableVaccines.find((v) => !v.isCompleted) ||
    availableVaccines[0];

  const [selectedVaccineId, setSelectedVaccineId] = useState(defaultVaccine?.id || '');
  const currentVaccine =
    availableVaccines.find((v) => v.id === selectedVaccineId) || defaultVaccine;

  const [date, setDate] = useState(currentVaccine?.dueDate || todayStr);
  const [hospital, setHospital] = useState(
    isKh ? 'មន្ទីរពេទ្យកុមារជាតិ (NPH)' : 'National Pediatric Hospital (NPH)'
  );
  const [lotNumber, setLotNumber] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date.trim() || !hospital.trim() || !currentVaccine) return;
    onConfirm(date, hospital, lotNumber, notes, currentChild.id, currentVaccine.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div
        id="completion-confirm-modal"
        className="w-full max-w-md max-h-[92vh] bg-white rounded-3xl p-4 sm:p-5 shadow-2xl border-2 border-black relative my-auto animate-in fade-in zoom-in-95 duration-150 overflow-y-auto select-none"
      >
        {/* Header */}
        <div className="flex items-start justify-between pb-3 border-b-2 border-black/10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full border-2 border-black bg-[#E8F8F0] flex items-center justify-center text-[#36B37E] shrink-0">
              <CheckCircle2 className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-sm font-black text-black leading-tight">
                {isKh ? 'កត់ត្រាការចាក់វ៉ាក់សាំង' : 'Record Vaccination'}
              </h3>
              <p className="text-xs text-stone-500 font-bold mt-0.5">
                {currentChild.name} • {currentVaccine ? (isKh ? currentVaccine.nameKh : currentVaccine.nameEn) : 'Vaccine'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full border-2 border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors shrink-0"
            aria-label="Close"
          >
            <X className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

        {/* 1. Child Selection Pills (if multiple children exist) */}
        {allChildren && allChildren.length > 1 && (
          <div className="mt-3">
            <label className="block text-[11px] font-black text-black mb-1.5">
              {isKh ? 'ជ្រើសរើសកូន' : 'Select Child'}
            </label>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
              {allChildren.map((c) => {
                const isSelected = c.id === currentChild.id;
                return (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => {
                      setSelectedChildId(c.id);
                      const childVacs = c.vaccines || [];
                      const nextDue = childVacs.find((v) => !v.isCompleted) || childVacs[0];
                      if (nextDue) {
                        setSelectedVaccineId(nextDue.id);
                        if (nextDue.dueDate) setDate(nextDue.dueDate);
                      }
                    }}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border-2 border-black transition-all shrink-0 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FABE2C] text-black shadow-xs ring-2 ring-black ring-offset-1'
                        : 'bg-white text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    <div className="w-5 h-5 rounded-full border border-black overflow-hidden bg-white shrink-0 flex items-center justify-center">
                      <KidAvatarFace
                        variant={c.gender === 'female' ? 'girl' : 'boy'}
                        className="w-5 h-5"
                        bg="transparent"
                      />
                    </div>
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-3.5 space-y-3">
          {/* 2. Vaccine Dose Selection Dropdown */}
          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
              <Syringe className="w-3.5 h-3.5 text-black stroke-[2.5]" />
              <span>{isKh ? 'ជ្រើសរើសវ៉ាក់សាំង' : 'Select Vaccine'}</span>
            </label>
            <select
              value={selectedVaccineId}
              onChange={(e) => {
                setSelectedVaccineId(e.target.value);
                const vac = availableVaccines.find((v) => v.id === e.target.value);
                if (vac?.dueDate) setDate(vac.dueDate);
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
          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-black stroke-[2.5]" />
              <span>{t.adminDate || 'Administered Date'}</span>
            </label>
            <input
              id="admin-date-input"
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
            />
          </div>

          {/* 4. Hospital / Health Center */}
          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-black stroke-[2.5]" />
              <span>{t.hospitalLabel || 'Health Center / Hospital'}</span>
            </label>
            <input
              id="hospital-input"
              type="text"
              required
              placeholder={t.hospitalPlaceholder || 'e.g. National Pediatric Hospital'}
              value={hospital}
              onChange={(e) => setHospital(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
            />
            {/* Quick hospital pills (Safe handling for object or string) */}
            <div className="flex flex-wrap gap-1 mt-1.5">
              {CAMBODIAN_HOSPITALS.slice(0, 4).map((h) => {
                const hospitalName = typeof h === 'string' ? h : (isKh ? h.kh : h.en);
                const shortLabel = hospitalName.split('(')[0].trim();
                return (
                  <button
                    key={hospitalName}
                    type="button"
                    onClick={() => setHospital(hospitalName)}
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full border border-black bg-white hover:bg-[#FABE2C] text-black transition-colors cursor-pointer"
                  >
                    {shortLabel}
                  </button>
                );
              })}
            </div>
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

          {/* Actions */}
          <div className="flex items-center gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-3 bg-white hover:bg-stone-50 text-black border-2 border-black rounded-2xl font-black text-xs active:translate-y-0.5 transition-all cursor-pointer"
            >
              {t.cancelAction || 'Cancel'}
            </button>
            <button
              id="btn-confirm-save-vaccine"
              type="submit"
              className="flex-1 py-2.5 px-3 bg-[#36B37E] hover:bg-[#2FA270] text-white border-2 border-black rounded-2xl font-black text-xs active:translate-y-0.5 transition-all shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{isKh ? 'កត់ត្រារួចរាល់' : 'Save Record'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
