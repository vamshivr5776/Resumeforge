import React from 'react';
import { ResumeProfile } from '../../types/resume';
import { Mail, Phone, MapPin, Linkedin, Github, Globe, Award, Briefcase, GraduationCap, Code2, FolderGit2 } from 'lucide-react';

interface Props {
  resume: ResumeProfile;
}

export const SidebarTemplate: React.FC<Props> = ({ resume }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, achievements, sectionOrder, sectionVisibility, styling } = resume;
  const accent = styling?.accentColor || '#1d4ed8';

  return (
    <div
      id="resume-document"
      className="resume-paper bg-white text-slate-900 font-sans shadow-2xl rounded-sm max-w-[850px] mx-auto min-h-[1100px] flex flex-col md:flex-row text-[12.5px] leading-relaxed border border-slate-200/80 print:border-none print:shadow-none print:p-0"
    >
      {/* Left Sidebar Panel (35% width) */}
      <aside className="w-full md:w-[34%] bg-slate-50 border-r border-slate-200 p-6 md:p-8 flex flex-col gap-5 print:bg-slate-50">
        {/* Profile / Name */}
        <div className="space-y-1 pb-2 border-b border-slate-200">
          <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-600" style={{ color: accent }}>
            {personalInfo.professionalTitle || 'Professional Title'}
          </p>
        </div>

        {/* Contact Info */}
        <div className="space-y-2 text-xs text-slate-700">
          <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 pb-1 border-b border-slate-200">
            Contact
          </h2>
          <div className="space-y-2">
            {personalInfo.email && (
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
                <span className="break-all">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
                <span>{personalInfo.location}</span>
              </div>
            )}
            {personalInfo.linkedin && (
              <div className="flex items-center gap-2">
                <Linkedin className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
                <span className="truncate">{personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>
              </div>
            )}
            {personalInfo.github && (
              <div className="flex items-center gap-2">
                <Github className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
                <span className="truncate">{personalInfo.github.replace(/^https?:\/\//, '')}</span>
              </div>
            )}
            {personalInfo.portfolio && (
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} />
                <span className="truncate">{personalInfo.portfolio.replace(/^https?:\/\//, '')}</span>
              </div>
            )}
          </div>
        </div>

        {/* Skills in Sidebar */}
        {sectionVisibility.SKILLS && skills.length > 0 && (
          <div className="space-y-2">
            <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 pb-1 border-b border-slate-200 flex items-center gap-1.5">
              <Code2 className="w-3.5 h-3.5" style={{ color: accent }} />
              <span>Core Skills</span>
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s) => (
                <span
                  key={s.id}
                  className="bg-white border border-slate-200 text-slate-800 text-[11px] px-2 py-0.5 rounded font-medium shadow-xs"
                >
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Education in Sidebar */}
        {sectionVisibility.EDUCATION && education.length > 0 && (
          <div className="space-y-2">
            <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 pb-1 border-b border-slate-200 flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5" style={{ color: accent }} />
              <span>Education</span>
            </h2>
            <div className="space-y-3">
              {education.map((edu) => (
                <div key={edu.id} className="space-y-0.5 text-xs">
                  <div className="font-bold text-slate-900">{edu.degree}</div>
                  <div className="text-slate-600">{edu.institution}</div>
                  <div className="text-[11px] text-slate-500 font-medium">
                    {edu.startDate} – {edu.endDate}
                  </div>
                  {edu.gpa && <div className="text-[11px] font-semibold text-slate-700">GPA: {edu.gpa}</div>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Certifications in Sidebar */}
        {sectionVisibility.CERTIFICATIONS && certifications.length > 0 && (
          <div className="space-y-2">
            <h2 className="text-[11px] font-black uppercase tracking-wider text-slate-900 pb-1 border-b border-slate-200 flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5" style={{ color: accent }} />
              <span>Certifications</span>
            </h2>
            <div className="space-y-2">
              {certifications.map((c) => (
                <div key={c.id} className="text-xs">
                  <div className="font-bold text-slate-900 leading-snug">{c.name}</div>
                  <div className="text-[11px] text-slate-600">{c.issuingOrg} • {c.issueDate}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </aside>

      {/* Right Main Content Area (66% width) */}
      <main className="w-full md:w-[66%] p-6 md:p-8 flex flex-col gap-5">
        {/* Dynamic section rendering based on order */}
        {sectionOrder.map((sectionKey) => {
          if (!sectionVisibility[sectionKey]) return null;

          switch (sectionKey) {
            case 'SUMMARY':
              if (!summary) return null;
              return (
                <section key="summary" className="space-y-1.5">
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2 pb-1 border-b-2" style={{ borderColor: accent }}>
                    <span style={{ color: accent }}>Professional Summary</span>
                  </h2>
                  <p className="text-slate-700 leading-relaxed text-xs">{summary}</p>
                </section>
              );

            case 'EXPERIENCE':
              if (experiences.length === 0) return null;
              return (
                <section key="experience" className="space-y-3">
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2 pb-1 border-b-2" style={{ borderColor: accent }}>
                    <Briefcase className="w-3.5 h-3.5" style={{ color: accent }} />
                    <span style={{ color: accent }}>Experience</span>
                  </h2>
                  <div className="space-y-3.5">
                    {experiences.map((exp) => (
                      <div key={exp.id} className="space-y-1">
                        <div className="flex justify-between items-baseline flex-wrap">
                          <span className="font-bold text-slate-900 text-xs sm:text-sm">{exp.role}</span>
                          <span className="text-[11px] font-semibold text-slate-500">
                            {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate || 'Present'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center text-xs font-semibold" style={{ color: accent }}>
                          <span>{exp.company}</span>
                          {exp.location && <span className="text-slate-500 font-normal">{exp.location}</span>}
                        </div>
                        {exp.bullets.length > 0 && (
                          <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-xs">
                            {exp.bullets.map((b, i) => (
                              <li key={i}>{b}</li>
                            ))}
                          </ul>
                        )}
                        {exp.tools.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1">
                            {exp.tools.map((t, idx) => (
                              <span key={idx} className="bg-slate-100 text-slate-700 text-[10px] px-1.5 py-0.2 rounded font-medium">
                                {t}
                              </span>
                            ))}
                          </div>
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
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2 pb-1 border-b-2" style={{ borderColor: accent }}>
                    <FolderGit2 className="w-3.5 h-3.5" style={{ color: accent }} />
                    <span style={{ color: accent }}>Key Projects</span>
                  </h2>
                  <div className="space-y-3">
                    {projects.map((proj) => (
                      <div key={proj.id} className="space-y-1">
                        <div className="flex justify-between items-baseline flex-wrap">
                          <span className="font-bold text-slate-900 text-xs">{proj.name}</span>
                          <span className="text-[11px] text-slate-500">{proj.date}</span>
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
                </section>
              );

            case 'ACHIEVEMENTS':
              if (achievements.length === 0) return null;
              return (
                <section key="achievements" className="space-y-2">
                  <h2 className="text-xs font-black uppercase tracking-wider text-slate-900 flex items-center gap-2 pb-1 border-b-2" style={{ borderColor: accent }}>
                    <Award className="w-3.5 h-3.5" style={{ color: accent }} />
                    <span style={{ color: accent }}>Honors & Achievements</span>
                  </h2>
                  <div className="space-y-2">
                    {achievements.map((ach) => (
                      <div key={ach.id} className="text-xs">
                        <span className="font-bold text-slate-900">{ach.title}</span>
                        {ach.issuer && <span className="text-slate-600"> — {ach.issuer}</span>}
                        {ach.date && <span className="text-slate-400"> ({ach.date})</span>}
                        {ach.description && <p className="text-slate-600 mt-0.5">{ach.description}</p>}
                      </div>
                    ))}
                  </div>
                </section>
              );

            default:
              return null;
          }
        })}
      </main>
    </div>
  );
};
