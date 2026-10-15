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
import { NavigationDrawer } from './components/NavigationDrawer';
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

const LOCAL_STORAGE_CHILDREN_KEY = 'koma_cambodia_children_v2';
const LOCAL_STORAGE_PARENT_KEY = 'koma_cambodia_parent_v2';
const LOCAL_STORAGE_LANG_KEY = 'koma_cambodia_lang_v2';
const LOCAL_STORAGE_PASSWORD_KEY = 'koma_cambodia_pass_v2';

export default function App() {
  // 1. Language state: Khmer (default or stored) / English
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
        // Clear dummy or legacy parent data automatically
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

  // 3. Children list state (ordered from older to younger by default)
  const [childrenList, setChildrenList] = useState<Child[]>(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_CHILDREN_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Clear dummy/demo data automatically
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

  // Active tab (home, kid, calendar, tips, settings)
  const [activeTab, setActiveTab] = useState<TabType>('home');

  // App Password state
  const [appPassword, setAppPassword] = useState<string>(() => {
    return localStorage.getItem(LOCAL_STORAGE_PASSWORD_KEY) || '1234';
  });

  // Login authentication state (defaults to false so login page shows first)
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isHelpModalOpen, setIsHelpModalOpen] = useState(false);
  const [isQuickActionsOpen, setIsQuickActionsOpen] = useState(false);

  // Close drawer and modals on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isDrawerOpen) setIsDrawerOpen(false);
        if (isHelpModalOpen) setIsHelpModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isDrawerOpen, isHelpModalOpen]);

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

  // Requirement: Check child's birthday on app open!
  // "Additionally, the app records each child's birthday, displaying a birthday cake animation with wishes for the child's happiness and safety whenever parents open the app on that day."
  useEffect(() => {
    const today = new Date();
    const bdayKid = childrenList.find((c) => isBirthdayToday(c.birthDate, today));
    if (bdayKid) {
      // Show birthday celebration automatically on app open!
      setBirthdayChild(bdayKid);
    }
  }, []);

  // Handler to switch language
  const handleLanguageChange = (newLang: Language) => {
    setLanguage(newLang);
  };

  // Selected child object
  const activeChild = childrenList.find((c) => c.id === selectedChildId) || childrenList[0];

  // Calculate total appointments due within 1 week (remind 1 week before)
  const now = new Date();
  let due1WeekCount = 0;
  childrenList.forEach((c) => {
    c.vaccines.forEach((v) => {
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

  // Handle checking/completing a vaccine
  const handleTriggerCheckVaccine = (child: Child, vaccine: VaccineDose) => {
    setCompletingVaccine({ child, vaccine });
  };

  // Confirm completing vaccination with hospital & date
  const handleSaveCompletedVaccine = (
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

    setChildrenList((prevList) => {
      return prevList.map((c) => {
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
        return {
          ...c,
          vaccines: updatedVaccines,
        };
      });
    });

    setCompletingVaccine(null);
  };

  // Add new child
  const handleSaveNewChild = (newChild: Child) => {
    setChildrenList((prev) => [...prev, newChild]);
    setSelectedChildId(newChild.id);
    setIsAddChildOpen(false);
    setActiveTab('kid');
  };

  // Update existing child
  const handleUpdateChild = (updated: Child) => {
    setChildrenList((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
    setEditingChild(null);
  };

  // Delete child
  const handleDeleteChild = (childId: string) => {
    setChildrenList((prev) => {
      const remaining = prev.filter((c) => c.id !== childId);
      if (selectedChildId === childId) {
        setSelectedChildId(remaining[0]?.id || '');
      }
      return remaining;
    });
    setEditingChild(null);
  };

  // Add growth record
  const handleSaveGrowthRecord = (rec: GrowthRecord, targetChildId?: string) => {
    const childId = targetChildId || growthRecordingChild?.id;
    if (!childId) return;
    setChildrenList((prev) =>
      prev.map((c) => {
        if (c.id !== childId) return c;
        return {
          ...c,
          growthRecords: [...c.growthRecords, rec],
        };
      })
    );
    setGrowthRecordingChild(null);
  };

  // Add custom vaccination
  const handleSaveNewVaccine = (targetChild: Child, newVaccine: VaccineDose) => {
    setChildrenList((prev) =>
      prev.map((c) => {
        if (c.id !== targetChild.id) return c;
        return {
          ...c,
          vaccines: [...c.vaccines, newVaccine],
        };
      })
    );
    setAddingVaccineChild(null);
  };

  // Reset demo data
  const handleResetData = () => {
    const initial = createInitialChildren();
    setChildrenList(initial);
    setParent(DEFAULT_PARENT);
    setSelectedChildId(initial[0]?.id || '');
    localStorage.removeItem(LOCAL_STORAGE_CHILDREN_KEY);
    localStorage.removeItem(LOCAL_STORAGE_PARENT_KEY);
  };

  const handleDemoLogin = () => {
    const demoKids = createDemoChildren();
    setChildrenList(demoKids);
    setParent(DEMO_PARENT);
    if (demoKids.length > 0) {
      setSelectedChildId(demoKids[0].id);
    }
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <LoginView
        language={language}
        onLanguageChange={handleLanguageChange}
        onTelegramLoginSuccess={(user: TelegramUser) => {
          setParent((prev) => ({
            ...prev,
            name: [user.first_name, user.last_name].filter(Boolean).join(' '),
            photoUrl: user.photo_url || prev.photoUrl,
            telegramId: user.id,
            telegramUsername: user.username,
          }));
          setIsLoggedIn(true);
        }}
        onLoginSuccess={(email, password, parentNameEn, parentNameKh) => {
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
    <div className="min-h-screen h-[100dvh] bg-[#FAF7EE] flex justify-center selection:bg-[#FABE2C]/30 overflow-hidden relative">
      {/* Outer Responsive Wrapper that hosts the drawer and the pushable container */}
      <div className="relative w-full max-w-md sm:max-w-lg md:max-w-xl h-full max-h-[100dvh] overflow-hidden flex flex-col">
        {/* Navigation Drawer Menu revealed when page is pushed to the right */}
        <NavigationDrawer
          isOpen={isDrawerOpen}
          onClose={() => setIsDrawerOpen(false)}
          parent={parent}
          language={language}
          onEditProfile={() => setIsEditParentOpen(true)}
          onOpenChangePassword={() => setIsChangePasswordOpen(true)}
          onOpenHelp={() => setIsHelpModalOpen(true)}
          onLogout={() => {
            setIsLoggedIn(false);
            setActiveTab('home');
          }}
        />

        {/* Main Phone/App Container that pushes to the right */}
        <div
          className={`w-full h-full max-h-[100dvh] bg-[#FAF7EE] flex flex-col shadow-2xl relative border-x-2 border-black/10 transition-transform duration-300 ease-in-out z-20 overflow-hidden ${
            isDrawerOpen ? 'translate-x-[270px] sm:translate-x-[300px]' : 'translate-x-0'
          }`}
        >
          {/* Overlay on pushed page: tapping it slides the page back closed */}
          {isDrawerOpen && (
            <div
              className="absolute inset-0 z-40 bg-black/20 cursor-pointer"
              onClick={() => setIsDrawerOpen(false)}
              aria-label="Close menu"
            />
          )}

          {/* Top Header */}
          <Header
            language={language}
            onLanguageChange={handleLanguageChange}
            parent={parent}
            activeChild={activeChild}
            activeTab={activeTab}
            onAddNewChild={() => setIsAddChildOpen(true)}
            titleBadge={activeTab === 'kid' && activeChild ? getChildName(activeChild, language) : undefined}
            onOpenMenu={() => setIsDrawerOpen(true)}
          />

          {/* Main Content Body */}
          <main className="flex-1 overflow-y-auto overflow-x-hidden w-full min-w-0">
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
              />
            )}

            {activeTab === 'kid' && (
              activeChild ? (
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
                          ? 'សូមចុចប៊ូតុងខាងក្រោមដើម្បីបន្ថែមប្រវត្តិរូបកូនរបស់អ្នក'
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
                      <span>{language === 'kh' ? 'បន្ថែមទិន្នន័យកូន' : 'Add Child'}</span>
                    </button>
                  </div>
                </div>
              )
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

          {/* Bottom Navigation */}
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

      {/* Help & Hotlines Modal (opened via Help in drawer) */}
      {isHelpModalOpen && (
        <HelpModal
          language={language}
          onClose={() => setIsHelpModalOpen(false)}
        />
      )}

        {/* Modals */}
        {/* 1. Birthday Modal matching wireframe Screen 2 */}
        {birthdayChild && (
          <BirthdayModal
            child={birthdayChild}
            language={language}
            onClose={() => setBirthdayChild(null)}
          />
        )}

        {/* 2. Vaccine Completion Confirmation Modal matching wireframe annotation */}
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

        {/* 3. Physical MOH Child Health Record Book */}
        {physicalBookletChild && (
          <PhysicalBookletModal
            child={physicalBookletChild}
            language={language}
            onClose={() => setPhysicalBookletChild(null)}
          />
        )}

        {/* 4. Add Child Registration Modal */}
        {isAddChildOpen && (
          <AddChildModal
            language={language}
            onSave={handleSaveNewChild}
            onClose={() => setIsAddChildOpen(false)}
          />
        )}

        {/* 5. Edit Child Modal */}
        {editingChild && (
          <EditChildModal
            child={editingChild}
            language={language}
            onSave={handleUpdateChild}
            onDelete={handleDeleteChild}
            onClose={() => setEditingChild(null)}
          />
        )}

        {/* 6. Edit Parent Profile Modal */}
        {isEditParentOpen && (
          <EditParentModal
            parent={parent}
            language={language}
            onSave={(updated) => {
              setParent(updated);
              setIsEditParentOpen(false);
            }}
            onClose={() => setIsEditParentOpen(false)}
          />
        )}

        {/* 7. Add Growth Record Modal */}
        {growthRecordingChild && (
          <AddGrowthModal
            child={growthRecordingChild}
            allChildren={childrenList}
            language={language}
            onSave={handleSaveGrowthRecord}
            onClose={() => setGrowthRecordingChild(null)}
          />
        )}

        {/* 8. Change Password Modal */}
        {isChangePasswordOpen && (
          <ChangePasswordModal
            language={language}
            currentSavedPassword={appPassword}
            onSavePassword={(newPass) => {
              setAppPassword(newPass);
            }}
            onClose={() => setIsChangePasswordOpen(false)}
          />
        )}

        {/* 9. Add Custom Vaccine Modal */}
        {addingVaccineChild && (
          <AddVaccineModal
            child={addingVaccineChild}
            language={language}
            onSave={handleSaveNewVaccine}
            onClose={() => setAddingVaccineChild(null)}
          />
        )}

        {/* 10. Quick Actions Modal matching Image 4 */}
        {activeChild && (
          <QuickActionsModal
            isOpen={isQuickActionsOpen}
            onClose={() => setIsQuickActionsOpen(false)}
            activeChild={activeChild}
            language={language}
            onRecordVaccine={() => {
              const targetChild = activeChild || childrenList[0];
              if (!targetChild) return;
              const pendingVac =
                targetChild.vaccines?.find((v) => !v.isCompleted) ||
                targetChild.vaccines?.[0];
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
          />
        )}
      </div>
    );
}
