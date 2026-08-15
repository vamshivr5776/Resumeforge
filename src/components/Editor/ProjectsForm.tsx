import React from 'react';
import { ProjectItem } from '../../types/resume';
import { FolderGit2, Plus, Trash2, Globe, Github } from 'lucide-react';

interface Props {
  projects: ProjectItem[];
  onChange: (projects: ProjectItem[]) => void;
  onOpenCopilot: () => void;
}

export const ProjectsForm: React.FC<Props> = ({ projects, onChange, onOpenCopilot }) => {
  const handleAdd = () => {
    const newProj: ProjectItem = {
      id: `proj-${Date.now()}`,
      name: '',
      role: '',
      description: '',
      bullets: [''],
      technologies: [],
      date: '',
      liveUrl: '',
      githubUrl: '',
    };
    onChange([...projects, newProj]);
  };

  const handleRemove = (id: string) => {
    onChange(projects.filter((p) => p.id !== id));
  };

  const handleUpdate = (id: string, updated: Partial<ProjectItem>) => {
    onChange(
      projects.map((p) => (p.id === id ? { ...p, ...updated } : p))
    );
  };

  const handleAddBullet = (projId: string) => {
    onChange(
      projects.map((p) =>
        p.id === projId ? { ...p, bullets: [...p.bullets, ''] } : p
      )
    );
  };

  const handleUpdateBullet = (projId: string, idx: number, val: string) => {
    onChange(
      projects.map((p) => {
        if (p.id !== projId) return p;
        const newBullets = [...p.bullets];
        newBullets[idx] = val;
        return { ...p, bullets: newBullets };
      })
    );
  };

  const handleRemoveBullet = (projId: string, idx: number) => {
    onChange(
      projects.map((p) => {
        if (p.id !== projId) return p;
        const newBullets = p.bullets.filter((_, i) => i !== idx);
        return { ...p, bullets: newBullets };
      })
    );
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <FolderGit2 className="w-5 h-5 text-indigo-400" />
          <h3 className="font-bold text-sm text-white">Projects & Portfolio</h3>
        </div>
        <button
          onClick={handleAdd}
          className="flex items-center gap-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition cursor-pointer shadow-sm"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Project</span>
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="text-center py-6 text-slate-500 text-xs italic">
          No projects added yet.
        </div>
      ) : (
        <div className="space-y-5">
          {projects.map((proj, idx) => (
            <div key={proj.id} className="bg-slate-950/60 border border-slate-800/90 rounded-xl p-4 space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-indigo-400">Project #{idx + 1}</span>
                <button
                  onClick={() => handleRemove(proj.id)}
                  className="text-rose-400 hover:text-rose-300 p-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Project Name</label>
                  <input
                    type="text"
                    value={proj.name}
                    onChange={(e) => handleUpdate(proj.id, { name: e.target.value })}
                    placeholder="e.g. Distributed Collaboration Engine"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1">Your Role / Contribution</label>
                  <input
                    type="text"
                    value={proj.role}
                    onChange={(e) => handleUpdate(proj.id, { role: e.target.value })}
                    placeholder="e.g. Lead Architect"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1 flex items-center gap-1">
                    <Github className="w-3.5 h-3.5" /> GitHub Repository URL
                  </label>
                  <input
                    type="text"
                    value={proj.githubUrl}
                    onChange={(e) => handleUpdate(proj.id, { githubUrl: e.target.value })}
                    placeholder="e.g. github.com/user/project"
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="text-slate-300 font-medium block mb-1 flex items-center gap-1">
                    <Globe className="w-3.5 h-3.5" /> Live Demo URL / Date
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={proj.liveUrl}
                      onChange={(e) => handleUpdate(proj.id, { liveUrl: e.target.value })}
                      placeholder="e.g. demo.dev"
                      className="w-2/3 bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                    <input
                      type="text"
                      value={proj.date}
                      onChange={(e) => handleUpdate(proj.id, { date: e.target.value })}
                      placeholder="e.g. Oct 2024"
                      className="w-1/3 bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>

              {/* Technologies */}
              <div className="text-xs">
                <label className="text-slate-300 font-medium block mb-1">Technologies Used (Comma separated)</label>
                <input
                  type="text"
                  value={proj.technologies.join(', ')}
                  onChange={(e) =>
                    handleUpdate(proj.id, {
                      technologies: e.target.value.split(',').map((s) => s.trim()).filter(Boolean),
                    })
                  }
                  placeholder="e.g. React, TypeScript, Docker, WebSockets, Redis"
                  className="w-full bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Bullets */}
              <div className="space-y-2 pt-1 text-xs">
                <label className="text-slate-300 font-medium block">Key Impact & Features</label>
                {proj.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-center gap-2">
                    <span className="text-slate-500">•</span>
                    <input
                      type="text"
                      value={bullet}
                      onChange={(e) => handleUpdateBullet(proj.id, bIdx, e.target.value)}
                      placeholder="e.g. Engineered real-time sync handling 50+ concurrent users with <30ms latency..."
                      className="flex-1 bg-slate-900 border border-slate-800 rounded-lg p-2 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-xs"
                    />
                    {proj.bullets.length > 1 && (
                      <button
                        onClick={() => handleRemoveBullet(proj.id, bIdx)}
                        className="text-slate-500 hover:text-rose-400 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}

                <button
                  onClick={() => handleAddBullet(proj.id)}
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
