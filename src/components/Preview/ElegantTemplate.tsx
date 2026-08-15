import React from 'react';
import { ResumeProfile } from '../../types/resume';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

interface Props {
  resume: ResumeProfile;
}

export const ElegantTemplate: React.FC<Props> = ({ resume }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, achievements, sectionOrder, sectionVisibility, styling } = resume;
  const accent = styling?.accentColor || '#334155';

  return (
    <div
      id="resume-document"
      className="resume-paper bg-white text-slate-900 font-serif p-8 md:p-14 shadow-2xl rounded-sm max-w-[850px] mx-auto min-h-[1100px] flex flex-col gap-6 text-[13px] leading-relaxed border border-slate-200/80 print:border-none print:shadow-none print:p-0"
    >
      {/* Centered Editorial Header */}
      <header className="text-center pb-5 border-b border-slate-300 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-serif tracking-normal text-slate-950 font-normal uppercase">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-xs font-sans font-bold tracking-widest uppercase text-slate-600" style={{ color: accent }}>
          {personalInfo.professionalTitle || 'Professional Title'}
        </p>

        <div className="flex flex-wrap justify-center items-center gap-x-4 gap-y-1 pt-2 font-sans text-xs text-slate-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>}
          {personalInfo.github && <span>• {personalInfo.github.replace(/^https?:\/\//, '')}</span>}
          {personalInfo.portfolio && <span>• {personalInfo.portfolio.replace(/^https?:\/\//, '')}</span>}
        </div>
      </header>

      {/* Elegant Sections */}
      {sectionOrder.map((sectionKey) => {
        if (!sectionVisibility[sectionKey]) return null;

        switch (sectionKey) {
          case 'SUMMARY':
            if (!summary) return null;
            return (
              <section key="summary" className="space-y-1.5 text-center max-w-2xl mx-auto">
                <h2 className="text-xs font-sans font-black uppercase tracking-widest text-slate-900 pb-1 border-b border-slate-200" style={{ color: accent }}>
                  Executive Profile
                </h2>
                <p className="text-slate-700 italic leading-relaxed text-xs sm:text-[12.5px]">{summary}</p>
              </section>
            );

          case 'EXPERIENCE':
            if (experiences.length === 0) return null;
            return (
              <section key="experience" className="space-y-3">
                <h2 className="text-xs font-sans font-black uppercase tracking-widest text-slate-900 pb-1 border-b border-slate-300" style={{ color: accent }}>
                  Leadership & Experience
                </h2>
                <div className="space-y-4">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-1">
                      <div className="flex justify-between items-baseline flex-wrap">
                        <span className="font-serif font-bold text-slate-950 text-sm">{exp.role}</span>
                        <span className="font-sans text-xs text-slate-500 font-medium">
                          {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate || 'Present'}
                        </span>
                      </div>
                      <div className="font-sans text-xs font-semibold text-slate-700">
                        {exp.company} {exp.location && <span className="text-slate-500 font-normal">| {exp.location}</span>}
                      </div>
                      {exp.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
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
              <section key="projects" className="space-y-3">
                <h2 className="text-xs font-sans font-black uppercase tracking-widest text-slate-900 pb-1 border-b border-slate-300" style={{ color: accent }}>
                  Selected Advisory & Initiatives
                </h2>
                <div className="space-y-3">
                  {projects.map((proj) => (
                    <div key={proj.id} className="space-y-0.5">
                      <div className="flex justify-between items-baseline flex-wrap">
                        <span className="font-serif font-bold text-slate-950 text-xs sm:text-sm">{proj.name}</span>
                        <span className="font-sans text-xs text-slate-500">{proj.date}</span>
                      </div>
                      {proj.description && <p className="font-sans text-xs text-slate-600">{proj.description}</p>}
                      {proj.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-700 text-xs">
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

          case 'SKILLS':
            if (skills.length === 0) return null;
            return (
              <section key="skills" className="space-y-1">
                <h2 className="text-xs font-sans font-black uppercase tracking-widest text-slate-900 pb-1 border-b border-slate-300" style={{ color: accent }}>
                  Core Competencies
                </h2>
                <div className="flex flex-wrap justify-center gap-2 pt-1 font-sans text-xs">
                  {skills.map((s) => (
                    <span key={s.id} className="bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded font-medium border border-slate-200">
                      {s.name}
                    </span>
                  ))}
                </div>
              </section>
            );

          case 'EDUCATION':
            if (education.length === 0) return null;
            return (
              <section key="education" className="space-y-2">
                <h2 className="text-xs font-sans font-black uppercase tracking-widest text-slate-900 pb-1 border-b border-slate-300" style={{ color: accent }}>
                  Education & Credentials
                </h2>
                <div className="space-y-2">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex justify-between items-baseline flex-wrap text-xs">
                      <div>
                        <span className="font-serif font-bold text-slate-950 text-xs sm:text-sm">{edu.degree}</span>
                        <span className="font-sans text-slate-700">, {edu.institution}</span>
                        {edu.gpa && <span className="font-sans text-slate-500"> (GPA: {edu.gpa})</span>}
                      </div>
                      <span className="font-sans text-xs text-slate-500">{edu.startDate} – {edu.endDate}</span>
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'CERTIFICATIONS':
            if (certifications.length === 0) return null;
            return (
              <section key="certifications" className="space-y-1.5">
                <h2 className="text-xs font-sans font-black uppercase tracking-widest text-slate-900 pb-1 border-b border-slate-300" style={{ color: accent }}>
                  Certifications & Affiliations
                </h2>
                <div className="space-y-1 text-xs font-sans">
                  {certifications.map((c) => (
                    <div key={c.id}>
                      <span className="font-bold text-slate-900">{c.name}</span>
                      <span className="text-slate-600"> — {c.issuingOrg} ({c.issueDate})</span>
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'ACHIEVEMENTS':
            if (achievements.length === 0) return null;
            return (
              <section key="achievements" className="space-y-1.5">
                <h2 className="text-xs font-sans font-black uppercase tracking-widest text-slate-900 pb-1 border-b border-slate-300" style={{ color: accent }}>
                  Honors & Appointments
                </h2>
                <div className="space-y-1 text-xs font-sans">
                  {achievements.map((a) => (
                    <div key={a.id}>
                      <span className="font-bold text-slate-900">{a.title}</span>
                      {a.issuer && <span className="text-slate-600"> — {a.issuer}</span>}
                      {a.date && <span className="text-slate-400"> ({a.date})</span>}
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
