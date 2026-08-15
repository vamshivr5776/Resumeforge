import React from 'react';
import { ResumeProfile } from '../../types/resume';
import { ShieldCheck, Sparkles, Smartphone, Monitor, Share2, UserCheck, User, Layers } from 'lucide-react';
import { calculateATSHealth } from '../../services/aiService';

interface Props {
  resume: ResumeProfile;
  activeTab: string;
  onSelectTab: (tab: any) => void;
  onOpenShare: () => void;
  onOpenImportExport: () => void;
  isDeviceFrameMode: boolean;
  onToggleDeviceFrame: () => void;
  currentUser?: any;
  onOpenAuth: () => void;
  onOpenTemplateGallery?: () => void;
}

export const MobileHeader: React.FC<Props> = ({
  resume,
  onSelectTab,
  onOpenShare,
  isDeviceFrameMode,
  onToggleDeviceFrame,
  currentUser,
  onOpenAuth,
  onOpenTemplateGallery,
}) => {
  const health = calculateATSHealth(resume);

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/80 px-3.5 py-2.5 transition-all no-print select-none">
      {/* App Branding & Quick Actions */}
      <div className="flex items-center justify-between gap-2">
        {/* Left: Brand Icon & Profile Title */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-indigo-500 via-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-sm shadow-md shadow-indigo-600/30 shrink-0">
            RF
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <h1 className="font-heading font-extrabold text-sm text-white tracking-tight truncate">
                {resume.personalInfo.fullName || 'ResumeForge'}
              </h1>
              <span className="bg-indigo-500/15 text-indigo-400 border border-indigo-500/30 text-[9px] font-bold px-1.5 py-0.2 rounded-full uppercase tracking-wider shrink-0">
                Mobile
              </span>
            </div>
            <p className="text-[10.5px] text-slate-400 truncate max-w-[170px] sm:max-w-[240px]">
              {resume.targetRole || 'Target: Software Engineer'}
            </p>
          </div>
        </div>

        {/* Right: Quick Action Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Quick ATS Score Pill (Taps to ATS Tab) */}
          <button
            type="button"
            onClick={() => onSelectTab('ats')}
            className="flex items-center gap-1 bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 px-2 py-1.5 rounded-lg text-xs font-semibold transition active:scale-95 cursor-pointer"
            title="ATS Health Score"
          >
            <ShieldCheck
              className={`w-3.5 h-3.5 ${
                health.overallScore >= 85
                  ? 'text-emerald-400'
                  : health.overallScore >= 70
                  ? 'text-amber-400'
                  : 'text-rose-400'
              }`}
            />
            <span className="text-[11px] font-bold text-indigo-300">{health.overallScore}%</span>
          </button>

          {/* AI Copilot Quick Trigger */}
          <button
            type="button"
            onClick={() => onSelectTab('copilot')}
            className="p-1.5 rounded-lg bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-sm shadow-indigo-600/20 active:scale-95 transition cursor-pointer"
            title="AI Career Copilot"
          >
            <Sparkles className="w-4 h-4 text-amber-200 animate-pulse" />
          </button>

          {/* 100+ Template Gallery Quick Trigger */}
          {onOpenTemplateGallery && (
            <button
              type="button"
              onClick={onOpenTemplateGallery}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-indigo-400 hover:text-indigo-300 border border-slate-700 active:scale-95 transition cursor-pointer"
              title="100+ Templates Library"
            >
              <Layers className="w-4 h-4" />
            </button>
          )}

          {/* User / Login Profile Button */}
          <button
            type="button"
            onClick={onOpenAuth}
            className={`p-1.5 rounded-lg border transition active:scale-95 cursor-pointer flex items-center gap-1 text-xs ${
              currentUser
                ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-300'
                : 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300 hover:text-white'
            }`}
            title={currentUser ? `Logged in as ${currentUser.email}` : 'Sign In / Career Account'}
          >
            {currentUser ? (
              <UserCheck className="w-4 h-4 text-emerald-400" />
            ) : (
              <User className="w-4 h-4" />
            )}
          </button>

          {/* Share / Export Modal Trigger */}
          <button
            type="button"
            onClick={onOpenShare}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 active:scale-95 transition cursor-pointer"
            title="Share & Export"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Desktop Frame Toggle (Shown on tablet/desktop screens) */}
          <button
            type="button"
            onClick={onToggleDeviceFrame}
            className="hidden md:flex items-center p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 active:scale-95 transition cursor-pointer"
            title={isDeviceFrameMode ? 'Switch to Full-Width Fluid Mode' : 'Switch to Mobile Frame Mode'}
          >
            {isDeviceFrameMode ? <Monitor className="w-4 h-4 text-indigo-400" /> : <Smartphone className="w-4 h-4 text-emerald-400" />}
          </button>
        </div>
      </div>
    </header>
  );
};

