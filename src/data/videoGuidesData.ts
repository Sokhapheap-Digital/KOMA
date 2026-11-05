export interface VideoGuideItem {
  id: string;
  youtubeId: string;
  titleEn: string;
  titleKh: string;
  briefEn: string;
  briefKh: string;
  fullDescriptionEn: string;
  fullDescriptionKh: string;
  sourceEn: string;
  sourceKh: string;
  videoUrl: string;
  tagEn: string;
  tagKh: string;
}

export const VIDEO_GUIDES: VideoGuideItem[] = [
  {
    id: 'vid-safe-care',
    youtubeId: 'sZG-wua_ytE',
    titleEn: 'Safe and Protective Care for Every Infant and Child',
    titleKh: 'ការថែទាំប្រកបដោយសុវត្ថិភាព សម្រាប់ទារក និងកុមារគ្រប់រូប',
    briefEn: 'Essential guidelines on newborn care, home safety, hygiene, and daily protective health practices.',
    briefKh: 'ការណែនាំស្តីពីការថែទាំទារកទើបកើត និងកុមារតូចៗឱ្យមានសុខភាពល្អ និងសុវត្ថិភាព។',
    fullDescriptionEn:
      'Official health educational guidance by the Ministry of Health Cambodia on daily safe care for newborns and young infants. Focuses on proper infant hygiene, skin-to-skin bonding, preventing accidental home hazards, and recognizing danger signs that require urgent hospital consultation.',
    fullDescriptionKh:
      'វីដេអូអប់រំសុខភាពរបស់ក្រសួងសុខាភិបាល ស្តីពីការថែទាំទារកទើបកើត និងកុមារតូចៗប្រកបដោយសុវត្ថិភាព។ ផ្តោតលើការរក្សាអនាម័យ ការបំបៅដោះ ការពារគ្រោះថ្នាក់ក្នុងផ្ទះ និងការតាមដានសញ្ញាគ្រោះថ្នាក់ដែលត្រូវនាំកូនទៅមន្ទីរពេទ្យ។',
    sourceEn: 'Ministry of Health Cambodia (ក្រសួងសុខាភិបាល)',
    sourceKh: 'ក្រសួងសុខាភិបាល Ministry of Health',
    videoUrl: 'https://youtu.be/sZG-wua_ytE',
    tagEn: 'Newborn Care',
    tagKh: 'ទារកទើបកើត',
  },
  {
    id: 'vid-iron-deworming',
    youtubeId: '7-i-O1ttrFw',
    titleEn: 'Benefits of Iron/Folic Acid Supplementation and Deworming Medication',
    titleKh: 'អត្ថប្រយោជន៍ ការផ្តល់គ្រាប់ថ្នាំជាតិដែក/អាសុីដហ្វូលីក និងការផ្តល់ថ្នាំទំលាក់ព្រូន',
    briefEn: 'Learn why iron/folic acid supplements and routine deworming protect children from chronic anemia and malnutrition.',
    briefKh: 'ស្វែងយល់ពីសារៈសំខាន់នៃការលេបថ្នាំជាតិដែក និងថ្នាំទម្លាក់ព្រូនដើម្បីការពារភាពស្លេកស្លាំង។',
    fullDescriptionEn:
      'The Ministry of Health explains the vital benefits of iron and folic acid supplementation alongside routine biannual deworming for mothers and young children. This prevents iron-deficiency anemia, stimulates cognitive vitality, and ensures nutrients are fully absorbed by growing bodies.',
    fullDescriptionKh:
      'ក្រសួងសុខាភិបាលពន្យល់ពីសារៈសំខាន់នៃការផ្តល់គ្រាប់ថ្នាំជាតិដែក/អាស៊ីដហ្វូលីក និងការផ្តល់ថ្នាំទម្លាក់ព្រូនជាប្រចាំ ដើម្បីការពារកុមារពីជំងឺខ្វះឈាមក្រហម (ស្លេកស្លាំង) និងជួយឱ្យរាងកាយស្រូបយកជីវជាតិបានល្អ ធំធាត់លូតលាស់រឹងមាំ។',
    sourceEn: 'Ministry of Health Cambodia (ក្រសួងសុខាភិបាល)',
    sourceKh: 'ក្រសួងសុខាភិបាល Ministry of Health',
    videoUrl: 'https://youtu.be/7-i-O1ttrFw',
    tagEn: 'Nutrition & Growth',
    tagKh: 'អាហារូបត្ថម្ភ និងការលូតលាស់',
  },
  {
    id: 'vid-handwash-soap',
    youtubeId: 'fT8HquP6PME',
    titleEn: 'Proper Handwashing with Clean Water and Soap',
    titleKh: 'សូមលាងដៃជាមួយទឹកស្អាត និងសាប៊ូឱ្យបានត្រឹមត្រូវ',
    briefEn: 'Master the 7-step handwashing technique with soap and clean water to prevent deadly infectious diseases.',
    briefKh: 'របៀបលាងដៃ ៧ ជំហានជាមួយសាប៊ូ និងទឹកស្អាត ដើម្បីសម្លាប់មេរោគឆ្លង។',
    fullDescriptionEn:
      'Demonstrates the official 7-step hand hygiene technique using running clean water and soap. Teaches parents and caregivers critical moments for handwashing—before food preparation, before feeding infants, and after changing diapers—to eliminate harmful germs.',
    fullDescriptionKh:
      'ណែនាំពីរបៀបលាងសម្អាតដៃឱ្យបានត្រឹមត្រូវ ៧ ជំហានជាមួយទឹកស្អាត និងសាប៊ូ មុនពេលរៀបចំអាហារ មុនពេលបញ្ចុកកូន និងក្រោយពេលប្តូរកន្ទប ដើម្បីកម្ចាត់មេរោគ និងទប់ស្កាត់ជំងឺរាគរូស ជំងឺពងបែកដៃជើងមាត់។',
    sourceEn: 'Ministry of Health Cambodia (ក្រសួងសុខាភិបាល)',
    sourceKh: 'ក្រសួងសុខាភិបាល Ministry of Health',
    videoUrl: 'https://youtu.be/fT8HquP6PME',
    tagEn: 'Hygiene & Cleanliness',
    tagKh: 'អនាម័យ និងភាពស្អាត',
  },
  {
    id: 'vid-handwash-clean',
    youtubeId: 'PdLUNV5aCX4',
    titleEn: 'Always Keep Your Hands Clean for Family Health',
    titleKh: 'សូមលាងសំអាតដៃឱ្យបានស្អាតជានិច្ច',
    briefEn: 'Public health message promoting everyday hand cleanliness routines for parents and children.',
    briefKh: 'សារអប់រំសុខភាពលើកទឹកចិត្តឱ្យគ្រួសារ និងកុមារលាងដៃជាប្រចាំ។',
    fullDescriptionEn:
      'An engaging public health message from the Ministry of Health reinforcing everyday hand cleanliness habits for families and caregivers to break the chain of bacterial and viral infections.',
    fullDescriptionKh:
      'សារអប់រំសុខភាពខ្លី និងមានឥទ្ធិពលពីក្រសួងសុខាភិបាល លើកទឹកចិត្តឱ្យឪពុកម្តាយ និងកូនៗបង្កើតទម្លាប់លាងដៃស្អាតជានិច្ចនៅគ្រប់ពេលវេលា ដើម្បីការពារខ្លួន និងក្រុមគ្រួសារពីការចម្លងរោគនានា។',
    sourceEn: 'Ministry of Health Cambodia (ក្រសួងសុខាភិបាល)',
    sourceKh: 'ក្រសួងសុខាភិបាល Ministry of Health',
    videoUrl: 'https://youtu.be/PdLUNV5aCX4',
    tagEn: 'Hygiene & Cleanliness',
    tagKh: 'អនាម័យ និងភាពស្អាត',
  },
  {
    id: 'vid-bobor-khoap-6m',
    youtubeId: 'QKIW_p2vXX0',
    titleEn: 'Complementary Feeding at 6+ Months & Preparing Enriched Bobor Khoap',
    titleKh: 'ការផ្តល់អាហារបន្ថែមនៅពេលកុមារអាយុចាប់ពី ៦ខែឡើង និងរបៀបធ្វើបបរខាប់គ្រប់គ្រឿង',
    briefEn: 'How to prepare traditional Cambodian thick porridge (Bobor Khoap) packed with 4 food groups for infants 6+ months.',
    briefKh: 'របៀបស្លបបរខាប់ ៤ ក្រុមជីវជាតិ (បបរខាប់ខេមរា) សម្រាប់ទារកអាយុ ៦ ខែឡើង។',
    fullDescriptionEn:
      'Comprehensive step-by-step guidance on complementary feeding starting at 6 months. Features the preparation of traditional Cambodian Bobor Khoap enriched with 4 essential food groups: carbs (rice porridge), animal protein (fish or egg), vitamins (pumpkin and green leafy vegetables), and essential cooking oil to absorb vital micronutrients.',
    fullDescriptionKh:
      'ការណែនាំលម្អិតពីក្រសួងសុខាភិបាល ស្តីពីការចាប់ផ្តើមអាហារបន្ថែមនៅពេលកូនមានអាយុ ៦ ខែឡើង។ បង្ហាញពីគ្រឿងផ្សំបបរខាប់គ្រប់គ្រឿង ៤ ក្រុម (បាយ ត្រី/ស៊ុត បន្លែស្លឹកបៃតង/ល្ពៅ និងប្រេងឆា) ដើម្បីផ្តល់ថាមពល និងសារធាតុចិញ្ចឹមគ្រប់គ្រាន់ដល់ទារក។',
    sourceEn: 'Ministry of Health Cambodia (ក្រសួងសុខាភិបាល)',
    sourceKh: 'ក្រសួងសុខាភិបាល Ministry of Health',
    videoUrl: 'https://youtu.be/QKIW_p2vXX0',
    tagEn: '6 - 8 Months',
    tagKh: '៦ ដល់ ៨ ខែ',
  },
  {
    id: 'vid-family-food-9m',
    youtubeId: 'bsRQxa2XT0w',
    titleEn: 'Preparing Modified Family Foods for Toddlers 9+ Months',
    titleKh: 'របៀបធ្វើអាហារបន្ថែមសម្រាប់កុមារអាយុ ៩ខែឡើងដែលយកចេញពីអាហារគ្រួសារ',
    briefEn: 'How to adapt nutritious family table meals into soft, bite-sized portions for children 9 months and older.',
    briefKh: 'វិធីកែច្នៃម្ហូបគ្រួសារជាអាហារទន់ៗ សមស្របសម្រាប់កុមារអាយុ ៩ ខែឡើង។',
    fullDescriptionEn:
      'Practical guidance for parents on modifying everyday family dishes into safe, nutrient-dense finger foods and mashed meals for toddlers aged 9 months and above, bridging the transition from baby porridge to the family dining table.',
    fullDescriptionKh:
      'ណែនាំឪពុកម្តាយពីវិធីកែច្នៃម្ហូបអាហារគ្រួសារធម្មតា យកមកធ្វើជាអាហារបន្ថែមដែលទន់ សុវត្ថិភាព និងមានជីវជាតិសម្រាប់កុមារអាយុចាប់ពី ៩ ខែឡើង ដោយមិនចាំបាច់ស្លបបរដាច់ដោយឡែកឡើយ។',
    sourceEn: 'Ministry of Health Cambodia (ក្រសួងសុខាភិបាល)',
    sourceKh: 'ក្រសួងសុខាភិបាល Ministry of Health',
    videoUrl: 'https://youtu.be/bsRQxa2XT0w',
    tagEn: '9 - 11 Months',
    tagKh: '៩ ដល់ ១១ ខែ',
  },
  {
    id: 'vid-child-fever',
    youtubeId: 'U3Qau5bqqbQ',
    titleEn: 'Understanding Child Fever: Respiratory Infections, Flu, or Dengue',
    titleKh: 'កុមារមានអាការៈក្តៅខ្លួន អាចមកពីជំងឺឆ្លងផ្សេងៗ (រលាកផ្លូវដង្ហើម ផ្ដាសាយ ឬគ្រុនឈាម)',
    briefEn: 'Causes of pediatric fever (colds, respiratory infections, dengue), safe home care, and warning signs.',
    briefKh: 'មូលហេតុនៃអាការៈក្តៅខ្លួនលើកុមារ ការថែទាំត្រឹមត្រូវ និងសញ្ញាគ្រោះថ្នាក់។',
    fullDescriptionEn:
      'Explains common causes of childhood fever, from common respiratory infections to seasonal dengue fever. Provides actionable instructions on temperature monitoring, cool damp-cloth sponging, fluid intake, and red-flag symptoms requiring urgent hospital care.',
    fullDescriptionKh:
      'វីដេអូពន្យល់ពីអាការៈក្តៅខ្លួនលើកុមារតូច ដែលអាចបណ្តាលមកពីការឆ្លងមេរោគផ្លូវដង្ហើម ជំងឺផ្តាសាយ រលាកបំពង់ក ឬជំងឺគ្រុនឈាម។ បង្រៀនពីវិធីជូតខ្លួនបញ្ចុះកម្តៅ ផ្តល់ជាតិទឹក និងសញ្ញាអាសន្នដែលត្រូវបញ្ជូនទៅមន្ទីរពេទ្យជាបន្ទាន់។',
    sourceEn: 'Ministry of Health Cambodia (ក្រសួងសុខាភិបាល)',
    sourceKh: 'ក្រសួងសុខាភិបាល Ministry of Health',
    videoUrl: 'https://youtu.be/U3Qau5bqqbQ',
    tagEn: 'Fever & Illness',
    tagKh: 'ជំងឺ និងក្តៅខ្លួន',
  },
  {
    id: 'vid-rabies',
    youtubeId: 'FNRnA74GiXs',
    titleEn: 'Rabies: Fatal but 100% Preventable with Timely Vaccination',
    titleKh: 'ជំងឺឆ្កែឆ្កួត (Rabies) គ្រោះថ្នាក់ដល់ជីវិត ប៉ុន្តែអាចការពារបាន!',
    briefEn: 'Immediate first aid steps after dog/cat bites or scratches, and life-saving rabies post-exposure vaccines.',
    briefKh: 'វិធីសង្គ្រោះបន្ទាន់ពេលឆ្កែ ឬឆ្មាខាំ/ខ្វាច និងសារៈសំខាន់នៃការចាក់វ៉ាក់សាំងការពារជំងឺឆ្កែឆ្កួត។',
    fullDescriptionEn:
      'Crucial public health guidance on preventing rabies. Outlines emergency wound washing under running water with soap for at least 15 minutes immediately after any animal bite or scratch, followed by urgent post-exposure prophylaxis (PEP) vaccination.',
    fullDescriptionKh:
      'សារអប់រំដ៏មានសារៈសំខាន់ពីគ្រោះថ្នាក់នៃជំងឺឆ្កែឆ្កួត ដែលបណ្តាលមកពីសត្វឆ្កែ ឬឆ្មាខាំ ឬខ្វាច។ បង្ហាញពីវិធីលាងរបួសភ្លាមៗជាមួយសាប៊ូ និងទឹកហូរយ៉ាងតិច ១៥ នាទី រួចប្រញាប់ទៅចាក់វ៉ាក់សាំងការពារជំងឺឆ្កែឆ្កួតនៅមណ្ឌលសុខភាពជាបន្ទាន់។',
    sourceEn: 'Ministry of Health Cambodia (ក្រសួងសុខាភិបាល)',
    sourceKh: 'ក្រសួងសុខាភិបាល Ministry of Health',
    videoUrl: 'https://youtu.be/FNRnA74GiXs',
    tagEn: 'Vaccine & Safety',
    tagKh: 'វ៉ាក់សាំង និងសុវត្ថិភាព',
  },
  {
    id: 'vid-rotavirus',
    youtubeId: 'lEWL75K_P68',
    titleEn: 'Rotavirus Diarrhea: Severe Infant Dehydration Preventable by Vaccine',
    titleKh: 'ជំងឺរាក ដែលបង្កឡើងដោយរ៉ូតាវីរុស គឺជាជំងឺមួយដែលអាចការពារបានដោយវ៉ាក់សាំង',
    briefEn: 'Learn about the dangers of Rotavirus acute watery diarrhea and protection through oral Rotavirus vaccines.',
    briefKh: 'ស្វែងយល់ពីគ្រោះថ្នាក់នៃជំងឺរាករ៉ូតាវីរុស និងការការពារដោយថ្នាំដំណក់វ៉ាក់សាំងរ៉ូតា។',
    fullDescriptionEn:
      'Highlights the severity of Rotavirus gastroenteritis, the primary cause of acute dehydrating diarrhea and infant hospitalization in Southeast Asia. Emphasizes early oral rotavirus drops to build immunity and protect infant health.',
    fullDescriptionKh:
      'ណែនាំពីជំងឺរាកស្រួចស្រាវបង្កដោយមេរោគ Rotavirus ដែលជាមូលហេតុចម្បងនៃជំងឺរាករូសបាត់បង់ជាតិទឹកធ្ងន់ធ្ងរលើទារក។ បង្ហាញពីសារៈសំខាន់នៃការបន្តក់ថ្នាំបង្ការរ៉ូតាវីរុសតាមកាលវិភាគដើម្បីការពារអាយុជីវិតកូន។',
    sourceEn: 'Ministry of Health Cambodia (ក្រសួងសុខាភិបាល)',
    sourceKh: 'ក្រសួងសុខាភិបាល Ministry of Health',
    videoUrl: 'https://youtu.be/lEWL75K_P68',
    tagEn: 'Vaccine & Safety',
    tagKh: 'វ៉ាក់សាំង និងសុវត្ថិភាព',
  },
  {
    id: 'vid-dengue-prevention',
    youtubeId: 'MTkaIu5eFjU',
    titleEn: 'Preventing Dengue Fever During the Rainy Season for Families',
    titleKh: 'វិធានការបង្ការជំងឺគ្រុនឈាម ក្នុងរដូវវស្សា សម្រាប់ក្រុមគ្រួសារ',
    briefEn: 'Eliminating Aedes mosquito breeding sites, using Abate larvicide, and protecting infants from mosquito bites.',
    briefKh: 'ការកម្ចាត់ដង្កូវទឹកមូសខ្លា និងការការពារកូនតូចៗពីការខាំរបស់មូសខ្លា។',
    fullDescriptionEn:
      'Essential dengue prevention guidelines for the rainy season. Details how to eliminate mosquito breeding grounds, treat stagnant water with Abate larvicide, clear discarded tires and coconut shells, and ensure children always sleep inside bed nets day and night.',
    fullDescriptionKh:
      'ក្រសួងសុខាភិបាលអំពាវនាវឱ្យប្រជាពលរដ្ឋទាំងអស់ចូលរួមអនុវត្តវិធានការលុបបំបាត់ប្រភពកកើតមូសខ្លា ដូចជាការគ្របពាងទឹក ដាក់ថ្នាំអាបាត (Abate) និងបោសសម្អាតកម្ទេចកាកសំណល់ជុំវិញផ្ទះ ព្រមទាំងឱ្យកូនគេងក្នុងមុងទាំងយប់ទាំងថ្ងៃ។',
    sourceEn: 'Ministry of Health Cambodia (ក្រសួងសុខាភិបាល)',
    sourceKh: 'ក្រសួងសុខាភិបាល Ministry of Health',
    videoUrl: 'https://youtu.be/MTkaIu5eFjU',
    tagEn: 'Fever & Illness',
    tagKh: 'ជំងឺ និងក្តៅខ្លួន',
  },
  {
    id: 'vid-hfmd',
    youtubeId: 'bGghB2q4pnU',
    titleEn: 'Protecting Young Children from Hand, Foot, and Mouth Disease (HFMD)',
    titleKh: 'ការពារកូនតូចៗពី «ជំងឺពងបែកដៃ ជើង និងមាត់» (HFMD)',
    briefEn: 'Recognizing HFMD symptoms (mouth sores, fever, palm/sole blisters) and preventing preschool outbreaks.',
    briefKh: 'វិធីសម្គាល់រោគសញ្ញាជំងឺពងបែកដៃជើងមាត់ និងវិធានការការពារការឆ្លងរាលដាល។',
    fullDescriptionEn:
      'Practical guide to identifying and preventing Hand, Foot, and Mouth Disease (HFMD) among infants and toddlers. Explains signs such as fever, painful oral sores, and maculopapular rash on hands and feet, along with crucial infection control and isolation advice.',
    fullDescriptionKh:
      'ណែនាំពីជំងឺពងបែកដៃ ជើង និងមាត់ (HFMD) ដែលឧស្សាហ៍កើតលើកុមារតូចៗ។ បង្ហាញពីរោគសញ្ញាដូចជា ក្តៅខ្លួន ដំបៅក្នុងមាត់ និងពងបែកលើបាតដៃបាតជើង ព្រមទាំងវិធានការអនាម័យបំបែកកូនឈឺដើម្បីកុំឱ្យឆ្លងដល់កុមារដទៃ។',
    sourceEn: 'Ministry of Health Cambodia (ក្រសួងសុខាភិបាល)',
    sourceKh: 'ក្រសួងសុខាភិបាល Ministry of Health',
    videoUrl: 'https://youtu.be/bGghB2q4pnU',
    tagEn: 'Fever & Illness',
    tagKh: 'ជំងឺ និងក្តៅខ្លួន',
  },
];
