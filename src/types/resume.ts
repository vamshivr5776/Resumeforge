export type ResumeTemplateType =
  | 'MODERN'
  | 'EXECUTIVE'
  | 'TECHNICAL'
  | 'ACADEMIC'
  | 'MINIMAL'
  | 'SIDEBAR'
  | 'SWISS'
  | 'TIMELINE'
  | 'COMPACT'
  | 'ELEGANT';

export type TemplateCategory =
  | 'Executive & Leadership'
  | 'Tech, Software & Engineering'
  | 'Finance, Banking & Accounting'
  | 'Creative, Design & Media'
  | 'Healthcare & Medical'
  | 'Academic & Research'
  | 'Legal & Government'
  | 'Sales, Marketing & Growth'
  | 'Minimalist & Pure ATS'
  | 'Startup & Founder'
  | 'International & European'
  | 'Operations & Project Management';

export interface ResumeStyling {
  layout: ResumeTemplateType;
  accentColor: string;
  fontFamily: 'sans' | 'serif' | 'mono' | 'display' | 'compact';
  spacing: 'compact' | 'standard' | 'spacious' | 'normal';
  headerStyle: 'left' | 'centered' | 'banner' | 'minimal' | 'split' | 'standard';
  dividerStyle: 'line' | 'bar' | 'hairline' | 'pill' | 'none';
  showIcons?: boolean;
}

export interface TemplateCatalogItem {
  id: string;
  name: string;
  category: TemplateCategory;
  tagline: string;
  atsScore: string;
  badge?: string;
  layout: ResumeTemplateType;
  accentColor: string;
  fontFamily: 'sans' | 'serif' | 'mono' | 'display' | 'compact';
  spacing: 'compact' | 'standard' | 'spacious';
  headerStyle: 'left' | 'centered' | 'banner' | 'minimal' | 'split';
  dividerStyle: 'line' | 'bar' | 'hairline' | 'pill' | 'none';
  popularity: number;
  featured?: boolean;
}

export type SectionType =
  | 'SUMMARY'
  | 'EXPERIENCE'
  | 'PROJECTS'
  | 'SKILLS'
  | 'EDUCATION'
  | 'CERTIFICATIONS'
  | 'ACHIEVEMENTS';

export type SkillCategory =
  | 'PROGRAMMING'
  | 'FRAMEWORKS'
  | 'TOOLS'
  | 'HARDWARE'
  | 'SOFT_SKILLS'
  | 'OTHER';

export type AchievementCategory =
  | 'AWARDS'
  | 'HACKATHONS'
  | 'SCHOLARSHIPS'
  | 'PUBLICATIONS'
  | 'LEADERSHIP'
  | 'VOLUNTEER';

export interface PersonalInfo {
  fullName: string;
  professionalTitle: string;
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
  portfolio: string;
  photoUri?: string | null;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location: string;
  startDate: string;
  endDate: string;
  isCurrent: boolean;
  bullets: string[];
  tools: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  gpa: string;
  coursework: string;
  achievements: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  isDetectedByAi?: boolean;
}

export interface ProjectItem {
  id: string;
  name: string;
  role: string;
  description: string;
  bullets: string[];
  technologies: string[];
  date: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface CertificationItem {
  id: string;
  name: string;
  issuingOrg: string;
  issueDate: string;
  credentialId: string;
  credentialUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  description: string;
  category: AchievementCategory;
  date: string;
  issuer: string;
}

export interface AtsBreakdown {
  skillsScore: number;
  keywordsScore: number;
  experienceScore: number;
  educationScore: number;
  formattingScore: number;
}

export interface JobTarget {
  jobTitle: string;
  company: string;
  fullDescription: string;
  seniority: string;
  domain: string;
  requiredSkills: string[];
  importantKeywords: string[];
  matchScore: number;
  breakdown: AtsBreakdown;
  missingKeywords: string[];
  recommendations: string[];
}

export interface ResumeProfile {
  id: string;
  title: string;
  targetRole: string;
  templateType: ResumeTemplateType;
  templateId?: string;
  styling?: ResumeStyling;
  updatedAt: number;
  atsScore: number;
  personalInfo: PersonalInfo;
  summary: string;
  experiences: ExperienceItem[];
  education: EducationItem[];
  skills: SkillItem[];
  projects: ProjectItem[];
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  jobTarget: JobTarget;
  sectionOrder: SectionType[];
  sectionVisibility: Record<SectionType, boolean>;
}

export interface BulletImprovementResult {
  originalText: string;
  improvedText: string;
  whyBetter: string;
  actionVerbUsed: string;
  metricPreserved: boolean;
}

export interface SummaryVariant {
  title: string;
  text: string;
  style: 'Impact & Results' | 'Leadership & Vision' | 'Technical Specialist' | 'Concise & Direct';
}

export interface ResumeHealth {
  overallScore: number;
  contentScore: number;
  clarityScore: number;
  atsCompatibilityScore: number;
  relevanceScore: number;
  strengths: string[];
  weaknesses: string[];
  highImpactRecommendations: string[];
  mediumImpactRecommendations: string[];
  optionalRecommendations: string[];
}
