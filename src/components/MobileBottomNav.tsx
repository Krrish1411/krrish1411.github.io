import React from 'react';
import { BookOpen, Heart, Layers, TrendingUp, Send } from 'lucide-react';

interface MobileBottomNavProps {
  activeSection: string;
  onSelectSection: (section: string) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeSection,
  onSelectSection,
}) => {
  const navItems = [
    { id: 'story', label: 'Story', icon: BookOpen },
    { id: 'ngo', label: 'Sanskriti', icon: Heart, badge: 'NGO' },
    { id: 'apps', label: 'Apps', icon: Layers },
    { id: 'macro', label: 'Macro', icon: TrendingUp },
    { id: 'contact', label: 'Connect', icon: Send },
  ];

  return (
    <nav className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-[#090d0b]/95 backdrop-blur-xl border-t border-slate-200 dark:border-white/10 px-2 py-1.5 shadow-2xl safe-bottom">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;

          return (
            <button
              key={item.id}
              onClick={() => {
                onSelectSection(item.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`relative flex flex-col items-center justify-center py-1.5 px-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'text-emerald-700 dark:text-emerald-400 font-extrabold scale-105'
                  : 'text-slate-600 dark:text-slate-400 font-medium hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {isActive && (
                <span className="absolute -top-1 w-6 h-1 rounded-full bg-emerald-600 dark:bg-emerald-400 animate-pulse" />
              )}
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform ${
                    isActive
                      ? item.id === 'ngo'
                        ? 'text-rose-600 fill-rose-500/20'
                        : 'text-emerald-600 dark:text-emerald-400'
                      : ''
                  }`}
                />
                {item.badge && !isActive && (
                  <span className="absolute -top-1 -right-2 text-[8px] font-extrabold bg-rose-600 text-white rounded-full px-1 py-0.2">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] mt-0.5 tracking-tight">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
