import React, { useState } from 'react';
import { SkillCategory, SkillItem } from '../../types/resume';
import { Wrench, Plus, X, Sparkles } from 'lucide-react';

interface Props {
  skills: SkillItem[];
  onChange: (skills: SkillItem[]) => void;
}

const CATEGORIES: { id: SkillCategory; label: string }[] = [
  { id: 'PROGRAMMING', label: 'Languages' },
  { id: 'FRAMEWORKS', label: 'Frameworks' },
  { id: 'TOOLS', label: 'Cloud & Tools' },
  { id: 'HARDWARE', label: 'Hardware/Embedded' },
  { id: 'SOFT_SKILLS', label: 'Soft Skills' },
  { id: 'OTHER', label: 'Other' },
];

export const SkillsForm: React.FC<Props> = ({ skills, onChange }) => {
  const [newSkillName, setNewSkillName] = useState('');
  const [selectedCat, setSelectedCat] = useState<SkillCategory>('PROGRAMMING');

  const handleAdd = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!newSkillName.trim()) return;

    // Split by comma in case user pastes multiple skills
    const names = newSkillName.split(/[,;\n]/).map((s) => s.trim()).filter(Boolean);
    const newItems: SkillItem[] = names.map((name) => ({
      id: `sk-${Date.now()}-${Math.random()}`,
      name,
      category: selectedCat,
    }));

    onChange([...skills, ...newItems]);
    setNewSkillName('');
  };

  const handleRemove = (id: string) => {
    onChange(skills.filter((s) => s.id !== id));
  };

  const handleAddQuickStack = (stack: string[], cat: SkillCategory) => {
    const existingNames = new Set(skills.map((s) => s.name.toLowerCase()));
    const toAdd = stack
      .filter((item) => !existingNames.has(item.toLowerCase()))
      .map((name) => ({
        id: `sk-${Date.now()}-${Math.random()}`,
        name,
        category: cat,
      }));
    onChange([...skills, ...toAdd]);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Wrench className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-sm text-white">Technical & Core Skills ({skills.length})</h3>
        </div>
      </div>

      {/* Add New Skill Input */}
      <form onSubmit={handleAdd} className="flex flex-wrap gap-2">
        <select
          value={selectedCat}
          onChange={(e) => setSelectedCat(e.target.value as SkillCategory)}
          className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500 cursor-pointer"
        >
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>

        <input
          type="text"
          value={newSkillName}
          onChange={(e) => setNewSkillName(e.target.value)}
          placeholder="Skill name or comma separated list (e.g. TypeScript, React, Docker)"
          className="flex-1 min-w-[200px] bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
        />

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-lg transition flex items-center gap-1.5 cursor-pointer shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add</span>
        </button>
      </form>

      {/* Quick Stacks */}
      <div className="flex flex-wrap items-center gap-1.5 text-xs pt-1">
        <span className="text-slate-400 text-[11px] mr-1 flex items-center gap-1">
          <Sparkles className="w-3 h-3 text-amber-400" /> Quick Add Stacks:
        </span>
        <button
          type="button"
          onClick={() => handleAddQuickStack(['TypeScript', 'React', 'Node.js', 'Next.js', 'Tailwind CSS'], 'FRAMEWORKS')}
          className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] px-2.5 py-1 rounded border border-slate-700 transition cursor-pointer"
        >
          + Modern Full-Stack
        </button>
        <button
          type="button"
          onClick={() => handleAddQuickStack(['Docker', 'Kubernetes', 'AWS', 'GitHub Actions', 'Terraform'], 'TOOLS')}
          className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] px-2.5 py-1 rounded border border-slate-700 transition cursor-pointer"
        >
          + Cloud & DevOps
        </button>
        <button
          type="button"
          onClick={() => handleAddQuickStack(['Python', 'PyTorch', 'FastAPI', 'Vector Databases', 'LangChain'], 'FRAMEWORKS')}
          className="bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] px-2.5 py-1 rounded border border-slate-700 transition cursor-pointer"
        >
          + AI & Data Stack
        </button>
      </div>

      {/* Categorized Skills View */}
      <div className="space-y-3 pt-2">
        {CATEGORIES.map((cat) => {
          const catSkills = skills.filter((s) => s.category === cat.id);
          if (catSkills.length === 0) return null;

          return (
            <div key={cat.id} className="space-y-1.5">
              <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                {cat.label} ({catSkills.length})
              </div>
              <div className="flex flex-wrap gap-1.5">
                {catSkills.map((skill) => (
                  <span
                    key={skill.id}
                    className="inline-flex items-center gap-1.5 bg-slate-950 border border-slate-800 text-slate-200 text-xs px-2.5 py-1 rounded-lg"
                  >
                    <span>{skill.name}</span>
                    <button
                      onClick={() => handleRemove(skill.id)}
                      className="text-slate-500 hover:text-rose-400 transition"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
