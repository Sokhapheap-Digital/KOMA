import React, { useState } from 'react';
import { X, Phone, Camera, LogOut } from 'lucide-react';
import { Language, ParentProfile } from '../types';
import { translations } from '../data/translations';
import { compressImage } from '../lib/imageUtils';
import { saveErrorMessage } from '../lib/errors';

interface EditParentModalProps {
  parent: ParentProfile;
  language: Language;
  onSave: (updated: ParentProfile) => Promise<void>;
  onClose: () => void;
  onLogout?: () => Promise<void>;
}

export const EditParentModal: React.FC<EditParentModalProps> = ({
  parent,
  language,
  onSave,
  onClose,
  onLogout,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  const [name, setName] = useState(parent.name);
  const [nameKh, setNameKh] = useState(parent.nameKh || (parent.name === 'Sokha' ? 'សុខា' : ''));
  const [phone, setPhone] = useState(parent.phone);
  const [photoUrl, setPhotoUrl] = useState(parent.photoUrl);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const sampleAvatars = [
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  ];

  const [errorMsg, setErrorMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImage(file, 300, 300, 0.8);
        setPhotoUrl(compressed);
      } catch (err) {
        console.error('Failed to compress image:', err);
      }
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;
    if (!name.trim() && !nameKh.trim()) {
      setErrorMsg(isKh ? 'សូមបញ្ចូលឈ្មោះអាណាព្យាបាល។' : 'Please enter parent’s name.');
      return;
    }
    setErrorMsg('');
    setIsSaving(true);

    try {
      await onSave({
        ...parent,
        name: name.trim(),
        nameKh: nameKh.trim() || (name.trim() === 'Sokha' ? 'សុខា' : ''),
        phone: phone.trim(),
        email: parent.email || '',
        address: parent.address || '',
        photoUrl,
      });
    } catch (err) {
      console.error('Failed to update parent profile:', err);
      setErrorMsg(saveErrorMessage(err, isKh));
      setIsSaving(false);
    }
  };

  return (
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto"
    >
      <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border-2 border-black relative my-6 animate-in fade-in zoom-in-95 duration-150">
        {/* Top-Right Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors z-10 cursor-pointer shadow-2xs"
          aria-label="Close"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>

        <form onSubmit={handleSubmit} className="space-y-3 pt-1">
          {/* Photo */}
          <div>
            <label className="block text-xs font-black text-black mb-1.5 flex items-center justify-between pr-8">
              <span>{isKh ? 'រូបថតប្រវត្តិរូប' : 'Profile Picture'}</span>
              <label className="cursor-pointer text-[10px] text-black font-black flex items-center gap-1 bg-white px-2 py-0.5 rounded-full border border-black shadow-xs active:translate-y-0.5">
                <Camera className="w-3 h-3 stroke-[2.5]" />
                <span>{isKh ? 'បង្ហោះរូប' : 'Upload'}</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </label>
            
            <div className="flex items-center gap-3">
              {photoUrl ? (
                <img
                  src={photoUrl}
                  alt="Preview"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover border-2 border-black shadow-xs shrink-0"
                />
              ) : (
                <div className="w-14 h-14 rounded-full border-2 border-black bg-[#FAF7EE] flex items-center justify-center shrink-0 shadow-xs">
                  <Camera className="w-6 h-6 text-stone-400" />
                </div>
              )}
              <div className="flex items-center gap-1.5 flex-wrap">
                {sampleAvatars.map((url, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPhotoUrl(url)}
                    className={`w-8 h-8 rounded-full border-2 transition-all overflow-hidden cursor-pointer ${
                      photoUrl === url ? 'border-black ring-2 ring-black scale-105' : 'border-stone-300 opacity-60'
                    }`}
                  >
                    <img src={url} alt="preset" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-black text-black mb-1">
              {isKh ? 'ឈ្មោះអាណាព្យាបាល (ភាសាអង់គ្លេស)' : 'Parent Name (English)'}
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Sokha Chan"
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white text-black font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-black mb-1">
              {isKh ? 'ឈ្មោះអាណាព្យាបាល (ភាសាខ្មែរ)' : 'Parent Name (Khmer)'}
            </label>
            <input
              type="text"
              value={nameKh}
              onChange={(e) => setNameKh(e.target.value)}
              placeholder="ឧទាហរណ៍៖ ចៀវ"
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl focus:outline-none focus:bg-white text-black font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-black stroke-[2.5]" />
              <span>{isKh ? 'លេខទូរស័ព្ទ' : 'Phone Number'}</span>
            </label>
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="e.g. 012 345 678"
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl text-black font-bold focus:outline-none focus:bg-white"
            />
          </div>

          {/* Log Out Button under Phone Number */}
          {onLogout && (
            <div className="pt-1">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(true)}
                className="w-full py-2.5 px-3 bg-[#FDF0ED] hover:bg-[#FCE2DC] text-[#EE6748] font-black rounded-2xl border-2 border-[#EE6748] transition-all flex items-center justify-center gap-2 text-xs shadow-xs active:translate-y-0.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4 stroke-[2.5]" />
                <span>{isKh ? 'ចាកចេញពីគណនី (Log Out)' : 'Log Out'}</span>
              </button>
            </div>
          )}

          {errorMsg && (
            <p className="text-xs font-bold text-[#EE6748] text-center bg-[#FDF0ED] p-2 rounded-xl border border-[#EE6748]">
              {errorMsg}
            </p>
          )}

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-xs font-black text-black bg-white hover:bg-stone-50 rounded-2xl border-2 border-black active:translate-y-0.5 transition-all cursor-pointer"
            >
              {t.cancel || 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="flex-1 py-2.5 text-xs font-black text-black bg-[#FABE2C] hover:bg-[#F5B51B] rounded-2xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-wait"
            >
              {isSaving ? (isKh ? 'កំពុងរក្សាទុក...' : 'Saving...') : (isKh ? 'រក្សាទុក' : 'Save Changes')}
            </button>
          </div>
        </form>

        {/* Confirmation Modal before Logout */}
        {showLogoutConfirm && (
          <div
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowLogoutConfirm(false);
            }}
            className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-150"
          >
            <div className="w-full max-w-xs bg-white rounded-3xl p-5 border-2 border-black shadow-2xl space-y-4 text-center">
              <div className="w-12 h-12 rounded-full bg-[#FDF0ED] border-2 border-black text-[#EE6748] mx-auto flex items-center justify-center">
                <LogOut className="w-6 h-6 stroke-[2.5]" />
              </div>
              <div>
                <h4 className="text-sm font-black text-black">
                  {isKh ? 'តើអ្នកពិតជាចង់ចាកចេញមែនទេ?' : 'Confirm Log Out?'}
                </h4>
                <p className="text-xs text-stone-500 font-medium mt-1">
                  {isKh ? 'តើអ្នកប្រាកដថាចង់ចាកចេញពីគណនីនេះមែនទេ?' : 'Are you sure you want to log out of your account?'}
                </p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowLogoutConfirm(false)}
                  className="flex-1 py-2 text-xs font-black text-black bg-white hover:bg-stone-50 rounded-xl border-2 border-black active:translate-y-0.5 transition-all cursor-pointer"
                >
                  {isKh ? 'បោះបង់' : 'Cancel'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowLogoutConfirm(false);
                    onClose();
                    onLogout?.();
                  }}
                  className="flex-1 py-2 text-xs font-black text-white bg-[#EE6748] hover:bg-[#E05333] rounded-xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all cursor-pointer"
                >
                  {isKh ? 'ចាកចេញ' : 'Log Out'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
