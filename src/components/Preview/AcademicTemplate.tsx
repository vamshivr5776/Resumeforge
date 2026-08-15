import React from 'react';
import { ResumeProfile } from '../../types/resume';

interface Props {
  resume: ResumeProfile;
}

export const AcademicTemplate: React.FC<Props> = ({ resume }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, achievements, sectionOrder, sectionVisibility } = resume;

  return (
    <div id="resume-document" className="resume-paper bg-white text-slate-900 font-serif p-8 md:p-12 shadow-2xl rounded-sm max-w-[850px] mx-auto min-h-[1100px] flex flex-col gap-5 text-[12.5px] leading-relaxed border border-slate-200/80 print:border-none print:shadow-none print:p-0">
      {/* Header */}
      <header className="text-center pb-3 border-b-2 border-slate-900">
        <h1 className="text-2xl font-bold tracking-normal uppercase text-slate-900">
          {personalInfo.fullName || 'Candidate Name'}
        </h1>
        <div className="flex justify-center flex-wrap gap-x-2 text-xs text-slate-700 mt-1 font-sans">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.portfolio && <span>• {personalInfo.portfolio}</span>}
        </div>
      </header>

      {/* Sections */}
      {sectionOrder.map((sectionKey) => {
        if (!sectionVisibility[sectionKey]) return null;

        switch (sectionKey) {
          case 'EDUCATION':
            if (education.length === 0) return null;
            return (
              <section key="education" className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-950 border-b border-slate-300 pb-0.5">
                  Education & Research Background
                </h2>
                <div className="space-y-2">
                  {education.map((edu) => (
                    <div key={edu.id} className="space-y-0.5">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{edu.institution}</span>
                        <span className="font-normal text-xs">{edu.endDate}</span>
                      </div>
                      <div className="italic text-xs text-slate-800">
                        {edu.degree} in {edu.fieldOfStudy}
                        {edu.gpa && <span className="not-italic text-slate-600"> — GPA: {edu.gpa}</span>}
                      </div>
                      {edu.achievements && <p className="text-xs text-slate-700 font-sans">{edu.achievements}</p>}
                      {edu.coursework && (
                        <p className="text-xs text-slate-600 font-sans">
                          <span className="italic font-serif">Selected Coursework:</span> {edu.coursework}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'ACHIEVEMENTS':
            if (achievements.length === 0) return null;
            return (
              <section key="achievements" className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-950 border-b border-slate-300 pb-0.5">
                  Honors, Fellowships & Awards
                </h2>
                <div className="space-y-1.5 text-xs">
                  {achievements.map((ach) => (
                    <div key={ach.id} className="flex justify-between items-baseline">
                      <div>
                        <span className="font-bold text-slate-900">{ach.title}</span>
                        {ach.issuer && <span className="text-slate-600 ml-1.5">({ach.issuer})</span>}
                        <p className="text-slate-700 font-sans mt-0.5">{ach.description}</p>
                      </div>
                      <span className="text-slate-500 shrink-0 ml-2">{ach.date}</span>
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'EXPERIENCE':
            if (experiences.length === 0) return null;
            return (
              <section key="experience" className="space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-950 border-b border-slate-300 pb-0.5">
                  Appointments & Professional Experience
                </h2>
                <div className="space-y-3">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-0.5">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{exp.role}, <span className="font-normal italic">{exp.company}</span></span>
                        <span className="font-normal text-xs">{exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate}</span>
                      </div>
                      {exp.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-800 text-xs font-sans pt-0.5">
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
              <section key="projects" className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-widest text-slate-950 border-b border-slate-300 pb-0.5">
                  Selected Research & Projects
                </h2>
                <div className="space-y-2 text-xs">
                  {projects.map((proj) => (
                    <div key={proj.id} className="space-y-0.5">
                      <div className="flex justify-between font-bold text-slate-900">
                        <span>{proj.name}</span>
                        <span className="font-normal">{proj.date}</span>
                      </div>
                      {proj.description && <p className="italic text-slate-700">{proj.description}</p>}
                      {proj.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-800 font-sans">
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
