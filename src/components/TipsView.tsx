import React, { useState } from 'react';
import {
  Lightbulb,
  Sparkles,
  Baby,
  Smile,
  Eye,
  HeartHandshake,
  BookOpen,
  Utensils,
  AlertTriangle,
  Heart,
  Apple,
  Milk,
  Flame,
  ChevronDown,
  ChevronUp,
  Video,
  ExternalLink,
  Play,
  Maximize2,
  X,
  ShieldAlert,
} from 'lucide-react';
import { Language } from '../types';
import { VIDEO_GUIDES, VideoGuideItem } from '../data/videoGuidesData';

interface TipsViewProps {
  language: Language;
}

interface AgeStageTip {
  id: string;
  ageRangeEn: string;
  ageRangeKh: string;
  stageTitleEn: string;
  stageTitleKh: string;
  badgeColor: string;
  iconBg: string;
  keyRuleEn: string;
  keyRuleKh: string;
  tipsEn: string[];
  tipsKh: string[];
}

interface NutritionStageTip {
  id: string;
  ageRangeEn: string;
  ageRangeKh: string;
  stageTitleEn: string;
  stageTitleKh: string;
  badgeColor: string;
  iconBg: string;
  feedingFrequencyEn: string;
  feedingFrequencyKh: string;
  portionSizeEn: string;
  portionSizeKh: string;
  textureEn: string;
  textureKh: string;
  recommendationsEn: string[];
  recommendationsKh: string[];
  avoidEn: string[];
  avoidKh: string[];
}

