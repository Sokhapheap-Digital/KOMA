import React, { useState, useRef, useEffect } from 'react';
import { X, Calendar, Clock, MapPin, Droplets, CircleAlert, Camera, ChevronDown, Trash2, Eye, Upload } from 'lucide-react';
import { Child, Language } from '../types';
import { translations } from '../data/translations';
import { compressImage } from '../lib/imageUtils';
import { saveErrorMessage } from '../lib/errors';

interface EditChildModalProps {
  child: Child;
  language: Language;
  onSave: (updated: Child) => Promise<void>;
  onDelete?: (childId: string) => Promise<void>;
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

export const EditChildModal: React.FC<EditChildModalProps> = ({
  child,
  language,
  onSave,
  onDelete,
  onClose,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  const [nameKh, setNameKh] = useState(child.nameKh || '');
  const [name, setName] = useState(child.name || '');
  const [birthDate, setBirthDate] = useState(child.birthDate);
  const [birthTime, setBirthTime] = useState(child.birthTime || '');
  const [birthLocation, setBirthLocation] = useState(child.birthLocation || '');
  const [bloodType, setBloodType] = useState<Child['bloodType']>(child.bloodType);
  const [allergies, setAllergies] = useState(child.allergies || '');
  const [photoUrl, setPhotoUrl] = useState(child.photoUrl);

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isPhotoActionOpen, setIsPhotoActionOpen] = useState(false);
  const [isViewingPhoto, setIsViewingPhoto] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImage(file, 300, 300, 0.8);
        setPhotoUrl(compressed);
      } catch (err) {
        console.error('Failed to compress image:', err);
      }
    }
  };

  const colorThemes = ['#36B37E', '#4AAEE8', '#EE6748', '#8b5cf6', '#06b6d4', '#ec4899'];
  const [colorTheme, setColorTheme] = useState(
    child.colorTheme && colorThemes.includes(child.colorTheme) ? child.colorTheme : colorThemes[0]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;
    if (!name.trim() && !nameKh.trim()) {
      setErrorMsg(isKh ? 'សូមបញ្ចូលឈ្មោះកូន។' : 'Please enter child’s name.');
      return;
    }
    if (!birthLocation.trim()) {
      setErrorMsg(isKh ? 'សូមបញ្ចូលទីកន្លែង ឬមន្ទីរពេទ្យសម្រាល។' : 'Please fill in the birth hospital/location.');
      return;
    }
    setErrorMsg('');
    setIsSaving(true);

    try {
      await onSave({
        ...child,
        name: name.trim() || nameKh.trim(),
        nameKh: nameKh.trim() || name.trim(),
        birthDate,
        birthTime,
        birthLocation: birthLocation.trim(),
        bloodType,
        allergies: allergies.trim() || 'None recorded',
        photoUrl,
        colorTheme,
      });
    } catch (err) {
      console.error('Failed to update child:', err);
      setErrorMsg(saveErrorMessage(err, isKh));
      setIsSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    setShowDeleteConfirm(false);
    if (!onDelete || isSaving) return;
    setIsSaving(true);
    try {
      await onDelete(child.id);
    } catch (err) {
      console.error('Failed to delete child:', err);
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
      <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border-2 border-black relative my-6 animate-in fade-in zoom-in-95 duration-150 overflow-x-hidden touch-pan-y">
        {/* Top-Right Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors z-10 cursor-pointer shadow-2xs"
          aria-label="Close"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>

        <form onSubmit={handleSubmit} className="space-y-3">
          {/* Photo */}
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <button
                  type="button"
                  onClick={() => setIsPhotoActionOpen(true)}
                  className="group relative w-14 h-14 rounded-full overflow-hidden border-2 border-black bg-[#FAF7EE] flex items-center justify-center shrink-0 shadow-xs cursor-pointer hover:ring-2 hover:ring-black hover:ring-offset-1 transition-all"
                  title={isKh ? 'ចុចដើម្បីមើល ឬបង្ហោះរូបថត' : 'Click to view or upload photo'}
                >
                  {photoUrl ? (
                    <img src={photoUrl} alt="Preview" referrerPolicy="no-referrer" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                  ) : (
                    <Camera className="w-6 h-6 text-stone-400 group-hover:text-black transition-colors" />
                  )}
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white">
                    <Camera className="w-4 h-4 stroke-[2.5]" />
                  </div>
                </button>
                <div
                  onClick={() => setIsPhotoActionOpen(true)}
                  className="cursor-pointer min-w-0"
                >
                  <p className="text-xs font-bold text-stone-700 hover:text-black transition-colors">
                    {isKh ? 'ចុចលើរូបដើម្បីមើល ឬផ្លាស់ប្តូរ' : 'Click photo to view or upload'}
                  </p>
                  <p className="text-[10px] text-stone-400 font-medium mt-0.5">
                    {isKh ? 'ទម្រង់ JPG, PNG ឬ WebP' : 'JPG, PNG or WebP format'}
                  </p>
                </div>
              </div>

              {onDelete && (
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(true)}
                  className="cursor-pointer text-[10px] text-[#EE6748] hover:bg-[#FDF0ED] font-black flex items-center gap-1 bg-white px-2.5 py-1 rounded-full border border-[#EE6748] shadow-xs active:translate-y-0.5 transition-all shrink-0"
                >
                  <Trash2 className="w-3 h-3 stroke-[2.5]" />
                  <span>{isKh ? 'លុបទិន្នន័យកូន' : 'Delete Kid'}</span>
                </button>
              )}
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          {/* Khmer Name (Above) */}
          <div>
            <label className="block text-xs font-black text-black mb-1">
              {isKh ? 'ឈ្មោះជាភាសាខ្មែរ' : 'Khmer Name'}
            </label>
            <input
              type="text"
              placeholder={isKh ? 'ឧ. សុភា, គាំង, តារា' : 'e.g. សុភា, គាំង, តារា'}
              value={nameKh}
              onChange={(e) => setNameKh(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white text-black font-bold"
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
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white text-black font-bold"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="min-w-0">
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-black stroke-[2.5] shrink-0" />
                <span className="truncate">{t.birthday || 'Birthday'}</span>
              </label>
              <div className="relative w-full min-w-0 max-w-full group">
                <div className="w-full min-w-0 max-w-full box-border px-2 py-1.5 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl font-bold text-black flex items-center justify-between pointer-events-none group-focus-within:bg-white group-focus-within:ring-2 group-focus-within:ring-black">
                  <span className={`truncate ${birthDate ? 'text-black font-bold' : 'text-stone-400 font-bold'}`}>
                    {birthDate ? formatToDDMMYYYY(birthDate) : 'dd/mm/yyyy'}
                  </span>
                  <Calendar className="w-3.5 h-3.5 text-black stroke-[2.5] shrink-0 ml-1" />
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
            <div className="min-w-0">
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-black stroke-[2.5] shrink-0" />
                <span className="truncate">{isKh ? 'ម៉ោងកើត' : 'Time'}</span>
              </label>
              <div className="relative w-full min-w-0 max-w-full group">
                <div className="w-full min-w-0 max-w-full box-border px-2 py-1.5 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl font-bold text-black flex items-center justify-between pointer-events-none group-focus-within:bg-white group-focus-within:ring-2 group-focus-within:ring-black">
                  <span className={`truncate ${birthTime ? 'text-black font-bold' : 'text-stone-400 font-bold'}`}>
                    {birthTime || '--:--'}
                  </span>
                  <Clock className="w-3.5 h-3.5 text-black stroke-[2.5] shrink-0 ml-1" />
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
              <MapPin className="w-3.5 h-3.5 text-black stroke-[2.5]" />
              <span>{t.birthLocation || 'Birth Location'}</span>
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
                className="w-full px-3 py-1.5 pr-8 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl text-black font-bold focus:outline-none focus:bg-white"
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

          <div className="grid grid-cols-2 gap-2.5">
            <div className="min-w-0">
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5 text-black stroke-[2.5] shrink-0" />
                <span className="truncate">{t.bloodType || 'Blood Type'}</span>
              </label>
              <select
                value={bloodType}
                onChange={(e) => setBloodType(e.target.value as Child['bloodType'])}
                className="w-full min-w-0 max-w-full box-border px-2 py-1.5 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl text-black font-bold"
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
                <CircleAlert className="w-3.5 h-3.5 text-black stroke-[2.5] shrink-0" />
                <span className="truncate">{t.allergy || 'Allergies'}</span>
              </label>
              <input
                type="text"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                className="w-full min-w-0 max-w-full box-border px-2 py-1.5 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl text-black font-bold"
              />
            </div>
          </div>

          {/* Theme Color Tag */}
          <div>
            <label className="block text-[11px] font-black text-black mb-1">
              {isKh ? 'ពណ៌សម្គាល់' : 'Child Color Tag'}
            </label>
            <div className="flex gap-2">
              {colorThemes.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColorTheme(c)}
                  className={`w-6 h-6 rounded-full border-2 border-black transition-all ${colorTheme === c ? 'scale-125 ring-2 ring-black ring-offset-1' : 'opacity-80'
                    }`}
                  style={{ backgroundColor: c }}
                />
              ))}
            </div>
          </div>

          {errorMsg && (
            <p className="text-xs font-bold text-[#EE6748] text-center bg-[#FDF0ED] p-2 rounded-xl border border-[#EE6748]">
              {errorMsg}
            </p>
          )}

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-xs font-black text-black bg-white hover:bg-stone-50 rounded-2xl border-2 border-black active:translate-y-0.5 transition-all"
            >
              {t.cancel || 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 py-2.5 text-xs font-black text-black bg-[#FABE2C] hover:bg-[#F5B51B] rounded-2xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-wait"
            >
              {isSaving ? (isKh ? 'កំពុងរក្សាទុក...' : 'Saving...') : (isKh ? 'រក្សាទុក' : 'Save Changes')}
            </button>
          </div>
        </form>

        {/* Photo Action Modal: View or Upload */}
        {isPhotoActionOpen && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsPhotoActionOpen(false);
            }}
            className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
          >
            <div className="w-full max-w-xs bg-white rounded-3xl p-5 border-2 border-black shadow-2xl space-y-3.5 text-center relative">
              <div className="flex items-center justify-between pb-2 border-b-2 border-black/10">
                <h4 className="text-xs font-black text-black">
                  {isKh ? 'រូបថតកូន' : 'Child Photo'}
                </h4>
                <button
                  type="button"
                  onClick={() => setIsPhotoActionOpen(false)}
                  className="p-1 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>

              {photoUrl ? (
                <div className="w-20 h-20 rounded-full border-2 border-black overflow-hidden mx-auto shadow-xs bg-[#FAF7EE]">
                  <img src={photoUrl} alt="Preview" className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-20 h-20 rounded-full border-2 border-black overflow-hidden mx-auto shadow-xs bg-[#FAF7EE] flex items-center justify-center text-stone-400">
                  <Camera className="w-8 h-8" />
                </div>
              )}

              <div className="space-y-2 pt-1">
                {photoUrl && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsPhotoActionOpen(false);
                      setIsViewingPhoto(true);
                    }}
                    className="w-full py-2.5 px-3 flex items-center justify-center gap-2 bg-[#FAF7EE] hover:bg-stone-100 border-2 border-black rounded-xl text-xs font-black text-black shadow-xs active:translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Eye className="w-4 h-4 stroke-[2.5]" />
                    <span>{isKh ? 'មើលរូបថត' : 'View Photo'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setIsPhotoActionOpen(false);
                    fileInputRef.current?.click();
                  }}
                  className="w-full py-2.5 px-3 flex items-center justify-center gap-2 bg-[#FABE2C] hover:bg-[#F2AE1C] border-2 border-black rounded-xl text-xs font-black text-black shadow-xs active:translate-y-0.5 transition-all cursor-pointer"
                >
                  <Upload className="w-4 h-4 stroke-[2.5]" />
                  <span>{isKh ? 'បង្ហោះរូបភាពថ្មី' : 'Upload Photo'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Full-Screen Lightbox Photo Viewer */}
        {isViewingPhoto && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsViewingPhoto(false);
            }}
            className="fixed inset-0 z-70 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150"
          >
            <div className="w-full max-w-sm bg-white rounded-3xl p-4 border-2 border-black shadow-2xl relative space-y-3">
              <div className="flex items-center justify-between pb-2 border-b-2 border-black/10">
                <span className="text-xs font-black text-black">
                  {child.nameKh || child.name}
                </span>
                <button
                  type="button"
                  onClick={() => setIsViewingPhoto(false)}
                  className="p-1 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4 stroke-[2.5]" />
                </button>
              </div>

              <div className="w-full aspect-square rounded-2xl border-2 border-black overflow-hidden bg-stone-100 shadow-inner flex items-center justify-center">
                {photoUrl ? (
                  <img src={photoUrl} alt={child.name} className="w-full h-full object-cover" />
                ) : (
                  <Camera className="w-12 h-12 text-stone-400" />
                )}
              </div>

              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsViewingPhoto(false);
                    fileInputRef.current?.click();
                  }}
                  className="flex-1 py-2 px-3 flex items-center justify-center gap-1.5 bg-[#FAF7EE] hover:bg-stone-100 border-2 border-black rounded-xl text-xs font-black text-black active:translate-y-0.5 transition-all cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>{isKh ? 'ប្តូររូបថត' : 'Change Photo'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsViewingPhoto(false)}
                  className="py-2 px-4 bg-black text-white hover:bg-stone-800 rounded-xl text-xs font-black active:translate-y-0.5 transition-all cursor-pointer"
                >
                  {isKh ? 'បិទ' : 'Close'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Delete Confirmation Modal */}
        {showDeleteConfirm && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowDeleteConfirm(false);
            }}
            className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
          >
            <div className="w-full max-w-xs bg-white rounded-3xl p-5 border-2 border-black shadow-2xl space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-[#FDF0ED] border-2 border-black text-[#EE6748] mx-auto flex items-center justify-center">
                <Trash2 className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-sm font-black text-black">
                  {isKh ? 'តើអ្នកប្រាកដជាចង់លុបទិន្នន័យកូននេះទេ?' : 'Delete Child Profile?'}
                </h4>
                <p className="text-xs text-stone-600 font-bold mt-1">
                  {isKh
                    ? `តើអ្នកប្រាកដជាចង់លុបទិន្នន័យរបស់ ${child.nameKh || child.name} ឬ? សកម្មភាពនេះមិនអាចត្រឡប់វិញបានទេ។`
                    : `Are you sure you want to delete ${child.name}? All medical records and vaccine data will be permanently removed.`}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setShowDeleteConfirm(false)}
                  className="w-full py-2 text-xs font-black text-black bg-stone-100 hover:bg-stone-200 border-2 border-black rounded-xl transition-all active:translate-y-0.5 cursor-pointer"
                >
                  {isKh ? 'បោះបង់' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={handleConfirmDelete}
                  className="w-full py-2 text-xs font-black text-white bg-[#EE6748] hover:bg-[#D45537] border-2 border-black rounded-xl transition-all shadow-xs active:translate-y-0.5 cursor-pointer"
                >
                  {isKh ? 'លុបចោល' : 'Confirm'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
