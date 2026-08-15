package com.example.data.model

object DemoData {

    fun createAlexMorganResume(): ResumeProfile {
        return ResumeProfile(
            id = "demo-alex-morgan",
            title = "Software Engineer (New Grad)",
            targetRole = "Full-Stack Software Engineer",
            templateType = ResumeTemplateType.MODERN,
            updatedAt = System.currentTimeMillis(),
            atsScore = 88,
            personalInfo = PersonalInfo(
                fullName = "Alex Morgan",
                professionalTitle = "Software Engineering Student & Full-Stack Developer",
                email = "alex.morgan@university.edu",
                phone = "+1 (555) 234-5678",
                location = "San Francisco, CA",
                linkedin = "linkedin.com/in/alexmorgan-dev",
                github = "github.com/alexmorgan-ai",
                portfolio = "alexmorgan.tech"
            ),
            summary = "Enthusiastic Computer Science senior with hands-on experience building scalable web applications, distributed microservices, and AI-assisted tools. Proven ability to architect responsive frontends and resilient backend REST APIs through multiple hackathon wins and production internship contributions.",
            experiences = listOf(
                ExperienceItem(
                    id = "exp-1",
                    company = "Nexus Cloud Technologies",
                    role = "Software Engineering Intern",
                    location = "San Francisco, CA (Hybrid)",
                    startDate = "Jun 2025",
                    endDate = "Aug 2025",
                    isCurrent = false,
                    bullets = listOf(
                        "Architected and deployed 4 serverless REST API endpoints using TypeScript and Node.js, reducing latency by 28% for real-time telemetry pipelines.",
                        "Collaborated with senior engineers to implement automated CI/CD GitHub Actions workflows, streamlining deployment cycles across staging and production clusters.",
                        "Authored comprehensive unit and integration test suites achieving 89% code coverage with Jest and Supertest."
                    ),
                    tools = listOf("TypeScript", "Node.js", "Express", "Docker", "PostgreSQL", "GitHub Actions")
                ),
                ExperienceItem(
                    id = "exp-2",
                    company = "CS Department, State University",
                    role = "Undergraduate Teaching Assistant",
                    location = "Campus",
                    startDate = "Sep 2024",
                    endDate = "May 2025",
                    isCurrent = false,
                    bullets = listOf(
                        "Mentored 60+ students weekly in Data Structures & Algorithms, debugging Java/C++ memory management and algorithmic complexity.",
                        "Conducted weekly lab review sessions and graded programming assignments with constructive architectural feedback."
                    ),
                    tools = listOf("Java", "C++", "Algorithms", "Git")
                )
            ),
            education = listOf(
                EducationItem(
                    id = "edu-1",
                    institution = "University of California, Berkeley",
                    degree = "Bachelor of Science",
                    fieldOfStudy = "Computer Science",
                    startDate = "Aug 2022",
                    endDate = "May 2026",
                    gpa = "3.84 / 4.0",
                    coursework = "Distributed Systems, Data Structures, Operating Systems, Database Management, Cloud Computing, Artificial Intelligence",
                    achievements = "Dean's Honors List (6 consecutive semesters), Upsilon Pi Epsilon Honor Society"
                )
            ),
            skills = listOf(
                SkillItem(name = "TypeScript", category = SkillCategory.PROGRAMMING),
                SkillItem(name = "Python", category = SkillCategory.PROGRAMMING),
                SkillItem(name = "Java", category = SkillCategory.PROGRAMMING),
                SkillItem(name = "C++", category = SkillCategory.PROGRAMMING),
                SkillItem(name = "SQL", category = SkillCategory.PROGRAMMING),
                SkillItem(name = "React", category = SkillCategory.FRAMEWORKS),
                SkillItem(name = "Node.js", category = SkillCategory.FRAMEWORKS),
                SkillItem(name = "Next.js", category = SkillCategory.FRAMEWORKS),
                SkillItem(name = "Express", category = SkillCategory.FRAMEWORKS),
                SkillItem(name = "Tailwind CSS", category = SkillCategory.FRAMEWORKS),
                SkillItem(name = "FastAPI", category = SkillCategory.FRAMEWORKS),
                SkillItem(name = "Docker", category = SkillCategory.TOOLS),
                SkillItem(name = "Git & GitHub", category = SkillCategory.TOOLS),
                SkillItem(name = "PostgreSQL", category = SkillCategory.TOOLS),
                SkillItem(name = "Redis", category = SkillCategory.TOOLS),
                SkillItem(name = "AWS (S3, Lambda)", category = SkillCategory.TOOLS),
                SkillItem(name = "Arduino & ESP32", category = SkillCategory.HARDWARE),
                SkillItem(name = "System Architecture", category = SkillCategory.SOFT_SKILLS),
                SkillItem(name = "Agile / Scrum", category = SkillCategory.SOFT_SKILLS),
                SkillItem(name = "Technical Writing", category = SkillCategory.SOFT_SKILLS)
            ),
            projects = listOf(
                ProjectItem(
                    id = "proj-1",
                    name = "Autonomous Maze-Solving Robot",
                    role = "Lead Embedded & Algorithm Engineer",
                    description = "Designed an autonomous mobile robot navigating complex mazes with real-time flood-fill pathfinding.",
                    bullets = listOf(
                        "Engineered dual PID motor controller and IR sensor array on ESP32 microcontroller, processing sensor input at 50Hz.",
                        "Implemented optimized flood-fill routing algorithm in C++, resolving shortest path calculations in under 120ms."
                    ),
                    technologies = listOf("C++", "ESP32", "Arduino", "PID Control", "Hardware UART"),
                    date = "Jan 2025",
                    githubUrl = "github.com/alexmorgan-ai/maze-bot"
                ),
                ProjectItem(
                    id = "proj-2",
                    name = "Distributed Real-Time Code Collaboration Engine",
                    role = "Full-Stack Architect",
                    description = "Collaborative web IDE with WebSockets, CRDT conflict resolution, and containerized code execution.",
                    bullets = listOf(
                        "Engineered WebSocket synchronization engine handling 50+ concurrent editors per workspace with sub-30ms operational transform delay.",
                        "Integrated isolated Docker sandbox containers to securely compile and execute Python, JS, and C++ code on demand."
                    ),
                    technologies = listOf("React", "TypeScript", "Node.js", "Docker", "WebSockets", "Redis"),
                    date = "Oct 2024",
                    liveUrl = "codecollab.dev",
                    githubUrl = "github.com/alexmorgan-ai/code-collab"
                )
            ),
            certifications = listOf(
                CertificationItem(
                    id = "cert-1",
                    name = "AWS Certified Cloud Practitioner",
                    issuingOrg = "Amazon Web Services",
                    issueDate = "Dec 2024",
                    credentialId = "AWS-CCP-984210",
                    credentialUrl = "aws.amazon.com/verify"
                )
            ),
            achievements = listOf(
                AchievementItem(
                    id = "ach-1",
                    title = "1st Place Winner - CalHacks AI Division",
                    description = "Built an open-source assistive visual navigation tool using multimodal AI for visually impaired individuals, selected 1st out of 320 teams.",
                    category = AchievementCategory.HACKATHONS,
                    date = "Nov 2024",
                    issuer = "Major League Hacking"
                ),
                AchievementItem(
                    id = "ach-2",
                    title = "National Merit & Presidential STEM Scholar",
                    description = "Awarded competitive academic scholarship for excellence in undergraduate computer science and STEM leadership.",
                    category = AchievementCategory.SCHOLARSHIPS,
                    date = "Aug 2022",
                    issuer = "National Merit Foundation"
                )
            ),
            jobTarget = JobTarget(
                jobTitle = "Junior / Associate Full-Stack Software Engineer",
                company = "CloudScale AI",
                fullDescription = """
We are seeking a talented Junior Full-Stack Software Engineer to build next-generation cloud interfaces and high-performance backend systems.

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
- Bonus: Experience with WebSockets, microservices, or AI SDK integrations.
                """.trimIndent(),
                seniority = "Entry-Level / Junior",
                domain = "Cloud & Web Platforms",
                requiredSkills = listOf("TypeScript", "React", "Node.js", "PostgreSQL", "REST APIs", "Docker", "Git", "AWS", "CI/CD"),
                importantKeywords = listOf("TypeScript", "React", "REST APIs", "Node.js", "PostgreSQL", "Docker", "CI/CD", "WebSockets", "Agile"),
                matchScore = 88,
                breakdown = AtsBreakdown(
                    skillsScore = 92,
                    keywordsScore = 86,
                    experienceScore = 84,
                    educationScore = 95,
                    formattingScore = 90
                ),
                missingKeywords = listOf("REST APIs (explicit heading)", "CI/CD Deployment Pipelines"),
                recommendations = listOf(
                    "Explicitly highlight your REST API design experience in project bullets.",
                    "Ensure your GitHub links and portfolio are front and center for entry-level tech roles.",
                    "Emphasize your unit testing (Jest) & CI/CD workflow achievements."
                )
            )
        )
    }

