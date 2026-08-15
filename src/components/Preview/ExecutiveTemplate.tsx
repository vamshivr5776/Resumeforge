import React from 'react';
import { ResumeProfile } from '../../types/resume';

interface Props {
  resume: ResumeProfile;
}

export const ExecutiveTemplate: React.FC<Props> = ({ resume }) => {
  const { personalInfo, summary, experiences, education, skills, certifications, achievements, sectionOrder, sectionVisibility } = resume;

  return (
    <div id="resume-document" className="resume-paper bg-white text-slate-900 font-serif-header p-8 md:p-12 shadow-2xl rounded-sm max-w-[850px] mx-auto min-h-[1100px] flex flex-col gap-6 text-[13px] leading-relaxed border border-slate-200/80 print:border-none print:shadow-none print:p-0">
      {/* Header */}
      <header className="text-center border-b border-slate-800 pb-5">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 uppercase">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-sm font-semibold tracking-widest text-slate-700 mt-1 uppercase font-sans">
          {personalInfo.professionalTitle || 'Executive Leadership'}
        </p>

        <div className="flex justify-center flex-wrap gap-x-3 gap-y-1 mt-3 text-xs text-slate-600 font-sans">
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.email && <span>• {personalInfo.email}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>}
          {personalInfo.portfolio && <span>• {personalInfo.portfolio.replace(/^https?:\/\//, '')}</span>}
        </div>
      </header>

      {/* Sections */}
      {sectionOrder.map((sectionKey) => {
        if (!sectionVisibility[sectionKey]) return null;

        switch (sectionKey) {
          case 'SUMMARY':
            if (!summary) return null;
            return (
              <section key="summary" className="space-y-1.5 font-sans">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
                  Executive Profile
                </h2>
                <p className="text-slate-800 leading-relaxed text-[13px] italic">{summary}</p>
              </section>
            );

          case 'EXPERIENCE':
            if (experiences.length === 0) return null;
            return (
              <section key="experience" className="space-y-3 font-sans">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
                  Professional Experience
                </h2>
                <div className="space-y-4">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-1">
                      <div className="flex justify-between items-baseline font-serif-header">
                        <span className="font-bold text-slate-900 text-sm">{exp.company}</span>
                        <span className="text-xs text-slate-600 font-sans">{exp.location}</span>
                      </div>
                      <div className="flex justify-between items-baseline text-xs text-slate-700 italic">
                        <span className="font-semibold">{exp.role}</span>
                        <span className="not-italic text-slate-500 font-sans">
                          {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate || 'Present'}
                        </span>
                      </div>
                      {exp.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-4 space-y-1 text-slate-800 text-[12.5px] pt-1">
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

          case 'EDUCATION':
            if (education.length === 0) return null;
            return (
              <section key="education" className="space-y-2 font-sans">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
                  Education & Credentials
                </h2>
                <div className="space-y-2">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex justify-between items-baseline">
                      <div>
                        <span className="font-bold text-slate-900">{edu.institution}</span>
                        <span className="text-xs text-slate-700 ml-2 italic">
                          {edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}
                        </span>
                        {edu.achievements && <p className="text-xs text-slate-600 mt-0.5">{edu.achievements}</p>}
                      </div>
                      <span className="text-xs text-slate-500">{edu.endDate}</span>
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'SKILLS':
            if (skills.length === 0) return null;
            return (
              <section key="skills" className="space-y-1.5 font-sans">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
                  Core Competencies & Leadership
                </h2>
                <p className="text-slate-800 text-xs leading-relaxed">
                  {skills.map((s) => s.name).join(' • ')}
                </p>
              </section>
            );

          case 'ACHIEVEMENTS':
            if (achievements.length === 0) return null;
            return (
              <section key="achievements" className="space-y-2 font-sans">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-900 border-b border-slate-300 pb-1">
                  Honors & Board Affiliations
                </h2>
                <div className="space-y-1.5 text-xs">
                  {achievements.map((ach) => (
                    <div key={ach.id} className="flex justify-between items-baseline">
                      <span className="font-bold text-slate-900">{ach.title}</span>
                      <span className="text-slate-500">{ach.date}</span>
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
