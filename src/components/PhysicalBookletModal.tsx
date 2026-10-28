import React from 'react';
import { X, Printer, CircleCheck } from 'lucide-react';
import { Child, Language, VaccineDose, getChildName } from '../types';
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
  const isKh = language === 'kh';

  const handlePrint = () => {
    window.print();
  };

  const safeVaccines = child.vaccines || [];
  // Split vaccines cleanly for the 2-page MOH booklet
  // Page 1: Infancy Vaccines (Birth through 14 Weeks, up to ~6 months)
  // Page 2: Older Toddler Vaccines (9 Months through 18 Months + Custom Vaccines)
  const page1Vaccines = safeVaccines.filter((v) => v.recommendedAgeMonths < 9);
  const page2Vaccines = safeVaccines.filter((v) => v.recommendedAgeMonths >= 9);

  // If for any reason filtering is skewed (e.g. all custom), fallback to half/half
  const finalPage1 = page1Vaccines.length > 0 ? page1Vaccines : safeVaccines.slice(0, 8);
  const finalPage2 = page1Vaccines.length > 0 ? page2Vaccines : safeVaccines.slice(8);

  const renderVaccineTable = (vaccinesList: VaccineDose[], pageTitle: string) => (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <h3 className="text-xs font-black uppercase tracking-wider text-black">
          {pageTitle}
        </h3>
        <span className="text-[10px] font-bold text-stone-500">
          MOH Cambodia Standard
        </span>
      </div>

      <div className="border-2 border-black rounded-xl overflow-x-auto text-[11px] shadow-xs print:border-black print:rounded-none">
        <table className="w-full min-w-[500px] text-left border-collapse">
          <thead>
            <tr className="bg-[#FAF7EE] border-b-2 border-black text-black font-black print:bg-stone-100">
              <th className="p-2 border-r border-black">{isKh ? 'ថ្នាំបង្ការ' : 'Vaccine'}</th>
              <th className="p-2 border-r border-black">{isKh ? 'អាយុត្រូវចាក់' : 'Due Age'}</th>
              <th className="p-2 border-r border-black">{isKh ? 'កាលបរិច្ឆេទចាក់' : 'Date Given'}</th>
              <th className="p-2 border-r border-black">{isKh ? 'មន្ទីរពេទ្យ / មណ្ឌល' : 'Hospital / Center'}</th>
              <th className="p-2">{isKh ? 'ស្ថានភាព' : 'Status'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/15">
            {vaccinesList.map((vac) => {
              return (
                <tr key={vac.id} className={vac.isCompleted ? 'bg-[#E8F8F0]/50 print:bg-stone-50' : 'bg-white'}>
                  <td className="p-2 border-r border-black/15 font-bold text-black">
                    <div>{isKh ? vac.nameKh : vac.nameEn}</div>
                    {vac.lotNumber && (
                      <div className="text-[9px] text-stone-500 font-mono mt-0.5">
                        Lot: {vac.lotNumber}
                      </div>
                    )}
                  </td>
                  <td className="p-2 border-r border-black/15 text-stone-600 font-medium">
                    {isKh ? vac.recommendedAgeLabelKh : vac.recommendedAgeLabelEn}
                  </td>
                  <td className="p-2 border-r border-black/15 font-bold">
                    {vac.isCompleted && vac.completedDate ? (
                      <span className="font-mono text-[#1E7B53] print:text-black">
                        {formatDate(vac.completedDate, language)}
                      </span>
                    ) : (
                      <span className="text-stone-400 font-mono font-medium print:text-stone-500">
                        {isKh ? 'គ្រោង៖ ' : 'Due: '}{formatDate(vac.dueDate, language)}
                      </span>
                    )}
                  </td>
                  <td className="p-2 border-r border-black/15">
                    {vac.hospital ? (
                      <div className="font-bold text-[#1E7B53] print:text-black">
                        {vac.hospital}
                      </div>
                    ) : vac.isCompleted ? (
                      <span className="text-[#1E7B53] font-bold print:text-black">MOH Center</span>
                    ) : (
                      <span className="text-stone-300 italic text-[10px] print:text-stone-400">
                        [ ________________ ]
                      </span>
                    )}
                  </td>
                  <td className="p-2">
                    {vac.isCompleted ? (
                      <div className="flex items-center gap-1 text-[#1E7B53] font-black print:text-black">
                        <CircleCheck className="w-3.5 h-3.5 shrink-0" />
                        <span>{isKh ? 'បានចាក់' : 'Completed'}</span>
                      </div>
                    ) : (
                      <span className="text-stone-400 font-bold text-[10px] print:text-stone-500">
                        {isKh ? 'មិនទាន់ចាក់' : 'Pending'}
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
  );

  return (
    <div 
      id="physical-booklet-modal-wrapper"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs overflow-y-auto"
    >
      <div 
        id="physical-booklet-container"
        className="w-full max-w-2xl max-h-[92vh] bg-[#FAF7EE] text-black rounded-3xl p-4 sm:p-6 shadow-2xl border-2 border-black relative my-auto animate-in fade-in zoom-in-95 duration-150 overflow-y-auto select-none print:shadow-none print:border-none print:p-0 print:m-0 print:max-h-none print:bg-white"
      >
        {/* Actions header (hidden when printing) */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b-2 border-black/10 no-print">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black uppercase tracking-wider text-black bg-[#FABE2C] border border-black px-2.5 py-1 rounded-full shadow-xs">
              {isKh ? 'សៀវភៅតាមដានសុខភាពកុមារ' : 'MOH Health Booklet'}
            </span>
            <span className="text-[11px] font-bold text-stone-500">
              {isKh ? '(២ ទំព័រ)' : '(2 Pages)'}
            </span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={handlePrint}
              className="px-2.5 sm:px-3.5 py-1.5 bg-[#FABE2C] hover:bg-[#F5B51B] border-2 border-black rounded-xl text-xs font-black text-black flex items-center gap-1.5 shadow-xs active:translate-y-0.5 transition-all cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 stroke-[2.5]" />
              <span>{isKh ? 'បោះពុម្ព' : 'Print / Save PDF'}</span>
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

        {/* ================= PAGE 1 ================= */}
        <div className="booklet-page-1 bg-white p-4 sm:p-5 rounded-2xl border-2 border-black shadow-sm space-y-4 print:border-none print:p-0 print:shadow-none">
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
          <div className="grid grid-cols-2 gap-2 text-xs border-2 border-black rounded-2xl p-3 bg-[#FAF7EE] print:bg-stone-50 print:rounded-none">
            <div>
              <span className="text-[10px] text-stone-500 font-bold uppercase block">
                {isKh ? 'ឈ្មោះកុមារ / Child Name' : 'Child Name'}:
              </span>
              <span className="font-black text-sm text-black">{getChildName(child, language)}</span>
            </div>
            <div>
              <span className="text-[10px] text-stone-500 font-bold uppercase block">
                {isKh ? 'ភេទ / Sex' : 'Gender'}:
              </span>
              <span className="font-bold text-black uppercase">{child.gender}</span>
            </div>
            <div>
              <span className="text-[10px] text-stone-500 font-bold uppercase block">
                {isKh ? 'ថ្ងៃខែឆ្នាំកំណើត / Birth Date' : 'Birth Date'}:
              </span>
              <span className="font-bold text-black">
                {formatDate(child.birthDate, language)} {child.birthTime}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-stone-500 font-bold uppercase block">
                {isKh ? 'ប្រភេទឈាម / Blood Type' : 'Blood Group'}:
              </span>
              <span className="font-bold text-black font-mono">
                {child.bloodType === 'Unknown' ? (isKh ? 'មិនស្គាល់' : 'Unknown') : child.bloodType}
              </span>
            </div>
            <div className="col-span-2">
              <span className="text-[10px] text-stone-500 font-bold uppercase block">
                {isKh ? 'ទីកន្លែងកើត / Place of Birth' : 'Place of Birth'}:
              </span>
              <span className="font-medium text-black">{child.birthLocation || (isKh ? 'មិនទាន់កត់ត្រា' : 'Not recorded')}</span>
            </div>
          </div>

          {/* Table Part 1 */}
          {renderVaccineTable(
            finalPage1,
            isKh ? 'តារាងចាក់ថ្នាំបង្ការជាតិ (ទារកអាយុ ០ ដល់ ៦ខែ)' : 'National Immunization Record (Infant: Birth to 6 Months)'
          )}

          {/* Page 1 Footer */}
          <div className="pt-2 flex items-center justify-between text-stone-500 text-[10px] border-t border-black/10">
            <span>{isKh ? 'សៀវភៅតាមដានសុខភាពកុមារ - ទំព័រទី ១ នៃ ២' : 'MOH Health Record Book - Page 1 of 2'}</span>
            <span className="font-mono">ID: {child.id.toUpperCase()}</span>
          </div>
        </div>

        {/* ================= PAGE 2 (WITH PRINT PAGE BREAK) ================= */}
        <div className="booklet-page-2 print-page-break bg-white p-4 sm:p-5 rounded-2xl border-2 border-black shadow-sm space-y-4 mt-6 print:mt-0 print:border-none print:p-0 print:shadow-none">
          {/* Page 2 Continuation Header */}
          <div className="border-b-2 border-black pb-2 flex items-center justify-between">
            <div>
              <h2 className="text-xs font-black uppercase text-stone-800 tracking-wider">
                {isKh ? 'ក្រសួងសុខាភិបាលកម្ពុជា • សៀវភៅសុខភាពកុមារ' : 'Kingdom of Cambodia MOH • Child Health Booklet'}
              </h2>
              <p className="text-[11px] font-bold text-black mt-0.5">
                {isKh ? 'តារាងបន្តសម្រាប់កុមារ៖ ' : 'Continued Immunization Record: '}<strong className="text-black">{getChildName(child, language)}</strong>
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-black uppercase px-2 py-0.5 bg-[#FAF7EE] border border-black rounded-lg">
                {isKh ? 'ទំព័រទី ២ / ២' : 'Page 2 of 2'}
              </span>
            </div>
          </div>

          {/* Table Part 2 */}
          {renderVaccineTable(
            finalPage2,
            isKh ? 'តារាងចាក់ថ្នាំបង្ការជាតិ (អាយុ ៩ខែ ដល់ ២ឆ្នាំ + វ៉ាក់សាំងបន្ថែម)' : 'National Immunization Record (9 Months to 2+ Years & Custom Vaccines)'
          )}

          {/* Page 2 Footer */}
          <div className="pt-2 flex items-center justify-between text-stone-500 text-[10px] border-t border-black/10">
            <span>{isKh ? 'សៀវភៅតាមដានសុខភាពកុមារ - ទំព័រទី ២ នៃ ២' : 'MOH Health Record Book - Page 2 of 2'}</span>
            <span>{new Date().toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
