export interface VaccineInfoDetail {
  category: string;
  nameEn: string;
  nameKh: string;
  advantagesEn: string[];
  advantagesKh: string[];
  risksEn: string[];
  risksKh: string[];
}

export const VACCINE_INFO_MAP: Record<string, VaccineInfoDetail> = {
  bcg: {
    category: 'BCG',
    nameEn: 'BCG (Tuberculosis)',
    nameKh: 'BCG (ជំងឺរបេង)',
    advantagesEn: [
      'Provides lifelong foundational protection against severe, life-threatening forms of tuberculosis.',
      'Prevents tubercular meningitis (brain infection) and disseminated miliary TB in infants and young children.',
      'Recommended by WHO and Cambodia Ministry of Health to be administered within 24 hours of birth.',
    ],
    advantagesKh: [
      'ផ្តល់ការការពារដ៏រឹងមាំមួយជីវិតប្រឆាំងនឹងជំងឺរបេងធ្ងន់ធ្ងរ ដែលអាចគំរាមកំហែងដល់អាយុជីវិតកុមារ។',
      'ការពារកុំឱ្យកើតជំងឺរលាកស្រោមខួរក្បាលរបេង និងជំងឺរបេងសាយភាយក្នុងសរីរាង្គទារក។',
      'ក្រសួងសុខាភិបាលកម្ពុជា និងអង្គការ WHO ណែនាំឱ្យចាក់ក្នុងរង្វង់ ២៤ ម៉ោងដំបូងក្រោយសម្រាល។',
    ],
    risksEn: [
      'Normal reaction: A small red papule/blister appears at the injection site after 2–4 weeks and heals into a tiny permanent scar.',
      'Mild localized soreness or slight swelling of lymph nodes under the armpit.',
      'Do not apply ointment, band-aid, or squeeze the blister; keep it clean and dry with normal bath water.',
    ],
    risksKh: [
      'ប្រតិកម្មធម្មតា៖ ដំបៅក្រហមតូច ឬពងទឹកនឹងលេចឡើងនៅកន្លែងចាក់ក្រោយ ២-៤ សប្តាហ៍ ហើយក្លាយជាស្នាមជាំតូចមួយ (ជាសញ្ញាថាថ្នាំមានប្រសិទ្ធភាព)។',
      'អាចមានឈឺចាប់ស្រាល ឬហើមកូនកណ្តុរនៅក្រោមក្លៀកបន្តិចបន្តួច។',
      'ហាមលាបថ្នាំ ហាមបិទបង់ ឬច្របាច់ពងទឹកនោះឡើយ គ្រាន់តែលាងសម្អាតដោយទឹកស្អាតធម្មតាពេលងូតទឹក។',
    ],
  },

  hepb: {
    category: 'OTHER',
    nameEn: 'Hepatitis B (HepB)',
    nameKh: 'រលាកថ្លើមបេ (HepB)',
    advantagesEn: [
      'Prevents transmission of Hepatitis B virus from mother to baby during birth (vertical transmission).',
      'Shields against chronic liver infection, liver cirrhosis, and hepatocellular cancer later in adult life.',
      'Most effective when given within the first 24 hours after delivery.',
    ],
    advantagesKh: [
      'ការពារការចម្លងវីរុសរលាកថ្លើមប្រភេទ បេ ពីម្តាយទៅកូនពេលសម្រាល។',
      'ការពារកូនពីជំងឺខូចថ្លើមរ៉ាំរ៉ៃ ក្រិនថ្លើម និងមហារីកថ្លើមពេលធំឡើង។',
      'មានប្រសិទ្ធភាពខ្ពស់បំផុតនៅពេលចាក់ក្នុងរយៈពេល ២៤ ម៉ោងដំបូងក្រោយសម្រាល។',
    ],
    risksEn: [
      'Mild tenderness, slight redness, or low-grade warmth at the injection site on the thigh.',
      'Low-grade fever in rare cases, resolving naturally within 24–48 hours.',
      'Extremely safe vaccine with very few reported adverse side effects.',
    ],
    risksKh: [
      'រមាស់ ឡើងក្រហម ឬឈឺតិចតួចនៅត្រង់កន្លែងចាក់លើភ្លៅ។',
      'អាចមានក្តៅខ្លួនស្រាលក្នុងករណីកម្រ ដែលនឹងបាត់ទៅវិញក្នុងរយៈពេល ២៤-៤៨ ម៉ោង។',
      'ជាវ៉ាក់សាំងដែលមានសុវត្ថិភាពខ្ពស់បំផុត និងកម្រមានផលរំខានធ្ងន់ធ្ងរណាស់។',
    ],
  },

  pentavalent: {
    category: 'HIB',
    nameEn: 'Pentavalent (DTP-HepB-Hib)',
    nameKh: 'ថ្នាំបង្ការ ៥ មុខ (Pentavalent: DTP-HepB-Hib)',
    advantagesEn: [
      '5-in-1 combo vaccine protecting against Diphtheria, Tetanus, Pertussis (whooping cough), Hepatitis B, and Hib pneumonia/meningitis.',
      'Dramatically reduces the risk of airway blockage, locked jaw spasms, severe coughing fits, and bacterial brain infection.',
      'Reduces the number of clinic injections required, saving distress for the baby.',
    ],
    advantagesKh: [
      'ការពារជំងឺកាចសាហាវ ៥ មុខក្នុងម្ជុលតែមួយ៖ ខាន់ស្លាក់, តេតាណូស, ក្អកមាន់, រលាកថ្លើមបេ, និងរលាកសួត/រលាកស្រោមខួរក្បាល Hib។',
      'កាត់បន្ថយហានិភ័យស្ទះផ្លូវដង្ហើម រមួលសាច់ដុំជាប់ថ្គាម ក្អកដង្ហក់ និងជំងឺខួរក្បាលធ្ងន់ធ្ងរ។',
      'កាត់បន្ថយការចាក់ថ្នាំច្រើនម្ជុល ជួយឱ្យកូនមិនសូវឈឺចាប់ច្រើនដង។',
    ],
    risksEn: [
      'Common mild fever (37.5°C–38.5°C) within 24–48 hours after vaccination.',
      'Redness, firmness, swelling, or tenderness at the injection site on the thigh.',
      'Temporary fussiness, crying, drowsiness, or loss of appetite for 1–2 days (offer extra breastmilk and cool compresses).',
    ],
    risksKh: [
      'ក្ដៅខ្លួនស្រាលទៅមធ្យម (៣៧.៥°C–៣៨.៥°C) ក្នុងរង្វង់ ២៤–៤៨ ម៉ោងក្រោយចាក់។',
      'ហើម ក្រហម ឬឈឺនៅកន្លែងចាក់លើភ្លៅ។',
      'កូនអាចមួរម៉ៅ យំរករឿង ងងុយគេង ឬមិនសូវបៅ ១-២ ថ្ងៃ (បំបៅដោះបន្ថែម និងជូតខ្លួនដោយកន្សែងសើម)។',
    ],
  },

  opv: {
    category: 'OPV',
    nameEn: 'OPV (Oral Polio Vaccine)',
    nameKh: 'វ៉ាក់សាំងស្វិតដៃជើងដំណក់ (OPV)',
    advantagesEn: [
      'Protects children from Poliovirus, preventing irreversible physical muscle paralysis and permanent limb deformities.',
      'Given easily as sweet liquid drops in the mouth without painful needle injections.',
      'Induces excellent local mucosal gut immunity, preventing the virus from spreading in the community.',
    ],
    advantagesKh: [
      'ការពារកុមារពីវីរុសស្វិតដៃជើង មិនឱ្យពិការភាពអចិន្ត្រៃយ៍ និងខូចទ្រង់ទ្រាយជើងដៃមួយជីវិត។',
      'ផ្តល់ឱ្យដោយបន្តក់ចូលមាត់យ៉ាងងាយស្រួល មិនបង្កការឈឺចាប់ដោយសារម្ជុលចាក់ឡើយ។',
      'បង្កើតភាពស៊ាំខ្លាំងក្នុងពោះវៀន ទប់ស្កាត់ការឆ្លងរាលដាលក្នុងសហគមន៍។',
    ],
    risksEn: [
      'Virtually side-effect free; well tolerated by infants of all ages.',
      'Mild, self-limiting loose stools or mild tummy fussiness may occur very rarely.',
      'Wait 15–30 minutes after oral drops before feeding milk or hot liquids.',
    ],
    risksKh: [
      'ស្ទើរតែគ្មានផលរំខានអ្វីទាំងអស់ និងត្រូវជាមួយសារពាង្គកាយទារកយ៉ាងល្អ។',
      'កម្រណាស់អាចមានរាកតិចតួច ឬតឹងពោះបន្តិចបន្តួច។',
      'រង់ចាំប្រហែល ១៥–៣០ នាទីក្រោយបន្តក់ថ្នាំសឹមបំបៅដោះកូន។',
    ],
  },

  ipv: {
    category: 'OTHER',
    nameEn: 'IPV (Inactivated Polio Vaccine)',
    nameKh: 'វ៉ាក់សាំងស្វិតដៃជើងប្រភេទចាក់ (IPV)',
    advantagesEn: [
      'Provides direct, robust bloodstream immunity against all three Poliovirus serotypes (Types 1, 2, and 3).',
      'Works in tandem with OPV to ensure 100% complete population-level eradication of polio.',
      'Made from inactivated (killed) virus, so it carries zero risk of vaccine-derived paralysis.',
    ],
    advantagesKh: [
      'ផ្តល់ភាពស៊ាំដ៏រឹងមាំក្នុងចរន្តឈាម ការពារវីរុសស្វិតដៃជើងទាំង ៣ ប្រភេទ។',
      'ជួយបំពេញបន្ថែមជាមួយថ្នាំដំណក់ OPV ដើម្បីលុបបំបាត់ជំងឺស្វិតដៃជើង ១០០%។',
      'ផលិតពីវីរុសអសកម្ម (សម្លាប់មេរោគ) ធានាសុវត្ថិភាពខ្ពស់បំផុត។',
    ],
    risksEn: [
      'Mild soreness, redness, or induration at the injection site.',
      'Occasional mild fever (37.5°C) within 24 hours.',
      'Generally very well tolerated with minimal discomfort.',
    ],
    risksKh: [
      'ឈឺស្រាលៗ ឡើងក្រហម ឬឡើងរឹងបន្តិចនៅត្រង់កន្លែងចាក់។',
      'ពេលខ្លះអាចមានក្តៅខ្លួនស្រាលក្នុងរយៈពេល ២៤ ម៉ោង។',
      'ទូទៅកូនមានអារម្មណ៍ធូរស្រាលលឿន មិនបង្កបញ្ហាធ្ងន់ធ្ងរឡើយ។',
    ],
  },

  pcv: {
    category: 'PCV',
    nameEn: 'PCV (Pneumococcal Conjugate Vaccine)',
    nameKh: 'វ៉ាក់សាំងការពារជំងឺរលាកសួត (PCV)',
    advantagesEn: [
      'Protects against Streptococcus pneumoniae, the leading bacterial cause of deadly pneumonia in children under 5.',
      'Prevents invasive pneumococcal diseases including bacteremia (blood poisoning) and middle ear infections (otitis media).',
      'Protects delicate infant lungs and reduces hospital admissions in Cambodia.',
    ],
    advantagesKh: [
      'ការពារប្រឆាំងនឹងមេរោគ Streptococcus pneumoniae ដែលជាមូលហេតុចម្បងនៃជំងឺរលាកសួតធ្ងន់ធ្ងរលើកុមារអាយុក្រោម ៥ ឆ្នាំ។',
      'ការពារជំងឺឆ្លងចូលឈាម (Bacteremia) និងការរលាកត្រចៀកកណ្តាល។',
      'ការពារសួតរបស់ទារក និងកាត់បន្ថយការសម្រាកព្យាបាលនៅមន្ទីរពេទ្យ។',
    ],
    risksEn: [
      'Mild fever, irritability, or decreased appetite for 24–48 hours.',
      'Redness, firmness, or tenderness at the injection site on the thigh.',
      'Keep child comfortable with light clothing and plenty of fluids.',
    ],
    risksKh: [
      'ក្តៅខ្លួនស្រាល កូនមួរម៉ៅ ឬញ៉ាំតិចជាងមុនក្នុងរយៈពេល ២៤-៤៨ ម៉ោង។',
      'ឡើងក្រហម រឹង ឬឈឺនៅកន្លែងចាក់លើភ្លៅ។',
      'ស្លៀកសម្លៀកបំពាក់ស្តើងៗ និងឱ្យកូនបៅទឹកដោះឱ្យបានញឹកញាប់។',
    ],
  },

  mr: {
    category: 'OTHER',
    nameEn: 'Measles & Rubella (MR)',
    nameKh: 'វ៉ាក់សាំងកញ្ជ្រិល និងស្អូច (MR)',
    advantagesEn: [
      'Shields your child against Measles—a dangerous, highly contagious virus causing severe fever, pneumonia, blindness, and brain damage.',
      'Protects against Rubella (German Measles), preventing congenital birth defects in future pregnancies.',
      'Over 95% effectiveness in achieving lifetime immunity after the 2-dose national schedule.',
    ],
    advantagesKh: [
      'ការពារកូនពីជំងឺកញ្ជ្រិល ដែលជាមេរោគឆ្លងខ្លាំង បង្កគ្រុនក្តៅខ្លាំង រលាកសួត ពិការភ្នែក និងខូចខួរក្បាល។',
      'ការពារជំងឺស្អូច (Rubella) ទប់ស្កាត់ការឆ្លងបង្កពិការភាពពីកំណើតលើទារក។',
      'មានប្រសិទ្ធភាពលើសពី ៩៥% ក្នុងការផ្តល់ភាពស៊ាំការពារមួយជីវិតក្រោយចាក់គ្រប់ ២ ដូស។',
    ],
    risksEn: [
      'Delayed mild reaction: A low fever or faint pink rash may appear 5–12 days post-vaccination (normal sign of immune learning).',
      'Temporary mild swelling of lymph nodes in the neck.',
      'Usually resolves completely within 2–3 days without special medication.',
    ],
    risksKh: [
      'ប្រតិកម្មយឺតធម្មតា៖ គ្រុនក្តៅស្រាល ឬកន្ទួលក្រហមស្តើងៗអាចលេចឡើងនៅថ្ងៃទី ៥ ដល់ ១២ ក្រោយចាក់ (ជាសញ្ញាថាប្រព័ន្ធការពារកំពុងបង្កើតភាពស៊ាំ)។',
      'អាចមានហើមកូនកណ្តុរនៅកញ្ចឹងកបន្តិចបន្តួច។',
      'ជាសះស្បើយទៅវិញដោយខ្លួនឯងក្នុងរយៈពេល ២-៣ ថ្ងៃដោយមិនបាច់ប្រើថ្នាំពិសេស។',
    ],
  },

  je: {
    category: 'OTHER',
    nameEn: 'Japanese Encephalitis (JE)',
    nameKh: 'វ៉ាក់សាំងរលាកខួរក្បាលជប៉ុន (JE)',
    advantagesEn: [
      'Protects against Japanese Encephalitis virus, transmitted by Culex mosquitoes common in rural and agricultural regions.',
      'Prevents severe brain inflammation that carries high mortality and permanent cognitive/physical disability.',
      'Essential shield for children living in or traveling through Cambodia.',
    ],
    advantagesKh: [
      'ការពារជំងឺរលាកខួរក្បាលជប៉ុន ដែលចម្លងដោយសត្វមូស Culex យ៉ាងសំបូរនៅតាមជនបទ និងវាលស្រែ។',
      'ទប់ស្កាត់ការរលាកខួរក្បាលធ្ងន់ធ្ងរ ដែលអាចបណ្តាលឱ្យស្លាប់ ឬពិការខួរក្បាលមួយជីវិត។',
      'ជាការការពារចាំបាច់បំផុតសម្រាប់កុមារដែលរស់នៅ ឬធ្វើដំណើរក្នុងប្រទេសកម្ពុជា។',
    ],
    risksEn: [
      'Mild soreness, redness, or warmth at the arm injection site.',
      'Mild headache, low fever, or tiredness in older children, lasting 1–2 days.',
    ],
    risksKh: [
      'ឈឺស្រាល ឡើងក្រហម ឬក្តៅតិចតួចនៅត្រង់កន្លែងចាក់លើដើមដៃ។',
      'ឈឺក្បាលស្រាល ក្តៅខ្លួនតិចតួច ឬអស់កម្លាំងរយៈពេល ១-២ ថ្ងៃ។',
    ],
  },

  hpv: {
    category: 'OTHER',
    nameEn: 'HPV (Human Papillomavirus)',
    nameKh: 'វ៉ាក់សាំងការពារមហារីកមាត់ស្បូន (HPV)',
    advantagesEn: [
      'Protects girls against high-risk Human Papillomavirus types that cause over 90% of cervical cancers.',
      'Prevents precancerous lesions, genital warts, and related reproductive health cancers.',
      'Provides highest immunity when given around 9 years old before virus exposure.',
    ],
    advantagesKh: [
      'ការពារក្មេងស្រីពីមេរោគ HPV កាចសាហាវ ដែលជាមូលហេតុបង្កជំងឺមហារីកមាត់ស្បូនលើសពី ៩០%។',
      'ទប់ស្កាត់ដំបៅមហារីក និងជំងឺឆ្លងពាក់ព័ន្ធនឹងប្រព័ន្ធបន្តពូជ។',
      'ផ្តល់ភាពស៊ាំខ្លាំងបំផុតនៅពេលចាក់ក្នុងវ័យប្រហែល ៩ ឆ្នាំ មុនពេលប្រឈមនឹងមេរោគ។',
    ],
    risksEn: [
      'Temporary soreness, swelling, or redness in the arm muscle.',
      'Mild dizziness or brief fainting spell right after injection (sit or lie down for 15 minutes post-shot).',
      'Mild low-grade fever or headache.',
    ],
    risksKh: [
      'ឈឺ ហើម ឬឡើងក្រហមនៅសាច់ដុំដើមដៃបណ្តោះអាសន្ន។',
      'វិលមុខស្រាលពេលចាក់រួច (គួរអង្គុយ ឬសម្រាកប្រហែល ១៥ នាទីក្រោយចាក់)។',
      'ក្តៅខ្លួនស្រាល ឬឈឺក្បាលតិចតួច។',
    ],
  },

  covid: {
    category: 'OTHER',
    nameEn: 'COVID-19 Vaccine (Pfizer / Moderna / Sinovac)',
    nameKh: 'វ៉ាក់សាំងកូវីដ-១៩ (COVID-19)',
    advantagesEn: [
      'Significantly reduces the risk of severe COVID-19 infection, pediatric ICU hospitalization, and mortality.',
      'Protects against Multisystem Inflammatory Syndrome in Children (MIS-C) following viral exposure.',
      'Protects entire household, reducing transmission risk to vulnerable grandparents and newborns.',
    ],
    advantagesKh: [
      'កាត់បន្ថយហានិភ័យធ្ងន់ធ្ងរពីជំងឺកូវីដ-១៩ ការចូលសម្រាកព្យាបាលនៅបន្ទប់សង្គ្រោះបន្ទាន់ និងការបាត់បង់ជីវិត។',
      'ការពារកុមារពី سنរោគរលាកសរីរាង្គចម្រុះលើកុមារ (MIS-C) ក្រោយឆ្លងមេរោគ។',
      'ការពារសមាជិកគ្រួសារទាំងអស់ ដោយកាត់បន្ថយការចម្លងទៅកាន់មនុស្សចាស់ ឬទារកទើបកើត។',
    ],
    risksEn: [
      'Soreness, warmth, or mild swelling at the deltoid injection site for 1–2 days.',
      'Low to moderate fever, fatigue, chills, or headache (responds well to fluids and pediatric paracetamol).',
      'Very rare allergic reactions; clinic observation for 15 minutes is standard practice.',
    ],
    risksKh: [
      'ឈឺ ក្តៅ ឬហើមស្រាលនៅកន្លែងចាក់លើដើមដៃរយៈពេល ១-២ ថ្ងៃ។',
      'ក្តៅខ្លួន អស់កម្លាំង រងា ឬឈឺក្បាល (អាចជូតខ្លួន ញ៉ាំទឹកច្រើន ឬប្រើប៉ារ៉ាសេតាម៉ុលតាមវេជ្ជបញ្ជា)។',
      'ប្រតិកម្មអាលែកហ្ស៊ីកម្រខ្លាំងណាស់ ហើយការអង្គុយតាមដាន ១៥ នាទីនៅគ្លីនិកធានាសុវត្ថិភាព។',
    ],
  },

  rotavirus: {
    category: 'OTHER',
    nameEn: 'Rotavirus Vaccine',
    nameKh: 'វ៉ាក់សាំងរាករូសធ្ងន់ធ្ងរ (Rotavirus)',
    advantagesEn: [
      'Protects young infants from Rotavirus, the main cause of severe dehydrating diarrhea and vomiting.',
      'Prevents life-threatening dehydration and emergency room visits.',
      'Painless oral liquid drops given by mouth.',
    ],
    advantagesKh: [
      'ការពារទារកពីមេរោគ Rotavirus ដែលជាដើមចមនៃជំងឺរាករូសស្រួចស្រាវ និងក្អួតបាត់បង់ជាតិទឹកធ្ងន់ធ្ងរ។',
      'ទប់ស្កាត់ការខ្វះជាតិទឹកគ្រោះថ្នាក់ដល់ជីវិត និងការសង្គ្រោះបន្ទាន់។',
      'ជាថ្នាំដំណក់បន្តក់ចូលមាត់ គ្មានការឈឺចាប់ឡើយ។',
    ],
    risksEn: [
      'Occasional mild loose stools or temporary fussiness.',
      'Mild spit-up after drops; usually well tolerated.',
    ],
    risksKh: [
      'ពេលខ្លះអាចមានបន្ទោរបង់រាវតិចតួច ឬមួរម៉ៅបណ្តោះអាសន្ន។',
      'អាចមានភើចេញមកវិញបន្តិចក្រោយលេបថ្នាំ។',
    ],
  },

  flu: {
    category: 'OTHER',
    nameEn: 'Influenza / Seasonal Flu',
    nameKh: 'វ៉ាក់សាំងផ្តាសាយធំ (Flu)',
    advantagesEn: [
      'Protects against seasonal Influenza A and B viruses circulating each year.',
      'Reduces risk of dangerous flu complications like severe bronchiolitis and bacterial secondary pneumonia.',
      'Keeps child active, healthy, and prevents missing days of school or daycare.',
    ],
    advantagesKh: [
      'ការពារប្រឆាំងនឹងវីរុសផ្តាសាយធំប្រភេទ A និង B ដែលតែងតែកើតមានជារៀងរាល់ឆ្នាំ។',
      'កាត់បន្ថយគ្រោះថ្នាក់ពីផលវិបាកផ្តាសាយ ដូចជារលាកទងសួតតូច និងរលាកសួតបាក់តេរីបន្ទាប់បន្សំ។',
      'ជួយឱ្យកូនមានសុខភាពល្អ រឹងមាំ និងមិនខកខានការរៀនសូត្រ។',
    ],
    risksEn: [
      'Soreness or redness at the injection spot.',
      'Mild low-grade fever or mild achiness for 24 hours.',
    ],
    risksKh: [
      'ឈឺ ឬក្រហមនៅកន្លែងចាក់។',
      'ក្តៅខ្លួនស្រាល ឬស្រៀវស្រាញសាច់ប្រហែល ២៤ ម៉ោង។',
    ],
  },

  custom: {
    category: 'OTHER',
    nameEn: 'Additional / Custom Pediatric Vaccine',
    nameKh: 'វ៉ាក់សាំងបន្ថែមពិសេស',
    advantagesEn: [
      'Helps child immune system develop targeted antibodies against specific viral or bacterial threats.',
      'Significantly lowers risk of severe infectious complications, hospitalization, and transmission.',
      'Forms part of comprehensive pediatric protection for lifelong health and development.',
    ],
    advantagesKh: [
      'ជួយប្រព័ន្ធការពាររាងកាយកុមារបង្កើតអង់ទីគ័រជាក់លាក់ ប្រឆាំងនឹងមេរោគបាក់តេរី ឬវីរុស។',
      'កាត់បន្ថយហានិភ័យនៃផលវិបាកឆ្លងធ្ងន់ធ្ងរ ការសម្រាកពេទ្យ និងការចម្លងរោគ។',
      'ជាចំណែកនៃការថែទាំសុខភាពកុមារគ្រប់ជ្រុងជ្រោយ ដើម្បីការលូតលាស់រឹងមាំមួយជីវិត។',
    ],
    risksEn: [
      'Mild localized soreness, warmth, or slight swelling at the injection site for 1–2 days.',
      'Mild fever or temporary fussiness as the immune system builds antibodies.',
      'Seek prompt medical care if fever exceeds 39°C or child experiences breathing difficulty or facial swelling.',
    ],
    risksKh: [
      'ឈឺស្រាល ក្តៅ ឬហើមតិចតួចនៅត្រង់កន្លែងចាក់រយៈពេល ១-២ ថ្ងៃ។',
      'ក្តៅខ្លួនស្រាល ឬមួរម៉ៅបណ្តោះអាសន្ន ខណៈដែលប្រព័ន្ធការពារកំពុងបង្កើតភាពស៊ាំ។',
      'សូមពិគ្រោះជាមួយគ្រូពេទ្យជាបន្ទាន់ ប្រសិនបើក្តៅខ្លួនលើសពី ៣៩°C ឬកូនមានអាការៈពិបាកដកដង្ហើម។',
    ],
  },
};

