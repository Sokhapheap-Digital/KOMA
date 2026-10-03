import React, { useState } from 'react';
import {
  Lightbulb,
  Sparkles,
  Baby,
  Smile,
  Eye,
  HeartHandshake,
  Search,
  CheckCircle2,
  BookOpen,
  Utensils,
  AlertTriangle,
  Clock,
  Droplets,
  Heart,
  ShieldAlert,
  Apple,
  Milk,
  Flame,
} from 'lucide-react';
import { Language } from '../types';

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
  didYouKnowEn: string;
  didYouKnowKh: string;
  quoteEn?: string;
  quoteKh?: string;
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
  didYouKnowEn: string;
  didYouKnowKh: string;
  recommendationsEn: string[];
  recommendationsKh: string[];
  avoidEn: string[];
  avoidKh: string[];
}

export const TipsView: React.FC<TipsViewProps> = ({ language }) => {
  const isKh = language === 'kh';
  const [activeGuide, setActiveGuide] = useState<'nutrition' | 'development'>('nutrition');
  const [selectedStage, setSelectedStage] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showPickyTips, setShowPickyTips] = useState(false);

  // 1. NUTRITIOUS GUIDE (Based on UNICEF First 1,000 Days & Feeding Guidelines)
  const nutritionStages: NutritionStageTip[] = [
    {
      id: '0-6m',
      ageRangeEn: '0 - 6 Months',
      ageRangeKh: '០ ដល់ ៦ ខែ',
      stageTitleEn: 'Exclusive Breastfeeding & Liquid Nutrition',
      stageTitleKh: 'ការបំបៅកូនដោយទឹកដោះម្តាយសុទ្ធសាធ',
      badgeColor: '#4A90E2',
      iconBg: '#EBF3FC',
      feedingFrequencyEn: 'On demand (8–12 times per 24 hours)',
      feedingFrequencyKh: 'តាមតម្រូវការ (៨ ទៅ ១២ ដង / ២៤ ម៉ោង)',
      portionSizeEn: 'Exclusively breastmilk or infant formula',
      portionSizeKh: 'ទឹកដោះម្តាយសុទ្ធ ឬម្សៅទឹកដោះគោទារក',
      textureEn: 'Liquid only',
      textureKh: 'រាវសុទ្ធ',
      didYouKnowEn:
        'Breastfeeding protects your baby from ear infections, diarrhoea, pneumonia and other illnesses. In the first 1,000 days of life, baby’s brain develops faster than at any other time.',
      didYouKnowKh:
        'ការបំបៅកូនដោយទឹកដោះម្តាយការពារទារកពីការឆ្លងមេរោគត្រចៀក រាគ រលាកសួត និងជំងឺកុមារដទៃទៀត។ ក្នុងរយៈពេល ១,០០០ ថ្ងៃដំបូង ខួរក្បាលរបស់កូនលូតលាស់លឿនជាងពេលណាៗទាំងអស់។',
      recommendationsEn: [
        'Exclusive breastmilk provides 100% of all energy, nutrients and fluids your baby needs for the first 6 months. No water, tea, or juice is required.',
        'Watch for early hunger cues: rooting, smacking lips, and sucking fingers. Crying is a late hunger cue.',
        'Ensure a comfortable deep latch: baby’s nose is level with your nipple, tummy-to-tummy, and mouth wide open covering most of the areola.',
        'Feed on demand both day and night to build and maintain healthy milk supply.',
        'If not breastfed: Provide age-appropriate iron-fortified infant formula strictly following hygiene and dilution instructions.',
      ],
      recommendationsKh: [
        'ការបំបៅទឹកដោះម្តាយសុទ្ធផ្តល់ថាមពល សារធាតុចិញ្ចឹម និងជាតិទឹករហូតដល់ ១០០% សម្រាប់កូនក្នុង ៦ ខែដំបូង ដោយមិនចាំបាច់បន្ថែមទឹក ឬតែឡើយ។',
        'សង្កេតសញ្ញាឃ្លានដំបូង៖ បៀមម្រាមដៃ ស្រែករក ឬរំកិលមាត់ (ការយំជាសញ្ញាឃ្លានយឺតពេល)។',
        'ធានាការបំបៅបានត្រឹមត្រូវ៖ ពោះកូនទល់នឹងពោះម្តាយ មាត់កូនបើកធំដូចស្ងាប និងក្តោបចុងដោះបានណែនល្អ។',
        'បំបៅកូនតាមតម្រូវការទាំងយប់ទាំងថ្ងៃ ដើម្បីជំរុញការផលិតទឹកដោះឱ្យបានគ្រប់គ្រាន់។',
        'ចំពោះទារកដែលមិនបានបៅដោះម្តាយ៖ ផ្តល់ម្សៅទឹកដោះគោសមស្របតាមអាយុ ដោយគោរពអនាម័យ និងកម្រិតលាយឱ្យបានហ្មត់ចត់។',
      ],
      avoidEn: [
        'Do NOT give plain water, sugar water, animal milks, honey, or rice water before 6 months.',
      ],
      avoidKh: [
        'ហាមដាច់ខាតមិនត្រូវឱ្យកូនផឹកទឹកធម្មតា ទឹកស្ករ ទឹកដោះសត្វ ទឹកឃ្មុំ ឬទឹកបាយឡើយមុនអាយុ ៦ ខែ។',
      ],
    },
    {
      id: '6-8m',
      ageRangeEn: '6 - 8 Months',
      ageRangeKh: '៦ ដល់ ៨ ខែ',
      stageTitleEn: 'First Solids & Enriched Thick Porridge',
      stageTitleKh: 'ការចាប់ផ្តើមអាហាររឹងដំបូង និងបបរខាប់',
      badgeColor: '#FABE2C',
      iconBg: '#FEF3D6',
      feedingFrequencyEn: '2–3 meals + 1 healthy snack daily (plus breastmilk)',
      feedingFrequencyKh: '២ ទៅ ៣ ពេល + ចំណីសម្រន់ ១ ពេល (បូកទឹកដោះម្តាយ)',
      portionSizeEn: 'Start with 2–3 spoonfuls, increasing to 1/2 cup (125ml)',
      portionSizeKh: 'ចាប់ផ្តើម ២-៣ ស្លាបព្រា រួចបង្កើនដល់កន្លះចានចង្កឹះ',
      textureEn: 'Smooth, thick puree or thick porridge (does not run off spoon)',
      textureKh: 'បបរខាប់ម៉ត់ ឬកិនម៉ត់ (មិនហូរធ្លាក់ពីស្លាបព្រា)',
      didYouKnowEn:
        'When porridge (បបរ) is too watery, it does not have enough nutrients for your growing baby. Cook it thick enough so it does not run off the spoon!',
      didYouKnowKh:
        'នៅពេលបបររាវពេក វាមិនមានជីវជាតិគ្រប់គ្រាន់សម្រាប់កូនឡើយ។ ត្រូវស្លបបរឱ្យខាប់ល្មមដែលមិនហូរចេញពីស្លាបព្រា!',
      recommendationsEn: [
        'Start at 6 months when baby sits with support, has steady head control, and shows curiosity about food.',
        'Nurse or breastfeed first or between meals so baby continues receiving essential antibodies and milk nutrition.',
        'Prepare enriched Cambodian porridge (Bobor Khoap): cook soft rice porridge with mashed egg yolk, shredded freshwater fish, sweet potato, pumpkin, and leafy greens.',
        'Add 1/2 teaspoon of clean vegetable oil or fat to porridge for energy density and absorbing fat-soluble vitamins (A, D, E).',
        'Introduce one single ingredient at a time and wait 2 to 3 days to check for any allergic reactions or upset tummy.',
        'Wash your and baby’s hands with soap before food preparation and feeding to prevent diarrhoea.',
        'Nutritious snacks: Mashed ripe banana, ripe papaya, or avocado.',
      ],
      recommendationsKh: [
        'ចាប់ផ្តើមនៅអាយុ ៦ ខែ ពេលកូនចេះអង្គុយដោយមានជំនួយ ងើបក្បាលរឹងមាំ និងបង្ហាញចំណាប់អារម្មណ៍លើអាហារ។',
        'បំបៅទឹកដោះម្តាយជាមុន ឬចន្លោះពេលបាយ ដើម្បីរក្សាទិន្នផលទឹកដោះ និងជួយដល់ការរំលាយអាហារ។',
        'ស្លបបរខាប់ចម្រុះមុខ (បបរបន្ថែមជីវជាតិ)៖ បាយទន់លាយពងមាន់កិន ត្រីទឹករាបម៉ត់ ល្ពៅ ដំឡូងជ្វា និងបន្លែស្លឹកបៃតង។',
        'បន្ថែមប្រេងឆា ឬប្រេងរុក្ខជាតិកន្លះស្លាបព្រាកាហ្វេក្នុងបបរ ដើម្បីបង្កើនថាមពល និងជួយស្រូបយកវីតាមីន A, D, E។',
        'សាកល្បងម្ហូបថ្មីម្តងមួយមុខ និងរង់ចាំ ២-៣ ថ្ងៃដើម្បីតាមដានប្រតិកម្មអាលែកហ្ស៊ី។',
        'លាងដៃ និងសម្ភារៈផ្ទះបាយឱ្យស្អាតជាមួយសាប៊ូ និងទឹកស្អាតមុនពេលចម្អិន និងបញ្ចុកកូន។',
        'ចំណីសម្រន់សុខភាព៖ ចេកទុំកិន ល្ហុងទុំកិន ឬផ្លែបឺរ។',
      ],
      avoidEn: [
        'CRITICAL SAFETY: NEVER give honey before 12 months (risk of severe infant botulism).',
        'Do NOT add salt, MSG, sugar, or sweetened condensed milk to infant food.',
      ],
      avoidKh: [
        'ការព្រមានសុវត្ថិភាពសំខាន់៖ ហាមដាច់ខាតមិនត្រូវឱ្យទារកញ៉ាំទឹកឃ្មុំមុនអាយុ ១ ឆ្នាំឡើយ (គ្រោះថ្នាក់នៃជំងឺពុល Botulism)។',
        'កុំបន្ថែមអំបិល ប៊ីចេង ស្ករ ឬទឹកដោះគោខាប់ក្នុងអាហារកូនឡើយ។',
      ],
    },
    {
      id: '9-11m',
      ageRangeEn: '9 - 11 Months',
      ageRangeKh: '៩ ដល់ ១១ ខែ',
      stageTitleEn: 'Finger Foods & Texture Progression',
      stageTitleKh: 'អាហារទំពា អាហារហាន់តូចៗ និងអាហារកាន់នឹងដៃ',
      badgeColor: '#36B37E',
      iconBg: '#E8F8F0',
      feedingFrequencyEn: '3–4 meals + 1–2 healthy snacks daily (plus breastmilk)',
      feedingFrequencyKh: '៣ ទៅ ៤ ពេល + ចំណីសម្រន់ ១-២ ពេល (បូកទឹកដោះម្តាយ)',
      portionSizeEn: '1/2 cup (125ml) per meal',
      portionSizeKh: 'កន្លះចានចង្កឹះ (១២៥ មីលីលីត្រ) ក្នុងមួយពេល',
      textureEn: 'Finely chopped, coarsely mashed & soft bite-sized finger foods',
      textureKh: 'ហាន់ជាដុំតូចៗទន់ៗ ឬបុកឱ្យនៅជាដុំតូចៗល្មមទំពា',
      didYouKnowEn:
        'Around 9 months, babies develop their "pincer grasp" using their thumb and pointer finger. Giving them safe finger foods builds hand-eye coordination, chewing control and self-confidence.',
      didYouKnowKh:
        'នៅអាយុ ៩ ខែ ទារកចាប់ផ្តើមចេះប្រើមេដៃ និងចង្អុលដៃចាប់របស់របរ (Pincer grasp)។ ការឱ្យកូនកាន់អាហារទន់ៗញ៉ាំដោយខ្លួនឯងជួយពង្រឹងការទំពា និងសាច់ដុំដៃ។',
      recommendationsEn: [
        'Progress from smooth purees to chopped foods: soft steamed carrots, sweet potato cubes, shredded chicken, minced fish, soft tofu, and mango strips.',
        'Encourage self-feeding with clean hands; touching and exploring textures is an essential developmental milestone.',
        'Offer small sips of clean, boiled water from a small open cup during and after meals.',
        'If your baby refuses a new food, stay patient and never force-feed. Offer it again in a few days or mix with a familiar favorite.',
        'Continue breastfeeding whenever your baby is hungry.',
      ],
      recommendationsKh: [
        'ប្តូរពីបបរម៉ត់ មកជាអាហារហាន់ជាដុំតូចៗទន់ៗ៖ ដំឡូងជ្វាចំហុយ ការ៉ុតទន់ៗ ស្វាយទុំហាន់ស្តើងៗ សាច់មាន់ហែកតូចៗ និងសាច់ត្រីចិញ្ច្រាំ។',
        'លើកទឹកចិត្តឱ្យកូនរៀនញ៉ាំខ្លួនឯង៖ បណ្តោយឱ្យកូនចាប់កាន់អាហារដោយដៃ និងបញ្ជូនចូលមាត់ដើម្បីអភិវឌ្ឍជំនាញ។',
        'ឱ្យកូនផឹកទឹកឆ្អិនស្អាតបន្តិចម្តងៗដោយប្រើកែវចំហពេលញ៉ាំបាយ។',
        'បើកូនខ្ជាក់ ឬមិនព្រមញ៉ាំម្ហូបថ្មី កុំបង្ខំ។ រក្សាភាពស្ងប់ស្ងាត់ ហើយសាកល្បងម្តងទៀតនៅប៉ុន្មានថ្ងៃក្រោយ។',
        'បន្តបំបៅទឹកដោះម្តាយនៅពេលណាដែលកូនឃ្លាន។',
      ],
      avoidEn: [
        'Choking hazards: Whole round grapes, whole nuts, hard seeds, raw carrots (always cut grapes lengthwise into quarters).',
        'Still strictly NO honey until 1 year of age.',
      ],
      avoidKh: [
        'អាហារងាយស្លាក់៖ ផ្លែទំពាំងបាយជូរមូលទាំងមូល គ្រាប់ធញ្ញជាតិរឹង ដុំសាច់ស្វិត (ត្រូវពុះជាបួនចំណិតបណ្តោយជានិច្ច)។',
        'នៅតែបន្តហាមឃាត់ទឹកឃ្មុំដាច់ខាតរហូតដល់អាយុ ១ ឆ្នាំ។',
      ],
    },
    {
      id: '1-2y',
      ageRangeEn: '1 - 2 Years',
      ageRangeKh: '១ ដល់ ២ ឆ្នាំ',
      stageTitleEn: 'Family Table Foods & Nutrient Balance',
      stageTitleKh: 'អាហារគ្រួសារចម្រុះមុខ និងតុល្យភាពជីវជាតិ',
      badgeColor: '#EE6748',
      iconBg: '#FDF0ED',
      feedingFrequencyEn: '3 family meals + 2 nutritious snacks daily',
      feedingFrequencyKh: '៣ ពេលធំ + ចំណីសម្រន់ ២ ពេល (បៅដោះម្តាយតាមចង់)',
      portionSizeEn: '3/4 to 1 cup (200–250ml) per meal',
      portionSizeKh: '៣/៤ ទៅ ១ ចានចង្កឹះ ក្នុងមួយពេល',
      textureEn: 'Family foods cut or softened into bite-sized pieces',
      textureKh: 'អាហារគ្រួសារធម្មតា (កាត់ជាដុំតូចល្មមស្រួលទំពា)',
      didYouKnowEn:
        'Your 1-year-old child can now eat the same healthy food as the rest of the family! But because their stomach is still small, every bite needs to be packed with high nutrients.',
      didYouKnowKh:
        'កូនអាយុ ១ ឆ្នាំអាចញ៉ាំអាហាររួមតុដូចគ្រួសារបានហើយ! ប៉ុន្តែដោយសារក្រពះកូននៅតូច រាល់ម៉ាត់ដែលកូនញ៉ាំត្រូវតែមានជីវជាតិខ្ពស់។',
      recommendationsEn: [
        'Provide 4-Star balanced meals daily: Grains (rice/noodles), Protein (fish, egg, poultry, beans, tofu), Vegetables/Fruits (morning glory, pumpkin, papaya), and Healthy Fats.',
        'Encourage self-feeding using toddler-safe spoons and forks, and drinking from a regular open cup.',
        'Offer healthy between-meal snacks: boiled sweet potato, steamed corn, sliced papaya, ripe banana, or plain yogurt.',
        'Continue breastfeeding up to 2 years or beyond for ongoing immunity, nutrition, and comforting connection.',
      ],
      recommendationsKh: [
        'ផ្តល់អាហារ ៤ ក្រុមជារៀងរាល់ថ្ងៃ៖ ជាតិម្សៅ (បាយ), ប្រូតេអ៊ីន (ត្រី ស៊ុត សាច់ សណ្តែក តៅហ៊ូ), បន្លែផ្លែឈើពណ៌ចម្រុះ, និងប្រេងឆាបន្តិចបន្តួច។',
        'លើកទឹកចិត្តកូនឱ្យប្រើស្លាបព្រា និងសមសម្រាប់កុមារ និងផឹកទឹកពីកែវធម្មតា។',
        'ចំណីសម្រន់សុខភាពប្រចាំថ្ងៃ៖ ពោតស្ងោរ ល្ពៅចំហុយ ល្ហុងទុំ ដំឡូងជ្វា និងយ៉ាអួធម្មជាតិ។',
        'បន្តបំបៅទឹកដោះម្តាយរហូតដល់អាយុ ២ ឆ្នាំ ឬលើសពីនេះ ដើម្បីពង្រឹងប្រព័ន្ធការពាររាងកាយ។',
      ],
      avoidEn: [
        'Avoid sugary soft drinks, sweetened packaged milk, candy, chips, and instant noodles.',
        'Avoid overly salty family broths or heavily spiced curries.',
      ],
      avoidKh: [
        'ចៀសវាងភេសជ្ជៈផ្អែម ទឹកក្រូចដប មីកញ្ចប់ នំកញ្ចប់មានជាតិប្រៃ និងស្ករគ្រាប់។',
        'ចៀសវាងសម្លដែលប្រៃខ្លាំង ឬហឹរពេក។',
      ],
    },
    {
      id: '2y+',
      ageRangeEn: '2+ Years',
      ageRangeKh: '២ ឆ្នាំឡើងទៅ',
      stageTitleEn: 'Lifelong Healthy Habits & Overcoming Picky Eating',
      stageTitleKh: 'ទម្លាប់ញ៉ាំល្អពេញមួយជីវិត និងដោះស្រាយកូនរើសម្ហូប',
      badgeColor: '#8E44AD',
      iconBg: '#F5EEF8',
      feedingFrequencyEn: '3 balanced family meals + 1–2 healthy snacks',
      feedingFrequencyKh: '៣ ពេលធំ + ចំណីសម្រន់ ១-២ ពេល',
      portionSizeEn: '1 small bowl/cup according to child’s appetite',
      portionSizeKh: '១ ចានចង្កឹះ អាស្រ័យលើកម្រិតឃ្លានរបស់កូន',
      textureEn: 'Regular family meals',
      textureKh: 'អាហារគ្រួសារទូទៅ',
      didYouKnowEn:
        'Children learn eating habits by watching parents. Eating healthy meals together as a family is the #1 way to raise an adventurous, healthy eater.',
      didYouKnowKh:
        'កុមាររៀនបានលឿនបំផុតតាមរយៈការសង្កេតមនុស្សធំ។ ការទទួលទានអាហារជុំគ្នាជាគ្រួសារ គឺជាវិធីដ៏មានប្រសិទ្ធភាពបំផុតក្នុងការបណ្តុះទម្លាប់ញ៉ាំល្អដល់កូន។',
      recommendationsEn: [
        'Patience with picky eaters: It can take 10 to 15 exposures before a toddler accepts a new vegetable. Keep serving small tasting bites alongside favorites.',
        'Screen-free mealtimes: Keep smartphones, tablets, and TVs away from the dining table so the child tunes into their natural fullness cues.',
        'Make plates colorful: Include at least 3 natural colors on their plate (green vegetables, orange carrots/pumpkin, yellow eggs).',
        'Never use food as a bribe or punishment (e.g., “Finish your greens or no dessert”). Foster a joyful, positive relationship with wholesome food.',
      ],
      recommendationsKh: [
        'អត់ធ្មត់ពេលកូនរើសម្ហូប៖ អាចត្រូវការការសាកល្បងពី ១០ ទៅ ១៥ ដង មុនពេលក្មេងព្រមញ៉ាំបន្លែថ្មីមួយមុខ។ បន្តដាក់ឱ្យកូនឃើញ និងភ្លក្សបន្តិចៗដោយមិនបង្ខំ។',
        'មិនប្រើទូរស័ព្ទពេលញ៉ាំបាយ៖ បិទទូរទស្សន៍ និងទូរស័ព្ទដៃ ដើម្បីឱ្យកូនផ្ចង់អារម្មណ៍លើរសជាតិ និងដឹងពីអារម្មណ៍ឆ្អែតដោយខ្លួនឯង។',
        'រៀបចំចានអាហារឱ្យមានពណ៌ស្រស់ស្អាត៖ គួរមានយ៉ាងហោចណាស់ ៣ ពណ៌លើចាន (ការ៉ុតពណ៌ទឹកក្រូច ត្រកួនពណ៌បៃតង ស៊ុតពណ៌លឿង)។',
        'កុំយកអាហារមកធ្វើជាលក្ខខណ្ឌដាក់ទណ្ឌកម្ម ឬរង្វាន់ (ឧ. "បើមិនញ៉ាំបាយ មិនឱ្យលេង")។ បណ្តុះក្តីស្រលាញ់ចំពោះអាហារសុខភាព។',
      ],
      avoidEn: [
        'Ultra-processed snacks, fast foods, excessive fried food, sweetened beverages, and caffeinated drinks.',
      ],
      avoidKh: [
        'អាហារកែច្នៃខ្លាំង អាហារបំពងខ្លាញ់ច្រើន ស្ករគ្រាប់ ភេសជ្ជៈប៉ូវកម្លាំង និងកាហ្វេ។',
      ],
    },
  ];

  // 2. DEVELOPMENT GUIDE (Preserved from user-provided developmental text)
  const developmentOutline: AgeStageTip[] = [
    {
      id: 'newborn',
      ageRangeEn: 'Newborn (0 - 1 Month)',
      ageRangeKh: 'ទារកទើបនឹងកើត (០ - ១ ខែ)',
      stageTitleEn: 'Early Bonding, Reflexes & Sensory Contact',
      stageTitleKh: 'ការចងសម្ព័ន្ធភាព និងចលនាដំបូង',
      badgeColor: '#FABE2C',
      iconBg: '#FEF3D6',
      didYouKnowEn:
        'Within a few days, babies can start smiling when people smile at them.',
      didYouKnowKh:
        'ក្នុងរយៈពេលពីរបីថ្ងៃដំបូង ទារកអាចចាប់ផ្តើមញញឹមនៅពេលដែលមានមនុស្សញញឹមដាក់ពួកគេ។',
      tipsEn: [
        'Provide ways for your baby to see, hear, move freely and touch you. You should see your baby’s arms and legs move in disconnected ways. Slowly your baby will learn how to control their movements.',
        'Look into your baby’s eyes and smile in response to their smiles. You should see your baby react positively to your facial expressions, movements and gestures.',
        'Talk to your baby in soft tones and ‘baby talk’. Both the father, mother and other caregivers should communicate with the newborn. You will notice that they can hear and will soon start memorizing and copying your words.',
        'Gently change the sound of your voice. Make it slower/quicker, higher/lower, or quieter/louder. You should observe reactions from your baby’s face and body, and notice them interacting with you.',
        'Place your baby on their tummy and shake a rattle or bell in front of them. Slowly lift the rattle just a little and encourage them to lift their head and shoulders to watch it move. Doing so helps your baby follow the rattle with their eyes, and practice lifting their head and shoulders.',
        'Gently soothe, stroke and hold your child. You will see your baby comforted, happy to be held and cuddled.',
        'Do skin to skin contact. Feeling, hearing and smelling your presence should provide your baby with a sense of calm and security.',
      ],
      tipsKh: [
        'ផ្តល់ឱកាសឱ្យទារកបានមើល ឮ សម្លេង រំកិលខ្លួនដោយសេរី និងប៉ះអ្នក។ ទារកនឹងរៀនគ្រប់គ្រងចលនាដៃជើងបន្តិចម្តងៗ។',
        'សម្លឹងមើលភ្នែកទារក និងញញឹមតបទៅកាន់ស្នាមញញឹមរបស់ពួកគេ។ សង្កេតប្រតិកម្មវិជ្ជមានរបស់កូនចំពោះទឹកមុខ និងកាយវិការរបស់អ្នក។',
        'និយាយទៅកាន់ទារកដោយសម្លេងស្រទន់ និងពាក្យទារក។ ទាំងឪពុក ម្តាយ និងអ្នកមើលថែគួរតែប្រាស្រ័យទាក់ទងជាមួយទារក ដើម្បីឱ្យកូនរៀនចាំពាក្យសម្ដី។',
        'ផ្លាស់ប្តូរសម្លេងរបស់អ្នកថ្នមៗ (យឺត/លឿន ខ្ពស់/ទាប ឬខ្សោយ/ខ្លាំង) ដើម្បីសង្កេតប្រតិកម្មទឹកមុខ និងរាងកាយរបស់ទារក។',
        'ដាក់ទារកគេងផ្កាប់ពោះ ហើយអង្រួនប្រដាប់រោទ៍នៅខាងមុខ លើកវាបន្តិចដើម្បីឱ្យពួកគេរៀនងើបក្បាល និងស្មាស្ទង់មើល។',
        'ឱប ថ្នាក់ថ្នម និងស្ទាបអង្អែលទារក ដើម្បីឱ្យពួកគេមានអារម្មណ៍កក់ក្តៅ និងសុវត្ថិភាព។',
        'ធ្វើការប៉ះស្បែកនឹងស្បែក (Skin-to-skin)៖ ការដឹងក្លិន ស្តាប់ឮ និងប៉ះអ្នក ជួយឱ្យទារកមានអារម្មណ៍ស្ងប់ និងសុវត្ថិភាពខ្ពស់។',
      ],
    },
    {
      id: '1-6m',
      ageRangeEn: '1 - 6 Months',
      ageRangeKh: '១ ដល់ ៦ ខែ',
      stageTitleEn: 'Visual Focus, Imitation & Reaching',
      stageTitleKh: 'ការផ្ចង់គំហើញ និងការឈោងចាប់',
      badgeColor: '#36B37E',
      iconBg: '#E8F8F0',
      didYouKnowEn:
        '1-3 month old babies see things best when they are between 20-30 cm away. By 3 months, babies have a greater range of vision.',
      didYouKnowKh:
        'ទារកអាយុ ១-៣ ខែ មើលឃើញច្បាស់បំផុតក្នុងចម្ងាយ ២០-៣០ សង់ទីម៉ែត្រ។ នៅអាយុ ៣ ខែ ទារកមានគំហើញកាន់តែឆ្ងាយ។',
      tipsEn: [
        'Provide ways for your child to see, hear, feel, move freely and touch you. Your baby will slowly establish trust with you.',
        'Slowly move colourful things for your child to see and reach for. A simple, homemade toy, like a rattle, can attract your baby’s interest by the sounds it makes.',
        'Smile and laugh with your child. You should soon see your baby smile in return.',
        'Talk to your child and copy her sounds or gestures. You should see her slowly focus on your face and try to imitate you in return.',
        'Help your child follow an object. When he sees it, move it slowly from side to side and up and down. You should see him try to follow the object with his eyes.',
        'Encourage your child to reach for a safe object. Try something like a plastic cup. You should see her try to grab or touch it.',
        'Cut out simple pictures of familiar things, people and animals. Try to get pictures showing lots of different colors, textures, scenes and faces. Talk about the pictures as your baby looks at them. You should observe how your baby listens to what you tell him and participates in his own way.',
        'Play a game with your baby: Place her on her stomach and slowly walk your fingers toward her. Then quickly and gently tickle her saying: “here come my fingers, here they come, closer and closer, they got you”. To change the game, make your fingers creep slowly or quickly, or wait different amounts of time before tickling her. You should see her show delight by laughing or squealing.',
      ],
      tipsKh: [
        'បង្កើតឱកាសឱ្យកូនបានមើល ឮ មានអារម្មណ៍ និងរំកិលខ្លួនដើម្បីកសាងទំនុកចិត្តដ៏រឹងមាំជាមួយអ្នក។',
        'រំកិលវត្ថុមានពណ៌ស្រស់ឆើតឆាយយឺតៗដើម្បីឱ្យកូនមើល និងឈោងចាប់ (ដូចជាប្រដាប់រោទ៍កែច្នៃសាមញ្ញ)។',
        'ញញឹម និងសើចជាមួយកូន នោះកូននឹងញញឹមតបមកវិញយ៉ាងស្រស់ស្រាយ។',
        'និយាយជាមួយកូន និងត្រាប់តាមសម្លេង ឬកាយវិការរបស់កូន ដើម្បីឱ្យកូនរៀនត្រាប់តាមអ្នកវិញ។',
        'ជួយកូនសម្លឹងតាមវត្ថុ ដោយរំកិលវាយឺតៗពីឆ្វេងទៅស្តាំ និងពីលើចុះក្រោម។',
        'លើកទឹកចិត្តឱ្យកូនឈោងចាប់វត្ថុដែលមានសុវត្ថិភាព (ដូចជាកែវជ័រស្អាត)។',
        'កាត់រូបភាពសាមញ្ញៗនៃមនុស្ស សត្វ និងវត្ថុផ្សេងៗដែលមានពណ៌ចម្រុះ រួចនិយាយរៀបរាប់ប្រាប់កូនពេលមើល។',
        'លេងល្បែងម្រាមដៃ៖ ដាក់កូនគេងផ្កាប់ រួចដើរម្រាមដៃយឺតៗឆ្ពោះទៅកូន និងអៀវតិចៗដោយនិយាយពាក្យលេងសើច ដើម្បីឱ្យកូនសើចក្អាកក្អាយ។',
      ],
    },
    {
      id: '6-9m',
      ageRangeEn: '6 - 9 Months',
      ageRangeKh: '៦ ដល់ ៩ ខែ',
      stageTitleEn: 'Communication, Exploration & Solids',
      stageTitleKh: 'ការប្រាស្រ័យទាក់ទង និងការស្វែងយល់',
      badgeColor: '#EE6748',
      iconBg: '#FDF0ED',
      didYouKnowEn:
        'At 6 months, your baby can eat anything except honey which should not be given until they are a year old.',
      didYouKnowKh:
        'នៅអាយុ ៦ ខែ ទារកអាចញ៉ាំអាហារស្ទើរតែទាំងអស់ លើកលែងតែទឹកឃ្មុំ ដែលមិនគួរឱ្យញ៉ាំរហូតដល់អាយុ ១ ឆ្នាំ។',
      tipsEn: [
        'When asking a question, give lots of time for the answer. Count to 10 in your head. If no answer comes, then answer the question yourself. Try an easier question the next time.',
        'Say your baby’s name as much as possible. They will look to see who is saying it and will try to reach out to the person.',
        'Never speak or sing too loudly, as this may scare babies.',
        'Smile as much as possible and provide your baby with comfort and trust.',
        'Give your child clean, safe and colourful things, such as a wooden spoon or plastic bowl, to reach for and touch, or bang and drop.',
        'Make simple picture books, puzzles, hand puppets and dolls to develop your baby\'s curiosity and help them learn new things. To make a simple puzzle, just glue a picture on a piece of cardboard or other material and cut out the sections.',
      ],
      tipsKh: [
        'ពេលសួរសំណួរ សូមទុកពេលឱ្យកូនឆ្លើយ (រាប់ពី ១ ដល់ ១០ ក្នុងចិត្ត)។ បើគ្មានចម្លើយ ចូរឆ្លើយខ្លួនឯង ហើយសួរសំណួរសាមញ្ញជាងនេះនៅពេលក្រោយ។',
        'ហៅឈ្មោះកូនឱ្យបានញឹកញាប់ កូននឹងបែរមករកអ្នកដែលហៅ និងព្យាយាមឈោងដៃមករក។',
        'កុំនិយាយ ឬច្រៀងឮខ្លាំងៗពេក ព្រោះអាចធ្វើឱ្យទារកភ័យខ្លាច។',
        'ញញឹមឱ្យបានច្រើនដើម្បីផ្តល់ភាពកក់ក្តៅ និងទំនុកចិត្តដល់កូន។',
        'ផ្តល់របស់ស្អាត មានសុវត្ថិភាព និងពណ៌ស្រស់ៗ (ស្លាបព្រាឈើ ចានជ័រ) ឱ្យកូនកាន់ ប៉ះ គោះ ឬទម្លាក់។',
        'ធ្វើសៀវភៅរូបភាពសាមញ្ញ ល្បែងផ្គុំរូបលើក្រដាសរឹង ឬតុក្កតាដៃ ដើម្បីបណ្តុះការចង់ដឹងចង់ឃើញរបស់កូន។',
      ],
    },
    {
      id: '9-12m',
      ageRangeEn: '9 - 12 Months',
      ageRangeKh: '៩ ដល់ ១២ ខែ',
      stageTitleEn: 'Curiosity, Gestures & Self-Esteem',
      stageTitleKh: 'ទំនុកចិត្ត និងការរៀនភាសាកាយវិការ',
      badgeColor: '#4AAEE8',
      iconBg: '#EBF5FC',
      didYouKnowEn:
        'To increase infants’ self-esteem and confidence, always take a positive approach to your child’s learning process. Try to say “yes”, “good”, “well done” more often, rather than “no”, “bad”, “not good”.',
      didYouKnowKh:
        'ដើម្បីបង្កើនទំនុកចិត្ត និងតម្លៃលើខ្លួនឯងរបស់កូន ចូរបង្រៀនដោយវិធីវិជ្ជមាន៖ និយាយពាក្យ "ល្អ", "ពូកែ", "ធ្វើបានល្អ" ឱ្យបានច្រើនជាង "ទេ", "អាក្រក់", "មិនល្អ"។',
      tipsEn: [
        'Play hide and seek with your infant and see if they can find the objects you hide. You can hide something under a cloth, and say: “Where did it go?”, “Can you find it?”. You should see an increase in your child’s curiosity and willingness to find out what happened to the object.',
        'Tell your infant the names of things and people. They should show interest and soon will try to make relationships between words and objects or people.',
        'Show your child how to say things with their hands, like “bye bye.” Soon your child should try to imitate you and wave “bye-bye” on their own, making a relationship between a movement and a vocal expression.',
        'Point to the eyes, nose and mouth on a doll. After showing one part on the doll, touch the same part on yourself and on your baby. Take your baby’s hand and have them touch the eyes, nose and mouth on the doll, you and themselves. Slowly, your baby will be able to memorize and identify these different words and relate them to their body parts.',
      ],
      tipsKh: [
        'លេងលាក់ពួនវត្ថុជាមួយកូន (យកក្រណាត់គ្របពីលើវត្ថុ រួចសួរ "តើវានៅឯណា? រកឃើញទេ?") ដើម្បីបង្កើនការចង់ដឹងចង់ឃើញរបស់កូន។',
        'ប្រាប់កូនអំពីឈ្មោះវត្ថុ និងមនុស្សជុំវិញខ្លួន កូននឹងចាប់ផ្តើមរៀនភ្ជាប់ពាក្យសម្ដីទៅនឹងវត្ថុជាក់ស្តែង។',
        'បង្រៀនកូនឱ្យចេះប្រើកាយវិការដៃ ដូចជាការគ្រវីដៃ "បាយបាយ" ដើម្បីភ្ជាប់ចលនាទៅនឹងការបញ្ចេញសម្លេង។',
        'ចង្អុលបង្ហាញភ្នែក ច្រមុះ និងមាត់លើតុក្កតា រួចចង្អុលលើមុខអ្នក និងមុខកូន ដើម្បីឱ្យកូនចងចាំ និងសម្គាល់ផ្នែកនៃរាងកាយ។',
      ],
    },
    {
      id: '1-2y',
      ageRangeEn: '1 - 2 Years',
      ageRangeKh: '១ ដល់ ២ ឆ្នាំ',
      stageTitleEn: 'Coordination, Stacking & Daily Language',
      stageTitleKh: 'ការរៀបវត្ថុ និងការសន្ទនាប្រចាំថ្ងៃ',
      badgeColor: '#FABE2C',
      iconBg: '#FEF3D6',
      didYouKnowEn:
        'Toddlers are especially happy when they see that they are making the adults around them happy as well.',
      didYouKnowKh:
        'ក្មេងទើបចេះដើរមានសេចក្តីរីករាយយ៉ាងខ្លាំងនៅពេលឃើញថាពួកគេធ្វើឱ្យមនុស្សធំជុំវិញខ្លួនសប្បាយចិត្ត។',
      quoteEn:
        'Stories, songs and shared discoveries help toddlers build confidence and explore their world.',
      quoteKh:
        'រឿងនិទាន ចម្រៀង និងការលេងជាមួយគ្នា ជួយកុមារឱ្យមានទំនុកចិត្ត និងរីករាយក្នុងការស្វែងយល់ពីពិភពលោក។',
      tipsEn: [
        'Give your child things to put into containers and take out. They will try to take them out and put them back on their own, which is great for the development of eye-hand coordination skills.',
        'Give your toddler things to stack up. They should try to stack more things on their own and make them fall down, or will stack things up until they fall down.',
        'Ask your child simple questions and respond to your child’s attempts to talk. They should be willing to interact by responding and/or asking further questions.',
        'Try to talk about different realities with your infant, such as nature, pictures and things from the surrounding environment. You should see your toddler move around and be willing to explore the environment.',
        'Watch what your toddler does and name it: “You are filling the box.” They will be happy to show you what they learned and will gain self-esteem.',
        'Play with your toddler and offer help: “Let’s do it together. Here are more stones to put into your box.” These discoveries should make them happy and more confident.',
        'Use every opportunity to engage in a conversation, including when feeding or bathing, or when working near them. They should soon begin to understand what you are saying and be able to follow simple directions.',
        'Turn simple questions into games: “Where is your toe?” or “Where is the bird?”. You can look at pictures and talk about what you see. They should show more and more curiosity and willingness to communicate about what they see and hear.',
      ],
      tipsKh: [
        'ឱ្យកូនដាក់របស់ចូលប្រអប់ និងយកចេញវិញ (ជួយអភិវឌ្ឍជំនាញសម្របសម្រួលដៃនិងភ្នែកយ៉ាងប្រសើរ)។',
        'ឱ្យកូនរៀបរបស់ត្រួតលើគ្នាឱ្យខ្ពស់ និងមើលវាដួលចុះ ដើម្បីរៀនយល់ពីបុព្វហេតុនិងផល។',
        'សួរសំណួរសាមញ្ញៗ និងឆ្លើយតបទៅកាន់ការព្យាយាមនិយាយរបស់កូន ដើម្បីជំរុញការប្រាស្រ័យទាក់ទង។',
        'និយាយរៀបរាប់អំពីធម្មជាតិ រូបភាព និងបរិស្ថានជុំវិញខ្លួន ដើម្បីឱ្យកូនសប្បាយចិត្តក្នុងការដើររុករក។',
        'សង្កេតមើលអ្វីដែលកូនធ្វើ រួចដាក់ឈ្មោះវា៖ "កូនកំពុងរៀបរបស់ចូលប្រអប់" ដើម្បីជួយកូនឱ្យមានមោទនភាពលើខ្លួនឯង។',
        'លេងជាមួយកូន និងផ្តល់ជំនួយ៖ "តោះធ្វើទាំងអស់គ្នា! ម៉ាក់ជួយបន្ថែមរបស់ចូលក្នុងប្រអប់"។',
        'ឆ្លៀតជជែកជាមួយកូននៅគ្រប់ឱកាស ដូចជាពេលបញ្ចុកបាយ ងូតទឹក ឬនៅក្បែរកូន ដើម្បីឱ្យកូនរៀនធ្វើតាមការណែនាំសាមញ្ញៗ។',
        'បង្កើតល្បែងសំនួរងាយៗ៖ "តើម្រាមជើងកូននៅឯណា?" ឬ "តើសត្វស្លាបនៅឯណា?" ពេលមើលរូបភាពក្នុងសៀវភៅ។',
      ],
    },
    {
      id: '2y+',
      ageRangeEn: '2+ Years',
      ageRangeKh: '២ ឆ្នាំឡើងទៅ',
      stageTitleEn: 'Storytelling, Counting & Positive Guidance',
      stageTitleKh: 'រឿងនិទាន ការរាប់លេខ និងការអប់រំវិជ្ជមាន',
      badgeColor: '#36B37E',
      iconBg: '#E8F8F0',
      didYouKnowEn:
        'Children learn better when they are taught how to behave well instead of being scolded for behaving badly.',
      didYouKnowKh:
        'កុមាររៀនបានល្អប្រសើរជាងនៅពេលត្រូវបានបង្រៀនឱ្យចេះប្រព្រឹត្តល្អ ជាជាងការស្តីបន្ទោសពេលពួកគេធ្វើខុស។',
      quoteEn:
        'Stories, songs and games prepare children to read and help them improve how they speak.',
      quoteKh:
        'រឿងនិទាន ចម្រៀង និងល្បែងកម្សាន្ត ជួយរៀបចំកុមារឱ្យចេះអាន និងជួយពង្រឹងសមត្ថភាពនិយាយស្តី។',
      tipsEn: [
        'Ask simple questions and listen to the answers. Encourage your child to talk: “What is this?”, “Where is the window?”, “Which ball is bigger?”, “Would you like the red cup?”. You should see your child’s growing interest in interacting with you and responding to your questions.',
        'Read stories to your child and ask questions about what you see in the book. You should notice your child memorizes and tries to repeat what you read.',
        'Help your child learn to count by asking “how many” and counting things together. Your child will make mistakes at first, but learn from repeating things many times.',
        'Offer your child circles and other shapes cut from coloured paper to compare and sort. They should be happy to try sorting things and will learn how to match and make relationships between different objects, colours and shapes.',
      ],
      tipsKh: [
        'សួរសំណួរសាមញ្ញៗ និងស្តាប់ចម្លើយដោយយកចិត្តទុកដាក់ (ឧ. "តើនេះជាអ្វី?", "តើបង្អួចនៅឯណា?", "តើបាល់ណាមួយធំជាង?", "តើកូនចង់បានកែវក្រហមទេ?")។',
        'អានរឿងនិទានឱ្យកូនស្តាប់ និងសួរសំណួរអំពីរូបភាពក្នុងសៀវភៅ កូននឹងចងចាំ និងព្យាយាមនិយាយពាក្យតាមសាច់រឿង។',
        'ជួយកូនរៀនរាប់លេខដោយសួរថា "តើមានប៉ុន្មាន?" រួចរាប់ជាមួយគ្នាដោយការអត់ធ្មត់។',
        'ផ្តល់ក្រដាសពណ៌កាត់ជារាងរង្វង់ និងរាងផ្សេងៗដើម្បីឱ្យកូនប្រៀបធៀប តម្រៀប និងផ្គូផ្គងពណ៌និងរូបរាង។',
      ],
    },
  ];

  // 3. Filtered Lists
  const filteredNutrition = nutritionStages.filter((item) => {
    if (selectedStage !== 'all' && item.id !== selectedStage) {
      return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const matchEn =
      item.ageRangeEn.toLowerCase().includes(q) ||
      item.stageTitleEn.toLowerCase().includes(q) ||
      item.didYouKnowEn.toLowerCase().includes(q) ||
      item.recommendationsEn.some((t) => t.toLowerCase().includes(q)) ||
      item.avoidEn.some((t) => t.toLowerCase().includes(q));
    const matchKh =
      item.ageRangeKh.toLowerCase().includes(q) ||
      item.stageTitleKh.toLowerCase().includes(q) ||
      item.didYouKnowKh.toLowerCase().includes(q) ||
      item.recommendationsKh.some((t) => t.toLowerCase().includes(q)) ||
      item.avoidKh.some((t) => t.toLowerCase().includes(q));
    return matchEn || matchKh;
  });

  const filteredDevelopment = developmentOutline.filter((item) => {
    if (selectedStage !== 'all' && item.id !== selectedStage) {
      return false;
    }
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const matchEn =
      item.ageRangeEn.toLowerCase().includes(q) ||
      item.stageTitleEn.toLowerCase().includes(q) ||
      item.didYouKnowEn.toLowerCase().includes(q) ||
      item.tipsEn.some((t) => t.toLowerCase().includes(q));
    const matchKh =
      item.ageRangeKh.toLowerCase().includes(q) ||
      item.stageTitleKh.toLowerCase().includes(q) ||
      item.didYouKnowKh.toLowerCase().includes(q) ||
      item.tipsKh.some((t) => t.toLowerCase().includes(q));
    return matchEn || matchKh;
  });

  return (
    <div className="pb-24 pt-3 px-4 space-y-4 select-none">
      {/* 1. Header Banner */}
      <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5 text-xs font-black text-black">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FABE2C] border border-black inline-block" />
            <span className="uppercase tracking-wider">
              {isKh ? 'គន្លឹះ និងមគ្គុទ្ទេសក៍សុខភាព' : 'Parenting Tips & Guides'}
            </span>
          </div>
          <h2 className="text-base font-black text-black leading-tight mt-1">
            {isKh ? 'មគ្គុទ្ទេសក៍អាហារូបត្ថម្ភ និងការលូតលាស់' : 'Nutritious & Development Guide'}
          </h2>
          <p className="text-xs text-stone-500 font-medium mt-0.5">
            {isKh
              ? 'ការណែនាំតាមដំណាក់កាលអាយុពី UNICEF & ក្រសួងសុខាភិបាល'
              : 'Age-by-age guidance from UNICEF & Ministry of Health'}
          </p>
        </div>

        <div className="w-11 h-11 rounded-2xl bg-[#FABE2C] border-2 border-black flex items-center justify-center text-black shrink-0 shadow-xs">
          <Lightbulb className="w-6 h-6 stroke-[2.5]" />
        </div>
      </div>

      {/* 2. Guide Mode Switcher (Nutritious Guide vs Development Guide) */}
      <div className="flex bg-white border-2 border-black rounded-2xl p-1 shadow-xs gap-1">
        <button
          type="button"
          onClick={() => {
            setActiveGuide('nutrition');
            setSelectedStage('all');
          }}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer border ${
            activeGuide === 'nutrition'
              ? 'bg-black text-white border-black shadow-xs'
              : 'bg-transparent text-stone-600 border-transparent hover:text-black hover:bg-stone-100'
          }`}
        >
          <Utensils className="w-4 h-4 stroke-[2.5]" />
          <span>{isKh ? 'មគ្គុទ្ទេសក៍អាហារូបត្ថម្ភ' : 'Nutritious Guide'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setActiveGuide('development');
            setSelectedStage('all');
          }}
          className={`flex-1 py-2 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 transition-all cursor-pointer border ${
            activeGuide === 'development'
              ? 'bg-black text-white border-black shadow-xs'
              : 'bg-transparent text-stone-600 border-transparent hover:text-black hover:bg-stone-100'
          }`}
        >
          <Baby className="w-4 h-4 stroke-[2.5]" />
          <span>{isKh ? 'ការលូតលាស់តាមវ័យ' : 'Development Guide'}</span>
        </button>
      </div>

      {/* 3. The First 1,000 Days Spotlight (Only shown on Nutrition Guide) */}
      {activeGuide === 'nutrition' && (
        <div className="bg-[#E6F7FD] border-2 border-black rounded-3xl p-4 shadow-sm space-y-2">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-[#00AEEF] text-black border border-black shadow-2xs">
              UNICEF Science
            </span>
            <span className="text-xs font-black text-black">
              {isKh ? '១,០០០ ថ្ងៃដំបូងនៃជីវិត' : 'The First 1,000 Days'}
            </span>
          </div>
          <p className="text-xs font-bold text-stone-800 leading-relaxed">
            {isKh
              ? 'វិទ្យាសាស្ត្របញ្ជាក់ច្បាស់៖ ក្នុងរយៈពេល ១,០០០ ថ្ងៃដំបូងនៃជីវិត ខួរក្បាលរបស់កូនលូតលាស់លឿនជាងពេលណាៗទាំងអស់។ អាហារូបត្ថម្ភត្រឹមត្រូវបង្កើតមូលដ្ឋានគ្រឹះដល់សុខភាព និងភាពវៃឆ្លាតពេញមួយជីវិត។'
              : 'In the first 1,000 days of life, your baby’s brain develops faster than at any other time. Proper nutrition fuels lifelong brain power, immunity and physical strength.'}
          </p>

          {/* Quick toggle for Picky Eater tips */}
          <div className="pt-1">
            <button
              type="button"
              onClick={() => setShowPickyTips(!showPickyTips)}
              className="text-[11px] font-black text-black underline underline-offset-2 flex items-center gap-1 hover:text-stone-700 cursor-pointer"
            >
              <span>
                {showPickyTips
                  ? (isKh ? '▲ បិទគន្លឹះដោះស្រាយកូនរើសម្ហូប' : '▲ Hide picky eater tips')
                  : (isKh ? '▼ ៧ គន្លឹះដោះស្រាយកូនរើសម្ហូប (Picky Eater)' : '▼ 7 tips for winning over a picky eater')}
              </span>
            </button>
          </div>

          {/* Collapsible 7 Picky Eater Tips */}
          {showPickyTips && (
            <div className="mt-2 pt-2 border-t border-black/15 space-y-1.5 text-xs text-stone-800 font-bold">
              <div className="p-2.5 bg-white border border-black rounded-xl space-y-1 shadow-2xs">
                <p>1. {isKh ? 'ញ៉ាំអាហារជុំគ្នាជាគ្រួសារ ដើម្បីឱ្យកូនរៀនត្រាប់តាម' : 'Eat meals together as a family so your child learns by copying.'}</p>
                <p>2. {isKh ? 'ចាប់ផ្តើមពីចំណែកតូចៗ កុំដាក់ច្រើនពេកនាំឱ្យកូនធុញ' : 'Serve small, manageable portions rather than overwhelming plates.'}</p>
                <p>3. {isKh ? 'ត្រូវអត់ធ្មត់ អាចត្រូវការការសាកល្បង ១០ ទៅ ១៥ ដង មុនកូនទទួលយកបន្លែថ្មី' : 'Be patient: it can take 10 to 15 tries before a toddler accepts a new vegetable.'}</p>
                <p>4. {isKh ? 'ដាក់ម្ហូបថ្មីទន្ទឹមនឹងម្ហូបដែលកូនចូលចិត្ត' : 'Pair an unfamiliar food with a familiar favorite.'}</p>
                <p>5. {isKh ? 'កុំបង្ខំ ឬដាក់ទោសកូនពេលមិនព្រមញ៉ាំ' : 'Never force-feed or punish a child for not eating.'}</p>
                <p>6. {isKh ? 'កុំយករង្វាន់ស្ករគ្រាប់មកដោះដូរឱ្យញ៉ាំបន្លែ' : 'Avoid using desserts or sweets as bribes or rewards.'}</p>
                <p>7. {isKh ? 'ញ៉ាំបាយដោយស្ងប់ស្ងាត់ គ្មានទូរស័ព្ទ ឬទូរទស្សន៍' : 'Keep mealtimes relaxed, calm, and strictly screen-free.'}</p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. Search Input */}
      <div className="relative">
        <div className="flex items-center w-full bg-white border-2 border-black rounded-full px-3.5 py-2 shadow-xs">
          <Search className="w-4 h-4 text-black stroke-[2.5] shrink-0 mr-2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              activeGuide === 'nutrition'
                ? (isKh ? 'ស្វែងរក៖ បបរខាប់, ត្រី, ទឹកឃ្មុំ, ស៊ុត...' : 'Search foods, honey, porridge, fish, milk...')
                : (isKh ? 'ស្វែងរកគន្លឹះលូតលាស់...' : 'Search development tips, games...')
            }
            className="w-full text-xs font-bold text-black placeholder:text-stone-400 bg-transparent focus:outline-hidden"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="text-[10px] font-black bg-stone-200 hover:bg-stone-300 text-black px-1.5 py-0.5 rounded-full"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      {/* 5. Age Stage Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <button
          type="button"
          onClick={() => setSelectedStage('all')}
          className={`px-3 py-1.5 rounded-full text-xs font-black transition-all shrink-0 border-2 border-black cursor-pointer ${
            selectedStage === 'all'
              ? 'bg-black text-white shadow-xs'
              : 'bg-white text-stone-700 hover:bg-stone-50'
          }`}
        >
          {isKh ? 'គ្រប់អាយុ' : 'All Ages'}
        </button>

        {activeGuide === 'nutrition'
          ? nutritionStages.map((stage) => {
              const isSelected = selectedStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStage(stage.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-black transition-all shrink-0 border-2 border-black cursor-pointer ${
                    isSelected
                      ? 'bg-[#FABE2C] text-black shadow-xs ring-2 ring-black ring-offset-1'
                      : 'bg-white text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  <span>{isKh ? stage.ageRangeKh : stage.ageRangeEn}</span>
                </button>
              );
            })
          : developmentOutline.map((stage) => {
              const isSelected = selectedStage === stage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStage(stage.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-black transition-all shrink-0 border-2 border-black cursor-pointer ${
                    isSelected
                      ? 'bg-[#FABE2C] text-black shadow-xs ring-2 ring-black ring-offset-1'
                      : 'bg-white text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  <span>{isKh ? stage.ageRangeKh : stage.ageRangeEn}</span>
                </button>
              );
            })}
      </div>

      {/* 6. CONTENT DISPLAY: NUTRITION GUIDE */}
      {activeGuide === 'nutrition' && (
        <div className="space-y-4">
          {filteredNutrition.length === 0 ? (
            <div className="bg-white border-2 border-black rounded-3xl p-6 text-center text-stone-500 shadow-sm">
              <p className="text-xs font-bold">
                {isKh ? 'មិនមានព័ត៌មានអាហារូបត្ថម្ភត្រូវនឹងការស្វែងរកទេ' : 'No nutrition tips match your search.'}
              </p>
            </div>
          ) : (
            filteredNutrition.map((stage, idx) => (
              <div
                key={stage.id}
                className="bg-white border-2 border-black rounded-3xl p-4 sm:p-5 shadow-sm space-y-3.5"
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3 border-b-2 border-black/10 pb-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-black border-2 border-black shadow-2xs"
                        style={{ backgroundColor: stage.badgeColor }}
                      >
                        {isKh ? stage.ageRangeKh : stage.ageRangeEn}
                      </span>
                      <span className="text-[10px] font-extrabold text-stone-400">
                        Stage {idx + 1} of 5
                      </span>
                    </div>

                    <h3 className="text-sm font-black text-black leading-tight mt-1.5">
                      {isKh ? stage.stageTitleKh : stage.stageTitleEn}
                    </h3>
                  </div>

                  <div
                    className="w-10 h-10 rounded-2xl border-2 border-black flex items-center justify-center shrink-0 shadow-xs"
                    style={{ backgroundColor: stage.iconBg }}
                  >
                    {stage.id === '0-6m' ? (
                      <Milk className="w-5 h-5 text-black stroke-[2.5]" />
                    ) : stage.id === '6-8m' ? (
                      <Utensils className="w-5 h-5 text-black stroke-[2.5]" />
                    ) : stage.id === '9-11m' ? (
                      <Apple className="w-5 h-5 text-black stroke-[2.5]" />
                    ) : stage.id === '1-2y' ? (
                      <Flame className="w-5 h-5 text-black stroke-[2.5]" />
                    ) : (
                      <Heart className="w-5 h-5 text-black stroke-[2.5]" />
                    )}
                  </div>
                </div>

                {/* Feeding Specs Grid (Frequency, Portion, Texture) */}
                <div className="grid grid-cols-3 gap-2 bg-[#FAF7EE] border border-black/20 rounded-2xl p-2.5 text-[10px]">
                  <div>
                    <span className="block text-stone-400 font-extrabold uppercase text-[9px]">
                      {isKh ? 'ចំនួនពេល' : 'Frequency'}
                    </span>
                    <span className="font-black text-black leading-tight block mt-0.5">
                      {isKh ? stage.feedingFrequencyKh : stage.feedingFrequencyEn}
                    </span>
                  </div>

                  <div>
                    <span className="block text-stone-400 font-extrabold uppercase text-[9px]">
                      {isKh ? 'បរិមាណ' : 'Portion'}
                    </span>
                    <span className="font-black text-black leading-tight block mt-0.5">
                      {isKh ? stage.portionSizeKh : stage.portionSizeEn}
                    </span>
                  </div>

                  <div>
                    <span className="block text-stone-400 font-extrabold uppercase text-[9px]">
                      {isKh ? 'កម្រិតខាប់/ទន់' : 'Texture'}
                    </span>
                    <span className="font-black text-black leading-tight block mt-0.5">
                      {isKh ? stage.textureKh : stage.textureEn}
                    </span>
                  </div>
                </div>

                {/* "Did You Know?" Callout Card */}
                <div className="bg-[#FEF3D6] border-2 border-black rounded-2xl p-3 shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-black text-black mb-1">
                    <Lightbulb className="w-4 h-4 text-[#B45309] stroke-[2.8]" />
                    <span>{isKh ? 'តើអ្នកដឹងទេ?' : 'Did you know?'}</span>
                  </div>
                  <p className="text-xs font-bold text-stone-800 leading-relaxed pl-6">
                    {isKh ? stage.didYouKnowKh : stage.didYouKnowEn}
                  </p>
                </div>

                {/* Recommendations Checklist */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-stone-600 mb-2 px-0.5">
                    {isKh ? 'ការណែនាំ និងអាហារសមស្រប' : 'Nutrition Guidelines & Foods'}
                  </h4>
                  <div className="space-y-2">
                    {(isKh ? stage.recommendationsKh : stage.recommendationsEn).map(
                      (recText, recIdx) => (
                        <div
                          key={recIdx}
                          className="p-3 bg-[#FAF7EE] hover:bg-stone-50 border-2 border-black rounded-2xl flex items-start gap-2.5 shadow-2xs transition-transform"
                        >
                          <div className="w-5 h-5 rounded-full bg-white border border-black flex items-center justify-center shrink-0 mt-0.5 text-black">
                            <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5] text-[#1E7B53]" />
                          </div>
                          <p className="text-xs font-bold text-black leading-relaxed">
                            {recText}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>

                {/* Critical Foods to Avoid / Safety Warning */}
                {stage.avoidEn.length > 0 && (
                  <div className="bg-[#FFF1F0] border-2 border-[#E2231A] rounded-2xl p-3 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-black text-[#E2231A]">
                      <AlertTriangle className="w-4 h-4 stroke-[2.5]" />
                      <span>{isKh ? 'អាហារដែលត្រូវចៀសវាង / ការព្រមាន' : 'Foods to Avoid & Safety Alerts'}</span>
                    </div>
                    {(isKh ? stage.avoidKh : stage.avoidEn).map((avoidText, aIdx) => (
                      <p key={aIdx} className="text-xs font-black text-stone-900 pl-5.5 leading-snug">
                        {avoidText}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            ))
          )}

          {/* 4-Star Cambodia MOH Nutrition Model Footer */}
          <div className="bg-white border-2 border-black rounded-3xl p-4 shadow-sm space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-[#1E7B53] border border-black" />
              <h3 className="text-xs font-black uppercase tracking-wider text-black">
                {isKh ? 'របបអាហារផ្កាយ ៤ សម្រាប់កុមារ (ក្រសួងសុខាភិបាល)' : 'Cambodia MOH 4-Star Balanced Diet'}
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 bg-[#FAF7EE] border border-black rounded-2xl">
                <span className="font-black text-black block mb-0.5">⭐ 1. {isKh ? 'ថាមពល (Carbs)' : 'Energy Foods'}</span>
                <span className="text-[11px] text-stone-600 font-bold">
                  {isKh ? 'បាយ បបរ ដំឡូង ពោត' : 'Rice, thick porridge, corn, sweet potatoes'}
                </span>
              </div>

              <div className="p-2.5 bg-[#FAF7EE] border border-black rounded-2xl">
                <span className="font-black text-black block mb-0.5">⭐ 2. {isKh ? 'លូតលាស់ (Protein)' : 'Body Building'}</span>
                <span className="text-[11px] text-stone-600 font-bold">
                  {isKh ? 'ត្រីទឹករាប ស៊ុត សាច់ សណ្តែក តៅហ៊ូ' : 'Fish, eggs, poultry, beans, tofu'}
                </span>
              </div>

              <div className="p-2.5 bg-[#FAF7EE] border border-black rounded-2xl">
                <span className="font-black text-black block mb-0.5">⭐ 3. {isKh ? 'ការពាររោគ (Vitamins)' : 'Protective Foods'}</span>
                <span className="text-[11px] text-stone-600 font-bold">
                  {isKh ? 'បន្លែស្លឹកបៃតង ល្ពៅ ការ៉ុត ល្ហុងទុំ' : 'Dark green leaves, pumpkin, carrots, papaya'}
                </span>
              </div>

              <div className="p-2.5 bg-[#FAF7EE] border border-black rounded-2xl">
                <span className="font-black text-black block mb-0.5">⭐ 4. {isKh ? 'ខ្លាញ់ល្អ (Healthy Fats)' : 'Essential Fats'}</span>
                <span className="text-[11px] text-stone-600 font-bold">
                  {isKh ? 'ប្រេងឆាបន្តិចបន្តួចជួយស្រូបវីតាមីន' : 'A drop of vegetable oil to absorb vitamins A, D'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 7. CONTENT DISPLAY: DEVELOPMENT GUIDE */}
      {activeGuide === 'development' && (
        <div className="space-y-4">
          {filteredDevelopment.length === 0 ? (
            <div className="bg-white border-2 border-black rounded-3xl p-6 text-center text-stone-500 shadow-sm">
              <p className="text-xs font-bold">
                {isKh ? 'មិនមានគន្លឹះត្រូវនឹងការស្វែងរកទេ' : 'No development tips match your search.'}
              </p>
            </div>
          ) : (
            filteredDevelopment.map((stage, idx) => (
              <div
                key={stage.id}
                className="bg-white border-2 border-black rounded-3xl p-4 sm:p-5 shadow-sm space-y-3.5"
              >
                {/* Stage Header */}
                <div className="flex items-start justify-between gap-3 border-b-2 border-black/10 pb-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-black border-2 border-black shadow-2xs"
                        style={{ backgroundColor: stage.badgeColor }}
                      >
                        {isKh ? stage.ageRangeKh : stage.ageRangeEn}
                      </span>
                      <span className="text-[10px] font-extrabold text-stone-400">
                        Step {idx + 1} of 6
                      </span>
                    </div>

                    <h3 className="text-sm font-black text-black leading-tight mt-1.5">
                      {isKh ? stage.stageTitleKh : stage.stageTitleEn}
                    </h3>
                  </div>

                  <div
                    className="w-10 h-10 rounded-2xl border-2 border-black flex items-center justify-center shrink-0 shadow-xs"
                    style={{ backgroundColor: stage.iconBg }}
                  >
                    {stage.id === 'newborn' ? (
                      <Baby className="w-5 h-5 text-black stroke-[2.5]" />
                    ) : stage.id === '1-6m' ? (
                      <Eye className="w-5 h-5 text-black stroke-[2.5]" />
                    ) : stage.id === '6-9m' ? (
                      <Smile className="w-5 h-5 text-black stroke-[2.5]" />
                    ) : stage.id === '9-12m' ? (
                      <Sparkles className="w-5 h-5 text-black stroke-[2.5]" />
                    ) : stage.id === '1-2y' ? (
                      <HeartHandshake className="w-5 h-5 text-black stroke-[2.5]" />
                    ) : (
                      <BookOpen className="w-5 h-5 text-black stroke-[2.5]" />
                    )}
                  </div>
                </div>

                {/* "Did You Know?" Highlighted Card */}
                <div className="bg-[#FEF3D6] border-2 border-black rounded-2xl p-3 shadow-xs">
                  <div className="flex items-center gap-2 text-xs font-black text-black mb-1">
                    <Lightbulb className="w-4 h-4 text-[#B45309] stroke-[2.8]" />
                    <span>{isKh ? 'តើអ្នកដឹងទេ?' : 'Did you know?'}</span>
                  </div>
                  <p className="text-xs font-bold text-stone-800 leading-relaxed pl-6">
                    {isKh ? stage.didYouKnowKh : stage.didYouKnowEn}
                  </p>
                </div>

                {/* Optional Narrative Quote */}
                {(stage.quoteEn || stage.quoteKh) && (
                  <div className="px-3 py-2 bg-[#FAF7EE] border border-black/20 rounded-xl text-[11px] font-bold text-stone-600 italic">
                    💡 {isKh ? stage.quoteKh : stage.quoteEn}
                  </div>
                )}

                {/* Development Tips & Activities List */}
                <div>
                  <h4 className="text-xs font-black uppercase tracking-wider text-stone-600 mb-2 px-0.5">
                    {isKh ? 'សកម្មភាព និងការណែនាំ' : 'Tips & Activities'}
                  </h4>
                  <div className="space-y-2">
                    {(isKh ? stage.tipsKh : stage.tipsEn).map((tipText, tipIdx) => (
                      <div
                        key={tipIdx}
                        className="p-3 bg-[#FAF7EE] hover:bg-stone-50 border-2 border-black rounded-2xl flex items-start gap-2.5 shadow-2xs transition-transform"
                      >
                        <div className="w-5 h-5 rounded-full bg-white border border-black flex items-center justify-center shrink-0 mt-0.5 text-black">
                          <CheckCircle2 className="w-3.5 h-3.5 stroke-[2.5] text-[#1E7B53]" />
                        </div>
                        <p className="text-xs font-bold text-black leading-relaxed">
                          {tipText}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
