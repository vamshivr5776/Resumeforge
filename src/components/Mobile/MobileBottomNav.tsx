import React from 'react';
import { FileEdit, Eye, ShieldCheck, Sparkles, Sliders, User, UserCheck } from 'lucide-react';

export type MobileTab = 'editor' | 'preview' | 'ats' | 'copilot' | 'settings' | 'account';

interface Props {
  activeTab: MobileTab;
  onSelectTab: (tab: MobileTab) => void;
  atsScore: number;
  currentUser?: any;
}

export const MobileBottomNav: React.FC<Props> = ({
  activeTab,
  onSelectTab,
  atsScore,
  currentUser,
}) => {
  const tabs: { id: MobileTab; label: string; icon: React.ComponentType<{ className?: string }>; badge?: string }[] = [
    { id: 'editor', label: 'Editor', icon: FileEdit },
    { id: 'preview', label: 'Preview', icon: Eye },
    { id: 'ats', label: 'ATS', icon: ShieldCheck, badge: `${atsScore}%` },
    { id: 'copilot', label: 'Copilot', icon: Sparkles },
    { id: 'settings', label: 'Style', icon: Sliders },
    { id: 'account', label: currentUser ? 'Account' : 'Login', icon: currentUser ? UserCheck : User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-slate-900/95 backdrop-blur-xl border-t border-slate-800/80 px-2 py-1.5 transition-all no-print select-none">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex flex-col items-center justify-center flex-1 py-1 px-1 rounded-xl transition-all duration-200 cursor-pointer min-h-[46px] active:scale-90 ${
                isActive ? 'text-indigo-400 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {/* Active Glow Pill */}
              {isActive && (
                <div className="absolute inset-0 bg-indigo-500/10 rounded-xl border border-indigo-500/20 shadow-inner" />
              )}

              {/* Icon with potential badge */}
              <div className="relative">
                <Icon
                  className={`w-5 h-5 transition-transform duration-200 ${
                    isActive ? 'scale-110 text-indigo-400' : 'text-slate-400'
                  } ${tab.id === 'copilot' && isActive ? 'text-purple-400 animate-bounce' : ''}`}
                />
                {tab.badge && (
                  <span className="absolute -top-1.5 -right-3 bg-emerald-500 text-slate-950 font-black text-[9px] px-1 py-0.2 rounded-full leading-none shadow-sm">
                    {tab.badge}
                  </span>
                )}
              </div>

              {/* Label */}
              <span className={`text-[10px] mt-1 tracking-tight ${isActive ? 'text-indigo-300' : 'text-slate-400'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
