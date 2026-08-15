import React from 'react';
import { AchievementCategory, AchievementItem } from '../../types/resume';
import { Trophy, Plus, Trash2 } from 'lucide-react';

interface Props {
  achievements: AchievementItem[];
  onChange: (achievements: AchievementItem[]) => void;
}

const CATEGORIES: { id: AchievementCategory; label: string }[] = [
  { id: 'AWARDS', label: 'Awards & Honors' },
  { id: 'HACKATHONS', label: 'Hackathons' },
  { id: 'SCHOLARSHIPS', label: 'Scholarships' },
  { id: 'PUBLICATIONS', label: 'Publications' },
  { id: 'LEADERSHIP', label: 'Leadership' },
  { id: 'VOLUNTEER', label: 'Volunteering' },
];

export const AchievementsForm: React.FC<Props> = ({ achievements, onChange }) => {
  const handleAdd = () => {
    const newAch: AchievementItem = {
      id: `ach-${Date.now()}`,
      title: '',
      description: '',
      category: 'AWARDS',
      date: '',
      issuer: '',
    };
    onChange([...achievements, newAch]);
  };

  const handleRemove = (id: string) => {
    onChange(achievements.filter((a) => a.id !== id));
  };

  const handleUpdate = (id: string, updated: Partial<AchievementItem>) => {
    onChange(
      achievements.map((a) => (a.id === id ? { ...a, ...updated } : a))
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-sm text-white">Achievements, Awards & Honors</h3>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Honor</span>
        </button>
      </div>

      {achievements.length === 0 ? (
        <div className="text-center py-6 text-slate-500 text-xs italic">
          No awards or achievements listed.
        </div>
      ) : (
        <div className="space-y-4">
          {achievements.map((ach, idx) => (
            <div key={ach.id} className="bg-slate-950/60 border border-slate-800/90 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-400">Award #{idx + 1}</span>
                <button
                  onClick={() => handleRemove(ach.id)}
                  className="text-rose-400 hover:text-rose-300 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="sm:col-span-2">
                  <label className="text-slate-300 font-medium block mb-1">Title / Honor</label>
                  <input
                    type="text"
                    value={ach.title}
                    onChange={(e) => handleUpdate(ach.id, { title: e.target.value })}
                    placeholder="e.g. 1st Place Winner - CalHacks AI Division"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Category</label>
                  <select
                    value={ach.category}
                    onChange={(e) => handleUpdate(ach.id, { category: e.target.value as AchievementCategory })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Awarding Organization</label>
                  <input
                    type="text"
                    value={ach.issuer}
                    onChange={(e) => handleUpdate(ach.id, { issuer: e.target.value })}
                    placeholder="e.g. Major League Hacking"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Date</label>
                  <input
                    type="text"
                    value={ach.date}
                    onChange={(e) => handleUpdate(ach.id, { date: e.target.value })}
                    placeholder="e.g. Nov 2024"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="text-slate-300 font-medium block mb-1">Description</label>
                <input
                  type="text"
                  value={ach.description}
                  onChange={(e) => handleUpdate(ach.id, { description: e.target.value })}
                  placeholder="e.g. Built an open-source assistive navigation tool for visually impaired users..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
