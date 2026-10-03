import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  calculateAge,
  formatDate,
  generateVaccineSchedule,
} from './data/cambodiaVaccineSchedule';
import { createDemoChildren, DEFAULT_PARENT, DEMO_PARENT } from './data/defaultData';
import { Child, GrowthRecord, Language, ParentProfile, VaccineDose } from './types';

const STORAGE_KEY = 'koma_native_data_v1';
const GREEN = '#047857';
const PALE_GREEN = '#ecfdf5';
const INK = '#1c1917';
const MUTED = '#78716c';
const BORDER = '#e7e5e4';
const TODAY = () => {
  const date = new Date();
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

type Tab = 'home' | 'child' | 'calendar' | 'tips' | 'settings';
type Form = 'child' | 'growth' | 'parent' | 'vaccine' | null;

const text = (language: Language, en: string, kh: string) => language === 'kh' ? kh : en;

function getAgeMonths(birthDate: string, date: string): number {
  const birth = new Date(`${birthDate}T00:00:00`);
  const measured = new Date(`${date}T00:00:00`);
  if (Number.isNaN(birth.getTime()) || Number.isNaN(measured.getTime())) return 0;
  return Math.max(0, (measured.getFullYear() - birth.getFullYear()) * 12 +
    measured.getMonth() - birth.getMonth() -
    (measured.getDate() < birth.getDate() ? 1 : 0));
}

function dueDays(date: string): number {
  const target = new Date(`${date}T00:00:00`);
  const today = new Date(`${TODAY()}T00:00:00`);
  return Math.floor((target.getTime() - today.getTime()) / 86_400_000);
}

function Panel({ children, style }: { children: React.ReactNode; style?: object }) {
  return <View style={[styles.panel, style]}>{children}</View>;
}

function ActionButton({
  title,
  onPress,
  secondary = false,
  disabled = false,
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        styles.actionButton,
        secondary && styles.secondaryButton,
        disabled && styles.disabledButton,
        pressed && !disabled && styles.pressed,
      ]}
    >
      <Text style={[styles.actionText, secondary && styles.secondaryText]}>{title}</Text>
    </Pressable>
  );
}

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder?: string;
  keyboardType?: 'default' | 'email-address' | 'numeric';
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        accessibilityLabel={label}
        autoCapitalize={keyboardType === 'email-address' ? 'none' : 'sentences'}
        keyboardType={keyboardType ?? 'default'}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#a8a29e"
        style={styles.input}
        value={value}
      />
    </View>
  );
}

