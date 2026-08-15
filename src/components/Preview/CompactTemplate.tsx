import React from 'react';
import { ResumeProfile } from '../../types/resume';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

interface Props {
  resume: ResumeProfile;
}

export const CompactTemplate: React.FC<Props> = ({ resume }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, achievements, sectionOrder, sectionVisibility, styling } = resume;
  const accent = styling?.accentColor || '#0f172a';

  return (
    <div
      id="resume-document"
      className="resume-paper bg-white text-slate-900 font-sans p-6 md:p-8 shadow-2xl rounded-sm max-w-[850px] mx-auto min-h-[1050px] flex flex-col gap-3 text-[11.5px] leading-snug border border-slate-200/80 print:border-none print:shadow-none print:p-0"
    >
      {/* Header */}
      <header className="border-b border-slate-300 pb-2 text-center">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight font-heading">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-[11px] font-bold text-slate-700 uppercase tracking-wider mt-0.5" style={{ color: accent }}>
          {personalInfo.professionalTitle || 'Professional Title'}
        </p>

        <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-0.5 mt-1 text-[11px] text-slate-600">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>• {personalInfo.phone}</span>}
          {personalInfo.location && <span>• {personalInfo.location}</span>}
          {personalInfo.linkedin && <span>• {personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>}
          {personalInfo.github && <span>• {personalInfo.github.replace(/^https?:\/\//, '')}</span>}
          {personalInfo.portfolio && <span>• {personalInfo.portfolio.replace(/^https?:\/\//, '')}</span>}
        </div>
      </header>

      {/* Sections rendered in compact flow */}
      {sectionOrder.map((sectionKey) => {
        if (!sectionVisibility[sectionKey]) return null;

        switch (sectionKey) {
          case 'SUMMARY':
            if (!summary) return null;
            return (
              <section key="summary" className="space-y-0.5">
                <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 pb-0.5 border-b border-slate-200" style={{ color: accent }}>
                  Professional Summary
                </h2>
                <p className="text-slate-700">{summary}</p>
              </section>
            );

          case 'EXPERIENCE':
            if (experiences.length === 0) return null;
            return (
              <section key="experience" className="space-y-1.5">
                <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 pb-0.5 border-b border-slate-200" style={{ color: accent }}>
                  Professional Experience
                </h2>
                <div className="space-y-2">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-0.5">
                      <div className="flex justify-between items-baseline flex-wrap">
                        <div>
                          <span className="font-bold text-slate-900">{exp.role}</span>
                          <span className="text-slate-600 font-medium"> — {exp.company}</span>
                          {exp.location && <span className="text-slate-400">, {exp.location}</span>}
                        </div>
                        <span className="text-[10.5px] font-semibold text-slate-500">
                          {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate || 'Present'}
                        </span>
                      </div>
                      {exp.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-3.5 space-y-0.5 text-slate-700 text-[11px]">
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

          case 'SKILLS':
            if (skills.length === 0) return null;
            return (
              <section key="skills" className="space-y-0.5">
                <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 pb-0.5 border-b border-slate-200" style={{ color: accent }}>
                  Technical Skills & Competencies
                </h2>
                <div className="text-[11px] text-slate-700">
                  <span className="font-bold text-slate-800">Core Skills: </span>
                  {skills.map((s, idx) => (
                    <span key={s.id}>
                      {s.name}{idx < skills.length - 1 ? ' • ' : ''}
                    </span>
                  ))}
                </div>
              </section>
            );

          case 'PROJECTS':
            if (projects.length === 0) return null;
            return (
              <section key="projects" className="space-y-1">
                <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 pb-0.5 border-b border-slate-200" style={{ color: accent }}>
                  Key Projects & Initiatives
                </h2>
                <div className="space-y-1.5">
                  {projects.map((proj) => (
                    <div key={proj.id} className="space-y-0.5">
                      <div className="flex justify-between items-baseline flex-wrap">
                        <span className="font-bold text-slate-900">{proj.name}</span>
                        <span className="text-[10.5px] text-slate-500">{proj.date}</span>
                      </div>
                      {proj.bullets.length > 0 ? (
                        <ul className="list-disc list-outside ml-3.5 space-y-0.5 text-slate-700 text-[11px]">
                          {proj.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      ) : (
                        proj.description && <p className="text-slate-600 text-[11px]">{proj.description}</p>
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
                <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 pb-0.5 border-b border-slate-200" style={{ color: accent }}>
                  Education
                </h2>
                <div className="space-y-1">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex justify-between items-baseline flex-wrap">
                      <div>
                        <span className="font-bold text-slate-900">{edu.degree}</span>
                        <span className="text-slate-600"> — {edu.institution}</span>
                        {edu.gpa && <span className="text-slate-500"> (GPA: {edu.gpa})</span>}
                      </div>
                      <span className="text-[10.5px] text-slate-500">{edu.startDate} – {edu.endDate}</span>
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'CERTIFICATIONS':
            if (certifications.length === 0) return null;
            return (
              <section key="certifications" className="space-y-0.5">
                <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 pb-0.5 border-b border-slate-200" style={{ color: accent }}>
                  Certifications
                </h2>
                <div className="text-[11px] text-slate-700">
                  {certifications.map((c, idx) => (
                    <span key={c.id}>
                      <span className="font-bold text-slate-800">{c.name}</span> ({c.issuingOrg}, {c.issueDate}){idx < certifications.length - 1 ? ' | ' : ''}
                    </span>
                  ))}
                </div>
              </section>
            );

          case 'ACHIEVEMENTS':
            if (achievements.length === 0) return null;
            return (
              <section key="achievements" className="space-y-0.5">
                <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 pb-0.5 border-b border-slate-200" style={{ color: accent }}>
                  Honors & Awards
                </h2>
                <div className="space-y-0.5 text-[11px] text-slate-700">
                  {achievements.map((a) => (
                    <div key={a.id}>
                      <span className="font-bold text-slate-900">• {a.title}</span>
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
