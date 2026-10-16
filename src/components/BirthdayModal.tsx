import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, Shield, Award, X } from 'lucide-react';
import { Child, Language, getChildName } from '../types';
import { translations } from '../data/translations';

interface BirthdayModalProps {
  child: Child;
  language: Language;
  onClose: () => void;
}

export const BirthdayModal: React.FC<BirthdayModalProps> = ({
  child,
  language,
  onClose,
}) => {
  const t = translations[language];

  useEffect(() => {
    // Blast celebratory confetti
    const count = 200;
    const defaults = {
      origin: { y: 0.7 },
      zIndex: 9999,
    };

    function fire(particleRatio: number, opts: confetti.Options) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  }, [child]);

  const triggerMoreConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      zIndex: 9999,
    });
  };

  return (
    <div 
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
    >
      <div 
        id="birthday-celebration-card"
        className="w-full max-w-sm bg-white rounded-3xl p-6 shadow-2xl border-2 border-black relative text-center overflow-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1.5 rounded-full border border-black bg-[#FAF7EE] text-black hover:bg-stone-100 transition-colors"
          aria-label="Close"
        >
          <X className="w-4 h-4 stroke-[2.5]" />
        </button>

        {/* Header */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FABE2C] border border-black text-black rounded-full text-xs font-black tracking-widest uppercase mb-2 shadow-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t.happyBirthday || 'HAPPY BIRTHDAY'}</span>
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        {/* Kid's name */}
        <h2 className="text-2xl font-black text-black tracking-tight mt-1 mb-2">
          {getChildName(child, language)}
        </h2>

        {/* Animated Cake Box */}
        <div 
          onClick={triggerMoreConfetti}
          className="my-3 py-3 px-3 bg-[#FEF3D6] border-2 border-black rounded-2xl cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform relative shadow-xs"
          title="Tap to blow candles!"
        >
          <div className="relative mx-auto w-32 h-32 flex items-center justify-center">
            <svg viewBox="0 0 160 160" className="w-full h-full drop-shadow-xs">
              {/* Plate */}
              <ellipse cx="80" cy="142" rx="68" ry="12" fill="#FFFFFF" stroke="#18181B" strokeWidth="2.5" />
              <ellipse cx="80" cy="140" rx="60" ry="9" fill="#FAF7EE" />

              {/* Bottom Tier */}
              <rect x="30" y="98" width="100" height="38" rx="8" fill="#EE6748" stroke="#18181B" strokeWidth="2.5" />
              <path d="M30 110 Q40 118 50 110 Q60 118 70 110 Q80 118 90 110 Q100 118 110 110 Q120 118 130 110 L130 98 L30 98 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
              <circle cx="45" cy="124" r="3.5" fill="#FABE2C" />
              <circle cx="65" cy="124" r="3.5" fill="#36B37E" />
              <circle cx="80" cy="124" r="3.5" fill="#4AAEE8" />
              <circle cx="95" cy="124" r="3.5" fill="#FABE2C" />
              <circle cx="115" cy="124" r="3.5" fill="#36B37E" />

              {/* Top Tier */}
              <rect x="45" y="65" width="70" height="34" rx="6" fill="#FABE2C" stroke="#18181B" strokeWidth="2.5" />
              <path d="M45 76 Q55 83 65 76 Q75 83 80 76 Q85 83 95 76 Q105 83 115 76 L115 65 L45 65 Z" fill="#FFFFFF" stroke="#18181B" strokeWidth="2" />
              <circle cx="58" cy="88" r="2.5" fill="#EE6748" />
              <circle cx="80" cy="88" r="2.5" fill="#36B37E" />
              <circle cx="102" cy="88" r="2.5" fill="#4AAEE8" />

              {/* Candles */}
              <rect x="58" y="42" width="6" height="24" rx="2" fill="#4AAEE8" stroke="#18181B" strokeWidth="1.5" />
              <path d="M61 42 Q58 33 61 28 Q64 33 61 42" fill="#EE6748" className="animate-pulse" />
              <circle cx="61" cy="33" r="2" fill="#FEF08A" className="animate-ping opacity-75" />

              <rect x="77" y="38" width="6" height="28" rx="2" fill="#36B37E" stroke="#18181B" strokeWidth="1.5" />
              <path d="M80 38 Q77 26 80 20 Q83 26 80 38" fill="#FABE2C" className="animate-pulse" />
              <circle cx="80" cy="27" r="2.5" fill="#FEF08A" className="animate-ping opacity-90" />

              <rect x="96" y="42" width="6" height="24" rx="2" fill="#EE6748" stroke="#18181B" strokeWidth="1.5" />
              <path d="M99 42 Q96 33 99 28 Q102 33 99 42" fill="#FABE2C" className="animate-pulse" />
              <circle cx="99" cy="33" r="2" fill="#FEF08A" className="animate-ping opacity-75" />
            </svg>
          </div>
          <p className="text-[11px] font-black text-black mt-1">
            {language === 'kh' ? '🎂 ចុចលើនំដើម្បីបាញ់កាំជ្រួចអបអរ!' : '🎂 Tap cake to blow candles & pop confetti!'}
          </p>
        </div>

        {/* Wishes text */}
        <div className="bg-[#FAF7EE] border-2 border-black rounded-2xl p-3.5 my-3 text-left">
          <div className="flex items-center gap-1.5 text-xs font-black text-black mb-1">
            <Heart className="w-4 h-4 text-[#EE6748] fill-[#EE6748]" />
            <span>KOMA Health Wishes</span>
          </div>
          <p className="text-xs text-stone-700 font-bold leading-relaxed">
            {language === 'kh'
              ? `KOMA សូមប្រសិទ្ធពរជ័យសិរីសួស្តីដល់កូនរបស់អ្នក ${getChildName(child, language)} ក្នុងថ្ងៃខួបកំណើតគម្រប់ខួបនេះ! សូមឱ្យកូនមានសុខភាពល្អបរិបូរណ៍ ប្រាជ្ញាឈ្លាសវៃ សុវត្ថិភាព និងមានអនាគតភ្លឺស្វាង!`
              : `KOMA warmly wishes dear ${getChildName(child, language)} boundless happiness, strong immunity, wisdom, protection, and a bright, joyful journey through life!`}
          </p>
          <div className="flex items-center gap-3 mt-2.5 pt-2 border-t-2 border-black/10 text-[10px] text-stone-600 font-bold">
            <span className="inline-flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-[#36B37E] stroke-[2.5]" />
              {language === 'kh' ? 'សុវត្ថិភាព' : 'Safe & Protected'}
            </span>
            <span className="inline-flex items-center gap-1">
              <Award className="w-3.5 h-3.5 text-[#4AAEE8] stroke-[2.5]" />
              {language === 'kh' ? 'លូតលាស់ល្អ' : 'Healthy Growth'}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button
          id="btn-celebrate-done"
          onClick={() => {
            triggerMoreConfetti();
            setTimeout(onClose, 600);
          }}
          className="w-full py-3 px-4 bg-[#FABE2C] hover:bg-[#F5B51B] text-black font-black text-sm rounded-2xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
        >
          <Sparkles className="w-4 h-4 stroke-[2.5]" />
          <span>{t.celebrate || 'Celebrate!'}</span>
        </button>
      </div>
    </div>
  );
};
