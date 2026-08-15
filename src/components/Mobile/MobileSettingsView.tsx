import React, { useState } from 'react';
import { ResumeProfile, ResumeTemplateType } from '../../types/resume';
import { alexMorganResume, sophiaChenResume } from '../../data/demoData';
import { exportResumeToPDF } from '../../services/pdfService';
import {
  Layers,
  FileJson,
  Download,
  Printer,
  Sparkles,
  Share2,
  Check,
  Database,
  UserCheck,
  User,
  FolderOpen,
  CheckCircle2,
} from 'lucide-react';


interface Props {
  resume: ResumeProfile;
  onChangeTemplate: (template: ResumeTemplateType) => void;
  onImportResume: (profile: ResumeProfile) => void;
  onOpenShare: () => void;
  onOpenImportExport: () => void;
  currentUser?: any;
  onOpenAuth: () => void;
  onOpenTemplateGallery?: () => void;
}

export const MobileSettingsView: React.FC<Props> = ({
  resume,
  onChangeTemplate,
  onImportResume,
  onOpenShare,
  onOpenImportExport,
  currentUser,
  onOpenAuth,
  onOpenTemplateGallery,
}) => {
  const [downloading, setDownloading] = useState(false);

  const templates: {
    id: ResumeTemplateType;
    title: string;
    description: string;
    tag: string;
    color: string;
  }[] = [
    {
      id: 'MODERN',
      title: 'Modern Executive',
      description: 'Polished indigo accent headers, structured sidebar metrics, high ATS pass rate.',
      tag: 'Most Popular',
      color: 'from-indigo-600 to-blue-600',
    },
    {
      id: 'EXECUTIVE',
      title: 'Executive Leadership',
      description: 'Formal serif typography, centered header, tailored for VP, Director & C-Suite.',
      tag: 'Executive',
      color: 'from-slate-700 to-slate-900',
    },
    {
      id: 'TECHNICAL',
      title: 'Technical Systems',
      description: 'Clean monospace accents, dense skill matrix, optimized for FAANG & Startups.',
      tag: 'Engineering',
      color: 'from-teal-600 to-emerald-600',
    },
    {
      id: 'ACADEMIC',
      title: 'Academic & Research',
      description: 'Publication, fellowship, and grant focus with classical divider layouts.',
      tag: 'Scholarly',
      color: 'from-purple-600 to-indigo-700',
    },
    {
      id: 'MINIMAL',
      title: 'Minimalist ATS Pure',
      description: 'Strict single-column text layout designed to pass 100% of legacy ATS parsers.',
      tag: 'Pure ATS',
      color: 'from-gray-600 to-gray-800',
    },
  ];

  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      await exportResumeToPDF(
        'resume-export-document',
        `${resume.personalInfo.fullName.replace(/\s+/g, '_') || 'Resume'}_ResumeForge.pdf`
      );
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="space-y-5 pb-28">
      {/* Cloud Account & Document Hub */}
      <div className="bg-gradient-to-r from-slate-900 to-indigo-950/40 border border-indigo-900/40 rounded-3xl p-4 space-y-3 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-emerald-400" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Career Cloud Account</h3>
          </div>
          {currentUser ? (
            <span className="flex items-center gap-1 text-[10.5px] font-bold text-emerald-400 bg-emerald-950/50 border border-emerald-500/30 px-2 py-0.5 rounded-full">
              <CheckCircle2 className="w-3 h-3" /> Cloud Active
            </span>
          ) : (
            <span className="text-[10.5px] font-bold text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full">
              Sign In Available
            </span>
          )}
        </div>

        <p className="text-xs text-slate-300 leading-relaxed">
          {currentUser
            ? `Signed in as ${currentUser.email}. Your resumes and documents are securely backed up to your encrypted cloud vault.`
            : 'Sign in with your email and password to sync your resumes, cover letters, and document vault with end-to-end cloud protection.'}
        </p>

        <button
          type="button"
          onClick={onOpenAuth}
          className="w-full flex items-center justify-between p-3 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-md shadow-indigo-600/30 transition active:scale-95 cursor-pointer"
        >
          <div className="flex items-center gap-2.5">
            {currentUser ? <UserCheck className="w-4 h-4 text-emerald-300" /> : <User className="w-4 h-4" />}
            <span>{currentUser ? 'Manage Account & Documents' : 'Sign In / Create Account'}</span>
          </div>
          <span className="text-[11px] opacity-80">Open →</span>
        </button>
      </div>

      {/* Visual Template Selector */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3.5 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-400" />
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">Resume Templates</h3>
          </div>
          {onOpenTemplateGallery && (
            <button
              type="button"
              onClick={onOpenTemplateGallery}
              className="text-[11px] font-bold text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 px-2.5 py-1 rounded-xl border border-indigo-500/20 transition cursor-pointer"
            >
              Browse 100+ →
            </button>
          )}
        </div>

        {/* 100+ Catalog Banner */}
        {onOpenTemplateGallery && (
          <div
            onClick={onOpenTemplateGallery}
            className="p-3.5 bg-gradient-to-r from-indigo-900/60 via-purple-900/40 to-slate-900 border border-indigo-500/40 rounded-2xl cursor-pointer hover:border-indigo-400 transition active:scale-95 space-y-2 shadow-inner"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-xs font-black text-white">100+ Template Sections Library</span>
              </div>
              <span className="text-[10px] bg-indigo-500 text-white font-black px-2 py-0.5 rounded-full">
                12 Categories
              </span>
            </div>
            <p className="text-[11.5px] text-slate-300 leading-relaxed">
              Explore specialized templates for Tech & FAANG, Wall Street Finance, C-Suite Executive, Clinical Healthcare, Academic Vitae, and 100% Guaranteed Pure ATS filters.
            </p>
            <div className="flex items-center justify-between text-xs font-bold text-indigo-300 pt-1">
              <span>Open Template Gallery</span>
              <span>→</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 gap-2.5 pt-1">
          {templates.map((t) => {
            const isSelected = (resume.styling?.layout || resume.templateType) === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTemplate(t.id)}
                className={`flex items-start justify-between p-3 rounded-2xl border text-left transition active:scale-95 cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-950/40 border-indigo-500 shadow-md shadow-indigo-600/20'
                    : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-1 pr-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">{t.title}</span>
                    <span className="text-[9.5px] bg-slate-800 text-indigo-300 font-bold px-1.5 py-0.5 rounded-full">
                      {t.tag}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-snug">{t.description}</p>
                </div>

                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-1 border ${
                    isSelected
                      ? 'bg-indigo-600 border-indigo-400 text-white'
                      : 'border-slate-700 text-transparent'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preset Profiles */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3 shadow-md">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Pre-built Profile Presets</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onImportResume(alexMorganResume)}
            className="p-3 bg-slate-950 hover:bg-slate-800/80 rounded-2xl border border-slate-800 text-left transition active:scale-95 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold text-indigo-300">Alex Morgan</div>
              <div className="text-[11px] text-slate-300 font-medium">Software Engineer (Full-Stack)</div>
              <div className="text-[10px] text-slate-500 mt-1">2 Jobs, 2 Projects, AWS Cert, 89% ATS Match</div>
            </div>
            <span className="text-[10.5px] text-indigo-400 font-semibold mt-2.5">Load Preset →</span>
          </button>

          <button
            type="button"
            onClick={() => onImportResume(sophiaChenResume)}
            className="p-3 bg-slate-950 hover:bg-slate-800/80 rounded-2xl border border-slate-800 text-left transition active:scale-95 cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="text-xs font-bold text-purple-300">Sophia Chen</div>
              <div className="text-[11px] text-slate-300 font-medium">Principal Product Manager</div>
              <div className="text-[10px] text-slate-500 mt-1">$14M ARR scale metrics, 94% ATS Match</div>
            </div>
            <span className="text-[10.5px] text-purple-400 font-semibold mt-2.5">Load Preset →</span>
          </button>
        </div>
      </div>

      {/* Export & Distribution Hub */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-4 space-y-3 shadow-md">
        <div className="flex items-center gap-2">
          <Download className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-bold text-white uppercase tracking-wider">Export & Share</h3>
        </div>

        <div className="space-y-2">
          <button
            type="button"
            onClick={handleDownloadPDF}
            disabled={downloading}
            className="w-full flex items-center justify-between p-3 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 hover:bg-emerald-900/40 text-emerald-200 transition active:scale-95 cursor-pointer disabled:opacity-50"
          >
            <div className="flex items-center gap-2.5 text-left">
              <Download className="w-4 h-4 text-emerald-400" />
              <div>
                <div className="text-xs font-bold text-white">{downloading ? 'Generating PDF...' : 'Download 300DPI PDF'}</div>
                <div className="text-[10.5px] text-emerald-300/80">Pixel-perfect ATS export</div>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-400">{downloading ? '...' : 'PDF →'}</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-300 transition active:scale-95 cursor-pointer"
          >
            <div className="flex items-center gap-2.5 text-left">
              <Printer className="w-4 h-4 text-indigo-400" />
              <div>
                <div className="text-xs font-bold text-white">Browser Print / Save</div>
                <div className="text-[10.5px] text-slate-400">Uses native print dialog & page rules</div>
              </div>
            </div>
            <span className="text-xs font-bold text-slate-400">Print →</span>
          </button>

          <button
            type="button"
            onClick={onOpenShare}
            className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-300 transition active:scale-95 cursor-pointer"
          >
            <div className="flex items-center gap-2.5 text-left">
              <Share2 className="w-4 h-4 text-purple-400" />
              <div>
                <div className="text-xs font-bold text-white">Share & Email Link</div>
                <div className="text-[10.5px] text-slate-400">Distribute to hiring managers</div>
              </div>
            </div>
            <span className="text-xs font-bold text-purple-400">Share →</span>
          </button>

          <button
            type="button"
            onClick={onOpenImportExport}
            className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-300 transition active:scale-95 cursor-pointer"
          >
            <div className="flex items-center gap-2.5 text-left">
              <FileJson className="w-4 h-4 text-amber-400" />
              <div>
                <div className="text-xs font-bold text-white">JSON Backup & Import</div>
                <div className="text-[10.5px] text-slate-400">Download raw JSON or import file</div>
              </div>
            </div>
            <span className="text-xs font-bold text-amber-400">JSON →</span>
          </button>
        </div>
      </div>
    </div>
  );
};

