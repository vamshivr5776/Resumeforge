import React, { useState } from 'react';
import { ResumeProfile, BulletImprovementResult, SummaryVariant } from '../../types/resume';
import { polishBulletPoint, generateSummaryVariants, calculateATSHealth } from '../../services/aiService';
import { X, Sparkles, Wand2, Check, ArrowRight, Zap, RefreshCw, MessageSquare, Copy, CheckCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  resume: ResumeProfile;
  onUpdateResume: (updated: ResumeProfile) => void;
}

export const CopilotDrawer: React.FC<Props> = ({ isOpen, onClose, resume, onUpdateResume }) => {
  const [activeTab, setActiveTab] = useState<'bullet' | 'summary' | 'health' | 'tailor'>('bullet');
  const [inputBullet, setInputBullet] = useState(
    resume.experiences[0]?.bullets[0] || 'Worked on backend APIs and fixed software bugs for web apps.'
  );
  const [bulletResult, setBulletResult] = useState<BulletImprovementResult | null>(null);
  const [isPolishing, setIsPolishing] = useState(false);

  const [summaryVariants, setSummaryVariants] = useState<SummaryVariant[]>([]);
  const [isGeneratingSummaries, setIsGeneratingSummaries] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const handlePolishBullet = async () => {
    if (!inputBullet.trim()) return;
    setIsPolishing(true);
    try {
      const result = await polishBulletPoint(inputBullet, resume.targetRole);
      setBulletResult(result);
    } finally {
      setIsPolishing(false);
    }
  };

  const handleApplyBullet = () => {
    if (!bulletResult) return;
    // Replace first matching bullet or prepend to experience
    const updatedExperiences = [...resume.experiences];
    let replaced = false;

    for (let i = 0; i < updatedExperiences.length; i++) {
      const exp = { ...updatedExperiences[i] };
      const idx = exp.bullets.findIndex((b) => b === bulletResult.originalText || b === inputBullet);
      if (idx !== -1) {
        exp.bullets = [...exp.bullets];
        exp.bullets[idx] = bulletResult.improvedText;
        updatedExperiences[i] = exp;
        replaced = true;
        break;
      }
    }

    if (!replaced && updatedExperiences.length > 0) {
      const firstExp = { ...updatedExperiences[0] };
      firstExp.bullets = [bulletResult.improvedText, ...firstExp.bullets];
      updatedExperiences[0] = firstExp;
    }

    onUpdateResume({
      ...resume,
      experiences: updatedExperiences,
    });

    confetti({ particleCount: 40, spread: 60, origin: { y: 0.7 } });
  };

  const handleGenerateSummaries = async () => {
    setIsGeneratingSummaries(true);
    try {
      const variants = await generateSummaryVariants(resume);
      setSummaryVariants(variants);
    } finally {
      setIsGeneratingSummaries(false);
    }
  };

  const handleApplySummary = (text: string) => {
    onUpdateResume({
      ...resume,
      summary: text,
    });
    confetti({ particleCount: 50, spread: 70, origin: { y: 0.6 } });
  };

  const health = calculateATSHealth(resume);

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col no-print">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-indigo-600/20 text-indigo-400">
            <Sparkles className="w-5 h-5 text-amber-300" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">AI Career Copilot</h3>
            <p className="text-[11px] text-slate-400">STAR formula & ATS resume intelligence</p>
          </div>
        </div>
        <button onClick={onClose} className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-800 bg-slate-950/40 text-xs">
        <button
          onClick={() => setActiveTab('bullet')}
          className={`flex-1 py-2.5 font-semibold text-center border-b-2 transition ${
            activeTab === 'bullet'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          STAR Bullets
        </button>
        <button
          onClick={() => {
            setActiveTab('summary');
            if (summaryVariants.length === 0) handleGenerateSummaries();
          }}
          className={`flex-1 py-2.5 font-semibold text-center border-b-2 transition ${
            activeTab === 'summary'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Summaries
        </button>
        <button
          onClick={() => setActiveTab('health')}
          className={`flex-1 py-2.5 font-semibold text-center border-b-2 transition ${
            activeTab === 'health'
              ? 'border-indigo-500 text-indigo-400 bg-indigo-500/10'
              : 'border-transparent text-slate-400 hover:text-slate-200'
          }`}
        >
          Audit Health
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 text-xs">
        {/* TAB 1: Bullet Point Enhancer */}
        {activeTab === 'bullet' && (
          <div className="space-y-4">
            <div>
              <label className="text-slate-300 font-semibold block mb-1">
                Enter or Select a Bullet Point to Polish:
              </label>
              <textarea
                rows={3}
                value={inputBullet}
                onChange={(e) => setInputBullet(e.target.value)}
                placeholder="e.g. Worked on the frontend and fixed bugs"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-xs"
              />
            </div>

            <button
              onClick={handlePolishBullet}
              disabled={isPolishing}
              className="w-full py-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold rounded-lg shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isPolishing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-white" />
                  <span>Polishing with AI STAR Formula...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 text-amber-300" />
                  <span>Enhance with Google XYZ Framework</span>
                </>
              )}
            </button>

            {bulletResult && (
              <div className="bg-slate-950 border border-indigo-900/60 rounded-xl p-3.5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-indigo-400 uppercase tracking-wider">
                    High-Impact STAR Revision
                  </span>
                  <span className="bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded text-[10px] font-mono">
                    Verb: {bulletResult.actionVerbUsed || 'Optimized'}
                  </span>
                </div>

                <div className="text-slate-100 bg-slate-900/80 p-2.5 rounded-lg border border-slate-800 font-medium leading-relaxed">
                  "{bulletResult.improvedText}"
                </div>

                <p className="text-slate-400 text-[11.5px] italic">
                  💡 {bulletResult.whyBetter}
                </p>

                <div className="flex gap-2">
                  <button
                    onClick={handleApplyBullet}
                    className="flex-1 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-lg transition flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-emerald-600/20"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Apply to Resume</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Summary Variants */}
        {activeTab === 'summary' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-300 font-semibold">AI Generated Variations:</span>
              <button
                onClick={handleGenerateSummaries}
                disabled={isGeneratingSummaries}
                className="text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isGeneratingSummaries ? 'animate-spin' : ''}`} />
                <span>Regenerate</span>
              </button>
            </div>

            {isGeneratingSummaries ? (
              <div className="p-8 text-center text-slate-400 space-y-2">
                <RefreshCw className="w-6 h-6 animate-spin mx-auto text-indigo-400" />
                <p>Analyzing profile and crafting summaries...</p>
              </div>
            ) : (
              <div className="space-y-3">
                {summaryVariants.map((variant, i) => (
                  <div key={i} className="bg-slate-950 border border-slate-800 rounded-xl p-3 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-indigo-300 text-[11px]">{variant.title}</span>
                      <span className="text-[10px] text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded">{variant.style}</span>
                    </div>
                    <p className="text-slate-300 text-[11.5px] leading-relaxed">{variant.text}</p>
                    <button
                      onClick={() => handleApplySummary(variant.text)}
                      className="w-full py-1.5 bg-indigo-600/30 hover:bg-indigo-600 text-indigo-200 hover:text-white rounded-lg font-medium transition flex items-center justify-center gap-1.5 cursor-pointer text-xs"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Use this Summary</span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 3: Health & Recommendations */}
        {activeTab === 'health' && (
          <div className="space-y-4">
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-center space-y-1">
              <div className="text-slate-400 text-xs">Overall Health Score</div>
              <div className="text-3xl font-black text-indigo-400">{health.overallScore} / 100</div>
              <p className="text-[11px] text-slate-400">
                {health.overallScore >= 85
                  ? 'Excellent structure & keyword density!'
                  : 'Actionable improvements identified'}
              </p>
            </div>

            <div className="space-y-2">
              <div className="font-bold text-emerald-400 text-xs">Strengths Detected:</div>
              <ul className="space-y-1 text-slate-300 text-[11.5px]">
                {health.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-emerald-400">✓</span> {s}
                  </li>
                ))}
              </ul>
            </div>

            {health.highImpactRecommendations.length > 0 && (
              <div className="space-y-2">
                <div className="font-bold text-amber-400 text-xs">Priority Actions:</div>
                <ul className="space-y-1.5 text-slate-300 text-[11.5px]">
                  {health.highImpactRecommendations.map((r, i) => (
                    <li key={i} className="bg-amber-950/40 border border-amber-900/50 p-2 rounded-lg text-amber-200">
                      ⚡ {r}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
