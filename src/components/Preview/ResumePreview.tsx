import React from 'react';
import { ResumeProfile, ResumeTemplateType } from '../../types/resume';
import { TemplateRenderer } from './TemplateRenderer';
import { Download, Sparkles, Printer, Eye, Layers } from 'lucide-react';
import { exportResumeToPDF } from '../../services/pdfService';

interface Props {
  resume: ResumeProfile;
  onChangeTemplate: (template: ResumeTemplateType) => void;
  onOpenCopilot: () => void;
  onOpenTemplateGallery?: () => void;
}

export const ResumePreview: React.FC<Props> = ({
  resume,
  onChangeTemplate,
  onOpenCopilot,
  onOpenTemplateGallery,
}) => {
  const templates: { id: ResumeTemplateType; label: string; desc: string }[] = [
    { id: 'MODERN', label: 'Modern', desc: 'Sleek indigo accents & balanced margins' },
    { id: 'EXECUTIVE', label: 'Executive', desc: 'Classic serif headers for senior roles' },
    { id: 'TECHNICAL', label: 'Technical', desc: 'Developer & systems monospace styling' },
    { id: 'ACADEMIC', label: 'Academic', desc: 'Research, fellowship & publication focus' },
    { id: 'MINIMAL', label: 'Minimal', desc: 'Single-column pure ATS baseline format' },
    { id: 'SIDEBAR', label: 'Sidebar', desc: 'Two-column structured profile' },
    { id: 'SWISS', label: 'Swiss', desc: 'Precision international grid' },
  ];

  const handleDownloadPDF = () => {
    exportResumeToPDF('resume-document', `${resume.personalInfo.fullName.replace(/\s+/g, '_') || 'Resume'}_ResumeForge.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  const activeLayout = resume.styling?.layout || resume.templateType;

  return (
    <div className="flex flex-col h-full gap-4">
      {/* Top Toolbar */}
      <div className="bg-slate-900 border border-slate-800 p-3.5 rounded-xl flex flex-wrap items-center justify-between gap-3 shadow-md no-print">
        {/* Template Switcher */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          <span className="text-xs font-semibold text-slate-400 mr-1.5 flex items-center gap-1">
            <Eye className="w-3.5 h-3.5 text-indigo-400" /> Template:
          </span>

          {onOpenTemplateGallery && (
            <button
              onClick={onOpenTemplateGallery}
              className="flex items-center gap-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold px-3 py-1.5 rounded-lg shadow-md shadow-indigo-600/30 transition-all shrink-0 cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-amber-300" />
              <span>100+ Catalog</span>
            </button>
          )}

          {templates.map((t) => (
            <button
              key={t.id}
              onClick={() => onChangeTemplate(t.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                activeLayout === t.id
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-300'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCopilot}
            className="flex items-center gap-1.5 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg shadow-md transition-all cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>AI Copilot</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium px-3 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer"
            title="Native Print"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold px-3.5 py-1.5 rounded-lg shadow-md shadow-emerald-600/20 transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* Rendered Document Container */}
      <div className="overflow-y-auto flex-1 p-2 md:p-4 bg-slate-900/50 border border-slate-800/80 rounded-xl print-page-container">
        <TemplateRenderer resume={resume} />
      </div>
    </div>
  );
};
