import React from 'react';
import { SectionType } from '../../types/resume';
import { LayoutList, ArrowUp, ArrowDown, Eye, EyeOff } from 'lucide-react';

interface Props {
  sectionOrder: SectionType[];
  sectionVisibility: Record<SectionType, boolean>;
  onUpdateOrder: (newOrder: SectionType[]) => void;
  onToggleVisibility: (section: SectionType) => void;
}

const SECTION_LABELS: Record<SectionType, string> = {
  SUMMARY: 'Professional Summary',
  EXPERIENCE: 'Work Experience',
  PROJECTS: 'Projects & Portfolio',
  SKILLS: 'Technical & Core Skills',
  EDUCATION: 'Education & Academics',
  CERTIFICATIONS: 'Certifications & Licenses',
  ACHIEVEMENTS: 'Achievements & Honors',
};

export const SectionOrganizer: React.FC<Props> = ({
  sectionOrder,
  sectionVisibility,
  onUpdateOrder,
  onToggleVisibility,
}) => {
  const moveUp = (index: number) => {
    if (index === 0) return;
    const newOrder = [...sectionOrder];
    const temp = newOrder[index - 1];
    newOrder[index - 1] = newOrder[index];
    newOrder[index] = temp;
    onUpdateOrder(newOrder);
  };

  const moveDown = (index: number) => {
    if (index === sectionOrder.length - 1) return;
    const newOrder = [...sectionOrder];
    const temp = newOrder[index + 1];
    newOrder[index + 1] = newOrder[index];
    newOrder[index] = temp;
    onUpdateOrder(newOrder);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <LayoutList className="w-5 h-5 text-indigo-400" />
        <div>
          <h3 className="font-bold text-sm text-white">Section Ordering & Visibility</h3>
          <p className="text-xs text-slate-400">Reorder sections or toggle visibility for tailored single-page fits</p>
        </div>
      </div>

      <div className="space-y-2">
        {sectionOrder.map((section, idx) => {
          const isVisible = sectionVisibility[section] !== false;

          return (
            <div
              key={section}
              className={`flex items-center justify-between p-3 rounded-lg border transition ${
                isVisible
                  ? 'bg-slate-950/80 border-slate-800 text-slate-200'
                  : 'bg-slate-950/30 border-slate-900 text-slate-500 opacity-60'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-bold text-slate-500 w-5">#{idx + 1}</span>
                <span className="text-xs font-medium">{SECTION_LABELS[section]}</span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onToggleVisibility(section)}
                  className={`p-1.5 rounded hover:bg-slate-800 transition ${
                    isVisible ? 'text-indigo-400' : 'text-slate-600'
                  }`}
                  title={isVisible ? 'Hide Section' : 'Show Section'}
                >
                  {isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveUp(idx)}
                  className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition disabled:opacity-30"
                  title="Move Up"
                >
                  <ArrowUp className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  disabled={idx === sectionOrder.length - 1}
                  onClick={() => moveDown(idx)}
                  className="p-1.5 rounded hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition disabled:opacity-30"
                  title="Move Down"
                >
                  <ArrowDown className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
