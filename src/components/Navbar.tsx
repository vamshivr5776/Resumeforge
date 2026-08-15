import React from 'react';
import { ResumeProfile } from '../types/resume';
import { Sparkles, Download, FileJson, Share2, Target, ShieldCheck } from 'lucide-react';
import { exportResumeToPDF } from '../services/pdfService';
import { calculateATSHealth } from '../services/aiService';

interface Props {
  resume: ResumeProfile;
  onOpenCopilot: () => void;
  onOpenImportExport: () => void;
  onOpenShare: () => void;
  onOpenJobTarget: () => void;
  activeView: 'editor' | 'preview';
  onToggleView: (view: 'editor' | 'preview') => void;
}

export const Navbar: React.FC<Props> = ({
  resume,
  onOpenCopilot,
  onOpenImportExport,
  onOpenShare,
  onOpenJobTarget,
  activeView,
  onToggleView,
}) => {
  const health = calculateATSHealth(resume);

  const handleDownloadPDF = () => {
    exportResumeToPDF('resume-document', `${resume.personalInfo.fullName.replace(/\s+/g, '_') || 'Resume'}_ResumeForge.pdf`);
  };

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-40 px-4 lg:px-8 py-3 no-print">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 flex items-center justify-center text-white font-black text-lg shadow-md shadow-indigo-600/30">
            RF
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading font-extrabold text-base text-white tracking-tight">ResumeForge</h1>
              <span className="bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase">
                AI Copilot
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              {resume.title} • {resume.targetRole}
            </p>
          </div>
        </div>

        {/* View Switcher on Mobile/Tablet */}
        <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-semibold lg:hidden">
          <button
            onClick={() => onToggleView('editor')}
            className={`px-3 py-1 rounded-lg transition cursor-pointer ${
              activeView === 'editor' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Editor
          </button>
          <button
            onClick={() => onToggleView('preview')}
            className={`px-3 py-1 rounded-lg transition cursor-pointer ${
              activeView === 'preview' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Preview
          </button>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Quick ATS Score Pill */}
          <button
            onClick={onOpenJobTarget}
            className="flex items-center gap-1.5 bg-slate-950 hover:bg-slate-800 text-slate-200 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer"
            title="ATS Match Score"
          >
            <ShieldCheck className={`w-3.5 h-3.5 ${health.overallScore >= 85 ? 'text-emerald-400' : 'text-amber-400'}`} />
            <span>ATS: <strong className="text-indigo-400">{health.overallScore}%</strong></span>
          </button>

          {/* AI Copilot Button */}
          <button
            onClick={onOpenCopilot}
            className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-bold px-3.5 py-1.5 rounded-lg shadow-md shadow-indigo-600/30 transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span className="hidden sm:inline">AI Copilot</span>
          </button>

          {/* Import / Export */}
          <button
            onClick={onOpenImportExport}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg border border-slate-700 transition cursor-pointer"
            title="Import / Export Data"
          >
            <FileJson className="w-4 h-4" />
          </button>

          {/* Share / Export */}
          <button
            onClick={onOpenShare}
            className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg border border-slate-700 transition cursor-pointer"
            title="Share & Print"
          >
            <Share2 className="w-4 h-4" />
          </button>

          {/* Download PDF Button */}
          <button
            onClick={handleDownloadPDF}
            className="hidden md:flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg shadow-md shadow-emerald-600/20 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
};
