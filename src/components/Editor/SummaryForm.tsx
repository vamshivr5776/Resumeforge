import React from 'react';
import { Sparkles, FileText } from 'lucide-react';

interface Props {
  summary: string;
  onChange: (summary: string) => void;
  onOpenCopilot: () => void;
}

export const SummaryForm: React.FC<Props> = ({ summary, onChange, onOpenCopilot }) => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-3">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-sm text-white">Professional Summary</h3>
        </div>
        <button
          onClick={onOpenCopilot}
          className="flex items-center gap-1.5 text-xs text-indigo-400 hover:text-indigo-300 bg-indigo-950/50 border border-indigo-800/40 px-2.5 py-1 rounded-lg transition cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>AI Generate Variations</span>
        </button>
      </div>

      <p className="text-xs text-slate-400">
        Write 2–4 sentences showcasing your domain expertise, leadership, and primary quantifiable outcomes.
      </p>

      <textarea
        rows={4}
        value={summary}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. Enthusiastic Computer Science senior with hands-on experience building scalable web applications and distributed microservices..."
        className="w-full bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-xs leading-relaxed"
      />
    </div>
  );
};