export function getVaccineInfo(nameEn?: string, nameKh?: string, category?: string): VaccineInfoDetail {
  const query = `${nameEn || ''} ${nameKh || ''} ${category || ''}`.toLowerCase();

  if (query.includes('covid') || query.includes('កូវីដ')) {
    return VACCINE_INFO_MAP.covid;
  }
  if (query.includes('bcg') || query.includes('របេង')) {
    return VACCINE_INFO_MAP.bcg;
  }
  if (query.includes('penta') || query.includes('៥ មុខ') || query.includes('5-in-1') || query.includes('hib')) {
    return VACCINE_INFO_MAP.pentavalent;
  }
  if (query.includes('opv') || query.includes('ដំណក់')) {
    return VACCINE_INFO_MAP.opv;
  }
  if (query.includes('ipv') || (query.includes('polio') && query.includes('ចាក់'))) {
    return VACCINE_INFO_MAP.ipv;
  }
  if (query.includes('pcv') || query.includes('pneumo') || query.includes('រលាកសួត')) {
    return VACCINE_INFO_MAP.pcv;
  }
  if (query.includes('mr') || query.includes('measles') || query.includes('rubella') || query.includes('កញ្ជ្រិល') || query.includes('ស្អូច')) {
    return VACCINE_INFO_MAP.mr;
  }
  if (query.includes('je') || query.includes('encephalitis') || query.includes('រលាកខួរក្បាល')) {
    return VACCINE_INFO_MAP.je;
  }
  if (query.includes('hpv') || query.includes('papilloma') || query.includes('មាត់ស្បូន')) {
    return VACCINE_INFO_MAP.hpv;
  }
  if (query.includes('hepb') || query.includes('ថ្លើមបេ')) {
    return VACCINE_INFO_MAP.hepb;
  }
  if (query.includes('rota') || query.includes('រាករូស')) {
    return VACCINE_INFO_MAP.rotavirus;
  }
  if (query.includes('flu') || query.includes('influenza') || query.includes('ផ្តាសាយ')) {
    return VACCINE_INFO_MAP.flu;
  }

  return VACCINE_INFO_MAP.custom;
}

