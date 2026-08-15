import React, { useState } from 'react';
import { ResumeProfile, SkillCategory } from '../../types/resume';
import { calculateATSHealth } from '../../services/aiService';
import {
  ShieldCheck,
  Target,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Plus,
  ArrowRight,
  TrendingUp,
  FileCheck,
  Zap,
} from 'lucide-react';

interface Props {
  resume: ResumeProfile;
  onUpdateResume: React.Dispatch<React.SetStateAction<ResumeProfile>>;
  onOpenCopilot: () => void;
  onOpenJobTargetModal: () => void;
}

export const MobileATSView: React.FC<Props> = ({
  resume,
  onUpdateResume,
  onOpenCopilot,
  onOpenJobTargetModal,
}) => {
  const health = calculateATSHealth(resume);
  const { jobTarget } = resume;
  const [tailoring, setTailoring] = useState(false);
  const [tailorSuccess, setTailorSuccess] = useState(false);

  const handleAddKeywordToSkills = (keyword: string) => {
    const newSkill = {
      id: `skill_${Date.now()}_${Math.random().toString(36).substr(2, 4)}`,
      name: keyword,
      category: 'TOOLS' as SkillCategory,
      isDetectedByAi: true,
    };

    onUpdateResume((prev) => ({
      ...prev,
      skills: [...prev.skills, newSkill],
      jobTarget: {
        ...prev.jobTarget,
        missingKeywords: prev.jobTarget.missingKeywords.filter((k) => k !== keyword),
      },
    }));
  };

  const handleRunAiTailor = async () => {
    setTailoring(true);
    setTailorSuccess(false);
    try {
      const res = await fetch('/api/gemini/tailor-resume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobDescription: jobTarget.fullDescription || jobTarget.jobTitle,
          resume,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        if (data && data.missingKeywords) {
          onUpdateResume((prev) => ({
            ...prev,
            jobTarget: {
              ...prev.jobTarget,
              missingKeywords: data.missingKeywords || prev.jobTarget.missingKeywords,
              recommendations: data.actionableAdvice || prev.jobTarget.recommendations,
            },
          }));
          setTailorSuccess(true);
        }
      }
    } catch (e) {
      console.warn('AI tailoring error:', e);
    } finally {
      setTailoring(false);
    }
  };

  const getTier = (score: number) => {
    if (score >= 85) return { text: 'Interview Ready (Top 5%)', color: 'text-emerald-400', bg: 'bg-emerald-500/15 border-emerald-500/30' };
    if (score >= 70) return { text: 'Competitive Match', color: 'text-amber-400', bg: 'bg-amber-500/15 border-amber-500/30' };
    return { text: 'Needs Improvement', color: 'text-rose-400', bg: 'bg-rose-500/15 border-rose-500/30' };
  };

  const tier = getTier(health.overallScore);

  return (
    <div className="space-y-5 pb-28">
      {/* Top ATS Gauge Card */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-5 shadow-xl relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-md">
            <ShieldCheck className="w-6 h-6" />
          </div>

          <div>
            <div className="text-4xl font-black text-white tracking-tight flex items-center justify-center gap-1">
              <span>{health.overallScore}</span>
              <span className="text-xl text-indigo-400 font-bold">/ 100</span>
            </div>
            <div className={`mt-1.5 inline-block text-xs font-bold px-3 py-1 rounded-full border ${tier.bg} ${tier.color}`}>
              {tier.text}
            </div>
          </div>

          <p className="text-xs text-slate-400 max-w-xs">
            Targeting: <strong className="text-indigo-300">{jobTarget.jobTitle || 'Senior Software Engineer'}</strong> at{' '}
            <strong className="text-slate-200">{jobTarget.company || 'Top Tech Companies'}</strong>
          </p>

          <button
            type="button"
            onClick={onOpenJobTargetModal}
            className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold px-4 py-2 rounded-xl border border-slate-700 transition active:scale-95 cursor-pointer"
          >
            <Target className="w-4 h-4 text-indigo-400" />
            <span>Customize Job Target & JD</span>
          </button>
        </div>
      </div>

      {/* 4-Metric Grid */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-slate-900 border border-slate-800/80 p-3.5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Keywords</span>
            <span className="text-xs font-bold text-emerald-400">{health.contentScore}%</span>
          </div>
          <div className="w-full bg-slate-950 h-2 rounded-full mt-2 overflow-hidden">
            <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${health.contentScore}%` }} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800/80 p-3.5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Metrics & STAR</span>
            <span className="text-xs font-bold text-purple-400">{health.clarityScore}%</span>
          </div>
          <div className="w-full bg-slate-950 h-2 rounded-full mt-2 overflow-hidden">
            <div className="bg-purple-500 h-full rounded-full transition-all" style={{ width: `${health.clarityScore}%` }} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800/80 p-3.5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Format & Structure</span>
            <span className="text-xs font-bold text-amber-400">{health.atsCompatibilityScore}%</span>
          </div>
          <div className="w-full bg-slate-950 h-2 rounded-full mt-2 overflow-hidden">
            <div className="bg-amber-500 h-full rounded-full transition-all" style={{ width: `${health.atsCompatibilityScore}%` }} />
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800/80 p-3.5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400 font-medium">Role Relevance</span>
            <span className="text-xs font-bold text-teal-400">{health.relevanceScore}%</span>
          </div>
          <div className="w-full bg-slate-950 h-2 rounded-full mt-2 overflow-hidden">
            <div className="bg-teal-500 h-full rounded-full transition-all" style={{ width: `${health.relevanceScore}%` }} />
          </div>
        </div>
      </div>

      {/* AI Tailoring Action Card */}
      <div className="bg-indigo-950/40 border border-indigo-800/50 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span className="text-xs font-bold text-white">AI Job Match Tailor</span>
          </div>
          {tailorSuccess && <span className="text-[11px] font-bold text-emerald-400">Analysis Updated!</span>}
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          Scan your resume against your target job description with Gemini AI to identify keyword gaps and missing technical competencies.
        </p>
        <button
          type="button"
          onClick={handleRunAiTailor}
          disabled={tailoring}
          className="w-full py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold rounded-xl shadow-md transition active:scale-95 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-1.5"
        >
          <Zap className="w-3.5 h-3.5 text-amber-300" />
          <span>{tailoring ? 'Analyzing with Gemini...' : 'Run Live AI Tailoring Scan'}</span>
        </button>
      </div>

      {/* Missing Keywords (Tap to Add) */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xs text-amber-300">
            <AlertTriangle className="w-4 h-4 text-amber-400" />
            <span>Recommended Missing Keywords</span>
          </div>
          <span className="text-[11px] text-slate-400">Tap to add</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {jobTarget.missingKeywords.length > 0 ? (
            jobTarget.missingKeywords.map((kw) => (
              <button
                key={kw}
                type="button"
                onClick={() => handleAddKeywordToSkills(kw)}
                className="flex items-center gap-1 bg-amber-950/40 hover:bg-amber-900/60 text-amber-200 border border-amber-800/60 px-3 py-1.5 rounded-xl text-xs font-semibold transition active:scale-95 cursor-pointer"
                title="Add to skills"
              >
                <Plus className="w-3 h-3 text-amber-400" />
                <span>{kw}</span>
              </button>
            ))
          ) : (
            <div className="text-xs text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> All critical keywords are matched in your resume!
            </div>
          )}
        </div>
      </div>

      {/* High Impact ATS Recommendations */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-2 font-bold text-xs text-white">
          <TrendingUp className="w-4 h-4 text-indigo-400" />
          <span>High-Impact Recommendations</span>
        </div>

        <div className="space-y-2 text-xs">
          {health.highImpactRecommendations.map((rec, i) => (
            <div key={i} className="flex items-start gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800/80">
              <span className="w-5 h-5 rounded-full bg-indigo-600/20 text-indigo-400 font-bold flex items-center justify-center shrink-0 text-[10px]">
                {i + 1}
              </span>
              <p className="text-slate-300 leading-relaxed">{rec}</p>
            </div>
          ))}

          {health.strengths.map((str, i) => (
            <div key={i} className="flex items-start gap-2 bg-slate-950/60 p-2.5 rounded-xl border border-emerald-900/30 text-emerald-300 text-[11.5px]">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>{str}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onOpenCopilot}
          className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-indigo-300 font-semibold rounded-xl text-xs transition flex items-center justify-center gap-1.5 cursor-pointer mt-2"
        >
          <span>Ask Copilot to Fix All Gaps</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
