import React, { useState } from 'react';
import { ResumeProfile, ResumeTemplateType } from '../../types/resume';
import { TemplateRenderer } from '../Preview/TemplateRenderer';
import {
  Download,
  Printer,
  Share2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Layers,
  Check,
} from 'lucide-react';
import { exportResumeToPDF } from '../../services/pdfService';

interface Props {
  resume: ResumeProfile;
  onChangeTemplate: (template: ResumeTemplateType) => void;
  onOpenCopilot: () => void;
  onOpenShare: () => void;
  onOpenTemplateGallery?: () => void;
}

export const MobilePreviewView: React.FC<Props> = ({
  resume,
  onChangeTemplate,
  onOpenShare,
  onOpenTemplateGallery,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(100);
  const [downloading, setDownloading] = useState(false);

  const templates: { id: ResumeTemplateType; label: string; desc: string; color: string }[] = [
    { id: 'MODERN', label: 'Modern', desc: 'Indigo accents', color: 'from-indigo-500 to-blue-600' },
    { id: 'EXECUTIVE', label: 'Executive', desc: 'Classic serif', color: 'from-slate-700 to-slate-900' },
    { id: 'TECHNICAL', label: 'Technical', desc: 'Developer monospace', color: 'from-teal-500 to-emerald-600' },
    { id: 'ACADEMIC', label: 'Academic', desc: 'Publication focus', color: 'from-purple-600 to-indigo-700' },
    { id: 'MINIMAL', label: 'Minimal', desc: 'ATS pure text', color: 'from-gray-600 to-gray-800' },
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

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4 pb-28">
      {/* Top Mobile Toolbar: Templates & Quick Scale */}
      <div className="bg-slate-900/90 border border-slate-800 p-3 rounded-2xl space-y-3 shadow-md backdrop-blur-md sticky top-14 z-30">
        {/* Template Carousel & 100+ Catalog Trigger */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-slate-400 font-medium">
            <span className="flex items-center gap-1.5 text-slate-300">
              <Layers className="w-3.5 h-3.5 text-indigo-400" /> Active Template:
              <strong className="text-indigo-300 font-bold ml-1">{resume.styling?.layout || resume.templateType}</strong>
            </span>
            {onOpenTemplateGallery && (
              <button
                type="button"
                onClick={onOpenTemplateGallery}
                className="text-[11px] font-bold text-indigo-400 hover:text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 px-2 py-0.5 rounded-lg border border-indigo-500/20 transition cursor-pointer flex items-center gap-1"
              >
                <span>Browse 100+ Templates</span>
                <span>→</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            {onOpenTemplateGallery && (
              <button
                type="button"
                onClick={onOpenTemplateGallery}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold shrink-0 transition-all active:scale-95 cursor-pointer bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/30 border border-indigo-400/50"
              >
                <Layers className="w-3.5 h-3.5 text-amber-300" />
                <span>100+ Gallery</span>
              </button>
            )}
            {templates.map((t) => {
              const isSelected = (resume.styling?.layout || resume.templateType) === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onChangeTemplate(t.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all active:scale-95 cursor-pointer border ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-400 shadow-md shadow-indigo-600/30'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  <div className={`w-2.5 h-2.5 rounded-full bg-gradient-to-tr ${t.color}`} />
                  <span>{t.label}</span>
                  {isSelected && <Check className="w-3 h-3 text-white" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Controls & Zoom Bar */}
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-800/80">
          {/* Zoom controls */}
          <div className="flex items-center gap-1 bg-slate-950 px-2 py-1 rounded-xl border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setZoomLevel((prev) => Math.max(50, prev - 15))}
              className="p-1 text-slate-400 hover:text-white active:scale-90"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[11px] font-mono text-slate-300 px-1 font-bold">{zoomLevel}%</span>
            <button
              type="button"
              onClick={() => setZoomLevel((prev) => Math.min(150, prev + 15))}
              className="p-1 text-slate-400 hover:text-white active:scale-90"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(100)}
              className="p-1 text-slate-400 hover:text-indigo-400 active:scale-90 ml-1"
              title="Reset Zoom"
            >
              <Maximize2 className="w-3 h-3" />
            </button>
          </div>

          {/* Quick Action Icons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handlePrint}
              className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1.5 rounded-xl border border-slate-700 text-xs font-semibold transition active:scale-95 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              type="button"
              onClick={onOpenShare}
              className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-200 px-2.5 py-1.5 rounded-xl border border-slate-700 text-xs font-semibold transition active:scale-95 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Share</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPDF}
              disabled={downloading}
              className="flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-md shadow-emerald-600/30 transition active:scale-95 cursor-pointer disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{downloading ? 'Exporting...' : 'PDF'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Rendered Document Sheet Container */}
      <div className="bg-slate-900/60 border border-slate-800/80 rounded-2xl p-2 sm:p-4 overflow-x-auto shadow-inner flex justify-center print-page-container">
        <div
          style={{
            transform: `scale(${zoomLevel / 100})`,
            transformOrigin: 'top center',
            transition: 'transform 0.15s ease-out',
          }}
          className="w-full max-w-[820px] transition-transform"
        >
          <TemplateRenderer resume={resume} />
        </div>
      </div>
    </div>
  );
};
