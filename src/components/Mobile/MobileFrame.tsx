import React from 'react';
import { Smartphone, Sparkles, Wifi, BatteryMedium, Signal } from 'lucide-react';

interface Props {
  children: React.ReactNode;
  isDeviceFrameMode: boolean;
}

export const MobileFrame: React.FC<Props> = ({ children, isDeviceFrameMode }) => {
  if (!isDeviceFrameMode) {
    return (
      <div className="w-full min-h-screen bg-slate-950 text-slate-100 flex flex-col antialiased">
        <div className="w-full max-w-lg mx-auto flex-1 flex flex-col">{children}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-2 sm:p-6 lg:p-10 antialiased selection:bg-indigo-500 selection:text-white">
      {/* Luxury Phone Shell Wrapper */}
      <div className="w-full max-w-[440px] h-[92vh] max-h-[920px] bg-slate-900 border-[8px] sm:border-[10px] border-slate-800/90 rounded-[44px] shadow-2xl shadow-indigo-950/50 flex flex-col overflow-hidden relative ring-1 ring-slate-700/40">
        {/* Dynamic Island / Notch */}
        <div className="bg-slate-900 px-6 py-2 flex items-center justify-between z-50 text-[11px] font-semibold text-slate-400 select-none border-b border-slate-800/40 shrink-0">
          <span>9:41</span>
          {/* Notch Pill */}
          <div className="w-20 h-4 bg-slate-950 rounded-full flex items-center justify-center gap-1.5 border border-slate-800/80 shadow-inner">
            <div className="w-2 h-2 rounded-full bg-slate-800" />
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-500/40" />
          </div>
          <div className="flex items-center gap-1.5 text-slate-300">
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <BatteryMedium className="w-3.5 h-3.5 text-emerald-400" />
          </div>
        </div>

        {/* Screen Content */}
        <div className="flex-1 flex flex-col overflow-y-auto no-scrollbar relative bg-slate-950">
          {children}
        </div>

        {/* Home Indicator Bar */}
        <div className="h-4 bg-slate-900 flex items-center justify-center z-50 shrink-0 border-t border-slate-800/40">
          <div className="w-32 h-1 bg-slate-700 rounded-full" />
        </div>
      </div>
    </div>
  );
};
