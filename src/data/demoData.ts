import { ResumeProfile } from '../types/resume';

export const alexMorganResume: ResumeProfile = {
  id: 'demo-alex-morgan',
  title: 'Software Engineer (Full-Stack)',
  targetRole: 'Full-Stack Software Engineer',
  templateType: 'MODERN',
  updatedAt: Date.now(),
  atsScore: 89,
  personalInfo: {
    fullName: 'Alex Morgan',
    professionalTitle: 'Full-Stack Software Engineer & Distributed Systems Developer',
    email: 'alex.morgan@university.edu',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexmorgan-dev',
    github: 'github.com/alexmorgan-ai',
    portfolio: 'alexmorgan.tech',
  },
  summary:
    'Enthusiastic Computer Science senior with hands-on experience building scalable web applications, distributed microservices, and AI-assisted tools. Proven ability to architect responsive frontends and resilient backend REST APIs through multiple hackathon wins and production internship contributions.',
  experiences: [
    {
      id: 'exp-1',
      company: 'Nexus Cloud Technologies',
      role: 'Software Engineering Intern',
      location: 'San Francisco, CA (Hybrid)',
      startDate: 'Jun 2025',
      endDate: 'Aug 2025',
      isCurrent: false,
      bullets: [
        'Architected and deployed 4 serverless REST API endpoints using TypeScript and Node.js, reducing latency by 28% for real-time telemetry pipelines.',
        'Collaborated with senior engineers to implement automated CI/CD GitHub Actions workflows, streamlining deployment cycles across staging and production clusters.',
        'Authored comprehensive unit and integration test suites achieving 89% code coverage with Jest and Supertest.',
      ],
      tools: ['TypeScript', 'Node.js', 'Express', 'Docker', 'PostgreSQL', 'GitHub Actions'],
    },
    {
      id: 'exp-2',
      company: 'CS Department, State University',
      role: 'Undergraduate Teaching Assistant',
      location: 'Campus',
      startDate: 'Sep 2024',
      endDate: 'May 2025',
      isCurrent: false,
      bullets: [
        'Mentored 60+ students weekly in Data Structures & Algorithms, debugging Java/C++ memory management and algorithmic complexity.',
        'Conducted weekly lab review sessions and graded programming assignments with constructive architectural feedback.',
      ],
      tools: ['Java', 'C++', 'Algorithms', 'Git'],
    },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      fieldOfStudy: 'Computer Science',
      startDate: 'Aug 2022',
      endDate: 'May 2026',
      gpa: '3.84 / 4.0',
      coursework:
        'Distributed Systems, Data Structures, Operating Systems, Database Management, Cloud Computing, Artificial Intelligence',
      achievements: "Dean's Honors List (6 consecutive semesters), Upsilon Pi Epsilon Honor Society",
    },
  ],
  skills: [
    { id: 'sk-1', name: 'TypeScript', category: 'PROGRAMMING' },
    { id: 'sk-2', name: 'Python', category: 'PROGRAMMING' },
    { id: 'sk-3', name: 'Java', category: 'PROGRAMMING' },
    { id: 'sk-4', name: 'C++', category: 'PROGRAMMING' },
    { id: 'sk-5', name: 'SQL', category: 'PROGRAMMING' },
    { id: 'sk-6', name: 'React', category: 'FRAMEWORKS' },
    { id: 'sk-7', name: 'Node.js', category: 'FRAMEWORKS' },
    { id: 'sk-8', name: 'Next.js', category: 'FRAMEWORKS' },
    { id: 'sk-9', name: 'Express', category: 'FRAMEWORKS' },
    { id: 'sk-10', name: 'Tailwind CSS', category: 'FRAMEWORKS' },
    { id: 'sk-11', name: 'FastAPI', category: 'FRAMEWORKS' },
    { id: 'sk-12', name: 'Docker', category: 'TOOLS' },
    { id: 'sk-13', name: 'Git & GitHub', category: 'TOOLS' },
    { id: 'sk-14', name: 'PostgreSQL', category: 'TOOLS' },
    { id: 'sk-15', name: 'Redis', category: 'TOOLS' },
    { id: 'sk-16', name: 'AWS (S3, Lambda)', category: 'TOOLS' },
    { id: 'sk-17', name: 'System Architecture', category: 'SOFT_SKILLS' },
    { id: 'sk-18', name: 'Agile / Scrum', category: 'SOFT_SKILLS' },
  ],
  projects: [
    {
      id: 'proj-1',
      name: 'Distributed Real-Time Code Collaboration Engine',
      role: 'Full-Stack Architect',
      description:
        'Collaborative web IDE with WebSockets, CRDT conflict resolution, and containerized code execution.',
      bullets: [
        'Engineered WebSocket synchronization engine handling 50+ concurrent editors per workspace with sub-30ms operational transform delay.',
        'Integrated isolated Docker sandbox containers to securely compile and execute Python, JS, and C++ code on demand.',
      ],
      technologies: ['React', 'TypeScript', 'Node.js', 'Docker', 'WebSockets', 'Redis'],
      date: 'Oct 2024',
      liveUrl: 'https://codecollab.dev',
      githubUrl: 'https://github.com/alexmorgan-ai/code-collab',
    },
    {
      id: 'proj-2',
      name: 'Autonomous Maze-Solving Robot',
      role: 'Lead Embedded & Algorithm Engineer',
      description:
        'Designed an autonomous mobile robot navigating complex mazes with real-time flood-fill pathfinding.',
      bullets: [
        'Engineered dual PID motor controller and IR sensor array on ESP32 microcontroller, processing sensor input at 50Hz.',
        'Implemented optimized flood-fill routing algorithm in C++, resolving shortest path calculations in under 120ms.',
      ],
      technologies: ['C++', 'ESP32', 'Arduino', 'PID Control', 'Hardware UART'],
      date: 'Jan 2025',
      githubUrl: 'https://github.com/alexmorgan-ai/maze-bot',
    },
  ],
  certifications: [
    {
      id: 'cert-1',
      name: 'AWS Certified Cloud Practitioner',
      issuingOrg: 'Amazon Web Services',
      issueDate: 'Dec 2024',
      credentialId: 'AWS-CCP-984210',
      credentialUrl: 'https://aws.amazon.com/verify',
    },
  ],
  achievements: [
    {
      id: 'ach-1',
      title: '1st Place Winner - CalHacks AI Division',
      description:
        'Built an open-source assistive visual navigation tool using multimodal AI for visually impaired individuals, selected 1st out of 320 teams.',
      category: 'HACKATHONS',
      date: 'Nov 2024',
      issuer: 'Major League Hacking',
    },
    {
      id: 'ach-2',
      title: 'National Merit & Presidential STEM Scholar',
      description:
        'Awarded competitive academic scholarship for excellence in undergraduate computer science and STEM leadership.',
      category: 'SCHOLARSHIPS',
      date: 'Aug 2022',
      issuer: 'National Merit Foundation',
    },
  ],
  jobTarget: {
    jobTitle: 'Junior / Associate Full-Stack Software Engineer',
    company: 'CloudScale AI',
    fullDescription: `We are seeking a talented Junior Full-Stack Software Engineer to build next-generation cloud interfaces and high-performance backend systems.

Responsibilities:
- Build reliable, performant web applications using TypeScript, React, and Node.js.
- Design and integrate RESTful APIs and microservices connected to PostgreSQL databases.
- Write clean, maintainable, tested code with automated CI/CD workflows.
- Collaborate with product designers and cloud engineers in an agile environment.

Requirements:
- Bachelor's degree in Computer Science, Software Engineering, or related technical field.
- Proficiency in modern JavaScript/TypeScript, Python, and SQL.
- Familiarity with containerization (Docker), Git, and cloud services (AWS or GCP).
- Strong problem-solving abilities, algorithm understanding, and clear communication.
- Bonus: Experience with WebSockets, microservices, or AI SDK integrations.`,
    seniority: 'Entry-Level / Junior',
    domain: 'Cloud & Web Platforms',
    requiredSkills: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST APIs', 'Docker', 'Git', 'AWS', 'CI/CD'],
    importantKeywords: ['TypeScript', 'React', 'REST APIs', 'Node.js', 'PostgreSQL', 'Docker', 'CI/CD', 'WebSockets', 'Agile'],
    matchScore: 89,
    breakdown: {
      skillsScore: 92,
      keywordsScore: 86,
      experienceScore: 85,
      educationScore: 95,
      formattingScore: 90,
    },
    missingKeywords: ['REST APIs (explicit heading)', 'CI/CD Deployment Pipelines'],
    recommendations: [
      'Explicitly highlight your REST API design experience in project bullets.',
      'Ensure your GitHub links and portfolio are front and center for entry-level tech roles.',
      'Emphasize your unit testing (Jest) & CI/CD workflow achievements.',
    ],
  },
  sectionOrder: [
    'SUMMARY',
    'EXPERIENCE',
    'PROJECTS',
    'SKILLS',
    'EDUCATION',
    'CERTIFICATIONS',
    'ACHIEVEMENTS',
  ],
  sectionVisibility: {
    SUMMARY: true,
    EXPERIENCE: true,
    PROJECTS: true,
    SKILLS: true,
    EDUCATION: true,
    CERTIFICATIONS: true,
    ACHIEVEMENTS: true,
  },
};

