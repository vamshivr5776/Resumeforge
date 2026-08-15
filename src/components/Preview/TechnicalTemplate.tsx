import React from 'react';
import { ResumeProfile } from '../../types/resume';
import { Terminal, Github, Globe, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

interface Props {
  resume: ResumeProfile;
}

export const TechnicalTemplate: React.FC<Props> = ({ resume }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, sectionOrder, sectionVisibility } = resume;

  // Group skills by category
  const skillsByCategory = skills.reduce((acc, curr) => {
    const cat = curr.category || 'OTHER';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(curr.name);
    return acc;
  }, {} as Record<string, string[]>);

  const categoryLabels: Record<string, string> = {
    PROGRAMMING: 'Languages',
    FRAMEWORKS: 'Frameworks & Libs',
    TOOLS: 'Cloud & DevOps',
    HARDWARE: 'Systems & Embedded',
    SOFT_SKILLS: 'Architecture & Process',
    OTHER: 'Core Competencies',
  };

  return (
    <div id="resume-document" className="resume-paper bg-white text-slate-900 font-sans p-8 md:p-12 shadow-2xl rounded-sm max-w-[850px] mx-auto min-h-[1100px] flex flex-col gap-5 text-[12.5px] leading-relaxed border border-slate-200/80 print:border-none print:shadow-none print:p-0">
      {/* Header */}
      <header className="border-b border-slate-900 pb-3">
        <div className="flex justify-between items-baseline flex-wrap gap-2">
          <div>
            <h1 className="text-2xl font-black font-mono-tech tracking-tight text-slate-950">
              {personalInfo.fullName || 'Engineer Name'}
            </h1>
            <p className="text-xs font-semibold text-slate-700 font-mono-tech mt-0.5">
              &gt; {personalInfo.professionalTitle || 'Software Engineer'}
            </p>
          </div>
          <div className="flex flex-col items-end text-xs text-slate-600 font-mono-tech">
            {personalInfo.location && <span>{personalInfo.location}</span>}
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-[11.5px] font-mono-tech text-slate-700">
          {personalInfo.github && (
            <div className="flex items-center gap-1">
              <Github className="w-3 h-3 text-slate-900" />
              <span>{personalInfo.github.replace(/^https?:\/\//, '')}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin className="w-3 h-3 text-slate-900" />
              <span>{personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>
            </div>
          )}
          {personalInfo.portfolio && (
            <div className="flex items-center gap-1">
              <Globe className="w-3 h-3 text-slate-900" />
              <span>{personalInfo.portfolio.replace(/^https?:\/\//, '')}</span>
            </div>
          )}
        </div>
      </header>

      {/* Sections */}
      {sectionOrder.map((sectionKey) => {
        if (!sectionVisibility[sectionKey]) return null;

        switch (sectionKey) {
          case 'SUMMARY':
            if (!summary) return null;
            return (
              <section key="summary" className="space-y-1">
                <h2 className="text-xs font-bold uppercase tracking-wider font-mono-tech text-slate-900 border-b border-slate-200 pb-0.5">
                  // Overview
                </h2>
                <p className="text-slate-800 text-[12px]">{summary}</p>
              </section>
            );

          case 'SKILLS':
            if (skills.length === 0) return null;
            return (
              <section key="skills" className="space-y-1">
                <h2 className="text-xs font-bold uppercase tracking-wider font-mono-tech text-slate-900 border-b border-slate-200 pb-0.5">
                  // Technical Stack
                </h2>
                <div className="space-y-1 text-xs">
                  {Object.entries(skillsByCategory).map(([cat, list]) => (
                    <div key={cat} className="flex gap-2 items-baseline">
                      <span className="font-bold text-slate-900 w-36 shrink-0 font-mono-tech text-[11px]">
                        {categoryLabels[cat] || cat}:
                      </span>
                      <span className="text-slate-700">{list.join(', ')}</span>
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'EXPERIENCE':
            if (experiences.length === 0) return null;
            return (
              <section key="experience" className="space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider font-mono-tech text-slate-900 border-b border-slate-200 pb-0.5">
                  // Work Experience
                </h2>
                <div className="space-y-3">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-0.5">
                      <div className="flex justify-between items-baseline">
                        <span className="font-bold text-slate-900 text-sm">
                          {exp.role} <span className="font-normal text-slate-600">@ {exp.company}</span>
                        </span>
                        <span className="font-mono-tech text-[11px] text-slate-500">
                          {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate || 'Present'}
                        </span>
                      </div>
                      {exp.tools.length > 0 && (
                        <div className="text-[11px] font-mono-tech text-slate-500">
                          Stack: {exp.tools.join(', ')}
                        </div>
                      )}
                      {exp.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-800 text-[12px] pt-0.5">
                          {exp.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'PROJECTS':
            if (projects.length === 0) return null;
            return (
              <section key="projects" className="space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider font-mono-tech text-slate-900 border-b border-slate-200 pb-0.5">
                  // Key Projects & Open Source
                </h2>
                <div className="space-y-2.5">
                  {projects.map((proj) => (
                    <div key={proj.id} className="space-y-0.5">
                      <div className="flex justify-between items-baseline">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{proj.name}</span>
                          {proj.role && <span className="text-xs text-slate-600">({proj.role})</span>}
                          {proj.githubUrl && <span className="text-[11px] text-slate-500 font-mono-tech">[{proj.githubUrl}]</span>}
                        </div>
                        {proj.date && <span className="font-mono-tech text-[11px] text-slate-500">{proj.date}</span>}
                      </div>
                      {proj.technologies.length > 0 && (
                        <div className="text-[11px] font-mono-tech text-slate-500">
                          Tech: {proj.technologies.join(', ')}
                        </div>
                      )}
                      {proj.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-800 text-[12px] pt-0.5">
                          {proj.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'EDUCATION':
            if (education.length === 0) return null;
            return (
              <section key="education" className="space-y-1.5">
                <h2 className="text-xs font-bold uppercase tracking-wider font-mono-tech text-slate-900 border-b border-slate-200 pb-0.5">
                  // Education
                </h2>
                <div className="space-y-1.5">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex justify-between items-baseline">
                      <div>
                        <span className="font-bold text-slate-900">{edu.institution}</span> —{' '}
                        <span className="text-slate-700">
                          {edu.degree} in {edu.fieldOfStudy}
                        </span>
                        {edu.gpa && <span className="text-slate-500 text-xs ml-2">(GPA: {edu.gpa})</span>}
                      </div>
                      <span className="font-mono-tech text-[11px] text-slate-500">{edu.endDate}</span>
                    </div>
                  ))}
                </div>
              </section>
            );

          default:
            return null;
        }
      })}
    </div>
  );
};
