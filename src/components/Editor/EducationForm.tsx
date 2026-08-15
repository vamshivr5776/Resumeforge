import React from 'react';
import { EducationItem } from '../../types/resume';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';

interface Props {
  education: EducationItem[];
  onChange: (education: EducationItem[]) => void;
}

export const EducationForm: React.FC<Props> = ({ education, onChange }) => {
  const handleAdd = () => {
    const newEdu: EducationItem = {
      id: `edu-${Date.now()}`,
      institution: '',
      degree: '',
      fieldOfStudy: '',
      startDate: '',
      endDate: '',
      gpa: '',
      coursework: '',
      achievements: '',
    };
    onChange([...education, newEdu]);
  };

  const handleRemove = (id: string) => {
    onChange(education.filter((e) => e.id !== id));
  };

  const handleUpdate = (id: string, updated: Partial<EducationItem>) => {
    onChange(
      education.map((e) => (e.id === id ? { ...e, ...updated } : e))
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-sm text-white">Education & Academics</h3>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Degree</span>
        </button>
      </div>

      {education.length === 0 ? (
        <div className="text-center py-6 text-slate-500 text-xs italic">
          No education items added.
        </div>
      ) : (
        <div className="space-y-4">
          {education.map((edu, idx) => (
            <div key={edu.id} className="bg-slate-950/60 border border-slate-800/90 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-400">Degree #{idx + 1}</span>
                <button
                  onClick={() => handleRemove(edu.id)}
                  className="text-rose-400 hover:text-rose-300 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Institution / University</label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => handleUpdate(edu.id, { institution: e.target.value })}
                    placeholder="e.g. UC Berkeley"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Degree & Major</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => handleUpdate(edu.id, { degree: e.target.value })}
                    placeholder="e.g. Bachelor of Science in Computer Science"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Graduation Timeline / Year</label>
                  <input
                    type="text"
                    value={edu.endDate}
                    onChange={(e) => handleUpdate(edu.id, { endDate: e.target.value })}
                    placeholder="e.g. May 2026"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">GPA (Optional)</label>
                  <input
                    type="text"
                    value={edu.gpa}
                    onChange={(e) => handleUpdate(edu.id, { gpa: e.target.value })}
                    placeholder="e.g. 3.84 / 4.0"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="text-slate-300 font-medium block mb-1">Relevant Coursework</label>
                <input
                  type="text"
                  value={edu.coursework}
                  onChange={(e) => handleUpdate(edu.id, { coursework: e.target.value })}
                  placeholder="e.g. Distributed Systems, Algorithms, Cloud Computing, Databases"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="text-xs">
                <label className="text-slate-300 font-medium block mb-1">Honors & Activities</label>
                <input
                  type="text"
                  value={edu.achievements}
                  onChange={(e) => handleUpdate(edu.id, { achievements: e.target.value })}
                  placeholder="e.g. Dean's Honors List, Upsilon Pi Epsilon"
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
