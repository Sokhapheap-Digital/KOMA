import React, { useState, useRef, useEffect } from 'react';
import { X, UserPlus, Calendar, Clock, MapPin, Droplets, CircleAlert, Camera, ChevronDown } from 'lucide-react';
import { Child, Language } from '../types';
import { translations } from '../data/translations';
import { generateVaccineSchedule } from '../data/cambodiaVaccineSchedule';
import { compressImage } from '../lib/imageUtils';
import { saveErrorMessage } from '../lib/errors';
import { KidAvatarFace } from './KidMascot';

interface AddChildModalProps {
  language: Language;
  onSave: (newChild: Child, options: { hasReceivedBirthVaccines: boolean }) => Promise<void>;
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

export const AddChildModal: React.FC<AddChildModalProps> = ({
  language,
  onSave,
  onClose,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  const [nameKh, setNameKh] = useState('');
  const [name, setName] = useState('');
  const [gender, setGender] = useState<'male' | 'female'>('male');
  const [birthDate, setBirthDate] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [birthLocation, setBirthLocation] = useState('');
  const [bloodType, setBloodType] = useState<Child['bloodType']>('O+');
  const [allergies, setAllergies] = useState('');
  const [hasReceivedBirthVaccines, setHasReceivedBirthVaccines] = useState(true);

  const [isHospitalOpen, setIsHospitalOpen] = useState(false);
  const hospitalDropdownRef = useRef<HTMLDivElement>(null);

  const hospitalOptions = [
    'National Pediatric Hospital, Phnom Penh',
    'Calmette Hospital, Phnom Penh',
    'Kantha Bopha Hospital, Phnom Penh',
    'Angkor Hospital for Children, Siem Reap',
    'Jayavarman VII Hospital (Kantha Bopha II)',
    'Khmer-Soviet Friendship Hospital, Phnom Penh',
    'Local Commune Health Center (MOH)',
    'Tuol Kouk Health Center',
    'Chbar Ampov Health Center',
    'មន្ទីរពេទ្យកុមារជាតិ',
    'មន្ទីរពេទ្យគន្ធបុប្ផា (ភ្នំពេញ)',
    'មន្ទីរពេទ្យកុមារអង្គរ (សៀមរាប)',
    'មន្ទីរពេទ្យកាល់ម៉ែត',
    'មន្ទីរពេទ្យមិត្តភាពខ្មែរ-សូវៀត',
    'មណ្ឌលសុខភាពមូលដ្ឋាន',
  ];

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

  const [selectedAvatar, setSelectedAvatar] = useState('');

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImage(file, 300, 300, 0.8);
        setSelectedAvatar(compressed);
      } catch (err) {
        console.error('Failed to compress image:', err);
      }
      e.target.value = '';
    }
  };

  const colorThemes = ['#36B37E', '#4AAEE8', '#EE6748', '#8b5cf6', '#06b6d4', '#ec4899'];
  const [selectedColor, setSelectedColor] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;
    if (!name.trim() && !nameKh.trim()) {
      setErrorMsg(isKh ? 'សូមបញ្ចូលឈ្មោះកូន។' : 'Please enter child’s name.');
      return;
    }
    if (!birthDate.trim()) {
      setErrorMsg(isKh ? 'សូមជ្រើសរើសថ្ងៃខែឆ្នាំកំណើត។' : 'Please select birth date.');
      return;
    }
    if (!birthLocation.trim()) {
      setErrorMsg(isKh ? 'សូមបញ្ចូលទីកន្លែង ឬមន្ទីរពេទ្យសម្រាល។' : 'Please fill in the birth hospital/location.');
      return;
    }
    if (!selectedColor) {
      setErrorMsg(isKh ? 'សូមជ្រើសរើសពណ៌សម្គាល់សម្រាប់កូន។' : 'Please choose a calendar color tag.');
      return;
    }
    setErrorMsg('');

    const generatedVaccines = generateVaccineSchedule(birthDate);

    if (hasReceivedBirthVaccines) {
      generatedVaccines.forEach((v) => {
        if (v.recommendedAgeMonths === 0) {
          v.isCompleted = true;
          v.completedDate = birthDate;
          v.hospital = birthLocation;
        }
      });
    }

    const newChild: Child = {
      id: `child-${Date.now()}`,
      name: name.trim() || nameKh.trim(),
      nameKh: nameKh.trim() || name.trim(),
      gender,
      photoUrl: selectedAvatar,
      birthDate,
      birthTime,
      birthLocation,
      bloodType,
      allergies: allergies.trim() || 'None recorded',
      colorTheme: selectedColor,
      vaccines: generatedVaccines,
      growthRecords: [],
    };

    setIsSaving(true);
    try {
      await onSave(newChild, { hasReceivedBirthVaccines });
    } catch (err) {
      console.error('Failed to register child:', err);
      setErrorMsg(saveErrorMessage(err, isKh));
      setIsSaving(false);
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto overflow-x-hidden touch-pan-y overscroll-x-none"
    >
      <div
        id="add-child-modal"
        className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border-2 border-black relative my-6 animate-in fade-in zoom-in-95 duration-150 overflow-x-hidden touch-pan-y"
      >
        <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full border-2 border-black bg-[#FABE2C] flex items-center justify-center text-black">
              <UserPlus className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-sm font-black text-black">
                {isKh ? 'ចុះឈ្មោះកូនថ្មី' : 'Register New Child'}
              </h3>
              <p className="text-[11px] text-stone-500 font-bold">
                {isKh ? 'បង្កើតកាលវិភាគចាក់វ៉ាក់សាំងរបស់កម្ពុជាស្វ័យប្រវត្តិ' : 'Auto-generates Cambodian vaccine schedule'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors"
          >
            <X className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          {/* Photo */}
          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center justify-between">
              <span>{isKh ? 'រូបថតកូន' : 'Child Photo'}</span>
              <label className="cursor-pointer text-[10px] text-black font-black flex items-center gap-1 bg-white px-2 py-0.5 rounded-full border border-black shadow-xs active:translate-y-0.5">
                <Camera className="w-3 h-3 stroke-[2.5]" />
                <span>{isKh ? 'បង្ហោះរូប' : 'Upload'}</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </label>
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-black bg-[#FAF7EE] flex items-center justify-center shrink-0 shadow-xs">
                {selectedAvatar ? (
                  <img src={selectedAvatar} alt="Child" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                ) : (
                  <KidAvatarFace variant={gender === 'female' ? 'girl' : 'boy'} className="w-14 h-14" bg="transparent" />
                )}
              </div>
              <span className="text-[11px] text-stone-500 font-bold">
                {isKh ? 'ជ្រើសរើសរូបថតកូនរបស់អ្នក' : 'Upload a cute photo of your child'}
              </span>
            </div>
          </div>

          {/* Khmer Name (Above) */}
          <div>
            <label className="block text-xs font-black text-black mb-1">
              {isKh ? 'ឈ្មោះជាភាសាខ្មែរ *' : 'Cambodian Name *'}
            </label>
            <input
              type="text"
              placeholder={isKh ? 'ឧ. សុភា, គាង, តារា' : 'e.g. សុភា, គាង, តារា'}
              value={nameKh}
              onChange={(e) => setNameKh(e.target.value)}
              className="w-full min-w-0 max-w-full box-border px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
            />
          </div>

          {/* English Name (Below) */}
          <div>
            <label className="block text-xs font-black text-black mb-1">
              {isKh ? 'ឈ្មោះជាភាសាអង់គ្លេស' : 'English Name'}
            </label>
            <input
              type="text"
              placeholder="e.g. Sophea, Keang, Dara"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full min-w-0 max-w-full box-border px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
            />
          </div>

          {/* Gender */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setGender('male')}
              className={`py-2 text-xs font-black rounded-2xl border-2 border-black transition-all active:translate-y-0.5 shadow-xs ${gender === 'male'
                ? 'bg-[#4AAEE8] text-white ring-2 ring-black ring-offset-1'
                : 'bg-white text-stone-700 hover:bg-stone-50'
                }`}
            >
              {isKh ? 'ប្រុស' : 'Boy'}
            </button>
            <button
              type="button"
              onClick={() => setGender('female')}
              className={`py-2 text-xs font-black rounded-2xl border-2 border-black transition-all active:translate-y-0.5 shadow-xs ${gender === 'female'
                ? 'bg-[#EE6748] text-white ring-2 ring-black ring-offset-1'
                : 'bg-white text-stone-700 hover:bg-stone-50'
                }`}
            >
              {isKh ? 'ស្រី' : 'Girl'}
            </button>
          </div>

          {/* Birth Date & Time Section */}
          <div className="w-full space-y-3">
            {/* Date of Birth */}
            <div>
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-black stroke-[2.5] shrink-0" />
                <span>{isKh ? 'ថ្ងៃខែឆ្នាំកំណើត' : 'Date of birth'}</span>
              </label>
              <div className="relative w-full min-w-0 max-w-full group">
                <div className="w-full min-w-0 max-w-full box-border px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl font-bold text-black flex items-center justify-between pointer-events-none group-focus-within:bg-white group-focus-within:ring-2 group-focus-within:ring-black">
                  <span className={birthDate ? 'text-black font-bold' : 'text-stone-400 font-bold'}>
                    {birthDate ? formatToDDMMYYYY(birthDate) : 'dd/mm/yyyy'}
                  </span>
                  <Calendar className="w-4 h-4 text-black stroke-[2.5] shrink-0 ml-2" />
                </div>
                <input
                  type="date"
                  required
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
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

            {/* Time of Birth */}
            <div>
              <label className="text-xs font-black text-black mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-black stroke-[2.5] shrink-0" />
                <span className="truncate">{isKh ? 'ម៉ោងកំណើត' : 'Time of birth'}</span>
              </label>
              <div className="relative w-full min-w-0 max-w-full group">
                <div className="w-full min-w-0 max-w-full box-border px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl font-bold text-black flex items-center justify-between pointer-events-none group-focus-within:bg-white group-focus-within:ring-2 group-focus-within:ring-black">
                  <span className={birthTime ? 'text-black font-bold' : 'text-stone-400 font-bold'}>
                    {birthTime || '--:--'}
                  </span>
                  <Clock className="w-4 h-4 text-black stroke-[2.5] shrink-0 ml-2" />
                </div>
                <input
                  type="time"
                  value={birthTime}
                  onChange={(e) => setBirthTime(e.target.value)}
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
          </div>

          <div ref={hospitalDropdownRef} className="relative">
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
              <MapPin className="w-2.5 h-2.5 text-black stroke-[2.5] shrink-0" />
              <span>{t.birthLocation || 'Birth Hospital'}</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={birthLocation}
                onChange={(e) => {
                  setBirthLocation(e.target.value);
                  setIsHospitalOpen(true);
                }}
                onFocus={() => setIsHospitalOpen(true)}
                placeholder={isKh ? 'ជ្រើសរើស ឬវាយបញ្ចូលមន្ទីរពេទ្យ...' : 'Select or type hospital name...'}
                className="w-full px-3 py-1.5 pr-8 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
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
                (h) => !birthLocation || h.toLowerCase().includes(birthLocation.toLowerCase())
              );
              if (matches.length === 0) return null;
              return (
                <div className="absolute left-0 right-0 top-full mt-1 bg-white border-2 border-black rounded-2xl shadow-xl max-h-40 overflow-y-auto z-50 py-1 divide-y divide-black/10">
                  {matches.map((h, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setBirthLocation(h);
                        setIsHospitalOpen(false);
                      }}
                      className="w-full text-left px-3 py-1.5 text-xs font-bold text-black hover:bg-[#FEF3D6] transition-colors truncate block cursor-pointer"
                    >
                      {h}
                    </button>
                  ))}
                </div>
              );
            })()}
          </div>

          {/* Blood Type & Allergy */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="min-w-0">
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
                <Droplets className="w-2.5 h-2.5 text-black stroke-[2.5] shrink-0" />
                <span className="truncate">{t.bloodType || 'Blood Type'}</span>
              </label>
              <select
                value={bloodType}
                onChange={(e) => setBloodType(e.target.value as Child['bloodType'])}
                className="w-full min-w-0 max-w-full box-border px-2 py-1.5 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
              >
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'].map((bt) => (
                  <option key={bt} value={bt}>
                    {bt === 'Unknown' ? (isKh ? 'មិនស្គាល់' : 'Unknown') : bt}
                  </option>
                ))}
              </select>
            </div>
            <div className="min-w-0">
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
                <CircleAlert className="w-2.5 h-2.5 text-black stroke-[2.5] shrink-0" />
                <span className="truncate">{t.allergy || 'Allergies'}</span>
              </label>
              <input
                type="text"
                placeholder="e.g. Eggs, None"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                className="w-full min-w-0 max-w-full box-border px-2 py-1.5 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white font-bold text-black"
              />
            </div>
          </div>

          {/* Previous Vaccinations checkbox */}
          <div className="p-2.5 bg-[#E8F8F0] border-2 border-black rounded-2xl flex items-start gap-2">
            <input
              type="checkbox"
              id="chk-birth-vaccines"
              checked={hasReceivedBirthVaccines}
              onChange={(e) => setHasReceivedBirthVaccines(e.target.checked)}
              className="mt-0.5 rounded text-black focus:ring-0 w-4 h-4 border-2 border-black"
            />
            <label htmlFor="chk-birth-vaccines" className="text-xs text-black font-bold leading-tight cursor-pointer">
              <span>{isKh ? 'បានចាក់វ៉ាក់សាំងបង្ការពេលកើត (BCG & HepB)' : 'Received vaccination from birth(BCG & HepB)'}</span>
              <span className="block text-[10px] text-stone-500 font-medium mt-0.5">
                {isKh ? 'សម្គាល់ថាបានចាក់រួចរាល់នៅមន្ទីរពេទ្យពេលសម្រាល' : 'Mark as completed at delivery hospital'}
              </span>
            </label>
          </div>

          {/* Theme Color Tag */}
          <div>
            <label className="block text-[11px] font-black text-black mb-1">
              {isKh ? 'ពណ៌សម្គាល់លើប្រតិទិន' : 'Calendar Color Tag'}
            </label>
            <div className="flex gap-2">
              {colorThemes.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setSelectedColor(c)}
                  className={`w-6 h-6 rounded-full border-2 border-black transition-all cursor-pointer ${selectedColor === c ? 'scale-125 ring-2 ring-black ring-offset-1' : 'opacity-70 hover:opacity-100 hover:scale-110'
                    }`}
                  style={{ backgroundColor: c }}
                  aria-label={`Color ${c}`}
                />
              ))}
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs font-bold text-[#EE6748] text-center bg-[#FDF0ED] p-2 rounded-xl border border-[#EE6748]">
              {errorMsg}
            </p>
          )}

          {/* Actions */}
          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-xs font-black text-black bg-white hover:bg-stone-50 rounded-2xl border-2 border-black active:translate-y-0.5 transition-all"
            >
              {t.cancel || 'Cancel'}
            </button>
            <button
              id="btn-save-new-child"
              type="submit"
              disabled={isSaving}
              className="flex-1 py-2.5 text-xs font-black text-black bg-[#FABE2C] hover:bg-[#F5B51B] rounded-2xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-wait"
            >
              {isSaving ? (isKh ? 'កំពុងរក្សាទុក...' : 'Saving...') : (isKh ? 'ចុះឈ្មោះកូន' : 'Register Child')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