export const TipsView: React.FC<TipsViewProps> = ({ language }) => {
  const isKh = language === 'kh';
  const [mainTab, setMainTab] = useState<'reading' | 'video'>('reading');
  const [activeGuide, setActiveGuide] = useState<'nutrition' | 'picky' | 'development'>('nutrition');
  const [selectedStage, setSelectedStage] = useState<string>('all');
  const [expandedVideoId, setExpandedVideoId] = useState<string | null>(null);
  const [modalVideo, setModalVideo] = useState<VideoGuideItem | null>(null);
  const [videoFilter, setVideoFilter] = useState<'all' | 'nutrition' | 'hygiene' | 'illness' | 'vaccines'>('all');

  // 1. SUMMARIZED NUTRITION GUIDE FOR PARENTS
  const nutritionStages: NutritionStageTip[] = [
    {
      id: '0-6m',
      ageRangeEn: '0 - 6 Months',
      ageRangeKh: '០ ដល់ ៦ ខែ',
      stageTitleEn: 'Exclusive Breastfeeding',
      stageTitleKh: 'ការបំបៅទឹកដោះម្តាយសុទ្ធសាធ',
      badgeColor: '#4A90E2',
      iconBg: '#EBF3FC',
      feedingFrequencyEn: 'On demand (8–12 times / day)',
      feedingFrequencyKh: 'តាមតម្រូវការ (៨–១២ ដង / ថ្ងៃ)',
      portionSizeEn: 'Breastmilk or formula only',
      portionSizeKh: 'ទឹកដោះម្តាយ ឬម្សៅទឹកដោះគោប៉ុណ្ណោះ',
      textureEn: 'Liquid only',
      textureKh: 'រាវសុទ្ធ',
      recommendationsEn: [
        'Breastmilk provides 100% of hydration, nutrients, and immunity for 6 months.',
        'No water, juice, or tea needed—breastmilk is enough.',
        'Feed on demand day and night; watch for early hunger cues.',
      ],
      recommendationsKh: [
        'ទឹកដោះម្តាយផ្តល់ជាតិទឹក ជីវជាតិ និងភាពស៊ាំ ១០០% ក្នុង ៦ ខែដំបូង។',
        'មិនត្រូវបន្ថែមទឹក ទឹកស្ករ ឬទឹកផ្លែឈើឡើយ។',
        'បំបៅតាមតម្រូវការទាំងយប់ទាំងថ្ងៃ និងសង្កេតសញ្ញាឃ្លាន។',
      ],
      avoidEn: [
        'No water, animal milk, or honey before 6 months.',
      ],
      avoidKh: [
        'ហាមផ្តល់ទឹក ទឹកដោះសត្វ ឬទឹកឃ្មុំមុន ៦ ខែ។',
      ],
    },
    {
      id: '6-8m',
      ageRangeEn: '6 - 8 Months',
      ageRangeKh: '៦ ដល់ ៨ ខែ',
      stageTitleEn: 'First Solids & Thick Porridge',
      stageTitleKh: 'ចាប់ផ្តើមអាហាររឹងដំបូង និងបបរខាប់',
      badgeColor: '#FABE2C',
      iconBg: '#FEF3D6',
      feedingFrequencyEn: '2–3 meals + 1 snack (plus milk)',
      feedingFrequencyKh: '២–៣ ពេល + ចំណីសម្រន់ ១ ពេល',
      portionSizeEn: '2–3 spoons up to 1/2 small bowl',
      portionSizeKh: '២–៣ ស្លាបព្រា រហូតដល់កន្លះចានចង្កឹះ',
      textureEn: 'Thick smooth porridge (Bobor Khoap)',
      textureKh: 'បបរខាប់ម៉ត់ (មិនហូរធ្លាក់ពីស្លាបព្រា)',
      recommendationsEn: [
        'Cook thick Bobor Khoap with mashed egg yolk, fish, and pumpkin or carrots.',
        'Add 1/2 tsp cooking oil to porridge for energy and vitamin absorption.',
        'Try one new food at a time; wait 2–3 days to check for allergies.',
      ],
      recommendationsKh: [
        'ស្លបបរខាប់លាយពងមាន់ ត្រីទឹករាប និងល្ពៅ ឬការ៉ុត។',
        'ថែមប្រេងឆាកន្លះស្លាបព្រាកាហ្វេក្នុងបបរ ដើម្បីថាមពលនិងវីតាមីន។',
        'សាកម្ហូបថ្មីម្តងមួយមុខ ដោយរង់ចាំ ២–៣ ថ្ងៃតាមដានអាលែកហ្ស៊ី។',
      ],
      avoidEn: [
        'No honey before 1 year (botulism risk).',
        'No added sugar, salt, MSG, or condensed milk.',
      ],
      avoidKh: [
        'ហាមទឹកឃ្មុំមុន ១ ឆ្នាំ (ប្រឈមពុល Botulism)។',
        'កុំថែមស្ករ អំបិល ប៊ីចេង ឬទឹកដោះគោខាប់។',
      ],
    },
    {
      id: '9-11m',
      ageRangeEn: '9 - 11 Months',
      ageRangeKh: '៩ ដល់ ១១ ខែ',
      stageTitleEn: 'Soft Chopped Finger Foods',
      stageTitleKh: 'អាហារទន់ៗហាន់ជាដុំតូចៗ',
      badgeColor: '#36B37E',
      iconBg: '#E8F8F0',
      feedingFrequencyEn: '3–4 meals + 1–2 healthy snacks',
      feedingFrequencyKh: '៣–៤ ពេល + ចំណីសម្រន់ ១–២ ពេល',
      portionSizeEn: '1/2 cup (125ml) per meal',
      portionSizeKh: 'កន្លះចានចង្កឹះ (១២៥ មីលីលីត្រ) ក្នុងមួយពេល',
      textureEn: 'Finely chopped, soft bite-sized pieces',
      textureKh: 'ហាន់ជាដុំតូចៗទន់ៗ ឬបុកឱ្យនៅជាដុំតូចៗល្មមទំពា',
      recommendationsEn: [
        'Offer soft finger foods: steamed carrots, sweet potato, shredded chicken, and banana.',
        'Encourage self-feeding to build finger grasp and chewing skills.',
        'Give small sips of clean boiled water from an open cup during meals.',
      ],
      recommendationsKh: [
        'ផ្តល់អាហារកាន់ញ៉ាំ៖ ការ៉ុតចំហុយ ដំឡូងជ្វា សាច់មាន់ហែក និងចេកទុំ។',
        'លើកទឹកចិត្តឱ្យកូនញ៉ាំខ្លួនឯង ដើម្បីហាត់ចាប់កាន់និងទំពា។',
        'ឱ្យកូនផឹកទឹកឆ្អិនបន្តិចម្តងៗដោយប្រើកែវចំហពេលញ៉ាំបាយ។',
      ],
      avoidEn: [
        'Choking risks: whole grapes, nuts, hard vegetables.',
        'No honey until 1 year of age.',
      ],
      avoidKh: [
        'អាហារងាយស្លាក់៖ ទំពាំងបាយជូរមូល គ្រាប់ធញ្ញជាតិ និងបន្លែរឹង។',
        'ហាមទឹកឃ្មុំរហូតដល់អាយុ ១ ឆ្នាំ។',
      ],
    },
    {
      id: '1-2y',
      ageRangeEn: '1 - 2 Years',
      ageRangeKh: '១ ដល់ ២ ឆ្នាំ',
      stageTitleEn: 'Family Table Meals',
      stageTitleKh: 'អាហារគ្រួសារចម្រុះមុខ',
      badgeColor: '#EE6748',
      iconBg: '#FDF0ED',
      feedingFrequencyEn: '3 family meals + 2 healthy snacks',
      feedingFrequencyKh: '៣ ពេលធំ + ចំណីសម្រន់ ២ ពេល',
      portionSizeEn: '3/4 to 1 cup (200–250ml)',
      portionSizeKh: '៣/៤ ទៅ ១ ចានចង្កឹះ ក្នុងមួយពេល',
      textureEn: 'Soft family table foods',
      textureKh: 'អាហារគ្រួសារធម្មតា (កាត់ជាដុំតូចល្មម)',
      recommendationsEn: [
        'Provide 4-star meals: rice, protein (fish, egg, beans), vegetables, and oil.',
        'Offer healthy snacks: sweet potato, corn, papaya, banana, or yogurt.',
        'Continue breastfeeding up to 2 years or beyond for ongoing growth.',
      ],
      recommendationsKh: [
        'ផ្តល់អាហារ ៤ ក្រុម៖ បាយ ប្រូតេអ៊ីន (ត្រី ស៊ុត សណ្តែក) បន្លែ និងប្រេងឆា។',
        'ចំណីសម្រន់សុខភាព៖ ដំឡូងជ្វា ពោត ល្ហុងទុំ ចេកទុំ ឬយ៉ាអួ។',
        'បន្តបំបៅទឹកដោះម្តាយរហូតដល់អាយុ ២ ឆ្នាំ ឬលើសពីនេះ។',
      ],
      avoidEn: [
        'Avoid sugary drinks, candy, chips, and instant noodles.',
        'Avoid heavily salted or spicy foods.',
      ],
      avoidKh: [
        'ចៀសវាងភេសជ្ជៈផ្អែម ស្ករគ្រាប់ នំកញ្ចប់ និងមីកញ្ចប់។',
        'ចៀសវាងម្ហូបដែលប្រៃខ្លាំង ឬហឹរពេក។',
      ],
    },
    {
      id: '2y+',
      ageRangeEn: '2+ Years',
      ageRangeKh: '២ ឆ្នាំឡើងទៅ',
      stageTitleEn: 'Healthy Eating Habits',
      stageTitleKh: 'ទម្លាប់ញ៉ាំល្អ និងដោះស្រាយកូនរើសម្ហូប',
      badgeColor: '#8E44AD',
      iconBg: '#F5EEF8',
      feedingFrequencyEn: '3 balanced meals + 1–2 snacks',
      feedingFrequencyKh: '៣ ពេលធំ + ចំណីសម្រន់ ១–២ ពេល',
      portionSizeEn: '1 bowl based on child appetite',
      portionSizeKh: '១ ចានចង្កឹះ អាស្រ័យលើកម្រិតឃ្លានរបស់កូន',
      textureEn: 'Regular family table foods',
      textureKh: 'អាហារគ្រួសារធម្មតា',
      recommendationsEn: [
        'Eat together as a family so your child learns healthy habits by copying.',
        'Keep mealtimes calm and strictly screen-free (no phones or TV).',
        'For picky eating: offer small portions; be patient and never force-feed.',
      ],
      recommendationsKh: [
        'ញ៉ាំបាយជុំគ្រួសារ ដើម្បីឱ្យកូនរៀនទម្លាប់ល្អតាមឪពុកម្តាយ។',
        'ញ៉ាំបាយដោយស្ងប់ស្ងាត់ និងគ្មានទូរស័ព្ទ ឬទូរទស្សន៍ឡើយ។',
        'កូនរើសម្ហូប៖ ដាក់ចំណែកតូចៗ និងកុំបង្ខំកូនញ៉ាំ។',
      ],
      avoidEn: [
        'Do not use sweets or snacks as meal rewards.',
      ],
      avoidKh: [
        'កុំយកស្ករគ្រាប់ ឬចំណីផ្អែមធ្វើជារង្វាន់ញ៉ាំបាយ។',
      ],
    },
  ];

  // 2. SUMMARIZED CHILD DEVELOPMENT & MILESTONES GUIDE
  const developmentStages: AgeStageTip[] = [
    {
      id: '0-3m',
      ageRangeEn: '0 - 3 Months',
      ageRangeKh: '០ ដល់ ៣ ខែ',
      stageTitleEn: 'Smiles & Eye Contact',
      stageTitleKh: 'ស្នាមញញឹម និងការសម្លឹងមើល',
      badgeColor: '#4A90E2',
      iconBg: '#EBF3FC',
      keyRuleEn: 'Respond quickly to cries to build security and trust.',
      keyRuleKh: 'ឆ្លើយតបរហ័សពេលកូនយំ ដើម្បីកសាងភាពកក់ក្តៅ និងទំនុកចិត្ត។',
      tipsEn: [
        'Make eye contact, smile warmly, and talk softly face-to-face.',
        'Do 2–3 minutes of tummy time while awake to strengthen neck muscles.',
        'Imitate baby’s sounds and coos to encourage early communication.',
      ],
      tipsKh: [
        'សម្លឹងភ្នែក ញញឹម និងនិយាយទន់ភ្លន់មុខទល់មុខ។',
        'ឱ្យកូនដេកផ្កាប់ (Tummy Time) ២–៣ នាទីពង្រឹងសាច់ដុំក។',
        'ធ្វើត្រាប់តាមសម្លេងកូន ដើម្បីលើកទឹកចិត្តការប្រាស្រ័យទាក់ទង។',
      ],
    },
    {
      id: '4-6m',
      ageRangeEn: '4 - 6 Months',
      ageRangeKh: '៤ ដល់ ៦ ខែ',
      stageTitleEn: 'Reaching & Laughing',
      stageTitleKh: 'ការលូកដៃចាប់ និងការសើចកក្អាយ',
      badgeColor: '#FABE2C',
      iconBg: '#FEF3D6',
      keyRuleEn: 'Baby learns through hands, mouth, and playful interactions.',
      keyRuleKh: 'កូនរៀនសូត្រតាមរយៈការចាប់កាន់ ដាក់មាត់ និងការលេង។',
      tipsEn: [
        'Hold colorful toys nearby to encourage reaching and grasping.',
        'Play vocal games: laugh and make funny sounds together.',
        'Help baby practice gentle rolling over on a clean floor mat.',
      ],
      tipsKh: [
        'ដាក់របស់លេងជិតៗ ដើម្បីឱ្យកូនលូកចាប់។',
        'បញ្ចេញសម្លេងប្លែកៗ និងសើចលេងជាមួយកូន។',
        'ជួយកូនរៀនប្រែខ្លួនលើកម្រាលស្អាត។',
      ],
    },
    {
      id: '7-9m',
      ageRangeEn: '7 - 9 Months',
      ageRangeKh: '៧ ដល់ ៩ ខែ',
      stageTitleEn: 'Sitting & Exploring',
      stageTitleKh: 'ការចេះអង្គុយ និងការរុករក',
      badgeColor: '#36B37E',
      iconBg: '#E8F8F0',
      keyRuleEn: 'Encourage exploration through movement and simple games.',
      keyRuleKh: 'ជំរុញការរុករកតាមរយៈការរំកិលខ្លួន និងល្បែងសាមញ្ញ។',
      tipsEn: [
        'Play Peek-a-boo to teach that objects exist even when hidden.',
        'Roll a soft ball to encourage crawling and reaching.',
        'Practice sitting safely with soft support around baby.',
      ],
      tipsKh: [
        'លេងលាក់មុខ (Peek-a-boo) បង្រៀនកូនពីរបស់របរជុំវិញ។',
        'រមៀលបាល់ទន់ៗ ដើម្បីជំរុញឱ្យកូនវារ និងចាប់។',
        'ហាត់ឱ្យកូនអង្គុយដោយមានកន្លែងទន់សុវត្ថិភាព។',
      ],
    },
    {
      id: '10-12m',
      ageRangeEn: '10 - 12 Months',
      ageRangeKh: '១០ ដល់ ១២ ខែ',
      stageTitleEn: 'Standing & First Words',
      stageTitleKh: 'ការចេះឈរតោង និងពាក្យដំបូង',
      badgeColor: '#EE6748',
      iconBg: '#FDF0ED',
      keyRuleEn: 'Repeat real words often and praise baby’s efforts.',
      keyRuleKh: 'និយាយពាក្យច្បាស់ៗឱ្យបានញឹកញាប់ និងសរសើរកូន។',
      tipsEn: [
        'Teach simple gestures like waving "bye-bye" and clapping.',
        'Point to and clearly name everyday objects: cup, spoon, shoe.',
        'Create a safe space for baby to pull up on sturdy furniture and stand.',
      ],
      tipsKh: [
        'បង្រៀនកាយវិការសាមញ្ញ ដូចជាបក់ដៃលា និងទះដៃ។',
        'ចង្អុលនិងហៅឈ្មោះរបស់របរ៖ កែវ ស្លាបព្រា ស្បែកជើង។',
        'រៀបចំកន្លែងសុវត្ថិភាពឱ្យកូនតោងឈរ។',
      ],
    },
    {
      id: '1-2y',
      ageRangeEn: '1 - 2 Years',
      ageRangeKh: '១ ដល់ ២ ឆ្នាំ',
      stageTitleEn: 'Walking & Picture Books',
      stageTitleKh: 'ការចេះដើរ និងការអានសៀវភៅរូបភាព',
      badgeColor: '#4AAEE8',
      iconBg: '#EBF7FD',
      keyRuleEn: 'Daily reading and play boost toddler vocabulary.',
      keyRuleKh: 'ការអាននិងលេងរាល់ថ្ងៃ ជួយបង្កើនវាក្យសព្ទកូន។',
      tipsEn: [
        'Read picture books daily; point to pictures and make fun sounds.',
        'Practice walking outside on grass or safe floors holding hands.',
        'Offer simple choices (e.g. blue or yellow shirt) to build confidence.',
      ],
      tipsKh: [
        'អានសៀវភៅរូបភាពរាល់ថ្ងៃ ចង្អុលរូបនិងធ្វើសម្លេងសត្វ។',
        'ហាត់ដើរក្រៅផ្ទះលើស្មៅ ឬកម្រាលសុវត្ថិភាពដោយកាន់ដៃ។',
        'ផ្តល់ជម្រើសសាមញ្ញៗដើម្បីកសាងទំនុកចិត្តកូន។',
      ],
    },
    {
      id: '2y+',
      ageRangeEn: '2+ Years',
      ageRangeKh: '២ ឆ្នាំឡើងទៅ',
      stageTitleEn: 'Curiosity & Active Play',
      stageTitleKh: 'ការចង់ដឹងចង់ឃើញ និងការលេងសកម្ម',
      badgeColor: '#8E44AD',
      iconBg: '#F5EEF8',
      keyRuleEn: 'Encourage independence and active play every day.',
      keyRuleKh: 'លើកទឹកចិត្តភាពម្ចាស់ការ និងការរត់លេងរាល់ថ្ងៃ។',
      tipsEn: [
        'Sing songs and dance together for memory and bonding.',
        'Provide chunky crayons and paper for drawing and hand control.',
        'Encourage at least 60 minutes of active play daily (running, jumping).',
      ],
      tipsKh: [
        'ច្រៀងចម្រៀង និងរាំលេងជាមួយកូន ដើម្បីពង្រឹងការចងចាំ។',
        'ផ្តល់ពណ៌និងក្រដាសឱ្យកូនគូរវាសហាត់សាច់ដុំដៃ។',
        'ឱ្យកូនរត់លេងយ៉ាងហោចណាស់ ៦០ នាទីក្នុងមួយថ្ងៃ។',
      ],
    },
  ];

  // Filtering by age stage
  const filteredNutrition =
    selectedStage === 'all'
      ? nutritionStages
      : nutritionStages.filter((s) => s.id === selectedStage);

  const filteredDevelopment =
    selectedStage === 'all'
      ? developmentStages
      : developmentStages.filter((s) => s.id === selectedStage);

  return (
    <div className="pb-24 pt-3 px-4 space-y-4 select-none">
      {/* 1. Primary Top Segmented Switcher: Reading Guide vs Video Guide (Image 1) */}
      <div className="flex p-1 bg-[#FAF7EE] border-2 border-black rounded-2xl shadow-xs">
        <button
          type="button"
          onClick={() => setMainTab('reading')}
          className={`flex-1 py-2 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${mainTab === 'reading'
            ? 'bg-[#36B37E] text-white shadow-xs border border-black'
            : 'text-stone-700 hover:text-black'
            }`}
        >
          <BookOpen className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>{isKh ? 'សៀវភៅណែនាំ' : 'Reading Guide'}</span>
        </button>

        <button
          type="button"
          onClick={() => setMainTab('video')}
          className={`flex-1 py-2 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer ${mainTab === 'video'
            ? 'bg-[#36B37E] text-white shadow-xs border border-black'
            : 'text-stone-700 hover:text-black'
            }`}
        >
          <Video className="w-3.5 h-3.5 stroke-[2.5]" />
          <span>{isKh ? 'វីដេអូណែនាំ' : 'Video Guide'}</span>
        </button>
      </div>

      {/* ============================================================ */}
      {/* TAB 1: READING GUIDE (Image 1 - Screen 1)                    */}
      {/* ============================================================ */}
      {mainTab === 'reading' && (
        <div className="space-y-4">
          {/* Sub-tabs: Nutrition Guide vs Picky Eater vs Child Milestones */}
          <div className="flex p-1 bg-[#FAF7EE] border-2 border-black rounded-2xl shadow-xs">
            <button
              type="button"
              onClick={() => {
                setActiveGuide('nutrition');
                setSelectedStage('all');
              }}
              className={`flex-1 py-2 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${activeGuide === 'nutrition'
                ? 'bg-[#36B37E] text-white shadow-xs border border-black'
                : 'text-stone-600 hover:text-black'
                }`}
            >
              <Utensils className="w-4 h-4 stroke-[2.5]" />
              <span>{isKh ? 'អាហារូបត្ថម្ភ' : 'Nutrition Guide'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveGuide('picky');
                setSelectedStage('all');
              }}
              className={`flex-1 py-2 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${activeGuide === 'picky'
                ? 'bg-[#FABE2C] text-black shadow-xs border border-black'
                : 'text-stone-600 hover:text-black'
                }`}
            >
              <span>{isKh ? 'កូនរើសម្ហូប' : 'Picky Eater'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveGuide('development');
                setSelectedStage('all');
              }}
              className={`flex-1 py-2 text-xs font-black rounded-xl transition-all flex items-center justify-center gap-1 cursor-pointer ${activeGuide === 'development'
                ? 'bg-[#FABE2C] text-black shadow-xs border border-black'
                : 'text-stone-600 hover:text-black'
                }`}
            >
              <Sparkles className="w-4 h-4 stroke-[2.5]" />
              <span>{isKh ? 'ការលូតលាស់' : 'Child Milestones'}</span>
            </button>
          </div>

          {/* Age Stage Filter Dropdown */}
          {activeGuide !== 'picky' && (
            <div className="flex">
              <div className="relative inline-block">
                <select
                  value={selectedStage}
                  onChange={(e) => setSelectedStage(e.target.value)}
                  className="appearance-none bg-white border-2 border-black rounded-2xl pl-3.5 pr-8 py-1.5 text-xs font-black text-black shadow-xs cursor-pointer focus:outline-none"
                >
                  <option value="all">{isKh ? 'គ្រប់អាយុ' : 'All Ages'}</option>
                  {(activeGuide === 'nutrition' ? nutritionStages : developmentStages).map((stage) => (
                    <option key={stage.id} value={stage.id}>
                      {isKh ? stage.ageRangeKh : stage.ageRangeEn}
                    </option>
                  ))}
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-2.5 text-black">
                  <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                </div>
              </div>
            </div>
          )}

          {/* Picky Eater Guide (Picky tab) */}
          {activeGuide === 'picky' && (
            <div className="bg-[#E6F7FD] border-2 border-black rounded-3xl p-4 shadow-sm space-y-3">
              <div className="border-b-2 border-black/10 pb-2.5">
                <h3 className="text-sm font-black text-black leading-tight">
                  {isKh ? 'ដោះស្រាយកូនរើសម្ហូប (Picky Eater)' : 'Picky Eater Quick Tips'}
                </h3>
              </div>
              <div className="space-y-2 text-xs text-stone-800 font-normal">
                <p>• {isKh ? 'ញ៉ាំអាហារជុំគ្នាជាគ្រួសារ ដើម្បីឱ្យកូនរៀនត្រាប់តាម' : 'Eat together as a family so your toddler learns by copying.'}</p>
                <p>• {isKh ? 'ដាក់ចំណែកតូចៗ កុំដាក់ច្រើនពេកនាំឱ្យកូនធុញ' : 'Serve small, manageable portions instead of overwhelming plates.'}</p>
                <p>• {isKh ? 'កុំបង្ខំ ឬដាក់ទោសកូនពេលមិនព្រមញ៉ាំ' : 'Never force-feed or punish a child for not eating.'}</p>
                <p>• {isKh ? 'ញ៉ាំបាយដោយស្ងប់ស្ងាត់ គ្មានទូរស័ព្ទ ឬទូរទស្សន៍' : 'Keep mealtimes calm and strictly screen-free.'}</p>
              </div>
            </div>
          )}

          {/* NUTRITION GUIDE CARDS */}
          {activeGuide === 'nutrition' && (
            <div className="space-y-3.5">
              {filteredNutrition.map((stage) => (
                <div
                  key={stage.id}
                  className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm space-y-3"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 border-b-2 border-black/10 pb-2.5">
                    <div>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-black border border-black inline-block shadow-2xs"
                        style={{ backgroundColor: stage.badgeColor }}
                      >
                        {isKh ? stage.ageRangeKh : stage.ageRangeEn}
                      </span>
                      <h3 className="text-sm font-black text-black leading-tight mt-1">
                        {isKh ? stage.stageTitleKh : stage.stageTitleEn}
                      </h3>
                    </div>

                    <div
                      className="w-9 h-9 rounded-xl border-2 border-black flex items-center justify-center shrink-0 shadow-xs"
                      style={{ backgroundColor: stage.iconBg }}
                    >
                      {stage.id === '0-6m' ? (
                        <Milk className="w-4 h-4 text-black stroke-[2.5]" />
                      ) : stage.id === '6-8m' ? (
                        <Utensils className="w-4 h-4 text-black stroke-[2.5]" />
                      ) : stage.id === '9-11m' ? (
                        <Apple className="w-4 h-4 text-black stroke-[2.5]" />
                      ) : stage.id === '1-2y' ? (
                        <Flame className="w-4 h-4 text-black stroke-[2.5]" />
                      ) : (
                        <Heart className="w-4 h-4 text-black stroke-[2.5]" />
                      )}
                    </div>
                  </div>

                  {/* Feeding Specs Chip Row */}
                  <div className="grid grid-cols-3 gap-1.5 bg-[#FAF7EE] border border-black/20 rounded-xl p-2 text-[10px]">
                    <div>
                      <span className="block text-stone-500 font-bold uppercase text-[9px]">
                        {isKh ? 'ចំនួនពេល' : 'Frequency'}
                      </span>
                      <span className="font-normal text-stone-800 block leading-tight mt-0.5">
                        {isKh ? stage.feedingFrequencyKh : stage.feedingFrequencyEn}
                      </span>
                    </div>
                    <div>
                      <span className="block text-stone-500 font-bold uppercase text-[9px]">
                        {isKh ? 'បរិមាណ' : 'Portion'}
                      </span>
                      <span className="font-normal text-stone-800 block leading-tight mt-0.5">
                        {isKh ? stage.portionSizeKh : stage.portionSizeEn}
                      </span>
                    </div>
                    <div>
                      <span className="block text-stone-500 font-bold uppercase text-[9px]">
                        {isKh ? 'កម្រិតខាប់' : 'Texture'}
                      </span>
                      <span className="font-normal text-stone-800 block leading-tight mt-0.5">
                        {isKh ? stage.textureKh : stage.textureEn}
                      </span>
                    </div>
                  </div>

                  {/* Safety Alerts / Avoid */}
                  {stage.avoidEn.length > 0 && (
                    <div className="bg-[#FFF1F0] border-2 border-[#E2231A] rounded-xl p-2.5 space-y-1">
                      <div className="flex items-center gap-1.5 text-xs font-black text-[#E2231A]">
                        <AlertTriangle className="w-3.5 h-3.5 stroke-[2.5]" />
                        <strong className="font-black text-[#E2231A] font-bold">
                          {isKh ? 'ការព្រមានសុវត្ថិភាព' : 'Safety Warning'}
                        </strong>
                      </div>
                      {(isKh ? stage.avoidKh : stage.avoidEn).map((avoidText, aIdx) => (
                        <p key={aIdx} className="text-xs font-normal text-stone-900 pl-5 leading-snug">
                          {avoidText}
                        </p>
                      ))}
                    </div>
                  )}

                  {/* Practical Guidelines */}
                  <div className="p-3 bg-[#FAF7EE] border border-black rounded-xl space-y-2">
                    {(isKh ? stage.recommendationsKh : stage.recommendationsEn).map((recText, rIdx) => (
                      <div key={rIdx} className="flex items-start gap-2 text-xs">
                        <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0 mt-1.5" />
                        <p className="font-normal text-stone-800 leading-snug">{recText}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {/* Cambodia MOH 4-Star Balanced Meal Model */}
              <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm space-y-2.5">
                <h3 className="text-xs font-black uppercase tracking-wider text-black flex items-center gap-1.5">
                  <span>⭐</span>
                  <span>{isKh ? 'របបអាហារផ្កាយ ៤ (ក្រសួងសុខាភិបាលកម្ពុជា)' : 'Cambodia MOH 4-Star Balanced Diet'}</span>
                </h3>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 bg-[#FAF7EE] border border-black rounded-xl">
                    <span className="font-black text-black block">1. {isKh ? 'ជាតិម្សៅ (Carbs)' : 'Energy (Carbs)'}</span>
                    <span className="text-[10px] text-stone-600 font-normal block mt-0.5">
                      {isKh ? 'បាយ បបរ ដំឡូងជ្វា ពោត' : 'Rice, thick porridge, corn, sweet potato'}
                    </span>
                  </div>
                  <div className="p-2 bg-[#FAF7EE] border border-black rounded-xl">
                    <span className="font-black text-black block">2. {isKh ? 'ប្រូតេអ៊ីន (Protein)' : 'Protein'}</span>
                    <span className="text-[10px] text-stone-600 font-normal block mt-0.5">
                      {isKh ? 'ត្រីទឹករាប ស៊ុត សាច់ សណ្តែក តៅហ៊ូ' : 'Fish, eggs, poultry, beans, tofu'}
                    </span>
                  </div>
                  <div className="p-2 bg-[#FAF7EE] border border-black rounded-xl">
                    <span className="font-black text-black block">3. {isKh ? 'ការពាររោគ (Vitamins)' : 'Vitamins & Greens'}</span>
                    <span className="text-[10px] text-stone-600 font-normal block mt-0.5">
                      {isKh ? 'បន្លែស្លឹកបៃតង ល្ពៅ ការ៉ុត ល្ហុងទុំ' : 'Green leaves, pumpkin, carrots, papaya'}
                    </span>
                  </div>
                  <div className="p-2 bg-[#FAF7EE] border border-black rounded-xl">
                    <span className="font-black text-black block">4. {isKh ? 'ខ្លាញ់ល្អ (Good Fats)' : 'Essential Fats'}</span>
                    <span className="text-[10px] text-stone-600 font-normal block mt-0.5">
                      {isKh ? 'ប្រេងឆាបន្តិចបន្តួចជួយស្រូបវីតាមីន' : 'A drop of vegetable oil to absorb vitamins'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* DEVELOPMENT & MILESTONES GUIDE CARDS */}
          {activeGuide === 'development' && (
            <div className="space-y-3.5">
              {filteredDevelopment.map((stage) => (
                <div
                  key={stage.id}
                  className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm space-y-3"
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between gap-3 border-b-2 border-black/10 pb-2.5">
                    <div>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-black border border-black inline-block shadow-2xs"
                        style={{ backgroundColor: stage.badgeColor }}
                      >
                        {isKh ? stage.ageRangeKh : stage.ageRangeEn}
                      </span>
                      <h3 className="text-sm font-black text-black leading-tight mt-1">
                        {isKh ? stage.stageTitleKh : stage.stageTitleEn}
                      </h3>
                    </div>

                    <div
                      className="w-9 h-9 rounded-xl border-2 border-black flex items-center justify-center shrink-0 shadow-xs"
                      style={{ backgroundColor: stage.iconBg }}
                    >
                      {stage.id === '0-3m' ? (
                        <Baby className="w-4 h-4 text-black stroke-[2.5]" />
                      ) : stage.id === '4-6m' ? (
                        <Smile className="w-4 h-4 text-black stroke-[2.5]" />
                      ) : stage.id === '7-9m' ? (
                        <Eye className="w-4 h-4 text-black stroke-[2.5]" />
                      ) : stage.id === '10-12m' ? (
                        <Sparkles className="w-4 h-4 text-black stroke-[2.5]" />
                      ) : stage.id === '1-2y' ? (
                        <BookOpen className="w-4 h-4 text-black stroke-[2.5]" />
                      ) : (
                        <HeartHandshake className="w-4 h-4 text-black stroke-[2.5]" />
                      )}
                    </div>
                  </div>

                  {/* All Wording in One Box */}
                  <div className="p-3 bg-[#FAF7EE] border border-black rounded-xl space-y-2.5">
                    {/* Key Parent Rule Callout */}
                    <div className="flex items-start gap-2 pb-2 border-b border-black/10">
                      <Lightbulb className="w-4 h-4 text-[#B45309] stroke-[2.5] shrink-0 mt-0.5" />
                      <p className="text-xs font-normal text-stone-900 leading-snug">
                        {isKh ? stage.keyRuleKh : stage.keyRuleEn}
                      </p>
                    </div>

                    {/* Actionable Tips & Activities */}
                    <div className="space-y-2">
                      {(isKh ? stage.tipsKh : stage.tipsEn).map((tipText, tIdx) => (
                        <div key={tIdx} className="flex items-start gap-2 text-xs">
                          <span className="w-1.5 h-1.5 rounded-full bg-black shrink-0 mt-1.5" />
                          <p className="font-normal text-stone-800 leading-snug">{tipText}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ============================================================ */}
      {/* TAB 2: VIDEO GUIDE (Ministry of Health Cambodia Videos)     */}
      {/* ============================================================ */}
      {mainTab === 'video' && (
        <div className="space-y-3.5">
          {/* Category Filter Pills for the 11 MOH Videos */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            <button
              type="button"
              onClick={() => setVideoFilter('all')}
              className={`px-3 py-1.5 rounded-full text-xs font-black border-2 border-black transition-all shrink-0 cursor-pointer ${
                videoFilter === 'all'
                  ? 'bg-[#36B37E] text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              {isKh ? 'ទាំងអស់ (១១)' : 'All (11)'}
            </button>
            <button
              type="button"
              onClick={() => setVideoFilter('nutrition')}
              className={`px-3 py-1.5 rounded-full text-xs font-black border-2 border-black transition-all shrink-0 cursor-pointer ${
                videoFilter === 'nutrition'
                  ? 'bg-[#36B37E] text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              {isKh ? 'អាហារូបត្ថម្ភ' : 'Nutrition'}
            </button>
            <button
              type="button"
              onClick={() => setVideoFilter('hygiene')}
              className={`px-3 py-1.5 rounded-full text-xs font-black border-2 border-black transition-all shrink-0 cursor-pointer ${
                videoFilter === 'hygiene'
                  ? 'bg-[#36B37E] text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              {isKh ? 'អនាម័យ' : 'Hygiene'}
            </button>
            <button
              type="button"
              onClick={() => setVideoFilter('illness')}
              className={`px-3 py-1.5 rounded-full text-xs font-black border-2 border-black transition-all shrink-0 cursor-pointer ${
                videoFilter === 'illness'
                  ? 'bg-[#36B37E] text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              {isKh ? 'ជំងឺ និងក្តៅខ្លួន' : 'Illness & Fever'}
            </button>
            <button
              type="button"
              onClick={() => setVideoFilter('vaccines')}
              className={`px-3 py-1.5 rounded-full text-xs font-black border-2 border-black transition-all shrink-0 cursor-pointer ${
                videoFilter === 'vaccines'
                  ? 'bg-[#36B37E] text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-stone-50'
              }`}
            >
              {isKh ? 'វ៉ាក់សាំង និងសុវត្ថិភាព' : 'Vaccines & Safety'}
            </button>
          </div>

          {/* List of Videos */}
          <div className="space-y-3">
            {VIDEO_GUIDES.filter((v) => {
              if (videoFilter === 'all') return true;
              if (videoFilter === 'nutrition') {
                return (
                  v.id === 'vid-bobor-khoap-6m' ||
                  v.id === 'vid-family-food-9m' ||
                  v.id === 'vid-iron-deworming'
                );
              }
              if (videoFilter === 'hygiene') {
                return v.id === 'vid-handwash-soap' || v.id === 'vid-handwash-clean';
              }
              if (videoFilter === 'illness') {
                return (
                  v.id === 'vid-child-fever' ||
                  v.id === 'vid-dengue-prevention' ||
                  v.id === 'vid-hfmd'
                );
              }
              if (videoFilter === 'vaccines') {
                return (
                  v.id === 'vid-safe-care' ||
                  v.id === 'vid-rabies' ||
                  v.id === 'vid-rotavirus'
                );
              }
              return true;
            }).map((video) => {
              const isExpanded = expandedVideoId === video.id;
              const title = isKh ? video.titleKh : video.titleEn;
              const brief = isKh ? video.briefKh : video.briefEn;
              const fullDesc = isKh ? video.fullDescriptionKh : video.fullDescriptionEn;
              const source = isKh ? video.sourceKh : video.sourceEn;
              const tag = isKh ? video.tagKh : video.tagEn;

              return (
                <div
                  key={video.id}
                  className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm transition-all overflow-hidden"
                >
                  {/* Header / Accordion Trigger */}
                  <button
                    type="button"
                    onClick={() => setExpandedVideoId(isExpanded ? null : video.id)}
                    className="w-full text-left flex items-start justify-between gap-3 cursor-pointer group"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-black border border-black bg-[#FAF7EE] text-stone-700">
                          {tag}
                        </span>
                      </div>
                      <h3 className="text-sm font-black text-black leading-snug group-hover:text-[#36B37E] transition-colors">
                        {title}
                      </h3>
                      {!isExpanded && (
                        <p className="text-xs text-stone-600 font-normal leading-relaxed mt-1">
                          {brief}
                        </p>
                      )}
                    </div>

                    <div className="w-7 h-7 rounded-full border-2 border-black bg-[#FAF7EE] group-hover:bg-white flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                      {isExpanded ? (
                        <ChevronUp className="w-4 h-4 stroke-[2.8]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 stroke-[2.8]" />
                      )}
                    </div>
                  </button>

                  {/* Expanded Card Details */}
                  {isExpanded && (
                    <div className="mt-3.5 pt-3.5 border-t-2 border-black/10 space-y-3 animate-in fade-in duration-200">
                      {/* Live Embedded In-App Player */}
                      <div className="relative w-full aspect-video rounded-2xl border-2 border-black overflow-hidden bg-black shadow-xs">
                        <iframe
                          src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
                          title={title}
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                          allowFullScreen
                          className="w-full h-full border-0"
                          referrerPolicy="strict-origin-when-cross-origin"
                        />
                      </div>

                      {/* Video Player Helper Actions */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setModalVideo(video)}
                          className="flex-1 py-2 px-2.5 rounded-xl border-2 border-black bg-[#FAF7EE] hover:bg-stone-100 text-black text-xs font-black flex items-center justify-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-98"
                        >
                          <Maximize2 className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>{isKh ? 'មើលពេញអេក្រង់ក្នុងកម្មវិធី' : 'Watch in Full App Player'}</span>
                        </button>

                        <a
                          href={video.videoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 px-3 rounded-xl border-2 border-black bg-white hover:bg-stone-50 text-stone-800 text-xs font-black inline-flex items-center justify-center gap-1.5 transition-all shadow-2xs cursor-pointer active:scale-98"
                          title="Open in YouTube"
                        >
                          <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                          <span>YouTube</span>
                        </a>
                      </div>

                      {/* Video Title */}
                      <div className="space-y-1">
                        <h4 className="text-sm font-black text-black leading-snug">
                          {title}
                        </h4>
                        <p className="text-xs text-stone-700 font-normal leading-relaxed">
                          {fullDesc}
                        </p>
                      </div>

                      {/* Metadata: Sources & Link to Video */}
                      <div className="p-3 bg-[#FAF7EE] border border-black rounded-2xl space-y-1.5 text-xs">
                        <div>
                          <span className="font-black text-black">
                            {isKh ? 'ប្រភពវីដេអូ៖ ' : 'sources of video: '}
                          </span>
                          <span className="text-stone-700 font-medium">
                            {source}
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                          <span className="font-black text-black">
                            {isKh ? 'តំណភ្ជាប់វីដេអូ៖ ' : 'link to video: '}
                          </span>
                          <a
                            href={video.videoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-[#36B37E] hover:underline break-all"
                          >
                            <span>{video.videoUrl}</span>
                            <ExternalLink className="w-3 h-3 stroke-[2.5] shrink-0" />
                          </a>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Full-Screen In-App Video Modal Overlay */}
      {modalVideo && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 select-none animate-in fade-in duration-200"
          onClick={(e) => {
            if (e.target === e.currentTarget) setModalVideo(null);
          }}
        >
          <div className="w-full max-w-lg bg-white rounded-3xl p-4 sm:p-5 shadow-2xl border-2 border-black relative my-auto animate-in zoom-in-95 duration-150 space-y-3">
            {/* Modal Header */}
            <div className="flex items-center justify-between pb-2 border-b-2 border-black/10">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full border-2 border-black bg-[#E8F8F0] text-[#36B37E] flex items-center justify-center shrink-0">
                  <Video className="w-4 h-4 stroke-[2.5]" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-[#36B37E] uppercase tracking-wider block">
                    {isKh ? 'អ្នកចាក់វីដេអូក្នុងកម្មវិធី KOMA' : 'KOMA In-App Video Player'}
                  </span>
                  <h4 className="text-xs font-black text-black truncate max-w-[200px] sm:max-w-xs">
                    {isKh ? modalVideo.titleKh : modalVideo.titleEn}
                  </h4>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalVideo(null)}
                className="w-8 h-8 rounded-full border-2 border-black bg-[#FAF7EE] hover:bg-stone-100 flex items-center justify-center text-black shadow-xs cursor-pointer"
                aria-label="Close"
              >
                <X className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative w-full aspect-video rounded-2xl border-2 border-black overflow-hidden bg-black shadow-xs">
              <iframe
                src={`https://www.youtube.com/embed/${modalVideo.youtubeId}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
                title={isKh ? modalVideo.titleKh : modalVideo.titleEn}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                allowFullScreen
                className="w-full h-full border-0"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>

            {/* Full description */}
            <p className="text-xs text-stone-700 leading-relaxed font-normal">
              {isKh ? modalVideo.fullDescriptionKh : modalVideo.fullDescriptionEn}
            </p>

            {/* Action footer */}
            <div className="flex items-center justify-between pt-1 text-xs border-t border-black/10">
              <span className="text-[11px] font-bold text-stone-500">
                {isKh ? modalVideo.sourceKh : modalVideo.sourceEn}
              </span>
              <button
                type="button"
                onClick={() => setModalVideo(null)}
                className="py-1.5 px-3 bg-[#36B37E] text-white rounded-xl font-black text-xs border border-black shadow-2xs hover:bg-[#2fa06f] cursor-pointer"
              >
                {isKh ? 'បិទ' : 'Done'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
