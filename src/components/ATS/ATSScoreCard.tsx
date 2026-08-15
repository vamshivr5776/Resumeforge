import React from 'react';
import { ResumeProfile } from '../../types/resume';
import { ShieldCheck, Target, AlertTriangle, CheckCircle2, ArrowRight, Zap, RefreshCw } from 'lucide-react';
import { calculateATSHealth } from '../../services/aiService';

interface Props {
  resume: ResumeProfile;
  onOpenJobTargetModal: () => void;
  onOpenCopilot: () => void;
}

export const ATSScoreCard: React.FC<Props> = ({ resume, onOpenJobTargetModal, onOpenCopilot }) => {
  const health = calculateATSHealth(resume);
  const { jobTarget } = resume;

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-400 border-emerald-500/30 bg-emerald-500/10';
    if (score >= 70) return 'text-amber-400 border-amber-500/30 bg-amber-500/10';
    return 'text-rose-400 border-rose-500/30 bg-rose-500/10';
  };

  const getScoreBadge = (score: number) => {
    if (score >= 85) return { label: 'Top Tier (Interview Ready)', color: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' };
    if (score >= 70) return { label: 'Good (Minor Gaps)', color: 'bg-amber-500/20 text-amber-300 border-amber-500/30' };
    return { label: 'Needs Improvement', color: 'bg-rose-500/20 text-rose-300 border-rose-500/30' };
  };

  const badge = getScoreBadge(health.overallScore);

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-5">
      {/* Top Header */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              ATS Match & Resume Intelligence
              <span className={`text-xs px-2 py-0.5 rounded-full border ${badge.color} font-medium`}>
                {badge.label}
              </span>
            </h3>
            <p className="text-xs text-slate-400">
              Benchmarked against: <span className="text-indigo-300 font-semibold">{jobTarget.jobTitle || 'Target Role'}</span>
            </p>
          </div>
        </div>

        <button
          onClick={onOpenJobTargetModal}
          className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-700 transition cursor-pointer"
        >
          <Target className="w-3.5 h-3.5 text-indigo-400" />
          <span>Change Job Target</span>
        </button>
      </div>

      {/* Score Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 text-center">
          <div className="text-xs text-slate-400 mb-1">Overall Match</div>
          <div className="text-2xl font-black text-indigo-400">{health.overallScore}%</div>
        </div>
        <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 text-center">
          <div className="text-xs text-slate-400 mb-1">Keywords</div>
          <div className="text-2xl font-black text-emerald-400">{health.contentScore}%</div>
        </div>
        <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 text-center">
          <div className="text-xs text-slate-400 mb-1">Quantification</div>
          <div className="text-2xl font-black text-purple-400">{health.clarityScore}%</div>
        </div>
        <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 text-center">
          <div className="text-xs text-slate-400 mb-1">Structure</div>
          <div className="text-2xl font-black text-amber-400">{health.atsCompatibilityScore}%</div>
        </div>
        <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-800/80 text-center col-span-2 sm:col-span-1">
          <div className="text-xs text-slate-400 mb-1">Relevance</div>
          <div className="text-2xl font-black text-teal-400">{health.relevanceScore}%</div>
        </div>
      </div>

      {/* Target Keywords / Gaps */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        {/* Detected Strong Keywords */}
        <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-800 space-y-2">
          <div className="font-semibold text-emerald-300 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" /> Detected ATS Keywords ({resume.skills.length})
          </div>
          <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto pr-1">
            {resume.skills.slice(0, 10).map((s) => (
              <span key={s.id} className="bg-emerald-950/50 text-emerald-300 border border-emerald-800/40 px-2 py-0.5 rounded text-[11px]">
                ✓ {s.name}
              </span>
            ))}
          </div>
        </div>

        {/* Missing / High Impact Keywords */}
        <div className="bg-slate-950/40 p-3.5 rounded-lg border border-slate-800 space-y-2">
          <div className="font-semibold text-amber-300 flex items-center gap-1.5">
            <AlertTriangle className="w-4 h-4" /> Recommended Keywords to Add
          </div>
          <div className="flex flex-wrap gap-1.5">
            {jobTarget.missingKeywords.length > 0 ? (
              jobTarget.missingKeywords.map((kw, i) => (
                <span key={i} className="bg-amber-950/50 text-amber-300 border border-amber-800/40 px-2 py-0.5 rounded text-[11px]">
                  + {kw}
                </span>
              ))
            ) : (
              <span className="text-slate-500 italic">No missing critical keywords detected!</span>
            )}
          </div>
        </div>
      </div>

      {/* Recommendations & Quick Action */}
      {health.highImpactRecommendations.length > 0 && (
        <div className="bg-indigo-950/30 border border-indigo-800/40 rounded-lg p-3.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="text-xs font-semibold text-indigo-300 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-300" /> High-Impact Action:
            </div>
            <p className="text-xs text-slate-300">{health.highImpactRecommendations[0]}</p>
          </div>
          <button
            onClick={onOpenCopilot}
            className="flex items-center gap-1 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 rounded-lg transition shrink-0 cursor-pointer"
          >
            <span>Fix with AI</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      )}
    </div>
  );
};
