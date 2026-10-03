import React from 'react';
import { X, Printer, CheckCircle2 } from 'lucide-react';
import { Child, Language } from '../types';
import { translations } from '../data/translations';
import { formatDate } from '../data/cambodiaVaccineSchedule';

interface PhysicalBookletModalProps {
  child: Child;
  language: Language;
  onClose: () => void;
}

export const PhysicalBookletModal: React.FC<PhysicalBookletModalProps> = ({
  child,
  language,
  onClose,
}) => {
  const t = translations[language];

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
      <div 
        id="physical-booklet-container"
        className="w-full max-w-xl lg:max-w-2xl max-h-[92vh] bg-[#FAF7EE] text-black rounded-3xl p-4 sm:p-6 shadow-2xl border-2 border-black relative my-auto animate-in fade-in zoom-in-95 duration-150 overflow-y-auto select-none"
      >
        {/* Actions header (hidden when printing) */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b-2 border-black/10 no-print">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-black bg-[#FABE2C] border border-black px-2.5 py-1 rounded-full shadow-xs">
              {language === 'kh' ? 'សៀវភៅតាមដានសុខភាពកុមារ' : 'MOH Health Booklet'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 bg-white hover:bg-stone-50 border-2 border-black rounded-xl text-xs font-black text-black flex items-center gap-1.5 shadow-xs active:translate-y-0.5 transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{t.printOrExport || 'Print / Export'}</span>
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full border-2 border-black bg-white hover:bg-stone-100 text-black transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </div>

        {/* Official Cambodian MOH Card Frame */}
        <div className="bg-white p-4 sm:p-5 rounded-2xl border-2 border-black shadow-sm space-y-4 print:border-none print:p-0">
          {/* Cambodian National Emblem Header */}
          <div className="text-center border-b-2 border-black pb-3">
            <p className="font-bold text-xs tracking-wider text-stone-700">
              ព្រះរាជាណាចក្រកម្ពុជា
            </p>
            <p className="font-semibold text-[11px] tracking-wide text-stone-600">
              ជាតិ សាសនា ព្រះមហាក្សត្រ
            </p>
            <div className="w-16 h-0.5 bg-stone-700 mx-auto my-1"></div>
            <p className="font-bold text-xs text-stone-800 uppercase">
              ក្រសួងសុខាភិបាល (MINISTRY OF HEALTH)
            </p>
            <h1 className="text-base font-black text-stone-900 uppercase mt-1 tracking-tight">
              សៀវភៅតាមដានសុខភាពកុមារ
            </h1>
            <p className="text-[10px] font-bold text-stone-500 uppercase tracking-widest">
              CARNET DE SANTÉ INFANTILE • CHILD HEALTH RECORD BOOK
            </p>
          </div>

          {/* Child Profile Box inside Card */}
          <div className="grid grid-cols-2 gap-2 text-xs border-2 border-black rounded-2xl p-3 bg-[#FAF7EE]">
            <div>
              <span className="text-[10px] text-stone-500 font-bold uppercase block">
                {language === 'kh' ? 'ឈ្មោះកុមារ / Child Name' : 'Child Name'}:
              </span>
              <span className="font-black text-sm text-black">{child.name}</span>
            </div>
            <div>
              <span className="text-[10px] text-stone-500 font-bold uppercase block">
                {language === 'kh' ? 'ភេទ / Sex' : 'Gender'}:
              </span>
              <span className="font-bold text-black uppercase">{child.gender}</span>
            </div>
            <div>
              <span className="text-[10px] text-stone-500 font-bold uppercase block">
                {language === 'kh' ? 'ថ្ងៃខែឆ្នាំកំណើត / Birth Date' : 'Birth Date'}:
              </span>
              <span className="font-bold text-black">
                {formatDate(child.birthDate, language)} {child.birthTime}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-stone-500 font-bold uppercase block">
                {language === 'kh' ? 'ប្រភេទឈាម / Blood Type' : 'Blood Group'}:
              </span>
              <span className="font-bold text-black font-mono">{child.bloodType}</span>
            </div>
            <div className="col-span-2">
              <span className="text-[10px] text-stone-500 font-bold uppercase block">
                {language === 'kh' ? 'ទីកន្លែងកើត / Place of Birth' : 'Place of Birth'}:
              </span>
              <span className="font-medium text-black">{child.birthLocation}</span>
            </div>
          </div>

          {/* Official Immunization Record Table with responsive horizontal scroll */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-xs font-black uppercase tracking-wider text-black">
                {language === 'kh' ? 'តារាងចាក់ថ្នាំបង្ការជាតិ' : 'National Immunization Record'}
              </h3>
              <span className="text-[10px] font-bold text-stone-500">
                MOH Cambodia Standard
              </span>
            </div>

            <div className="border-2 border-black rounded-xl overflow-x-auto text-[11px] shadow-xs">
              <table className="w-full min-w-[500px] text-left border-collapse">
                <thead>
                  <tr className="bg-[#FAF7EE] border-b-2 border-black text-black font-black">
                    <th className="p-2 border-r border-black">{language === 'kh' ? 'ថ្នាំបង្ការ' : 'Vaccine'}</th>
                    <th className="p-2 border-r border-black">{language === 'kh' ? 'អាយុត្រូវចាក់' : 'Due Age'}</th>
                    <th className="p-2 border-r border-black">{language === 'kh' ? 'កាលបរិច្ឆេទចាក់' : 'Date Given'}</th>
                    <th className="p-2">{language === 'kh' ? 'មណ្ឌលសុខភាព' : 'Hospital'}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/10">
                  {child.vaccines.map((vac) => {
                    return (
                      <tr key={vac.id} className={vac.isCompleted ? 'bg-[#E8F8F0]/50' : 'bg-white'}>
                        <td className="p-2 border-r border-black/10 font-bold text-black">
                          {vac.nameEn}
                        </td>
                        <td className="p-2 border-r border-black/10 text-stone-600 font-medium">
                          {vac.recommendedAgeLabelEn}
                        </td>
                        <td className="p-2 border-r border-black/10 font-bold">
                          {vac.isCompleted && vac.completedDate ? (
                            <span className="font-mono text-[#1E7B53]">
                              {formatDate(vac.completedDate, language)}
                            </span>
                          ) : (
                            <span className="text-stone-400 font-mono font-medium">
                              Due: {formatDate(vac.dueDate, language)}
                            </span>
                          )}
                        </td>
                        <td className="p-2">
                          {vac.isCompleted ? (
                            <div className="flex items-center gap-1 text-[#1E7B53] font-bold truncate">
                              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{vac.hospital || 'MOH Center'}</span>
                            </div>
                          ) : (
                            <span className="text-stone-300 italic text-[10px]">
                              [ ____________ ]
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Official Stamp */}
          <div className="pt-2 flex items-center justify-between text-stone-500 text-[10px] flex-wrap gap-2">
            <div className="border border-black p-2 rounded-xl bg-[#FAF7EE] w-44">
              <span className="block font-black text-black">ក្រសួងសុខាភិបាលកម្ពុជា</span>
              <span>National Immunization Program Verification</span>
            </div>
            <div className="text-right border-2 border-dashed border-[#1E7B53] p-2 rounded-xl text-[#1E7B53] font-bold rotate-[-2deg]">
              <span>OFFICIAL DIGITAL RECORD</span>
              <br />
              <span className="font-mono text-[9px]">ID: {child.id.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
