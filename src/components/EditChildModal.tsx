import React, { useState } from 'react';
import { X, Edit, Calendar, Clock, MapPin, Droplets, AlertCircle, Camera } from 'lucide-react';
import { Child, Language } from '../types';
import { translations } from '../data/translations';
import { compressImage } from '../lib/imageUtils';

interface EditChildModalProps {
  child: Child;
  language: Language;
  onSave: (updated: Child) => void;
  onClose: () => void;
}

export const EditChildModal: React.FC<EditChildModalProps> = ({
  child,
  language,
  onSave,
  onClose,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  const [name, setName] = useState(child.name);
  const [birthDate, setBirthDate] = useState(child.birthDate);
  const [birthTime, setBirthTime] = useState(child.birthTime || '08:00');
  const [birthLocation, setBirthLocation] = useState(child.birthLocation || '');
  const [bloodType, setBloodType] = useState<Child['bloodType']>(child.bloodType);
  const [allergies, setAllergies] = useState(child.allergies || '');
  const [photoUrl, setPhotoUrl] = useState(child.photoUrl);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onSave({
      ...child,
      name: name.trim(),
      birthDate,
      birthTime,
      birthLocation: birthLocation.trim(),
      bloodType,
      allergies: allergies.trim() || 'None recorded',
      photoUrl,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border-2 border-black relative my-6 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full border-2 border-black bg-[#FABE2C] flex items-center justify-center text-black">
              <Edit className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-sm font-black text-black">
                {t.editDetail || 'Edit Details'} - {child.name}
              </h3>
              <p className="text-[11px] text-stone-500 font-bold">
                {isKh ? 'កែប្រែព័ត៌មានលម្អិតកុមារ' : 'Update child details'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors">
            <X className="w-4 h-4 stroke-[2.5]" />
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
                {photoUrl ? (
                  <img src={photoUrl} alt="Preview" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                ) : (
                  <Camera className="w-6 h-6 text-stone-400" />
                )}
              </div>
              <span className="text-[11px] text-stone-500 font-bold">
                {isKh ? 'ជ្រើសរើសរូបភាពពីឧបករណ៍របស់អ្នក' : 'Upload a profile picture for your child'}
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-black mb-1">
              {isKh ? 'ឈ្មោះកូន' : "Child's Name"}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white text-black font-bold"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                <span>{t.birthday || 'Birthday'}</span>
              </label>
              <input
                type="date"
                required
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl font-bold text-black"
              />
            </div>
            <div>
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                <span>{isKh ? 'ម៉ោងកើត' : 'Time'}</span>
              </label>
              <input
                type="time"
                value={birthTime}
                onChange={(e) => setBirthTime(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl font-bold text-black"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-black stroke-[2.5]" />
              <span>{t.birthLocation || 'Birth Location'}</span>
            </label>
            <input
              type="text"
              value={birthLocation}
              onChange={(e) => setBirthLocation(e.target.value)}
              className="w-full px-3 py-1.5 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl text-black font-bold"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
                <Droplets className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                <span>{t.bloodType || 'Blood Type'}</span>
              </label>
              <select
                value={bloodType}
                onChange={(e) => setBloodType(e.target.value as Child['bloodType'])}
                className="w-full px-2.5 py-1.5 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl text-black font-bold"
              >
                {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'].map((bt) => (
                  <option key={bt} value={bt}>{bt}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                <span>{t.allergy || 'Allergies'}</span>
              </label>
              <input
                type="text"
                value={allergies}
                onChange={(e) => setAllergies(e.target.value)}
                className="w-full px-2.5 py-1.5 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl text-black font-bold"
              />
            </div>
          </div>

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
              className="flex-1 py-2.5 text-xs font-black text-black bg-[#FABE2C] hover:bg-[#F5B51B] rounded-2xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all"
            >
              {isKh ? 'រក្សាទុក' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
