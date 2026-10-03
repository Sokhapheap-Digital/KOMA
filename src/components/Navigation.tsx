import React from 'react';
import { Home, Bell, Heart, Lightbulb } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../data/translations';
import { KidAvatarFace } from './KidMascot';

export type TabType = 'home' | 'kid' | 'calendar' | 'tips';

interface NavigationProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  language: Language;
  dueNotificationCount?: number;
  onOpenQuickActions: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  onTabChange,
  language,
  dueNotificationCount = 0,
  onOpenQuickActions,
}) => {
  const t = translations[language];
  const isKh = language === 'kh';

  return (
    <nav className="fixed bottom-0 left-0 right-0 max-w-md sm:max-w-lg md:max-w-xl mx-auto bg-[#FAF7EE] border-t-2 border-black z-30 px-3 py-1.5 shadow-lg select-none">
      <div className="flex justify-between items-center">
        {/* 1. Home */}
        <button
          id="nav-btn-home"
          type="button"
          onClick={() => onTabChange('home')}
          className={`flex-1 flex flex-col items-center justify-center py-1 transition-all ${
            activeTab === 'home' ? 'text-black font-extrabold' : 'text-stone-400 hover:text-black font-medium'
          }`}
        >
          <Home className={`w-5 h-5 ${activeTab === 'home' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] mt-0.5 tracking-tight">
            {t.tabHome || 'Home'}
          </span>
        </button>

        {/* 2. Reminders */}
        <button
          id="nav-btn-calendar"
          type="button"
          onClick={() => onTabChange('calendar')}
          className={`flex-1 flex flex-col items-center justify-center py-1 transition-all relative ${
            activeTab === 'calendar' ? 'text-black font-extrabold' : 'text-stone-400 hover:text-black font-medium'
          }`}
        >
          <div className="relative">
            <Bell className={`w-5 h-5 ${activeTab === 'calendar' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
            {dueNotificationCount > 0 && (
              <span className="absolute -top-1 -right-1.5 bg-[#EE6748] text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-black shadow-xs">
                {dueNotificationCount}
              </span>
            )}
          </div>
          <span className="text-[10px] mt-0.5 tracking-tight">
            {isKh ? 'ការរំលឹក' : 'Reminders'}
          </span>
        </button>

        {/* 3. Center Highlighted Button: Opens Quick Actions Modal (matching Image 4) */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <button
            id="nav-btn-quick-actions"
            type="button"
            onClick={onOpenQuickActions}
            className="w-12 h-12 -mt-6 rounded-full bg-[#FABE2C] border-2 border-black flex items-center justify-center shadow-sm hover:scale-105 active:scale-95 transition-transform"
            title={isKh ? 'សកម្មភាពរហ័ស' : 'Quick Actions'}
            aria-label="Quick Actions"
          >
            <KidAvatarFace variant="baby" className="w-9 h-9" bg="transparent" />
          </button>
        </div>

        {/* 4. Health */}
        <button
          id="nav-btn-kid"
          type="button"
          onClick={() => onTabChange('kid')}
          className={`flex-1 flex flex-col items-center justify-center py-1 transition-all ${
            activeTab === 'kid' ? 'text-black font-extrabold' : 'text-stone-400 hover:text-black font-medium'
          }`}
        >
          <Heart className={`w-5 h-5 ${activeTab === 'kid' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] mt-0.5 tracking-tight">
            {isKh ? 'សុខភាព' : 'Health'}
          </span>
        </button>

        {/* 5. Tip */}
        <button
          id="nav-btn-tips"
          type="button"
          onClick={() => onTabChange('tips')}
          className={`flex-1 flex flex-col items-center justify-center py-1 transition-all ${
            activeTab === 'tips' ? 'text-black font-extrabold' : 'text-stone-400 hover:text-black font-medium'
          }`}
        >
          <Lightbulb className={`w-5 h-5 ${activeTab === 'tips' ? 'stroke-[2.5]' : 'stroke-[1.8]'}`} />
          <span className="text-[10px] mt-0.5 tracking-tight">
            {isKh ? 'គន្លឹះ' : 'Tip'}
          </span>
        </button>
      </div>
    </nav>
  );
};