    val sampleJobDescriptions = listOf(
        "Full-Stack Software Engineer" to """
Role: Full-Stack Software Engineer
Company: Stripe / Fintech Tech
Requirements:
- 0-3 years experience with TypeScript, React, Node.js, and SQL databases.
- Experience architecting RESTful APIs and asynchronous background jobs.
- Solid understanding of data structures, algorithms, and distributed systems.
- Familiarity with Docker, CI/CD pipelines, and cloud environments (AWS/GCP).
- Excellent team collaboration and clean documentation.
        """.trimIndent(),
        "AI / ML Systems Engineer" to """
Role: AI Platform Engineer
Company: Anthropic / OpenAI ecosystem
Requirements:
- Strong Python, TypeScript, and FastAPI development experience.
- Understanding of LLM integrations, prompt engineering, embeddings, and vector databases.
- Experience building full-stack interfaces with React or Next.js.
- Strong grounding in CS fundamentals, distributed data pipelines, and Docker.
        """.trimIndent(),
        "Frontend React Developer" to """
Role: Frontend Engineer
Company: Linear / Figma style product
Requirements:
- Deep expertise in React 19, TypeScript, Tailwind CSS, and state management.
- Passion for 60fps animations, keyboard navigation, and responsive micro-interactions.
- Experience with WebSockets, optimistic UI updates, and accessibility standards.
        """.trimIndent()
    )
}