export default function NativeApp() {
  const [ready, setReady] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [parent, setParent] = useState<ParentProfile>(DEFAULT_PARENT);
  const [children, setChildren] = useState<Child[]>([]);
  const [selectedChildId, setSelectedChildId] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [tab, setTab] = useState<Tab>('home');
  const [form, setForm] = useState<Form>(null);
  const [formError, setFormError] = useState('');
  const [childName, setChildName] = useState('');
  const [birthDate, setBirthDate] = useState(TODAY());
  const [gender, setGender] = useState<'male' | 'female'>('female');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [parentName, setParentName] = useState('');
  const [vaccineTarget, setVaccineTarget] = useState<{ childId: string; vaccineId: string } | null>(null);
  const [administeredDate, setAdministeredDate] = useState(TODAY());
  const [hospital, setHospital] = useState('');

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((stored) => {
        if (!active || !stored) return;
        const data = JSON.parse(stored) as {
          language?: Language;
          parent?: ParentProfile;
          children?: Child[];
        };
        if (data.language === 'en' || data.language === 'kh') setLanguage(data.language);
        if (data.parent && typeof data.parent === 'object') setParent(data.parent);
        if (Array.isArray(data.children)) {
          setChildren(data.children);
          setSelectedChildId(data.children[0]?.id ?? '');
        }
      })
      .catch((error: unknown) => {
        console.error('Unable to load saved KOMA data:', error);
      })
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({ language, parent, children }))
      .catch((error: unknown) => {
        console.error('Unable to save KOMA data:', error);
        Alert.alert(
          text(language, 'Could not save changes', 'មិនអាចរក្សាទុកការផ្លាស់ប្តូរបានទេ'),
          text(language, 'Please check the available storage on this device.', 'សូមពិនិត្យមើលទំហំផ្ទុកក្នុងឧបករណ៍នេះ។'),
        );
      });
  }, [children, language, parent, ready]);

  const selectedChild = children.find((child) => child.id === selectedChildId) ?? children[0];
  const dueReminders = useMemo(() => children.flatMap((child) =>
    child.vaccines
      .filter((vaccine) => !vaccine.isCompleted && vaccine.dueDate)
      .map((vaccine) => ({ child, vaccine, days: dueDays(vaccine.dueDate) }))
      .filter((item) => item.days <= 7)
  ).sort((a, b) => a.days - b.days), [children]);

  const birthdayChild = children.find((child) => {
    const [, month, day] = child.birthDate.split('-');
    const today = TODAY().split('-');
    return month === today[1] && day === today[2];
  });

  const openForm = (nextForm: Exclude<Form, null>) => {
    setFormError('');
    setForm(nextForm);
    if (nextForm === 'child') {
      setChildName('');
      setBirthDate(TODAY());
      setGender('female');
    } else if (nextForm === 'growth') {
      setWeight('');
      setHeight('');
      setBirthDate(TODAY());
    } else if (nextForm === 'parent') {
      setParentName(parent.name);
    } else if (nextForm === 'vaccine') {
      setAdministeredDate(TODAY());
      setHospital('');
    }
  };

  const saveNewChild = () => {
    if (!childName.trim()) {
      setFormError(text(language, 'Enter the child’s name.', 'សូមបញ្ចូលឈ្មោះកូន។'));
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(birthDate) || Number.isNaN(new Date(`${birthDate}T00:00:00`).getTime())) {
      setFormError(text(language, 'Use a valid date in YYYY-MM-DD format.', 'សូមបញ្ចូលកាលបរិច្ឆេទត្រឹមត្រូវជា YYYY-MM-DD។'));
      return;
    }
    const child: Child = {
      id: `child-${Date.now()}`,
      name: childName.trim(),
      gender,
      photoUrl: '',
      birthDate,
      birthTime: '',
      birthLocation: '',
      bloodType: 'Unknown',
      allergies: '',
      colorTheme: gender === 'female' ? '#ec4899' : '#10b981',
      vaccines: generateVaccineSchedule(birthDate),
      growthRecords: [],
    };
    setChildren((current) => [...current, child]);
    setSelectedChildId(child.id);
    setTab('child');
    setForm(null);
  };

  const saveGrowth = () => {
    if (!selectedChild) return;
    const weightValue = Number(weight);
    const heightValue = Number(height);
    if (!Number.isFinite(weightValue) || weightValue <= 0 || !Number.isFinite(heightValue) || heightValue <= 0) {
      setFormError(text(language, 'Enter a valid weight and height.', 'សូមបញ្ចូលទម្ងន់ និងកម្ពស់ត្រឹមត្រូវ។'));
      return;
    }
    const record: GrowthRecord = {
      id: `growth-${Date.now()}`,
      date: TODAY(),
      ageMonths: getAgeMonths(selectedChild.birthDate, TODAY()),
      weightKg: weightValue,
      heightCm: heightValue,
    };
    setChildren((current) => current.map((child) =>
      child.id === selectedChild.id
        ? { ...child, growthRecords: [...child.growthRecords, record] }
        : child
    ));
    setForm(null);
  };

  const saveVaccine = () => {
    if (!vaccineTarget) return;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(administeredDate)) {
      setFormError(text(language, 'Use a date in YYYY-MM-DD format.', 'សូមបញ្ចូលកាលបរិច្ឆេទជា YYYY-MM-DD។'));
      return;
    }
    setChildren((current) => current.map((child) =>
      child.id !== vaccineTarget.childId ? child : {
        ...child,
        vaccines: child.vaccines.map((vaccine) =>
          vaccine.id === vaccineTarget.vaccineId
            ? { ...vaccine, isCompleted: true, completedDate: administeredDate, hospital: hospital.trim() || undefined }
            : vaccine
        ),
      }
    ));
    setVaccineTarget(null);
    setForm(null);
  };

  const login = (demo = false) => {
    if (demo) {
      const demoChildren = createDemoChildren();
      setParent(DEMO_PARENT);
      setChildren(demoChildren);
      setSelectedChildId(demoChildren[0]?.id ?? '');
    } else {
      if (!email.trim().includes('@')) {
        Alert.alert(
          text(language, 'Check your email', 'សូមពិនិត្យអ៊ីមែលរបស់អ្នក'),
          text(language, 'Enter a valid email address to continue.', 'សូមបញ្ចូលអាសយដ្ឋានអ៊ីមែលត្រឹមត្រូវ។'),
        );
        return;
      }
      setParent((current) => ({ ...current, email: email.trim() }));
    }
    setIsLoggedIn(true);
  };

  const saveParentName = () => {
    if (!parentName.trim()) {
      setFormError(text(language, 'Enter a name.', 'សូមបញ្ចូលឈ្មោះ។'));
      return;
    }
    setParent((current) => ({ ...current, name: parentName.trim() }));
    setForm(null);
  };

  if (!ready) {
    return (
      <SafeAreaView style={styles.loading}>
        <ActivityIndicator color={GREEN} size="large" />
        <Text style={styles.loadingText}>{text(language, 'Loading your records…', 'កំពុងបើកកំណត់ត្រា…')}</Text>
      </SafeAreaView>
    );
  }

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.loginWrap}>
          <View style={styles.loginCard}>
            <Text style={styles.brand}>KOMA</Text>
            <Text style={styles.loginTitle}>{text(language, 'Child health & vaccine tracker', 'កម្មវិធីតាមដានសុខភាពកុមារ')}</Text>
            <Text style={styles.mutedCenter}>{text(language, 'Keep your child’s health records close at hand.', 'រក្សាកំណត់ត្រាសុខភាពកូនរបស់អ្នកនៅកន្លែងតែមួយ។')}</Text>
            <View style={styles.languageRow}>
              <Pressable onPress={() => setLanguage('en')} style={[styles.languageButton, language === 'en' && styles.languageSelected]}>
                <Text style={[styles.languageText, language === 'en' && styles.languageTextSelected]}>English</Text>
              </Pressable>
              <Pressable onPress={() => setLanguage('kh')} style={[styles.languageButton, language === 'kh' && styles.languageSelected]}>
                <Text style={[styles.languageText, language === 'kh' && styles.languageTextSelected]}>ភាសាខ្មែរ</Text>
              </Pressable>
            </View>
            <Field
              label={text(language, 'Email address', 'អាសយដ្ឋានអ៊ីមែល')}
              onChangeText={setEmail}
              placeholder="name@example.com"
              value={email}
              keyboardType="email-address"
            />
            <ActionButton title={text(language, 'Continue', 'បន្ត')} onPress={() => login()} />
            <Text style={styles.orText}>{text(language, 'or', 'ឬ')}</Text>
            <ActionButton title={text(language, 'Explore demo account', 'សាកល្បងគណនីគំរូ')} onPress={() => login(true)} secondary />
            <Text style={styles.loginNote}>{text(language, 'Sign-in is for local testing only; no account is created.', 'ការចូលប្រើនេះសម្រាប់សាកល្បងក្នុងឧបករណ៍នេះប៉ុណ្ណោះ។')}</Text>
          </View>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }

  const renderHome = () => (
    <View>
      <Panel>
        <Text style={styles.eyebrow}>{text(language, 'WELCOME BACK', 'សូមស្វាគមន៍')}</Text>
        <Text style={styles.title}>{parent.name || text(language, 'Parent', 'អាណាព្យាបាល')}</Text>
        <Text style={styles.subtitle}>{text(language, 'Your family’s health records at a glance.', 'មើលកំណត់ត្រាសុខភាពគ្រួសាររបស់អ្នក។')}</Text>
      </Panel>
      {birthdayChild && (
        <Panel style={styles.birthdayPanel}>
          <Text style={styles.cardTitle}>🎂 {text(language, `Happy birthday, ${birthdayChild.name}!`, `រីករាយថ្ងៃកំណើត ${birthdayChild.name}!`)}</Text>
        </Panel>
      )}
      <View style={styles.sectionHeading}>
        <Text style={styles.cardTitle}>{text(language, 'Children', 'កូនៗ')} ({children.length})</Text>
        <Pressable onPress={() => openForm('child')}><Text style={styles.linkText}>＋ {text(language, 'Add child', 'បន្ថែមកូន')}</Text></Pressable>
      </View>
      {children.length === 0 ? (
        <Panel>
          <Text style={styles.cardTitle}>{text(language, 'Start a child health record', 'ចាប់ផ្តើមកំណត់ត្រាសុខភាពកូន')}</Text>
          <Text style={styles.bodyText}>{text(language, 'Add a child to create a Cambodian vaccination schedule and track growth.', 'បន្ថែមកូនដើម្បីបង្កើតកាលវិភាគចាក់វ៉ាក់សាំង និងតាមដានការលូតលាស់។')}</Text>
          <ActionButton title={text(language, 'Add your first child', 'បន្ថែមកូនដំបូង')} onPress={() => openForm('child')} />
        </Panel>
      ) : children.map((child) => {
        const completed = child.vaccines.filter((vaccine) => vaccine.isCompleted).length;
        return (
          <Pressable key={child.id} onPress={() => { setSelectedChildId(child.id); setTab('child'); }}>
            <Panel style={styles.childRow}>
              <View style={[styles.avatar, { backgroundColor: child.colorTheme }]}>
                <Text style={styles.avatarText}>{child.name.trim().charAt(0).toUpperCase()}</Text>
              </View>
              <View style={styles.flex}>
                <Text style={styles.cardTitle}>{child.name}</Text>
                <Text style={styles.mutedText}>{calculateAge(child.birthDate)[language === 'kh' ? 'labelKh' : 'labelEn']}</Text>
                <Text style={styles.mutedText}>{completed}/{child.vaccines.length} {text(language, 'vaccines completed', 'ដូសបានចាក់')}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Panel>
          </Pressable>
        );
      })}
      <View style={styles.sectionHeading}>
        <Text style={styles.cardTitle}>{text(language, 'Upcoming vaccinations', 'វ៉ាក់សាំងខាងមុខ')}</Text>
        <Text style={styles.badge}>{dueReminders.length}</Text>
      </View>
      {dueReminders.length === 0 ? (
        <Panel><Text style={styles.bodyText}>{text(language, 'No overdue or upcoming vaccinations in the next 7 days.', 'មិនមានវ៉ាក់សាំងហួសកំណត់ ឬត្រូវចាក់ក្នុងរយៈពេល ៧ ថ្ងៃទេ។')}</Text></Panel>
      ) : dueReminders.slice(0, 6).map(({ child, vaccine, days }) => (
        <Pressable key={`${child.id}-${vaccine.id}`} onPress={() => { setSelectedChildId(child.id); setTab('child'); }}>
          <Panel style={styles.reminderRow}>
            <View style={styles.flex}>
              <Text style={styles.cardTitle}>{language === 'kh' ? vaccine.nameKh : vaccine.nameEn}</Text>
              <Text style={styles.mutedText}>{child.name} · {formatDate(vaccine.dueDate, language)}</Text>
            </View>
            <Text style={[styles.dueLabel, days < 0 && styles.overdue]}>
              {days < 0 ? text(language, 'Overdue', 'ហួសកំណត់') : days === 0 ? text(language, 'Today', 'ថ្ងៃនេះ') : `${days} ${text(language, 'days', 'ថ្ងៃ')}`}
            </Text>
          </Panel>
        </Pressable>
      ))}
    </View>
  );

  const renderChild = () => {
    if (!selectedChild) {
      return <Panel><Text style={styles.cardTitle}>{text(language, 'No child selected', 'មិនទាន់មានកូន')}</Text><Text style={styles.bodyText}>{text(language, 'Add a child to see vaccine and growth records.', 'បន្ថែមកូនដើម្បីមើលកំណត់ត្រាវ៉ាក់សាំង និងការលូតលាស់។')}</Text><ActionButton title={text(language, 'Add child', 'បន្ថែមកូន')} onPress={() => openForm('child')} /></Panel>;
    }
    const age = calculateAge(selectedChild.birthDate);
    const completed = selectedChild.vaccines.filter((vaccine) => vaccine.isCompleted).length;
    return (
      <View>
        {children.length > 1 && (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipScroll}>
            {children.map((child) => (
              <Pressable key={child.id} onPress={() => setSelectedChildId(child.id)} style={[styles.chip, child.id === selectedChild.id && styles.chipSelected]}>
                <Text style={[styles.chipText, child.id === selectedChild.id && styles.chipTextSelected]}>{child.name}</Text>
              </Pressable>
            ))}
          </ScrollView>
        )}
        <Panel>
          <View style={styles.profileRow}>
            <View style={[styles.avatar, styles.largeAvatar, { backgroundColor: selectedChild.colorTheme }]}>
              <Text style={styles.largeAvatarText}>{selectedChild.name.trim().charAt(0).toUpperCase()}</Text>
            </View>
            <View style={styles.flex}>
              <Text style={styles.title}>{selectedChild.name}</Text>
              <Text style={styles.mutedText}>{text(language, 'Age', 'អាយុ')}: {age[language === 'kh' ? 'labelKh' : 'labelEn']}</Text>
              <Text style={styles.mutedText}>{text(language, 'Born', 'ថ្ងៃកំណើត')}: {formatDate(selectedChild.birthDate, language)}</Text>
            </View>
          </View>
          <View style={styles.progressTrack}><View style={[styles.progressFill, { width: `${selectedChild.vaccines.length ? completed / selectedChild.vaccines.length * 100 : 0}%` }]} /></View>
          <Text style={styles.mutedText}>{completed} / {selectedChild.vaccines.length} {text(language, 'vaccinations completed', 'ដូសបានចាក់')}</Text>
        </Panel>
        <View style={styles.sectionHeading}><Text style={styles.cardTitle}>{text(language, 'Vaccination schedule', 'កាលវិភាគចាក់វ៉ាក់សាំង')}</Text></View>
        {selectedChild.vaccines.map((vaccine) => (
          <VaccineCard
            key={vaccine.id}
            language={language}
            onComplete={() => {
              setVaccineTarget({ childId: selectedChild.id, vaccineId: vaccine.id });
              openForm('vaccine');
            }}
            vaccine={vaccine}
          />
        ))}
        <View style={styles.sectionHeading}>
          <Text style={styles.cardTitle}>{text(language, 'Growth records', 'កំណត់ត្រាការលូតលាស់')}</Text>
          <Pressable onPress={() => openForm('growth')}><Text style={styles.linkText}>＋ {text(language, 'Add', 'បន្ថែម')}</Text></Pressable>
        </View>
        {selectedChild.growthRecords.length === 0 ? (
          <Panel><Text style={styles.bodyText}>{text(language, 'No measurements yet. Add a record after your child’s next check-up.', 'មិនទាន់មានការវាស់វែងទេ។ សូមបន្ថែមទិន្នន័យបន្ទាប់ពីពិនិត្យសុខភាព។')}</Text></Panel>
        ) : [...selectedChild.growthRecords].reverse().map((record) => (
          <Panel key={record.id} style={styles.measurementRow}>
            <Text style={styles.cardTitle}>{formatDate(record.date, language)} · {record.ageMonths} {text(language, 'months', 'ខែ')}</Text>
            <Text style={styles.bodyText}>{record.weightKg} kg  ·  {record.heightCm} cm{record.headCircumferenceCm ? `  ·  ${record.headCircumferenceCm} cm` : ''}</Text>
          </Panel>
        ))}
      </View>
    );
  };

  const renderCalendar = () => {
    const scheduled = children.flatMap((child) => child.vaccines
      .filter((vaccine) => !vaccine.isCompleted)
      .map((vaccine) => ({ child, vaccine, days: dueDays(vaccine.dueDate) }))
    ).sort((a, b) => a.days - b.days);
    return (
      <View>
        <Panel><Text style={styles.title}>{text(language, 'Vaccine calendar', 'ប្រតិទិនវ៉ាក់សាំង')}</Text><Text style={styles.subtitle}>{text(language, 'Scheduled doses for all children.', 'ដូសដែលបានកំណត់សម្រាប់កូនៗទាំងអស់។')}</Text></Panel>
        {scheduled.length === 0
          ? <Panel><Text style={styles.bodyText}>{text(language, 'No scheduled vaccinations.', 'មិនមានវ៉ាក់សាំងដែលបានកំណត់ទេ។')}</Text></Panel>
          : scheduled.map(({ child, vaccine, days }) => (
            <Pressable key={`${child.id}-${vaccine.id}`} onPress={() => { setSelectedChildId(child.id); setTab('child'); }}>
              <Panel style={styles.reminderRow}>
                <View style={styles.flex}>
                  <Text style={styles.cardTitle}>{language === 'kh' ? vaccine.nameKh : vaccine.nameEn}</Text>
                  <Text style={styles.mutedText}>{child.name} · {formatDate(vaccine.dueDate, language)}</Text>
                </View>
                <Text style={[styles.dueLabel, days < 0 && styles.overdue]}>{days < 0 ? text(language, 'Overdue', 'ហួសកំណត់') : days === 0 ? text(language, 'Today', 'ថ្ងៃនេះ') : `${days} ${text(language, 'days', 'ថ្ងៃ')}`}</Text>
              </Panel>
            </Pressable>
          ))}
      </View>
    );
  };

  const renderTips = () => (
    <View>
      <Panel><Text style={styles.title}>{text(language, 'Child health tips', 'គន្លឹះសុខភាពកុមារ')}</Text><Text style={styles.subtitle}>{text(language, 'Simple reminders for everyday care.', 'ការរំលឹកសាមញ្ញសម្រាប់ការថែទាំប្រចាំថ្ងៃ។')}</Text></Panel>
      {[
        [text(language, 'Vaccinations', 'វ៉ាក់សាំង'), text(language, 'Follow the national schedule and keep the child health booklet for every clinic visit.', 'អនុវត្តតាមកាលវិភាគជាតិ និងយកសៀវភៅសុខភាពកុមារទៅគ្រប់ការណាត់ជួប។')],
        [text(language, 'Nutrition', 'អាហារូបត្ថម្ភ'), text(language, 'Ask a health professional about age-appropriate feeding, breastfeeding, and vitamin A supplementation.', 'សូមពិគ្រោះជាមួយបុគ្គលិកសុខាភិបាលអំពីអាហារតាមអាយុ ការបំបៅដោះ និងវីតាមីនអា។')],
        [text(language, 'Growth', 'ការលូតលាស់'), text(language, 'Record weight and height at regular check-ups and discuss concerns with a health professional.', 'កត់ត្រាទម្ងន់ និងកម្ពស់នៅពេលពិនិត្យជាប្រចាំ ហើយពិគ្រោះប្រសិនបើមានកង្វល់។')],
        [text(language, 'When to seek care', 'ពេលត្រូវស្វែងរកការព្យាបាល'), text(language, 'For urgent symptoms or medical concerns, contact a qualified health professional or local health center.', 'បើមានរោគសញ្ញាបន្ទាន់ ឬកង្វល់សុខភាព សូមទាក់ទងបុគ្គលិកសុខាភិបាល ឬមណ្ឌលសុខភាព។')],
      ].map(([title, body]) => <Panel key={title}><Text style={styles.cardTitle}>{title}</Text><Text style={styles.bodyText}>{body}</Text></Panel>)}
    </View>
  );

  const renderSettings = () => (
    <View>
      <Panel><Text style={styles.title}>{text(language, 'Settings', 'ការកំណត់')}</Text><Text style={styles.subtitle}>{text(language, 'Manage your local profile and preferences.', 'គ្រប់គ្រងប្រវត្តិរូប និងចំណូលចិត្តក្នុងឧបករណ៍នេះ។')}</Text></Panel>
      <Panel>
        <Text style={styles.cardTitle}>{text(language, 'Parent profile', 'ប្រវត្តិរូបអាណាព្យាបាល')}</Text>
        <Text style={styles.bodyText}>{parent.name}{parent.email ? ` · ${parent.email}` : ''}</Text>
        <ActionButton title={text(language, 'Edit name', 'កែឈ្មោះ')} onPress={() => openForm('parent')} secondary />
      </Panel>
      <Panel>
        <Text style={styles.cardTitle}>{text(language, 'Language', 'ភាសា')}</Text>
        <View style={styles.languageRow}>
          <Pressable onPress={() => setLanguage('en')} style={[styles.languageButton, language === 'en' && styles.languageSelected]}><Text style={[styles.languageText, language === 'en' && styles.languageTextSelected]}>English</Text></Pressable>
          <Pressable onPress={() => setLanguage('kh')} style={[styles.languageButton, language === 'kh' && styles.languageSelected]}><Text style={[styles.languageText, language === 'kh' && styles.languageTextSelected]}>ភាសាខ្មែរ</Text></Pressable>
        </View>
      </Panel>
      <Panel>
        <Text style={styles.cardTitle}>{text(language, 'Device storage', 'ទិន្នន័យក្នុងឧបករណ៍')}</Text>
        <Text style={styles.bodyText}>{text(language, 'Records are saved on this device. Sign-in does not create an online account or backup.', 'ទិន្នន័យត្រូវបានរក្សាទុកក្នុងឧបករណ៍នេះ។ ការចូលប្រើមិនបង្កើតគណនី ឬការបម្រុងទុកតាមអ៊ីនធឺណិតទេ។')}</Text>
      </Panel>
      <ActionButton title={text(language, 'Log out', 'ចាកចេញ')} onPress={() => setIsLoggedIn(false)} secondary />
    </View>
  );

  const tabItems: { id: Tab; label: string }[] = [
    { id: 'home', label: text(language, 'Home', 'ទំព័រដើម') },
    { id: 'child', label: text(language, 'Child', 'កូន') },
    { id: 'calendar', label: text(language, 'Calendar', 'ប្រតិទិន') },
    { id: 'tips', label: text(language, 'Tips', 'គន្លឹះ') },
    { id: 'settings', label: text(language, 'Settings', 'ការកំណត់') },
  ];

  const formTitle = form === 'child'
    ? text(language, 'Add a child', 'បន្ថែមកូន')
    : form === 'growth'
      ? text(language, 'Add growth measurement', 'បន្ថែមការវាស់វែង')
      : form === 'parent'
        ? text(language, 'Edit parent profile', 'កែប្រវត្តិរូបអាណាព្យាបាល')
        : text(language, 'Record vaccination', 'កត់ត្រាការចាក់វ៉ាក់សាំង');
  const vaccine = vaccineTarget && children
    .find((child) => child.id === vaccineTarget.childId)
    ?.vaccines.find((item) => item.id === vaccineTarget.vaccineId);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.app}>
        <View style={styles.header}>
          <View>
            <Text style={styles.headerBrand}>KOMA</Text>
            <Text style={styles.headerSub}>{text(language, 'Child health records', 'កំណត់ត្រាសុខភាពកុមារ')}</Text>
          </View>
          <Pressable onPress={() => setLanguage(language === 'en' ? 'kh' : 'en')} style={styles.headerLanguage}>
            <Text style={styles.headerLanguageText}>{language === 'en' ? 'ខ្មែរ' : 'EN'}</Text>
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {tab === 'home' && renderHome()}
          {tab === 'child' && renderChild()}
          {tab === 'calendar' && renderCalendar()}
          {tab === 'tips' && renderTips()}
          {tab === 'settings' && renderSettings()}
        </ScrollView>
        <View style={styles.tabBar}>
          {tabItems.map((item) => (
            <Pressable accessibilityRole="tab" accessibilityState={{ selected: tab === item.id }} key={item.id} onPress={() => setTab(item.id)} style={styles.tabButton}>
              <Text style={[styles.tabLabel, tab === item.id && styles.tabLabelActive]}>{item.label}</Text>
              {item.id === 'home' && dueReminders.length > 0 && <View style={styles.tabDot} />}
            </Pressable>
          ))}
        </View>
      </View>

      <Modal animationType="slide" onRequestClose={() => { setForm(null); setVaccineTarget(null); }} transparent visible={form !== null}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>{formTitle}</Text>
              <Pressable accessibilityLabel={text(language, 'Close', 'បិទ')} onPress={() => { setForm(null); setVaccineTarget(null); }}><Text style={styles.closeButton}>×</Text></Pressable>
            </View>
            <ScrollView keyboardShouldPersistTaps="handled">
              {form === 'child' && (
                <>
                  <Field label={text(language, 'Child’s name', 'ឈ្មោះកូន')} onChangeText={setChildName} value={childName} />
                  <Field label={text(language, 'Birth date (YYYY-MM-DD)', 'ថ្ងៃកំណើត (YYYY-MM-DD)')} onChangeText={setBirthDate} value={birthDate} placeholder="2026-01-31" />
                  <Text style={styles.fieldLabel}>{text(language, 'Gender', 'ភេទ')}</Text>
                  <View style={styles.languageRow}>
                    {(['female', 'male'] as const).map((option) => (
                      <Pressable key={option} onPress={() => setGender(option)} style={[styles.languageButton, gender === option && styles.languageSelected]}>
                        <Text style={[styles.languageText, gender === option && styles.languageTextSelected]}>{option === 'female' ? text(language, 'Female', 'ស្រី') : text(language, 'Male', 'ប្រុស')}</Text>
                      </Pressable>
                    ))}
                  </View>
                </>
              )}
              {form === 'growth' && (
                <>
                  <Text style={styles.bodyText}>{selectedChild?.name}</Text>
                  <Field label={text(language, 'Weight (kg)', 'ទម្ងន់ (គីឡូក្រាម)')} keyboardType="numeric" onChangeText={setWeight} value={weight} placeholder="7.5" />
                  <Field label={text(language, 'Height (cm)', 'កម្ពស់ (សង់ទីម៉ែត្រ)')} keyboardType="numeric" onChangeText={setHeight} value={height} placeholder="68" />
                </>
              )}
              {form === 'parent' && <Field label={text(language, 'Parent name', 'ឈ្មោះអាណាព្យាបាល')} onChangeText={setParentName} value={parentName} />}
              {form === 'vaccine' && (
                <>
                  <Text style={styles.bodyText}>{vaccine ? (language === 'kh' ? vaccine.nameKh : vaccine.nameEn) : ''}</Text>
                  <Field label={text(language, 'Date (YYYY-MM-DD)', 'កាលបរិច្ឆេទ (YYYY-MM-DD)')} onChangeText={setAdministeredDate} value={administeredDate} />
                  <Field label={text(language, 'Hospital / health center (optional)', 'មន្ទីរពេទ្យ / មណ្ឌលសុខភាព (មិនចាំបាច់)')} onChangeText={setHospital} value={hospital} />
                </>
              )}
              {!!formError && <Text accessibilityRole="alert" style={styles.errorText}>{formError}</Text>}
              <ActionButton
                title={text(language, 'Save', 'រក្សាទុក')}
                onPress={form === 'child' ? saveNewChild : form === 'growth' ? saveGrowth : form === 'parent' ? saveParentName : saveVaccine}
              />
              <ActionButton title={text(language, 'Cancel', 'បោះបង់')} onPress={() => { setForm(null); setVaccineTarget(null); }} secondary />
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

