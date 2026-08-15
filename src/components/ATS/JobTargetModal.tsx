import React, { useState } from 'react';
import { JobTarget } from '../../types/resume';
import { sampleJobDescriptions } from '../../data/demoData';
import { X, Target, Sparkles, Check } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  jobTarget: JobTarget;
  onSaveJobTarget: (target: JobTarget) => void;
}

export const JobTargetModal: React.FC<Props> = ({ isOpen, onClose, jobTarget, onSaveJobTarget }) => {
  const [jobTitle, setJobTitle] = useState(jobTarget.jobTitle);
  const [company, setCompany] = useState(jobTarget.company);
  const [fullDescription, setFullDescription] = useState(jobTarget.fullDescription);

  if (!isOpen) return null;

  const handleSelectSample = (sample: typeof sampleJobDescriptions[0]) => {
    setJobTitle(sample.title);
    setCompany(sample.company);
    setFullDescription(sample.description);
  };

  const handleSave = () => {
    // Extract keywords
    const words = fullDescription.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
    const counts: Record<string, number> = {};
    words.forEach((w) => (counts[w] = (counts[w] || 0) + 1));
    const sorted = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
    const extractedKeywords = sorted.slice(0, 10);

    onSaveJobTarget({
      ...jobTarget,
      jobTitle: jobTitle || 'Target Role',
      company: company || 'Target Company',
      fullDescription,
      importantKeywords: extractedKeywords,
      requiredSkills: extractedKeywords.slice(0, 6),
      missingKeywords: ['System Architecture', 'CI/CD Pipelines', 'REST APIs'].filter(
        (k) => !fullDescription.toLowerCase().includes(k.toLowerCase())
      ),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-indigo-600/20 text-indigo-400">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">Target Job & ATS Tailoring</h3>
              <p className="text-xs text-slate-400">Match your resume against a specific role or job posting</p>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs">
          {/* Preset Buttons */}
          <div>
            <label className="text-slate-300 font-semibold block mb-1.5">Load Sample Job Description:</label>
            <div className="flex flex-wrap gap-2">
              {sampleJobDescriptions.map((sample, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleSelectSample(sample)}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg border border-slate-700 transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>{sample.title}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-slate-300 font-medium block mb-1">Target Job Title</label>
              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g. Senior Full-Stack Engineer"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
            <div>
              <label className="text-slate-300 font-medium block mb-1">Target Company (Optional)</label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Google / Stripe / Startup"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="text-slate-300 font-medium block mb-1">Paste Job Description (Paste requirements & qualifications)</label>
            <textarea
              rows={8}
              value={fullDescription}
              onChange={(e) => setFullDescription(e.target.value)}
              placeholder="Paste the full job post description here..."
              className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 font-mono text-[11.5px]"
            />
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition flex items-center gap-1.5 shadow-md shadow-indigo-600/30"
          >
            <Check className="w-4 h-4" />
            <span>Update Target & Analyze ATS</span>
          </button>
        </div>
      </div>
    </div>
  );
};
