import React, { useState } from 'react';
import { X, User, Phone, Mail, MapPin, Camera } from 'lucide-react';
import { Language, ParentProfile } from '../types';
import { translations } from '../data/translations';
import { compressImage } from '../lib/imageUtils';

interface EditParentModalProps {
  parent: ParentProfile;
  language: Language;
  onSave: (updated: ParentProfile) => void;
  onClose: () => void;
}

export const EditParentModal: React.FC<EditParentModalProps> = ({
  parent,
  language,
  onSave,
  onClose,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  const [name, setName] = useState(parent.name);
  const [nameKh, setNameKh] = useState(parent.nameKh || (parent.name === 'Cheav' ? 'ចៀវ' : parent.name === 'Soucheav' ? 'ស៊ូចៀវ' : parent.name === 'Sokha' ? 'សុខា' : ''));
  const [phone, setPhone] = useState(parent.phone);
  const [email, setEmail] = useState(parent.email);
  const [address, setAddress] = useState(parent.address);
  const [photoUrl, setPhotoUrl] = useState(parent.photoUrl);

  const sampleAvatars = [
    'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  ];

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
    if (!name.trim() && !nameKh.trim()) return;

    onSave({
      name: name.trim(),
      nameKh: nameKh.trim() || (name.trim() === 'Cheav' ? 'ចៀវ' : name.trim() === 'Soucheav' ? 'ស៊ូចៀវ' : name.trim() === 'Sokha' ? 'សុខា' : undefined),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      photoUrl,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border-2 border-black relative my-6 animate-in fade-in zoom-in-95 duration-150">
        <div className="flex items-center justify-between pb-3 border-b-2 border-black/10">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full border-2 border-black bg-[#FABE2C] flex items-center justify-center text-black">
              <User className="w-5 h-5 stroke-[2.5]" />
            </div>
            <div>
              <h3 className="text-sm font-black text-black">
                {t.editProfile || 'Edit Profile'}
              </h3>
              <p className="text-[11px] text-stone-500 font-bold">
                {isKh ? 'ព័ត៌មានអាណាព្យាបាល' : 'Parent Profile'}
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
              <span>{isKh ? 'រូបថតប្រវត្តិរូប' : 'Profile Picture'}</span>
              <label className="cursor-pointer text-[10px] text-black font-black flex items-center gap-1 bg-white px-2 py-0.5 rounded-full border border-black shadow-xs active:translate-y-0.5">
                <Camera className="w-3 h-3 stroke-[2.5]" />
                <span>{isKh ? 'បង្ហោះរូប' : 'Upload'}</span>
                <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
              </label>
            </label>
            
            <div className="flex items-center gap-3">
              <img
                src={photoUrl}
                alt="Preview"
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-full object-cover border-2 border-black shadow-xs shrink-0"
              />
              <div className="flex items-center gap-1.5 flex-wrap">
                {sampleAvatars.map((url, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setPhotoUrl(url)}
                    className={`w-8 h-8 rounded-full border-2 transition-all overflow-hidden ${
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
              placeholder="e.g. Cheav"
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
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl text-black font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-black stroke-[2.5]" />
              <span>{isKh ? 'អ៊ីមែល' : 'Email Address'}</span>
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl text-black font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-black text-black mb-1 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-black stroke-[2.5]" />
              <span>{isKh ? 'អាសយដ្ឋាន' : 'Address'}</span>
            </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full px-3 py-2 text-xs bg-[#FAF7EE] border-2 border-black rounded-2xl text-black font-bold"
            />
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
