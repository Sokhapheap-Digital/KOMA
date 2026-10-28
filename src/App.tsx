import React, { useState, useEffect } from 'react';
import { Settings, X, Plus, Baby } from 'lucide-react';
import { Child, Language, ParentProfile, TelegramUser, VaccineDose, GrowthRecord, getChildName } from './types';
import { DEFAULT_PARENT, DEMO_PARENT, createInitialChildren, createDemoChildren } from './data/defaultData';
import { isBirthdayToday } from './data/cambodiaVaccineSchedule';
import { Header } from './components/Header';
import { Navigation, TabType } from './components/Navigation';
import { HomeView } from './components/HomeView';
import { KidView } from './components/KidView';
import { CalendarView } from './components/CalendarView';
import { TipsView } from './components/TipsView';
import { SettingsView } from './components/SettingsView';
import { EmergencyHotlineModal } from './components/EmergencyHotlineModal';
import { HelpModal } from './components/HelpModal';
import { BirthdayModal } from './components/BirthdayModal';
import { CompletionConfirmModal } from './components/CompletionConfirmModal';
import { PhysicalBookletModal } from './components/PhysicalBookletModal';
import { AddChildModal } from './components/AddChildModal';
import { EditChildModal } from './components/EditChildModal';
import { EditParentModal } from './components/EditParentModal';
import { AddGrowthModal } from './components/AddGrowthModal';
import { ChangePasswordModal } from './components/ChangePasswordModal';
import { AddVaccineModal } from './components/AddVaccineModal';
import { LoginView } from './components/LoginView';
import { QuickActionsModal } from './components/QuickActionsModal';
import {
  getParentProfile,
  updateParentProfile,
  fetchChildren,
  createChild,
  updateChild,
  deleteChild,
  completeVaccine,
  uncompleteVaccine,
  addCustomVaccine,
  addGrowth,
  updatePin,
  loginDemo,
  logout,
} from './apiClient';

const LOCAL_STORAGE_CHILDREN_KEY = 'koma_cambodia_children_v2';
const LOCAL_STORAGE_PARENT_KEY = 'koma_cambodia_parent_v2';
const LOCAL_STORAGE_LANG_KEY = 'koma_cambodia_lang_v2';
const LOCAL_STORAGE_PASSWORD_KEY = 'koma_cambodia_pass_v2';
const LOCAL_STORAGE_IS_DEMO_KEY = 'koma_cambodia_is_demo_v2';

