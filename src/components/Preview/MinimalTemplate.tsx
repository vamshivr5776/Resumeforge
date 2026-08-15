import React from 'react';
import { ResumeProfile } from '../../types/resume';

interface Props {
  resume: ResumeProfile;
}

export const MinimalTemplate: React.FC<Props> = ({ resume }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, achievements, sectionOrder, sectionVisibility } = resume;

  return (
    <div id="resume-document" className="resume-paper bg-white text-black font-sans p-8 md:p-12 shadow-2xl rounded-sm max-w-[850px] mx-auto min-h-[1100px] flex flex-col gap-4 text-[12.5px] leading-relaxed border border-slate-200/80 print:border-none print:shadow-none print:p-0">
      {/* Minimal Header */}
      <header className="space-y-1">
        <h1 className="text-2xl font-bold tracking-tight text-black uppercase">{personalInfo.fullName || 'Full Name'}</h1>
        <p className="text-xs text-neutral-800 font-medium">{personalInfo.professionalTitle}</p>
        <p className="text-xs text-neutral-600">
          {[personalInfo.location, personalInfo.email, personalInfo.phone, personalInfo.linkedin, personalInfo.github].filter(Boolean).join(' | ')}
        </p>
      </header>

      {/* Sections */}
      {sectionOrder.map((sectionKey) => {
        if (!sectionVisibility[sectionKey]) return null;

        switch (sectionKey) {
          case 'SUMMARY':
            if (!summary) return null;
            return (
              <section key="summary" className="space-y-0.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-black pb-0.5">Summary</h2>
                <p className="text-neutral-800 text-[12px]">{summary}</p>
              </section>
            );

          case 'EXPERIENCE':
            if (experiences.length === 0) return null;
            return (
              <section key="experience" className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-black pb-0.5">Experience</h2>
                <div className="space-y-2.5">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-0.5">
                      <div className="flex justify-between font-semibold text-black">
                        <span>{exp.company} — {exp.role}</span>
                        <span className="font-normal text-xs text-neutral-600">{exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}</span>
                      </div>
                      {exp.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-4 space-y-0.5 text-neutral-800 text-[12px]">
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
              <section key="education" className="space-y-1">
                <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-black pb-0.5">Education</h2>
                <div className="space-y-1.5">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex justify-between text-black">
                      <div>
                        <span className="font-semibold">{edu.institution}</span>, {edu.degree} in {edu.fieldOfStudy}
                        {edu.gpa && <span className="text-neutral-600 text-xs ml-1">(GPA: {edu.gpa})</span>}
                      </div>
                      <span className="text-xs text-neutral-600">{edu.endDate}</span>
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'SKILLS':
            if (skills.length === 0) return null;
            return (
              <section key="skills" className="space-y-1">
                <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-black pb-0.5">Skills</h2>
                <p className="text-neutral-800 text-xs">{skills.map((s) => s.name).join(', ')}</p>
              </section>
            );

          case 'PROJECTS':
            if (projects.length === 0) return null;
            return (
              <section key="projects" className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-black border-b border-black pb-0.5">Projects</h2>
                <div className="space-y-2">
                  {projects.map((proj) => (
                    <div key={proj.id} className="space-y-0.5">
                      <div className="flex justify-between font-semibold text-black">
                        <span>{proj.name} {proj.role && `(${proj.role})`}</span>
                        <span className="font-normal text-xs text-neutral-600">{proj.date}</span>
                      </div>
                      {proj.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-4 space-y-0.5 text-neutral-800 text-[12px]">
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

          default:
            return null;
        }
      })}
    </div>
  );
};
