import React from 'react';
import { ResumeProfile } from '../../types/resume';
import { Mail, Phone, MapPin, Linkedin, Github, Globe } from 'lucide-react';

interface Props {
  resume: ResumeProfile;
}

export const ModernTemplate: React.FC<Props> = ({ resume }) => {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, achievements, sectionOrder, sectionVisibility } = resume;

  return (
    <div id="resume-document" className="resume-paper bg-white text-slate-900 font-sans p-8 md:p-12 shadow-2xl rounded-sm max-w-[850px] mx-auto min-h-[1100px] flex flex-col gap-6 text-[13px] leading-relaxed border border-slate-200/80 print:border-none print:shadow-none print:p-0">
      {/* Header */}
      <header className="border-b-2 border-indigo-600 pb-4">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight font-heading">
          {personalInfo.fullName || 'Your Name'}
        </h1>
        <p className="text-sm font-semibold text-indigo-600 mt-1 uppercase tracking-wider">
          {personalInfo.professionalTitle || 'Professional Title'}
        </p>

        <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-3 text-xs text-slate-600">
          {personalInfo.email && (
            <div className="flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-indigo-600" />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-indigo-600" />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-indigo-600" />
              <span>{personalInfo.location}</span>
            </div>
          )}
          {personalInfo.linkedin && (
            <div className="flex items-center gap-1">
              <Linkedin className="w-3.5 h-3.5 text-indigo-600" />
              <span>{personalInfo.linkedin.replace(/^https?:\/\//, '')}</span>
            </div>
          )}
          {personalInfo.github && (
            <div className="flex items-center gap-1">
              <Github className="w-3.5 h-3.5 text-indigo-600" />
              <span>{personalInfo.github.replace(/^https?:\/\//, '')}</span>
            </div>
          )}
          {personalInfo.portfolio && (
            <div className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-indigo-600" />
              <span>{personalInfo.portfolio.replace(/^https?:\/\//, '')}</span>
            </div>
          )}
        </div>
      </header>

      {/* Sections dynamically rendered by sectionOrder & sectionVisibility */}
      {sectionOrder.map((sectionKey) => {
        if (!sectionVisibility[sectionKey]) return null;

        switch (sectionKey) {
          case 'SUMMARY':
            if (!summary) return null;
            return (
              <section key="summary" className="space-y-1.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-2">
                  <span>Professional Summary</span>
                  <div className="h-px bg-slate-200 flex-1" />
                </h2>
                <p className="text-slate-700 leading-normal">{summary}</p>
              </section>
            );

          case 'EXPERIENCE':
            if (experiences.length === 0) return null;
            return (
              <section key="experience" className="space-y-3">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-2">
                  <span>Experience</span>
                  <div className="h-px bg-slate-200 flex-1" />
                </h2>
                <div className="space-y-3.5">
                  {experiences.map((exp) => (
                    <div key={exp.id} className="space-y-1">
                      <div className="flex justify-between items-baseline flex-wrap">
                        <span className="font-bold text-slate-900 text-sm">{exp.role}</span>
                        <span className="text-xs font-medium text-slate-500">
                          {exp.startDate} – {exp.isCurrent ? 'Present' : exp.endDate || 'Present'}
                        </span>
                      </div>
                      <div className="flex justify-between items-center text-xs text-indigo-600 font-medium">
                        <span>{exp.company}</span>
                        {exp.location && <span className="text-slate-500 font-normal">{exp.location}</span>}
                      </div>
                      {exp.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-4 space-y-1 text-slate-700 text-[12.5px]">
                          {exp.bullets.map((b, i) => (
                            <li key={i} className="pl-0.5">{b}</li>
                          ))}
                        </ul>
                      )}
                      {exp.tools.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {exp.tools.map((tool, idx) => (
                            <span key={idx} className="bg-slate-100 text-slate-700 text-[10.5px] px-2 py-0.5 rounded font-medium">
                              {tool}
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
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-2">
                  <span>Projects</span>
                  <div className="h-px bg-slate-200 flex-1" />
                </h2>
                <div className="space-y-3">
                  {projects.map((proj) => (
                    <div key={proj.id} className="space-y-1">
                      <div className="flex justify-between items-baseline flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-slate-900 text-sm">{proj.name}</span>
                          {proj.role && <span className="text-xs text-slate-600">| {proj.role}</span>}
                        </div>
                        {proj.date && <span className="text-xs text-slate-500">{proj.date}</span>}
                      </div>
                      {proj.description && <p className="text-slate-700 text-xs italic">{proj.description}</p>}
                      {proj.bullets.length > 0 && (
                        <ul className="list-disc list-outside ml-4 space-y-0.5 text-slate-700 text-[12.5px]">
                          {proj.bullets.map((b, i) => (
                            <li key={i} className="pl-0.5">{b}</li>
                          ))}
                        </ul>
                      )}
                      {proj.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-1 pt-0.5">
                          {proj.technologies.map((t, idx) => (
                            <span key={idx} className="bg-indigo-50 text-indigo-700 text-[10px] px-1.5 py-0.5 rounded font-medium">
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

          case 'SKILLS':
            if (skills.length === 0) return null;
            return (
              <section key="skills" className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-2">
                  <span>Technical & Core Skills</span>
                  <div className="h-px bg-slate-200 flex-1" />
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {skills.map((skill) => (
                    <span
                      key={skill.id}
                      className="bg-slate-100 border border-slate-200/60 text-slate-800 text-xs px-2.5 py-1 rounded-md font-medium"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </section>
            );

          case 'EDUCATION':
            if (education.length === 0) return null;
            return (
              <section key="education" className="space-y-2.5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-2">
                  <span>Education</span>
                  <div className="h-px bg-slate-200 flex-1" />
                </h2>
                <div className="space-y-2">
                  {education.map((edu) => (
                    <div key={edu.id} className="space-y-0.5">
                      <div className="flex justify-between items-baseline flex-wrap">
                        <span className="font-bold text-slate-900 text-sm">{edu.institution}</span>
                        <span className="text-xs text-slate-500">
                          {edu.startDate} – {edu.endDate}
                        </span>
                      </div>
                      <div className="flex justify-between items-baseline text-xs">
                        <span className="text-indigo-600 font-medium">
                          {edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ''}
                        </span>
                        {edu.gpa && <span className="text-slate-600">GPA: {edu.gpa}</span>}
                      </div>
                      {edu.coursework && (
                        <p className="text-xs text-slate-600 mt-0.5">
                          <span className="font-semibold text-slate-700">Coursework: </span>
                          {edu.coursework}
                        </p>
                      )}
                      {edu.achievements && (
                        <p className="text-xs text-slate-600">
                          <span className="font-semibold text-slate-700">Honors: </span>
                          {edu.achievements}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'CERTIFICATIONS':
            if (certifications.length === 0) return null;
            return (
              <section key="certifications" className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-2">
                  <span>Certifications</span>
                  <div className="h-px bg-slate-200 flex-1" />
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
                  {certifications.map((cert) => (
                    <div key={cert.id} className="bg-slate-50 p-2 rounded border border-slate-100">
                      <div className="font-bold text-slate-900">{cert.name}</div>
                      <div className="text-slate-600 text-[11px] flex justify-between">
                        <span>{cert.issuingOrg}</span>
                        <span>{cert.issueDate}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );

          case 'ACHIEVEMENTS':
            if (achievements.length === 0) return null;
            return (
              <section key="achievements" className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 flex items-center gap-2">
                  <span>Achievements & Honors</span>
                  <div className="h-px bg-slate-200 flex-1" />
                </h2>
                <div className="space-y-1.5 text-xs">
                  {achievements.map((ach) => (
                    <div key={ach.id} className="space-y-0.5">
                      <div className="flex justify-between items-baseline font-bold text-slate-900">
                        <span>{ach.title}</span>
                        {ach.date && <span className="text-slate-500 font-normal text-[11px]">{ach.date}</span>}
                      </div>
                      <p className="text-slate-700">{ach.description}</p>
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
