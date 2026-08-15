import React, { useState } from 'react';
import { ResumeProfile, SectionType } from '../../types/resume';
import { PersonalInfoForm } from '../Editor/PersonalInfoForm';
import { SummaryForm } from '../Editor/SummaryForm';
import { ExperienceForm } from '../Editor/ExperienceForm';
import { EducationForm } from '../Editor/EducationForm';
import { SkillsForm } from '../Editor/SkillsForm';
import { ProjectsForm } from '../Editor/ProjectsForm';
import { CertificationsForm } from '../Editor/CertificationsForm';
import { AchievementsForm } from '../Editor/AchievementsForm';
import { SectionOrganizer } from '../Editor/SectionOrganizer';
import {
  User,
  FileText,
  Briefcase,
  Wrench,
  FolderGit2,
  GraduationCap,
  Award,
  Trophy,
  ArrowUpDown,
  Sparkles,
  Eye,
} from 'lucide-react';

interface Props {
  resume: ResumeProfile;
  onUpdateResume: React.Dispatch<React.SetStateAction<ResumeProfile>>;
  onOpenCopilot: () => void;
  onSwitchToPreview: () => void;
}

type SectionCategory = 'ALL' | 'PERSONAL' | SectionType | 'REORDER';

export const MobileEditorView: React.FC<Props> = ({
  resume,
  onUpdateResume,
  onOpenCopilot,
  onSwitchToPreview,
}) => {
  const [activeCategory, setActiveCategory] = useState<SectionCategory>('ALL');

  const categories: { id: SectionCategory; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'ALL', label: 'All Sections', icon: FileText },
    { id: 'PERSONAL', label: 'Contact', icon: User },
    { id: 'SUMMARY', label: 'Summary', icon: FileText },
    { id: 'EXPERIENCE', label: 'Experience', icon: Briefcase },
    { id: 'SKILLS', label: 'Skills', icon: Wrench },
    { id: 'PROJECTS', label: 'Projects', icon: FolderGit2 },
    { id: 'EDUCATION', label: 'Education', icon: GraduationCap },
    { id: 'CERTIFICATIONS', label: 'Certs', icon: Award },
    { id: 'ACHIEVEMENTS', label: 'Awards', icon: Trophy },
    { id: 'REORDER', label: 'Order & Visibility', icon: ArrowUpDown },
  ];

  const handleUpdateOrder = (newOrder: SectionType[]) => {
    onUpdateResume((prev) => ({
      ...prev,
      sectionOrder: newOrder,
    }));
  };

  const handleToggleVisibility = (section: SectionType) => {
    onUpdateResume((prev) => ({
      ...prev,
      sectionVisibility: {
        ...prev.sectionVisibility,
        [section]: !prev.sectionVisibility[section],
      },
    }));
  };

  return (
    <div className="space-y-4 pb-24">
      {/* Horizontal Filter Carousel */}
      <div className="bg-slate-900/80 p-2 rounded-2xl border border-slate-800/80 shadow-sm sticky top-14 z-30 backdrop-blur-md">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar scroll-smooth py-0.5 px-0.5">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isSelected = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-150 shrink-0 cursor-pointer min-h-[36px] active:scale-95 ${
                  isSelected
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/30'
                    : 'bg-slate-950/70 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Editor Section Renderers */}
      <div className="space-y-5">
        {/* Personal Contact */}
        {(activeCategory === 'ALL' || activeCategory === 'PERSONAL') && (
          <PersonalInfoForm
            data={resume.personalInfo}
            onChange={(personalInfo) => onUpdateResume((prev) => ({ ...prev, personalInfo }))}
          />
        )}

        {/* Executive Summary */}
        {(activeCategory === 'ALL' || activeCategory === 'SUMMARY') && resume.sectionVisibility.SUMMARY !== false && (
          <SummaryForm
            summary={resume.summary}
            onChange={(summary) => onUpdateResume((prev) => ({ ...prev, summary }))}
            onOpenCopilot={onOpenCopilot}
          />
        )}

        {/* Work Experience */}
        {(activeCategory === 'ALL' || activeCategory === 'EXPERIENCE') && resume.sectionVisibility.EXPERIENCE !== false && (
          <ExperienceForm
            experiences={resume.experiences}
            onChange={(experiences) => onUpdateResume((prev) => ({ ...prev, experiences }))}
            onOpenCopilot={onOpenCopilot}
          />
        )}

        {/* Skills */}
        {(activeCategory === 'ALL' || activeCategory === 'SKILLS') && resume.sectionVisibility.SKILLS !== false && (
          <SkillsForm
            skills={resume.skills}
            onChange={(skills) => onUpdateResume((prev) => ({ ...prev, skills }))}
          />
        )}

        {/* Projects */}
        {(activeCategory === 'ALL' || activeCategory === 'PROJECTS') && resume.sectionVisibility.PROJECTS !== false && (
          <ProjectsForm
            projects={resume.projects}
            onChange={(projects) => onUpdateResume((prev) => ({ ...prev, projects }))}
            onOpenCopilot={onOpenCopilot}
          />
        )}

        {/* Education */}
        {(activeCategory === 'ALL' || activeCategory === 'EDUCATION') && resume.sectionVisibility.EDUCATION !== false && (
          <EducationForm
            education={resume.education}
            onChange={(education) => onUpdateResume((prev) => ({ ...prev, education }))}
          />
        )}

        {/* Certifications */}
        {(activeCategory === 'ALL' || activeCategory === 'CERTIFICATIONS') && resume.sectionVisibility.CERTIFICATIONS !== false && (
          <CertificationsForm
            certifications={resume.certifications}
            onChange={(certifications) => onUpdateResume((prev) => ({ ...prev, certifications }))}
          />
        )}

        {/* Achievements */}
        {(activeCategory === 'ALL' || activeCategory === 'ACHIEVEMENTS') && resume.sectionVisibility.ACHIEVEMENTS !== false && (
          <AchievementsForm
            achievements={resume.achievements}
            onChange={(achievements) => onUpdateResume((prev) => ({ ...prev, achievements }))}
          />
        )}

        {/* Section Reorder & Visibility */}
        {(activeCategory === 'ALL' || activeCategory === 'REORDER') && (
          <SectionOrganizer
            sectionOrder={resume.sectionOrder}
            sectionVisibility={resume.sectionVisibility}
            onUpdateOrder={handleUpdateOrder}
            onToggleVisibility={handleToggleVisibility}
          />
        )}
      </div>

      {/* Floating Action Bar for Mobile */}
      <div className="fixed bottom-20 right-4 z-40 flex flex-col gap-2.5">
        <button
          type="button"
          onClick={onOpenCopilot}
          className="w-12 h-12 rounded-full bg-gradient-to-tr from-purple-600 to-indigo-600 text-white shadow-xl shadow-indigo-600/40 flex items-center justify-center active:scale-90 transition border border-purple-400/30 cursor-pointer"
          title="AI Assistant"
        >
          <Sparkles className="w-5 h-5 text-amber-300 animate-pulse" />
        </button>

        <button
          type="button"
          onClick={onSwitchToPreview}
          className="w-12 h-12 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-600/40 flex items-center justify-center active:scale-90 transition border border-emerald-400/30 cursor-pointer"
          title="Instant Preview"
        >
          <Eye className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
