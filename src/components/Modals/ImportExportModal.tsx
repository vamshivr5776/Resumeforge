import React, { useState } from 'react';
import { ResumeProfile } from '../../types/resume';
import { alexMorganResume, sophiaChenResume } from '../../data/demoData';
import { X, Upload, Download, Copy, Check, FileJson, FileText, Sparkles } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  resume: ResumeProfile;
  onImportResume: (profile: ResumeProfile) => void;
}

export const ImportExportModal: React.FC<Props> = ({
  isOpen,
  onClose,
  resume,
  onImportResume,
}) => {
  const [jsonInput, setJsonInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'export' | 'import' | 'presets'>('export');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const currentJson = JSON.stringify(resume, null, 2);

  const handleCopyJson = () => {
    navigator.clipboard.writeText(currentJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadJson = () => {
    const blob = new Blob([currentJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resume.personalInfo.fullName.replace(/\s+/g, '_') || 'Resume'}_data.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (!parsed.personalInfo) {
        throw new Error('Invalid resume JSON format.');
      }
      onImportResume(parsed);
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to parse JSON.');
    }
  };

  const handleLoadPreset = (preset: ResumeProfile) => {
    onImportResume(preset);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm no-print">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400">
              <FileJson className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Import & Export Resume</h3>
              <p className="text-xs text-slate-400">Backup, transfer, or load pre-built executive & engineering profiles</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-slate-800 bg-slate-950/50 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('export')}
            className={`flex-1 py-3 border-b-2 transition ${
              activeTab === 'export'
                ? 'border-indigo-500 text-indigo-400 bg-indigo-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Export JSON / Backup
          </button>
          <button
            onClick={() => setActiveTab('import')}
            className={`flex-1 py-3 border-b-2 transition ${
              activeTab === 'import'
                ? 'border-indigo-500 text-indigo-400 bg-indigo-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Import JSON Data
          </button>
          <button
            onClick={() => setActiveTab('presets')}
            className={`flex-1 py-3 border-b-2 transition ${
              activeTab === 'presets'
                ? 'border-indigo-500 text-indigo-400 bg-indigo-500/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Load Presets
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs">
          {activeTab === 'export' && (
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-300 font-medium">Resume JSON Representation:</span>
                <div className="flex gap-2">
                  <button
                    onClick={handleCopyJson}
                    className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy JSON'}</span>
                  </button>
                  <button
                    onClick={handleDownloadJson}
                    className="flex items-center gap-1 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-1.5 rounded-lg transition cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download .JSON</span>
                  </button>
                </div>
              </div>
              <textarea
                readOnly
                rows={12}
                value={currentJson}
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-300 font-mono text-[11px] leading-relaxed focus:outline-none"
              />
            </div>
          )}

          {activeTab === 'import' && (
            <div className="space-y-3">
              <label className="text-slate-300 font-medium block">
                Paste valid ResumeForge JSON content below:
              </label>
              <textarea
                rows={10}
                value={jsonInput}
                onChange={(e) => {
                  setJsonInput(e.target.value);
                  setErrorMsg('');
                }}
                placeholder="Paste JSON here..."
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-200 font-mono text-[11px] leading-relaxed focus:outline-none focus:border-indigo-500"
              />

              {errorMsg && (
                <div className="text-rose-400 text-xs bg-rose-950/40 p-2.5 rounded-lg border border-rose-900/50">
                  {errorMsg}
                </div>
              )}

              <button
                onClick={handleImportJson}
                disabled={!jsonInput.trim()}
                className="w-full py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-40"
              >
                <Upload className="w-4 h-4" />
                <span>Parse & Load Resume</span>
              </button>
            </div>
          )}

          {activeTab === 'presets' && (
            <div className="space-y-3">
              <p className="text-slate-400">
                Instantly switch to high-performing profile templates with pre-filled ATS bullet points:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 flex flex-col justify-between">
                  <div>
                    <div className="font-bold text-white text-sm flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-indigo-400" /> Alex Morgan
                    </div>
                    <p className="text-indigo-300 text-[11px] font-medium">Software Engineer (Full-Stack / Distributed)</p>
                    <p className="text-slate-400 text-[11.5px] mt-1">
                      Includes 2 work experiences, 2 technical projects (Maze Robot, CodeCollab), AWS cert, and 89% ATS score.
                    </p>
                  </div>
                  <button
                    onClick={() => handleLoadPreset(alexMorganResume)}
                    className="w-full mt-2 py-1.5 bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white rounded-lg transition font-semibold cursor-pointer"
                  >
                    Load Alex Morgan
                  </button>
                </div>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 flex flex-col justify-between">
                  <div>
                    <div className="font-bold text-white text-sm flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-purple-400" /> Sophia Chen
                    </div>
                    <p className="text-purple-300 text-[11px] font-medium">Principal Product Manager (Enterprise SaaS)</p>
                    <p className="text-slate-400 text-[11.5px] mt-1">
                      Includes $14M ARR scaling metrics, executive layout, Pragmatic certified, and 94% ATS match.
                    </p>
                  </div>
                  <button
                    onClick={() => handleLoadPreset(sophiaChenResume)}
                    className="w-full mt-2 py-1.5 bg-purple-600/30 hover:bg-purple-600 text-purple-200 hover:text-white rounded-lg transition font-semibold cursor-pointer"
                  >
                    Load Sophia Chen
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