export default function App() {
  // 1. Language state: Khmer / English
  const [language, setLanguage] = useState<Language>(() => {
    const savedLang = localStorage.getItem(LOCAL_STORAGE_LANG_KEY);
    return savedLang === 'kh' || savedLang === 'en' ? savedLang : 'en';
  });

  // 2. Parent profile state
  const [parent, setParent] = useState<ParentProfile>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_PARENT_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if ((!parsed.email && !parsed.telegramId) || parsed.email?.endsWith('.edu.kh') || parsed.photoUrl?.startsWith('/')) {
          localStorage.removeItem(LOCAL_STORAGE_PARENT_KEY);
          return DEFAULT_PARENT;
        }
        if (!parsed.nameKh) {
          const n = (parsed.name || '').trim();
          if (n.toLowerCase().includes('sokha')) parsed.nameKh = 'សុខា';
        }
        return parsed;
      } catch (e) {
        console.error('Failed to parse saved parent:', e);
      }
    }
    return DEFAULT_PARENT;
  });

  // 3. Children list state
  const [childrenList, setChildrenList] = useState<Child[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_CHILDREN_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          if (parsed.some((c: Child) => c.id === 'child-keang' || c.name === 'Keang' || c.id === 'demo-child-1' || c.id === 'demo-child-2')) {
            localStorage.removeItem(LOCAL_STORAGE_CHILDREN_KEY);
            return [];
          }
          return parsed;
        }
      } catch (e) {
        console.error('Failed to parse saved children:', e);
      }
    }
    return createInitialChildren();
  });

  // Selected child ID
  const [selectedChildId, setSelectedChildId] = useState<string>(() => {
    return childrenList[0]?.id || '';
  });

  // Active tab
  const [activeTab, setActiveTab] = useState<TabType>('home');

  // App Password state
  const [appPassword, setAppPassword] = useState<string>(() => {
    return localStorage.getItem(LOCAL_STORAGE_PASSWORD_KEY) || '1234';
  });

  // Login authentication state
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(() => {
    return localStorage.getItem(LOCAL_STORAGE_IS_DEMO_KEY) === 'true';
  });

  // Modal states
  const [birthdayChild, setBirthdayChild] = useState<Child | null>(null);
  const [completingVaccine, setCompletingVaccine] = useState<{
    child: Child;
    vaccine: VaccineDose;
    fromQuickActions?: boolean;
  } | null>(null);
  const [physicalBookletChild, setPhysicalBookletChild] = useState<Child | null>(null);
  const [isAddChildOpen, setIsAddChildOpen] = useState(false);
  const [editingChild, setEditingChild] = useState<Child | null>(null);
  const [isEditParentOpen, setIsEditParentOpen] = useState(false);
  const [growthRecordingChild, setGrowthRecordingChild] = useState<Child | null>(null);
  const [addingVaccineChild, setAddingVaccineChild] = useState<Child | null>(null);
  const [isChangePasswordOpen, setIsChangePasswordOpen] = useState(false);
  const [isEmergencyHotlineOpen, setIsEmergencyHotlineOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);

  // Close modals on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isEmergencyHotlineOpen) { setIsEmergencyHotlineOpen(false); return; }
        if (isHelpModalOpen) { setIsHelpModalOpen(false); return; }
        if (isChangePasswordOpen) { setIsChangePasswordOpen(false); return; }
        if (isEditParentOpen) { setIsEditParentOpen(false); return; }
        if (isAddChildOpen) { setIsAddChildOpen(false); return; }
        if (editingChild) { setEditingChild(null); return; }
        if (growthRecordingChild) { setGrowthRecordingChild(null); return; }
        if (addingVaccineChild) { setAddingVaccineChild(null); return; }
        if (completingVaccine) { setCompletingVaccine(null); return; }
        if (physicalBookletChild) { setPhysicalBookletChild(null); return; }
        if (birthdayChild) { setBirthdayChild(null); return; }
        if (isQuickActionsOpen) { setIsQuickActionsOpen(false); return; }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    isEmergencyHotlineOpen,
    isHelpModalOpen,
    isChangePasswordOpen,
    isEditParentOpen,
    isAddChildOpen,
    editingChild,
    growthRecordingChild,
    addingVaccineChild,
    completingVaccine,
    physicalBookletChild,
    birthdayChild,
    isQuickActionsOpen,
  ]);

  // Synchronize storage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CHILDREN_KEY, JSON.stringify(childrenList));
    } catch (e) {
      console.warn('LocalStorage quota exceeded for childrenList', e);
    }
  }, [childrenList]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_PARENT_KEY, JSON.stringify(parent));
    } catch (e) {
      console.warn('LocalStorage quota exceeded for parent', e);
    }
  }, [parent]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_LANG_KEY, language);
      document.documentElement.lang = language;
    } catch (e) {
      console.warn('LocalStorage quota exceeded for language', e);
    }
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_PASSWORD_KEY, appPassword);
    } catch (e) {
      console.warn('LocalStorage quota exceeded for appPassword', e);
    }
  }, [appPassword]);

  // Check child's birthday on app load and restore active session if access token exists
  useEffect(() => {
    const today = new Date();
    const safeChildren = Array.isArray(childrenList) ? childrenList : [];
    const bdayKid = safeChildren.find((c) => isBirthdayToday(c.birthDate, today));
    if (bdayKid) {
      setBirthdayChild(bdayKid);
    }

    const token = localStorage.getItem('koma_access_token');
    if (token) {
      getParentProfile()
        .then((profile) => {
          if (profile) {
            setParent(profile);
            setIsLoggedIn(true);
            return fetchChildren();
          }
        })
        .then((kids) => {
          if (Array.isArray(kids) && kids.length > 0) {
            setChildrenList(kids);
            setSelectedChildId(kids[0].id);
          }
        })
        .catch((e) => {
          console.warn('Could not restore session from token:', e);
        });
    }
  }, []);

  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
    if (isLoggedIn) {
      updateParentProfile({ preferredLanguage: newLang }).catch(() => {});
    }
  };

  const safeChildren = Array.isArray(childrenList) ? childrenList : [];
  const activeChild = safeChildren.find((c) => c.id === selectedChildId) || safeChildren[0];

  // Calculate total appointments due within 1 week
  const now = new Date();
  let due1WeekCount = 0;
  safeChildren.forEach((c) => {
    (c.vaccines || []).forEach((v) => {
      if (!v.isCompleted && v.dueDate) {
        const [y, m, d] = v.dueDate.split('-').map(Number);
        const dueObj = new Date(y, m - 1, d);
        const diffDays = Math.ceil((dueObj.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
        if (diffDays <= 7) {
          due1WeekCount++;
        }
      }
    });
  });

  const handleTriggerCheckVaccine = (child: Child, vaccine: VaccineDose) => {
    setCompletingVaccine({ child, vaccine });
  };

  // Confirm completing vaccination with hospital & date
  const handleSaveCompletedVaccine = async (
    administeredDate: string,
    hospital: string,
    lotNumber?: string,
    notes?: string,
    targetChildId?: string,
    targetVaccineId?: string,
    markIncomplete?: boolean
  ) => {
    if (!completingVaccine) return;
    const childId = targetChildId || completingVaccine.child.id;
    const vaccineId = targetVaccineId || completingVaccine.vaccine?.id;
    try {
      if (markIncomplete) {
        await uncompleteVaccine(childId, vaccineId!);
      } else {
        await completeVaccine(childId, vaccineId!, {
          completedDate: administeredDate,
          hospital,
          lotNumber: lotNumber?.trim() || undefined,
          notes: notes?.trim() || undefined,
        });
      }
      // Update UI state
      setChildrenList((prevList) => {
        const arr = Array.isArray(prevList) ? prevList : [];
        return arr.map((c) => {
          if (c.id !== childId) return c;
          const updatedVaccines = (c.vaccines || []).map((v) => {
            if (v.id !== vaccineId) return v;
            if (markIncomplete) {
              return {
                ...v,
                isCompleted: false,
                completedDate: undefined,
                hospital: undefined,
                lotNumber: undefined,
                notes: undefined,
              };
            }
            return {
              ...v,
              isCompleted: true,
              completedDate: administeredDate,
              hospital,
              lotNumber: lotNumber?.trim() || undefined,
              notes: notes?.trim() || undefined,
            };
          });
          return { ...c, vaccines: updatedVaccines };
        });
      });
      setCompletingVaccine(null);
    } catch (e) {
      console.error('Failed to save vaccine completion:', e);
    }
  };

  // Add new child (persist to backend)
  const handleSaveNewChild = async (newChild: Child) => {
    try {
      // Persist child to Supabase via API
      const savedChild = await createChild(newChild);
      // Update local state with the saved child (which may include server-generated fields)
      setChildrenList((prev) => {
        const arr = Array.isArray(prev) ? prev : [];
        return [...arr, savedChild];
      });
      setSelectedChildId(savedChild.id);
      setIsAddChildOpen(false);
      setActiveTab('kid');
    } catch (e) {
      console.error('Failed to create child on server:', e);
      // Optionally, still add locally to avoid lost data
      setChildrenList((prev) => {
        const arr = Array.isArray(prev) ? prev : [];
        return [...arr, newChild];
      });
      setSelectedChildId(newChild.id);
      setIsAddChildOpen(false);
      setActiveTab('kid');
    }
  };

  // Update existing child (persist to backend)
  const handleUpdateChild = async (updated: Child) => {
    try {
      await updateChild(updated.id, {
        name: updated.name,
        nameKh: updated.nameKh,
        gender: updated.gender,
        birthDate: updated.birthDate,
        birthTime: updated.birthTime,
        birthLocation: updated.birthLocation,
        bloodType: updated.bloodType,
        allergies: updated.allergies,
        colorTheme: updated.colorTheme,
        photoUrl: updated.photoUrl?.startsWith('data:') ? undefined : (updated.photoUrl || ''),
      });
    } catch (e) {
      console.error('Failed to update child on server:', e);
    }
    setChildrenList((prev) => {
      const arr = Array.isArray(prev) ? prev : [];
      return arr.map((c) => (c.id === updated.id ? updated : c));
    });
    setEditingChild(null);
  };

  // Delete child (persist to backend)
  const handleDeleteChild = async (childId: string) => {
    try {
      await deleteChild(childId);
    } catch (e) {
      console.error('Failed to delete child on server:', e);
    }
    setChildrenList((prev) => {
      const arr = Array.isArray(prev) ? prev : [];
      const remaining = arr.filter((c) => c.id !== childId);
      if (selectedChildId === childId) {
        setSelectedChildId(remaining[0]?.id || '');
      }
      return remaining;
    });
    setEditingChild(null);
  };

  // Add growth record (persist to backend)
  const handleSaveGrowthRecord = async (rec: GrowthRecord, targetChildId?: string) => {
    const childId = targetChildId || growthRecordingChild?.id;
    if (!childId) return;
    try {
      await addGrowth(childId, {
        date: rec.date,
        weightKg: rec.weightKg,
        heightCm: rec.heightCm,
        headCircumferenceCm: rec.headCircumferenceCm,
        notes: rec.notes,
      });
    } catch (e) {
      console.error('Failed to save growth record on server:', e);
    }
    setChildrenList((prev) => {
      const arr = Array.isArray(prev) ? prev : [];
      return arr.map((c) => {
        if (c.id !== childId) return c;
        return {
          ...c,
          growthRecords: [...(c.growthRecords || []), rec],
        };
      });
    });
    setGrowthRecordingChild(null);
  };

  // Add custom vaccination (persist to backend)
  const handleSaveNewVaccine = async (targetChild: Child, newVaccine: VaccineDose) => {
    try {
      await addCustomVaccine(targetChild.id, {
        nameEn: newVaccine.nameEn,
        nameKh: newVaccine.nameKh,
        category: newVaccine.category,
        doseNumber: newVaccine.doseNumber,
        totalDoses: newVaccine.totalDoses,
        dueDate: newVaccine.dueDate,
        isCompleted: newVaccine.isCompleted,
        completedDate: newVaccine.completedDate,
        hospital: newVaccine.hospital,
        lotNumber: newVaccine.lotNumber,
        notes: newVaccine.notes,
      });
    } catch (e) {
      console.error('Failed to save new custom vaccine on server:', e);
    }
    setChildrenList((prev) => {
      const arr = Array.isArray(prev) ? prev : [];
      return arr.map((c) => {
        if (c.id !== targetChild.id) return c;
        return {
          ...c,
          vaccines: [...(c.vaccines || []), newVaccine],
        };
      });
    });
    setAddingVaccineChild(null);
  };

  // Reset demo data
  const handleResetData = () => {
    const initial = createInitialChildren();
    setChildrenList(Array.isArray(initial) ? initial : []);
    setParent(DEFAULT_PARENT);
    setSelectedChildId(initial[0]?.id || '');
    localStorage.removeItem(LOCAL_STORAGE_CHILDREN_KEY);
    localStorage.removeItem(LOCAL_STORAGE_PARENT_KEY);
  };

  const handleDemoLogin = async () => {
    try {
      const demoParent = await loginDemo();
      setParent(demoParent);
      const kids = await fetchChildren();
      if (Array.isArray(kids) && kids.length > 0) {
        setChildrenList(kids);
        setSelectedChildId(kids[0].id);
      } else {
        const demoKids = createDemoChildren();
        setChildrenList(demoKids);
        setSelectedChildId(demoKids[0]?.id || '');
      }
    } catch (e) {
      console.warn('Backend demo login not reachable or error, using local demo fallback:', e);
      const demoKids = createDemoChildren();
      setChildrenList(Array.isArray(demoKids) ? demoKids : []);
      setParent(DEMO_PARENT);
      if (demoKids.length > 0) {
        setSelectedChildId(demoKids[0].id);
      }
    }
    setIsDemoMode(true);
    localStorage.setItem(LOCAL_STORAGE_IS_DEMO_KEY, 'true');
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <LoginView
        language={language}
        onLanguageChange={handleLanguageChange}
        onTelegramLoginSuccess={async (user: TelegramUser) => {
          setParent((prev) => ({
  ...prev,
  name: user?.first_name ? [user.first_name, user.last_name].filter(Boolean).join(' ') : prev.name,
  photoUrl: user?.photo_url || prev.photoUrl,
  telegramId: user?.id,
  telegramUsername: user?.username,
}))
          setIsDemoMode(false);
          localStorage.removeItem(LOCAL_STORAGE_IS_DEMO_KEY);
          const initData = async () => {
            try {
              const [profile, children] = await Promise.all([
                getParentProfile(),
                fetchChildren(),
              ]);
              setParent(profile);
              setChildrenList(Array.isArray(children) ? children : []);
              setSelectedChildId(children[0]?.id || '');
            } catch (e) {
              console.error('Failed to load initial data:', e);
            }
          };
          await initData();
          setIsLoggedIn(true);
        }}
        onLoginSuccess={(email, password, parentNameEn, parentNameKh) => {
          setIsDemoMode(false);
          localStorage.removeItem(LOCAL_STORAGE_IS_DEMO_KEY);
          setIsLoggedIn(true);
          setParent((prev) => {
            const updated = {
              ...prev,
              email,
              name: parentNameEn?.trim() || prev.name,
              nameKh: parentNameKh?.trim() || prev.nameKh,
            };
            localStorage.setItem(LOCAL_STORAGE_PARENT_KEY, JSON.stringify(updated));
            return updated;
          });
          if (password) {
            setAppPassword(password);
            localStorage.setItem(LOCAL_STORAGE_PASSWORD_KEY, password);
          }
        }}
        onDemoLogin={handleDemoLogin}
      />
    );
  }

  return (
    <div className="fixed inset-0 w-full h-full bg-[#FAF7EE] flex justify-center selection:bg-[#FABE2C]/30 overflow-hidden">
      <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl h-full overflow-hidden flex flex-col">
        <div className="w-full h-full bg-[#FAF7EE] flex flex-col shadow-2xl relative border-x-2 border-black/10 z-20 overflow-hidden">
          <Header
            language={language}
            onLanguageChange={handleLanguageChange}
            parent={parent}
            activeChild={activeChild ?? null}
            activeTab={activeTab}
            onAddNewChild={() => setIsAddChildOpen(true)}
            titleBadge={activeTab === 'kid' && activeChild ? getChildName(activeChild, language) : undefined}
          />

          <main className="flex-1 overflow-y-auto overflow-x-hidden w-full min-w-0 overscroll-contain">
            {activeTab === 'home' && (
              <HomeView
                parent={parent}
                childrenList={childrenList}
                selectedChildId={selectedChildId}
                onSelectChild={(id) => setSelectedChildId(id)}
                onNavigateToKid={(id) => {
                  setSelectedChildId(id);
                  setActiveTab('kid');
                }}
                onAddNewChild={() => setIsAddChildOpen(true)}
                onEditParent={() => setIsEditParentOpen(true)}
                onCheckVaccine={handleTriggerCheckVaccine}
                onTriggerBirthdayWish={(kid) => setBirthdayChild(kid)}
                language={language}
                isDemo={isDemoMode || parent.email === 'demo.parent@koma.health.kh'}
              />
            )}

            {activeTab === 'kid' && activeChild ? (
              <KidView
                child={activeChild}
                allChildren={childrenList}
                onSelectChild={(id) => setSelectedChildId(id)}
                onEditKidProfile={(c) => setEditingChild(c)}
                onEditKidDetail={(c) => setEditingChild(c)}
                onCheckVaccine={handleTriggerCheckVaccine}
                onOpenPhysicalCard={(c) => setPhysicalBookletChild(c)}
                onAddGrowthRecord={(c) => setGrowthRecordingChild(c)}
                onAddVaccine={(c) => setAddingVaccineChild(c)}
                language={language}
              />
            ) : (
              <div className="p-4 pt-10 text-center">
                <div className="bg-white border-2 border-black rounded-3xl p-6 shadow-sm text-center space-y-3">
                  <div className="w-16 h-16 rounded-2xl bg-[#FEF3D6] border-2 border-black mx-auto flex items-center justify-center">
                    <Baby className="w-8 h-8 text-black stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-black">
                      {language === 'kh' ? 'មិនទាន់មានទិន្នន័យកុមារនៅឡើយទេ' : 'No children added yet'}
                    </h3>
                    <p className="text-xs text-stone-600 font-bold mt-1">
                      {language === 'kh'
                        ? 'សូមចុចប៊ូតុងខាងក្រៅ​ដើម្បីបន្ថែមប្រវត្តិរូបកូនរបស់អ្នក'
                        : 'Add your child profile to view details, vaccines, and growth'}
                    </p>
                  </div>
                  <button
                    id="btn-add-kid-empty-view"
                    type="button"
                    onClick={() => setIsAddChildOpen(true)}
                    className="inline-flex items-center gap-2 bg-[#FABE2C] hover:bg-[#F5B51B] text-black font-black text-xs px-5 py-2.5 rounded-2xl border-2 border-black shadow-xs active:translate-y-0.5 transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4 stroke-[3]" />
                    <span>{language === 'kh' ? 'បន្ថែម​ទិន្នន័យ​កូន' : 'Add Child'}</span>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'calendar' && (
              <CalendarView
                childrenList={childrenList}
                language={language}
                onCheckVaccine={handleTriggerCheckVaccine}
                onSelectChild={(id) => {
                  setSelectedChildId(id);
                  setActiveTab('kid');
                }}
              />
            )}

            {activeTab === 'tips' && (
              <TipsView language={language} />
            )}
          </main>

          <Navigation
            activeTab={activeTab}
            onTabChange={(tab) => setActiveTab(tab)}
            language={language}
            dueNotificationCount={due1WeekCount}
            onOpenQuickActions={() => {
              if (activeChild) {
                setIsQuickActionsOpen(true);
              } else {
                setIsAddChildOpen(true);
              }
            }}
          />
        </div>
      </div>

      {isHelpModalOpen && (
        <HelpModal
          language={language}
          onClose={() => setIsHelpModalOpen(false)}
        />
      )}

      {birthdayChild && (
        <BirthdayModal
          child={birthdayChild}
          language={language}
          onClose={() => setBirthdayChild(null)}
        />
      )}

      {completingVaccine && (
        <CompletionConfirmModal
          child={completingVaccine.child}
          vaccine={completingVaccine.vaccine}
          allChildren={completingVaccine.fromQuickActions ? childrenList : undefined}
          language={language}
          onConfirm={handleSaveCompletedVaccine}
          onClose={() => setCompletingVaccine(null)}
        />
      )}

      {physicalBookletChild && (
        <PhysicalBookletModal
          child={physicalBookletChild}
          language={language}
          onClose={() => setPhysicalBookletChild(null)}
        />
      )}

      {isAddChildOpen && (
        <AddChildModal
          language={language}
          onSave={handleSaveNewChild}
          onClose={() => setIsAddChildOpen(false)}
        />
      )}

      {editingChild && (
        <EditChildModal
          child={editingChild}
          language={language}
          onSave={handleUpdateChild}
          onDelete={handleDeleteChild}
          onClose={() => setEditingChild(null)}
        />
      )}

      {isEditParentOpen && (
        <EditParentModal
          parent={parent}
          language={language}
          onSave={async (updated) => {
            try {
              await updateParentProfile({
                name: updated.name,
                nameKh: updated.nameKh,
                phone: updated.phone,
                email: updated.email,
                address: updated.address,
                photoUrl: updated.photoUrl?.startsWith('data:') ? undefined : (updated.photoUrl || ''),
                preferredLanguage: language,
              });
            } catch (e) {
              console.error('Failed to update parent profile on server:', e);
            }
            setParent(updated);
            setIsEditParentOpen(false);
          }}
          onClose={() => setIsEditParentOpen(false)}
          onLogout={async () => {
            await logout();
            setIsDemoMode(false);
            localStorage.removeItem(LOCAL_STORAGE_IS_DEMO_KEY);
            setIsLoggedIn(false);
            setActiveTab('home');
            setIsEditParentOpen(false);
          }}
        />
      )}

      {growthRecordingChild && (
        <AddGrowthModal
          child={growthRecordingChild}
          allChildren={childrenList}
          language={language}
          onSave={handleSaveGrowthRecord}
          onClose={() => setGrowthRecordingChild(null)}
        />
      )}

      {isChangePasswordOpen && (
        <ChangePasswordModal
          language={language}
          currentSavedPassword={appPassword}
          onSavePassword={async (newPass) => {
            try {
              await updatePin(appPassword, newPass);
            } catch (e) {
              console.error('Failed to update PIN on server:', e);
            }
            setAppPassword(newPass);
          }}
          onClose={() => setIsChangePasswordOpen(false)}
        />
      )}

      {addingVaccineChild && (
        <AddVaccineModal
          child={addingVaccineChild}
          language={language}
          onSave={handleSaveNewVaccine}
          onClose={() => setAddingVaccineChild(null)}
        />
      )}

      {activeChild && (
        <QuickActionsModal
          isOpen={isQuickActionsOpen}
          onClose={() => setIsQuickActionsOpen(false)}
          activeChild={activeChild}
          language={language}
          onRecordVaccine={() => {
            const targetChild = activeChild || childrenList[0];
            if (!targetChild) return;
            const pendingVac = (targetChild.vaccines ?? []).find((v) => !v.isCompleted) || (targetChild.vaccines ?? [])[0];
            setCompletingVaccine({
              child: targetChild,
              vaccine: pendingVac,
              fromQuickActions: true,
            });
          }}
          onRecordGrowth={() => {
            const targetChild = activeChild || childrenList[0];
            if (targetChild) setGrowthRecordingChild(targetChild);
          }}
          onOpenBooklet={() => {
            const targetChild = activeChild || childrenList[0];
            if (targetChild) setPhysicalBookletChild(targetChild);
          }}
          onEmergencyHotline={() => setIsEmergencyHotlineOpen(true)}
        />
      )}

      <EmergencyHotlineModal
        isOpen={isEmergencyHotlineOpen}
        onClose={() => setIsEmergencyHotlineOpen(false)}
        language={language}
      />
    </div>
  );
}