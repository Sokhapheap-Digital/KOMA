// src/components/EditVaccineDueDateModal.tsx
import React, { useState } from 'react';
import { X, Calendar, CheckCircle2 } from 'lucide-react';
import { Child, Language, VaccineDose, getChildName } from '../types';
import { translations } from '../data/translations';
import { updateVaccineDueDate } from '../apiClient';

interface EditVaccineDueDateModalProps {
  child: Child;
  vaccine: VaccineDose;
  language: Language;
  onClose: () => void;
  /** Callback after successful update to refresh UI */
  onUpdated: (updatedVaccine: VaccineDose) => void;
}

export const EditVaccineDueDateModal: React.FC<EditVaccineDueDateModalProps> = ({
  child,
  vaccine,
  language,
  onClose,
  onUpdated,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';
  const [dueDate, setDueDate] = useState(vaccine.dueDate);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateVaccineDueDate(child.id, vaccine.id, dueDate);
      const updated = { ...vaccine, dueDate };
      onUpdated(updated);
    } catch (err) {
      // In a real app you might show a toast; for now just log
      console.error('Failed to update due date', err);
    }
    onClose();
  };

  return (
    <div
      onClick={e => e.target === e.currentTarget && onClose()}
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
    >
      <div className="bg-white rounded-3xl max-w-md w-full p-5 shadow-xl border-2 border-black relative animate-in fade-in zoom-in-95 duration-150">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-4 pb-3 border-b-2 border-black/10">
          <div className="w-10 h-10 rounded-full border-2 border-black bg-[#36B37E] text-white flex items-center justify-center font-bold">
            <Calendar className="w-5 h-5 stroke-[2.5]" />
          </div>
          <div>
            <h2 className="text-sm font-black text-black leading-tight">
              {isKh ? 'កែសម្រួលកាលបរិច្ឆេទវ៉ាក់សាំង' : 'Edit Vaccine Due Date'}
            </h2>
            <p className="text-[11px] text-stone-500 font-bold">
              {getChildName(child, language)}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSave} className="space-y-3">
          {/* Vaccine name (read‑only) */}
          <div>
            <label className="block text-xs font-black text-black mb-1">
              {isKh ? 'វ៉ាក់សាំង' : 'Vaccine'}
            </label>
            <input
              type="text"
              readOnly
              value={vaccine.nameEn || vaccine.nameKh}
              className="w-full px-3 py-2 bg-[#FAF7EE] border-2 border-black rounded-2xl text-black text-xs font-bold"
            />
          </div>

          {/* Due date picker */}
          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-black stroke-[2.5]" />
              {isKh ? 'កាលបរិច្ឆេទកំណត់' : 'Due Date'}
            </label>
            <input
              type="date"
              required
              value={dueDate}
              onChange={e => setDueDate(e.target.value)}
              className="w-full px-3 py-2 bg-[#FAF7EE] border-2 border-black rounded-2xl text-xs text-black"
            />
          </div>

          {/* Action buttons */}
          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 px-3 bg-white hover:bg-stone-50 text-black font-black rounded-2xl text-xs border-2 border-black"
            >
              {t.cancel || 'Cancel'}
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 px-3 bg-[#36B37E] hover:bg-[#2FA270] text-white font-black rounded-2xl text-xs border-2 border-black flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4 stroke-[2.5]" />
              {isKh ? 'រក្សាទុក' : 'Save'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

