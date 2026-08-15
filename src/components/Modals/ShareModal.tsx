import React, { useState } from 'react';
import { ResumeProfile } from '../../types/resume';
import { X, Share2, Copy, Check, Printer, Mail, Link2, Download } from 'lucide-react';
import { exportResumeToPDF } from '../../services/pdfService';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  resume: ResumeProfile;
}

export const ShareModal: React.FC<Props> = ({ isOpen, onClose, resume }) => {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

  if (!isOpen) return null;

  const currentUrl = window.location.href;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(currentUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleEmailResume = () => {
    const subject = encodeURIComponent(`Resume - ${resume.personalInfo.fullName} (${resume.targetRole})`);
    const body = encodeURIComponent(
      `Hello,\n\nPlease find attached my professional resume for the ${resume.targetRole} role.\n\nSummary:\n${resume.summary}\n\nBest regards,\n${resume.personalInfo.fullName}\n${resume.personalInfo.email}\n${resume.personalInfo.phone}`
    );
    window.location.href = `mailto:?subject=${subject}&body=${body}`;
  };

  const handleDownload = async () => {
    setDownloading(true);
    try {
      await exportResumeToPDF('resume-export-document', `${resume.personalInfo.fullName.replace(/\s+/g, '_') || 'Resume'}_ResumeForge.pdf`);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm no-print">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md overflow-hidden shadow-2xl flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400">
              <Share2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Share & Export</h3>
              <p className="text-xs text-slate-400">Distribute your resume across recruiters & hiring teams</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 text-xs">
          {/* Quick Actions */}
          <div className="space-y-2.5">
            <button
              onClick={handleDownload}
              disabled={downloading}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 transition cursor-pointer text-slate-200 disabled:opacity-50"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Download className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">{downloading ? 'Exporting PDF...' : 'Download PDF Document'}</div>
                  <div className="text-[11px] text-slate-400">Standard 300DPI pixel-perfect export</div>
                </div>
              </div>
            </button>

            <button
              onClick={() => {
                onClose();
                window.print();
              }}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 transition cursor-pointer text-slate-200"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                  <Printer className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">Print / Save as PDF</div>
                  <div className="text-[11px] text-slate-400">Native browser print dialog with @page rules</div>
                </div>
              </div>
            </button>

            <button
              onClick={handleEmailResume}
              className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800 hover:border-indigo-500/50 transition cursor-pointer text-slate-200"
            >
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <div className="font-semibold text-white">Compose Draft Email</div>
                  <div className="text-[11px] text-slate-400">Open default mail app with pre-filled summary</div>
                </div>
              </div>
            </button>
          </div>

          {/* Share Link */}
          <div className="pt-2">
            <label className="text-slate-300 font-medium block mb-1.5 flex items-center gap-1">
              <Link2 className="w-3.5 h-3.5 text-indigo-400" /> Shareable Editor Link
            </label>
            <div className="flex gap-2">
              <input
                readOnly
                type="text"
                value={currentUrl}
                className="flex-1 bg-slate-950 border border-slate-800 rounded-lg p-2 text-slate-300 font-mono text-[11px] focus:outline-none"
              />
              <button
                onClick={handleCopyLink}
                className="bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-2 rounded-lg font-semibold transition flex items-center gap-1 cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
