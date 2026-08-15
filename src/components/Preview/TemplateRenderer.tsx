import React from 'react';
import { ResumeProfile } from '../../types/resume';
import { ModernTemplate } from './ModernTemplate';
import { ExecutiveTemplate } from './ExecutiveTemplate';
import { TechnicalTemplate } from './TechnicalTemplate';
import { AcademicTemplate } from './AcademicTemplate';
import { MinimalTemplate } from './MinimalTemplate';
import { SidebarTemplate } from './SidebarTemplate';
import { SwissGridTemplate } from './SwissGridTemplate';
import { CompactTemplate } from './CompactTemplate';
import { ElegantTemplate } from './ElegantTemplate';

interface Props {
  resume: ResumeProfile;
}

export const TemplateRenderer: React.FC<Props> = ({ resume }) => {
  const activeLayout = resume.styling?.layout || resume.templateType;

  switch (activeLayout) {
    case 'EXECUTIVE':
      return <ExecutiveTemplate resume={resume} />;
    case 'TECHNICAL':
      return <TechnicalTemplate resume={resume} />;
    case 'ACADEMIC':
      return <AcademicTemplate resume={resume} />;
    case 'MINIMAL':
      return <MinimalTemplate resume={resume} />;
    case 'SIDEBAR':
      return <SidebarTemplate resume={resume} />;
    case 'SWISS':
      return <SwissGridTemplate resume={resume} />;
    case 'COMPACT':
      return <CompactTemplate resume={resume} />;
    case 'ELEGANT':
      return <ElegantTemplate resume={resume} />;
    case 'TIMELINE':
      return <ModernTemplate resume={resume} />;
    case 'MODERN':
    default:
      return <ModernTemplate resume={resume} />;
  }
};
