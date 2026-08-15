import React from 'react';
import { ExperienceItem } from '../../types/resume';
import { Briefcase, Plus, Trash2, Sparkles, Check } from 'lucide-react';

interface Props {
  experiences: ExperienceItem[];
  onChange: (experiences: ExperienceItem[]) => void;
  onOpenCopilot: () => void;
}

export const ExperienceForm: React.FC<Props> = ({ experiences, onChange, onOpenCopilot }) => {
  const handleAddExperience = () => {
    const newExp: ExperienceItem = {
      id: `exp-${Date.now()}`,
      company: '',
      role: '',
      location: '',
      startDate: '',
      endDate: '',
      isCurrent: false,
      bullets: [''],
      tools: [],
    };
    onChange([...experiences, newExp]);
  };

  const handleRemoveExperience = (id: string) => {
    onChange(experiences.filter((e) => e.id !== id));
  };

  const handleUpdateItem = (id: string, updated: Partial<ExperienceItem>) => {
    onChange(
      experiences.map((e) => (e.id === id ? { ...e, ...updated } : e))
    );
  };

  const handleAddBullet = (expId: string) => {
    onChange(
      experiences.map((e) =>
        e.id === expId ? { ...e, bullets: [...e.bullets, ''] } : e
      )
    );
  };

  const handleUpdateBullet = (expId: string, bulletIdx: number, val: string) => {
    onChange(
      experiences.map((e) => {
        if (e.id !== expId) return e;
        const newBullets = [...e.bullets];
        newBullets[bulletIdx] = val;
        return { ...e, bullets: newBullets };
      })
    );
  };

  const handleRemoveBullet = (expId: string, bulletIdx: number) => {
    onChange(
      experiences.map((e) => {
        if (e.id !== expId) return e;
        const newBullets = e.bullets.filter((_, idx) => idx !== bulletIdx);
        return { ...e, bullets: newBullets };
      })
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-sm text-white">Work Experience</h3>
        </div>
        <button
          onClick={handleAddExperience}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Position</span>
        </button>
      </div>

      {experiences.length === 0 ? (
        <div className="text-center py-6 text-slate-500 text-xs italic">
          No experience records added yet. Click "Add Position" to add one.
        </div>
      ) : (
        <div className="space-y-5">
          {experiences.map((exp, idx) => (
            <div key={exp.id} className="bg-slate-950/60 border border-slate-800/90 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-400">Position #{idx + 1}</span>
                <button
                  onClick={() => handleRemoveExperience(exp.id)}
                  className="text-rose-400 hover:text-rose-300 p-1 rounded hover:bg-slate-900 transition"
                  title="Remove Position"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Company / Organization</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => handleUpdateItem(exp.id, { company: e.target.value })}
                    placeholder="e.g. Nexus Cloud Technologies"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Job Title / Role</label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => handleUpdateItem(exp.id, { role: e.target.value })}
                    placeholder="e.g. Software Engineering Intern"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Location</label>
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) => handleUpdateItem(exp.id, { location: e.target.value })}
                    placeholder="e.g. San Francisco, CA (Hybrid)"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-slate-300 font-medium">Timeline (Start – End)</label>
                    <label className="text-[11px] text-slate-400 flex items-center gap-1 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={exp.isCurrent}
                        onChange={(e) => handleUpdateItem(exp.id, { isCurrent: e.target.checked })}
                        className="rounded border-slate-700 bg-slate-900 text-indigo-600 focus:ring-0"
                      />
                      Current
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={exp.startDate}
                      onChange={(e) => handleUpdateItem(exp.id, { startDate: e.target.value })}
                      placeholder="e.g. Jun 2025"
                      className="w-1/2 bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                    <input
                      type="text"
                      disabled={exp.isCurrent}
                      value={exp.isCurrent ? 'Present' : exp.endDate}
                      onChange={(e) => handleUpdateItem(exp.id, { endDate: e.target.value })}
                      placeholder="e.g. Aug 2025"
                      className="w-1/2 bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 disabled:opacity-50"
                    />
                  </div>
                </div>
              </div>

              {/* Bullets */}
              <div className="space-y-2 pt-1 text-xs">
                <div className="flex justify-between items-center">
                  <label className="text-slate-300 font-medium">Bullet Points (STAR / Google XYZ Impact)</label>
                  <button
                    onClick={onOpenCopilot}
                    className="text-[11px] text-indigo-400 hover:text-indigo-300 flex items-center gap-1 cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    <span>Enhance Bullets with AI</span>
                  </button>
                </div>

                {exp.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-center gap-2">
                    <span className="text-slate-500 text-xs">•</span>
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) => handleUpdateBullet(exp.id, bIdx, e.target.value)}
                      placeholder="e.g. Architected 4 REST endpoints reducing latency by 28%..."
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-xs"
                    />
                    {exp.bullets.length > 1 && (
                      <button
                        onClick={() => handleRemoveBullet(exp.id, bIdx)}
                        className="text-slate-500 hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}

                <button
                  onClick={() => handleAddBullet(exp.id)}
                  className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 mt-1 cursor-pointer"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add Bullet Point</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