function VaccineCard({
  vaccine,
  language,
  onComplete,
}: {
  vaccine: VaccineDose;
  language: Language;
  onComplete: () => void;
}) {
  const days = dueDays(vaccine.dueDate);
  const status = vaccine.isCompleted
    ? text(language, 'Completed', 'បានចាក់')
    : days < 0
      ? text(language, 'Overdue', 'ហួសកំណត់')
      : days <= 7
        ? text(language, 'Due soon', 'ជិតដល់ពេល')
        : text(language, 'Scheduled', 'តាមកាលវិភាគ');
  return (
    <Panel style={styles.vaccinePanel}>
      <View style={styles.vaccineTop}>
        <View style={styles.flex}>
          <Text style={styles.cardTitle}>{language === 'kh' ? vaccine.nameKh : vaccine.nameEn}</Text>
          <Text style={styles.mutedText}>{text(language, 'Recommended', 'អាយុណែនាំ')}: {language === 'kh' ? vaccine.recommendedAgeLabelKh : vaccine.recommendedAgeLabelEn}</Text>
          <Text style={styles.mutedText}>{vaccine.isCompleted
            ? `${text(language, 'Completed', 'បានចាក់')}: ${formatDate(vaccine.completedDate ?? '', language)}`
            : `${text(language, 'Due', 'កាលបរិច្ឆេទ')}: ${formatDate(vaccine.dueDate, language)}`}
          </Text>
          {vaccine.hospital ? <Text style={styles.mutedText}>{vaccine.hospital}</Text> : null}
        </View>
        <Text style={[styles.status, vaccine.isCompleted ? styles.completed : days < 0 ? styles.overdue : styles.pending]}>{status}</Text>
      </View>
      {!vaccine.isCompleted && <ActionButton title={text(language, 'Record dose', 'កត់ត្រាដូស')} onPress={onComplete} secondary />}
    </Panel>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f5f4' },
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f5f5f4' },
  loadingText: { color: MUTED, marginTop: 12, fontSize: 14 },
  app: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  header: { minHeight: 60, paddingHorizontal: 18, backgroundColor: '#fff', borderBottomColor: BORDER, borderBottomWidth: StyleSheet.hairlineWidth, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  headerBrand: { color: GREEN, fontSize: 21, fontWeight: '800', letterSpacing: 1.4 },
  headerSub: { color: MUTED, fontSize: 11, marginTop: 1 },
  headerLanguage: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: PALE_GREEN },
  headerLanguageText: { color: GREEN, fontSize: 13, fontWeight: '700' },
  content: { padding: 16, paddingBottom: 28 },
  panel: { backgroundColor: '#fff', borderRadius: 18, borderWidth: 1, borderColor: BORDER, padding: 16, marginBottom: 12 },
  eyebrow: { color: GREEN, fontSize: 11, fontWeight: '800', letterSpacing: 1.1, marginBottom: 6 },
  title: { color: INK, fontSize: 22, fontWeight: '800' },
  subtitle: { color: MUTED, fontSize: 13, marginTop: 5, lineHeight: 19 },
  cardTitle: { color: INK, fontSize: 15, fontWeight: '700' },
  bodyText: { color: '#57534e', fontSize: 14, lineHeight: 21, marginTop: 7 },
  mutedText: { color: MUTED, fontSize: 12, marginTop: 4 },
  mutedCenter: { color: MUTED, fontSize: 13, lineHeight: 20, textAlign: 'center', marginTop: 7, marginBottom: 12 },
  sectionHeading: { marginTop: 8, marginBottom: 9, paddingHorizontal: 2, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  linkText: { color: GREEN, fontSize: 13, fontWeight: '700' },
  childRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  flex: { flex: 1 },
  avatar: { width: 44, height: 44, borderRadius: 22, justifyContent: 'center', alignItems: 'center' },
  avatarText: { color: '#fff', fontWeight: '800', fontSize: 18 },
  largeAvatar: { width: 68, height: 68, borderRadius: 34 },
  largeAvatarText: { color: '#fff', fontWeight: '800', fontSize: 26 },
  profileRow: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  chevron: { color: '#a8a29e', fontSize: 26 },
  badge: { color: '#be123c', backgroundColor: '#fff1f2', overflow: 'hidden', paddingHorizontal: 9, paddingVertical: 3, borderRadius: 20, fontSize: 12, fontWeight: '700' },
  reminderRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  dueLabel: { color: '#b45309', fontSize: 11, fontWeight: '700', backgroundColor: '#fffbeb', overflow: 'hidden', borderRadius: 12, paddingHorizontal: 8, paddingVertical: 5 },
  overdue: { color: '#be123c', backgroundColor: '#fff1f2' },
  completed: { color: GREEN, backgroundColor: PALE_GREEN },
  pending: { color: '#b45309', backgroundColor: '#fffbeb' },
  status: { fontSize: 11, fontWeight: '700', paddingHorizontal: 8, paddingVertical: 5, borderRadius: 12, overflow: 'hidden' },
  vaccinePanel: { paddingVertical: 13 },
  vaccineTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  progressTrack: { height: 7, backgroundColor: '#e7e5e4', borderRadius: 4, overflow: 'hidden', marginTop: 15, marginBottom: 7 },
  progressFill: { height: 7, backgroundColor: GREEN, borderRadius: 4 },
  chipScroll: { gap: 8, paddingBottom: 10 },
  chip: { paddingHorizontal: 13, paddingVertical: 8, borderRadius: 20, borderWidth: 1, borderColor: BORDER, backgroundColor: '#fff' },
  chipSelected: { backgroundColor: GREEN, borderColor: GREEN },
  chipText: { color: '#57534e', fontSize: 13, fontWeight: '600' },
  chipTextSelected: { color: '#fff' },
  measurementRow: { paddingVertical: 12 },
  birthdayPanel: { backgroundColor: '#fffbeb', borderColor: '#fde68a' },
  actionButton: { backgroundColor: GREEN, borderRadius: 12, paddingHorizontal: 16, paddingVertical: 13, alignItems: 'center', justifyContent: 'center', marginTop: 12 },
  secondaryButton: { backgroundColor: PALE_GREEN, borderWidth: 1, borderColor: '#a7f3d0' },
  disabledButton: { opacity: 0.5 },
  pressed: { opacity: 0.75 },
  actionText: { color: '#fff', fontSize: 14, fontWeight: '700' },
  secondaryText: { color: GREEN },
  loginWrap: { flex: 1, justifyContent: 'center', padding: 20 },
  loginCard: { backgroundColor: '#fff', borderRadius: 24, borderWidth: 1, borderColor: BORDER, padding: 22 },
  brand: { color: GREEN, textAlign: 'center', fontSize: 37, fontWeight: '900', letterSpacing: 3 },
  loginTitle: { color: INK, textAlign: 'center', fontSize: 18, fontWeight: '700', marginTop: 6 },
  languageRow: { flexDirection: 'row', gap: 8, marginVertical: 8 },
  languageButton: { flex: 1, borderWidth: 1, borderColor: BORDER, borderRadius: 12, alignItems: 'center', justifyContent: 'center', paddingVertical: 10, backgroundColor: '#fff' },
  languageSelected: { backgroundColor: PALE_GREEN, borderColor: '#6ee7b7' },
  languageText: { color: MUTED, fontSize: 13, fontWeight: '600' },
  languageTextSelected: { color: GREEN, fontWeight: '700' },
  field: { marginTop: 12 },
  fieldLabel: { color: '#44403c', fontSize: 13, fontWeight: '700', marginBottom: 6 },
  input: { minHeight: 46, borderColor: BORDER, borderWidth: 1, borderRadius: 12, paddingHorizontal: 12, paddingVertical: 10, color: INK, backgroundColor: '#fff', fontSize: 15 },
  orText: { color: MUTED, textAlign: 'center', marginTop: 14, fontSize: 12 },
  loginNote: { color: MUTED, fontSize: 11, lineHeight: 16, textAlign: 'center', marginTop: 17 },
  tabBar: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: BORDER, backgroundColor: '#fff', paddingTop: 9, paddingBottom: Platform.OS === 'ios' ? 6 : 9 },
  tabButton: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 39, position: 'relative' },
  tabLabel: { color: MUTED, fontSize: 10, fontWeight: '600', textAlign: 'center' },
  tabLabelActive: { color: GREEN, fontWeight: '800' },
  tabDot: { position: 'absolute', top: 0, right: '25%', width: 7, height: 7, borderRadius: 4, backgroundColor: '#f43f5e' },
  modalBackdrop: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(28,25,23,0.45)' },
  modalCard: { maxHeight: '88%', backgroundColor: '#fff', borderTopLeftRadius: 24, borderTopRightRadius: 24, paddingHorizontal: 20, paddingTop: 17, paddingBottom: 26 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  modalTitle: { color: INK, fontSize: 18, fontWeight: '800' },
  closeButton: { color: MUTED, fontSize: 30, lineHeight: 32, paddingHorizontal: 5 },
  errorText: { color: '#be123c', fontSize: 13, marginTop: 12 },
});