export const sophiaChenResume: ResumeProfile = {
  id: 'demo-sophia-chen',
  title: 'Principal Product Manager',
  targetRole: 'Senior / Principal Product Manager',
  templateType: 'EXECUTIVE',
  updatedAt: Date.now(),
  atsScore: 94,
  personalInfo: {
    fullName: 'Sophia Chen',
    professionalTitle: 'Senior Product Manager | Enterprise SaaS & Growth',
    email: 'sophia.chen@executive-lead.com',
    phone: '+1 (555) 890-1234',
    location: 'New York, NY',
    linkedin: 'linkedin.com/in/sophiachen-pm',
    github: '',
    portfolio: 'sophiachen.fyi',
  },
  summary:
    'Customer-obsessed Product Leader with 7+ years delivering high-impact enterprise B2B SaaS platforms. Speaheaded 0-to-1 product strategy yielding $14M ARR growth, scaling retention by 34%, and leading cross-functional teams of 25+ engineers and designers.',
  experiences: [
    {
      id: 'sc-exp-1',
      company: 'Apex Enterprise Software',
      role: 'Senior Product Manager, Core Platform',
      location: 'New York, NY',
      startDate: 'Jan 2022',
      endDate: 'Present',
      isCurrent: true,
      bullets: [
        'Led product vision and roadmap for flagship analytics platform, scaling customer base from 120 to 850 enterprise accounts and adding $14M in incremental ARR.',
        'Championed customer discovery with 60+ Fortune 500 CIOs, defining automated workflow features that cut churn by 34% YoY.',
        'Established quantitative product metric framework (OKR/KPI tracking) across 4 engineering squads, improving sprint velocity by 22%.',
      ],
      tools: ['Mixpanel', 'Jira', 'Figma', 'Amplitude', 'SQL', 'ProductBoard'],
    },
    {
      id: 'sc-exp-2',
      company: 'Vanguard FinTech Labs',
      role: 'Product Manager, Growth & Onboarding',
      location: 'Boston, MA',
      startDate: 'Jun 2018',
      endDate: 'Dec 2021',
      isCurrent: false,
      bullets: [
        'Redesigned user onboarding flow through rigorous multivariate A/B testing, driving 42% lift in Day-30 activation rate.',
        'Collaborated with compliance and fraud teams to launch automated KYC verification, decreasing customer onboarding friction by 65%.',
      ],
      tools: ['Optimizely', 'SQL', 'Looker', 'Tableau', 'Segment'],
    },
  ],
  education: [
    {
      id: 'sc-edu-1',
      institution: 'Columbia Business School',
      degree: 'Master of Business Administration (MBA)',
      fieldOfStudy: 'Product Strategy & Technology Management',
      startDate: 'Aug 2016',
      endDate: 'May 2018',
      gpa: '3.90 / 4.0',
      coursework: 'Strategic Leadership, Data-Driven Marketing, Operations',
      achievements: 'Dean’s Honor Society, Venture Capital Fellow',
    },
  ],
  skills: [
    { id: 'sc-sk-1', name: 'Product Strategy & Roadmapping', category: 'SOFT_SKILLS' },
    { id: 'sc-sk-2', name: 'Enterprise SaaS Metrics (ARR, NRR)', category: 'OTHER' },
    { id: 'sc-sk-3', name: 'A/B Testing & Experimentation', category: 'TOOLS' },
    { id: 'sc-sk-4', name: 'SQL & Data Analysis', category: 'PROGRAMMING' },
    { id: 'sc-sk-5', name: 'Cross-Functional Leadership', category: 'SOFT_SKILLS' },
    { id: 'sc-sk-6', name: 'User Research & Personas', category: 'SOFT_SKILLS' },
    { id: 'sc-sk-7', name: 'Agile/Scrum Management', category: 'SOFT_SKILLS' },
    { id: 'sc-sk-8', name: 'Amplitude / Mixpanel', category: 'TOOLS' },
  ],
  projects: [],
  certifications: [
    {
      id: 'sc-cert-1',
      name: 'Pragmatic Certified Product Executive',
      issuingOrg: 'Pragmatic Institute',
      issueDate: '2021',
      credentialId: 'PMC-849102',
    },
  ],
  achievements: [
    {
      id: 'sc-ach-1',
      title: 'Top 40 Product Leaders Under 40',
      description: 'Recognized by Product Coalition for transformative product outcomes in B2B analytics.',
      category: 'AWARDS',
      date: '2023',
      issuer: 'Product Coalition',
    },
  ],
  jobTarget: {
    jobTitle: 'Director of Product Management',
    company: 'NextGen SaaS',
    fullDescription: 'Seeking an experienced Director of Product Management to guide enterprise growth.',
    seniority: 'Director / Executive',
    domain: 'Enterprise B2B',
    requiredSkills: ['Product Strategy', 'Roadmapping', 'Cross-Functional Leadership', 'Enterprise SaaS', 'Data Analysis'],
    importantKeywords: ['ARR', 'NRR', 'Retention', 'Roadmap', 'Strategy', 'Executive Presentation'],
    matchScore: 94,
    breakdown: {
      skillsScore: 95,
      keywordsScore: 93,
      experienceScore: 96,
      educationScore: 94,
      formattingScore: 92,
    },
    missingKeywords: ['Zero-Trust compliance'],
    recommendations: ['Add explicit mention of cross-department executive stakeholder buy-in.'],
  },
  sectionOrder: [
    'SUMMARY',
    'EXPERIENCE',
    'EDUCATION',
    'SKILLS',
    'CERTIFICATIONS',
    'ACHIEVEMENTS',
    'PROJECTS',
  ],
  sectionVisibility: {
    SUMMARY: true,
    EXPERIENCE: true,
    PROJECTS: false,
    SKILLS: true,
    EDUCATION: true,
    CERTIFICATIONS: true,
    ACHIEVEMENTS: true,
  },
};

