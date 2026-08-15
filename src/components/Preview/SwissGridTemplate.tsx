import React from 'react';
import { ResumeProfile } from '../../types/resume';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

interface Props {
  resume: ResumeProfile;
}

export const SwissGridTemplate: React.FC<Props> = ({ resume }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, achievements, sectionOrder, sectionVisibility, styling } = resume;
  const accent = styling?.accentColor || '#18181b';

  return (
    <div
      id="resume-document"
      className="resume-paper bg-white text-slate-900 font-sans p-8 md:p-12 shadow-2xl rounded-sm max-w-[850px] mx-auto min-h-[1100px] flex flex-col gap-6 text-[12.5px] leading-relaxed border border-slate-200/80 print:border-none print:shadow-none print:p-0"
    >
      {/* Swiss Header Grid */}
      <header className="grid grid-cols-1 md:grid-cols-12 gap-4 pb-6 border-b-2 border-slate-900">
        <div className="md:col-span-7 space-y-1">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-950 tracking-tighter uppercase font-heading">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-xs font-bold uppercase tracking-widest text-slate-600" style={{ color: accent }}>
            {personalInfo.professionalTitle || 'Professional Title'}
          </p>
        </div>

        <div className="md:col-span-5 flex flex-col justify-end text-[11.5px] text-slate-600 space-y-1 md:text-right">
          {personalInfo.email && <div>{personalInfo.email}</div>}
          {personalInfo.phone && <div>{personalInfo.phone}</div>}
          {personalInfo.location && <div>{personalInfo.location}</div>}
          <div className="flex flex-wrap gap-2 md:justify-end text-[11px] font-semibold text-slate-800">
            {personalInfo.linkedin && <span>{personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>}
            {personalInfo.github && <span>• {personalInfo.github.replace(/^https?:\/\//, '')}</span>}
            {personalInfo.portfolio && <span>• {personalInfo.portfolio.replace(/^https?:\/\//, '')}</span>}
          </div>
        </div>
      </header>

      {/* Swiss Asymmetric 2-Column Grid (3 cols for titles, 9 cols for content) */}
      <div className="space-y-6">
        {sectionOrder.map((sectionKey) => {
          if (!sectionVisibility[sectionKey]) return null;

          switch (sectionKey) {
            case 'SUMMARY':
              if (!summary) return null;
              return (
                <div key="summary" className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2">
                  <div className="md:col-span-3">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-950">
                      Profile
                    </h2>
                  </div>
                  <div className="md:col-span-9">
                    <p className="text-slate-700 leading-relaxed text-xs">{summary}</p>
                  </div>
                </div>
              );

            case 'EXPERIENCE':
              if (experiences.length === 0) return null;
              return (
                <div key="experience" className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-100">
                  <div className="md:col-span-3">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-950">
                      Experience
                    </h2>
                  </div>
                  <div className="md:col-span-9 space-y-4">
                    {experiences.map((exp) => (
                      <div key={exp.id} className="space-y-1">
                        <div className="flex justify-between items-baseline flex-wrap">
                          <span className="font-bold text-slate-950 text-xs sm:text-sm">{exp.role}</span>
                          <span className="text-[11px] font-bold text-slate-500 font-mono">
                            {exp.startDate} — {exp.isCurrent ? 'Present' : exp.endDate || 'Present'}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-slate-700">
                          {exp.company} {exp.location && <span className="text-slate-400 font-normal">({exp.location})</span>}
                        </div>
                        {exp.bullets.length > 0 && (
                          <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs mt-1">
                            {exp.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        )}
                        {exp.tools.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {exp.tools.map((t, idx) => (
                              <span key={idx} className="bg-slate-100 text-slate-800 text-[10px] px-1.5 py-0.2 rounded font-medium">
                                {t}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              );

            case 'PROJECTS':
              if (projects.length === 0) return null;
              return (
                <div key="projects" className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-100">
                  <div className="md:col-span-3">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-950">
                      Projects
                    </h2>
                  </div>
                  <div className="md:col-span-9 space-y-3">
                    {projects.map((proj) => (
                      <div key={proj.id} className="space-y-1">
                        <div className="flex justify-between items-baseline flex-wrap">
                          <span className="font-bold text-slate-950 text-xs">{proj.name}</span>
                          <span className="text-[11px] text-slate-500 font-mono">{proj.date}</span>
                        </div>
                        {proj.description && <p className="text-xs text-slate-600">{proj.description}</p>}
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
                </div>
              );

            case 'SKILLS':
              if (skills.length === 0) return null;
              return (
                <div key="skills" className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-100">
                  <div className="md:col-span-3">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-950">
                      Expertise
                    </h2>
                  </div>
                  <div className="md:col-span-9">
                    <div className="flex flex-wrap gap-1.5">
                      {skills.map((s) => (
                        <span key={s.id} className="bg-slate-100 text-slate-900 text-xs px-2 py-0.5 rounded font-semibold border border-slate-200">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              );

            case 'EDUCATION':
              if (education.length === 0) return null;
              return (
                <div key="education" className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-100">
                  <div className="md:col-span-3">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-950">
                      Education
                    </h2>
                  </div>
                  <div className="md:col-span-9 space-y-2">
                    {education.map((edu) => (
                      <div key={edu.id} className="flex justify-between items-baseline flex-wrap text-xs">
                        <div>
                          <span className="font-bold text-slate-900">{edu.degree}</span>
                          <span className="text-slate-600"> — {edu.institution}</span>
                          {edu.gpa && <span className="text-slate-500"> (GPA: {edu.gpa})</span>}
                        </div>
                        <span className="text-[11px] text-slate-500 font-mono">{edu.startDate} — {edu.endDate}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );

            case 'CERTIFICATIONS':
              if (certifications.length === 0) return null;
              return (
                <div key="certifications" className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-100">
                  <div className="md:col-span-3">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-950">
                      Credentials
                    </h2>
                  </div>
                  <div className="md:col-span-9 space-y-1.5 text-xs">
                    {certifications.map((c) => (
                      <div key={c.id}>
                        <span className="font-bold text-slate-900">{c.name}</span>
                        <span className="text-slate-600"> — {c.issuingOrg} ({c.issueDate})</span>
                      </div>
                    ))}
                  </div>
                </div>
              );

            case 'ACHIEVEMENTS':
              if (achievements.length === 0) return null;
              return (
                <div key="achievements" className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-100">
                  <div className="md:col-span-3">
                    <h2 className="text-xs font-black uppercase tracking-wider text-slate-950">
                      Honors
                    </h2>
                  </div>
                  <div className="md:col-span-9 space-y-1 text-xs">
                    {achievements.map((a) => (
                      <div key={a.id}>
                        <span className="font-bold text-slate-900">{a.title}</span>
                        {a.issuer && <span className="text-slate-600"> — {a.issuer}</span>}
                        {a.date && <span className="text-slate-400"> ({a.date})</span>}
                      </div>
                    ))}
                  </div>
                </div>
              );

            default:
              return null;
          }
        })}
      </div>
    </div>
  );
};