export const sampleJobDescriptions = [
  {
    title: 'Full-Stack Software Engineer',
    company: 'Stripe / Modern Fintech',
    description: `Role: Full-Stack Software Engineer
Company: Stripe / Fintech Tech
Requirements:
- 0-3 years experience with TypeScript, React, Node.js, and SQL databases.
- Experience architecting RESTful APIs and asynchronous background jobs.
- Solid understanding of data structures, algorithms, and distributed systems.
- Familiarity with Docker, CI/CD pipelines, and cloud environments (AWS/GCP).
- Excellent team collaboration and clean documentation.`,
  },
  {
    title: 'AI / ML Platform Engineer',
    company: 'Anthropic / OpenAI Ecosystem',
    description: `Role: AI Platform Engineer
Requirements:
- Experience building full-stack applications integrating LLMs, embeddings, and vector databases.
- Strong proficiency in Python, TypeScript, and modern frontends (React, Tailwind).
- Background in optimizing inference latency, prompt engineering, and RAG pipelines.
- Familiarity with Kubernetes, Docker, and scalable microservice architectures.`,
  },
  {
    title: 'Senior Product Manager',
    company: 'Cloudflare / SaaS',
    description: `Role: Senior Product Manager - Developer Experience
Requirements:
- 4+ years leading product initiatives in developer tools or cloud infrastructure.
- Deep expertise in developer ergonomics, API design, and telemetry.
- Proven track record of shipping successful 0-to-1 features with measurable revenue impact.
- Strong analytical chops (SQL, Amplitude, BigQuery) and executive communication.`,
  },
];
