package com.example.ai

import com.example.data.model.ResumeProfile

object Prompts {

    const val HALLUCINATION_RULE = """
CRITICAL HALLUCINATION CONSTRAINTS:
1. NEVER invent employment, companies, job titles, or dates.
2. NEVER invent education, degrees, GPAs, or universities.
3. NEVER invent certifications or credentials.
4. NEVER invent fake metrics, percentages, revenue figures, or performance stats if not provided.
5. NEVER add skills the candidate did not mention or imply.
6. Preserve all real numbers, technologies, and facts provided by the candidate.
7. Return strictly valid JSON when asked.
"""

    fun summaryPrompt(profile: ResumeProfile, targetRole: String, customInstructions: String = ""): String {
        return """
You are an expert executive resume writer and ATS specialist.
Generate 3 distinct, high-impact professional summary options for this candidate targeting the role: "$targetRole".

Candidate Context:
Name: ${profile.personalInfo.fullName}
Current Title: ${profile.personalInfo.professionalTitle}
Key Skills: ${profile.skills.take(10).joinToString(", ") { it.name }}
Recent Experience: ${profile.experiences.take(2).joinToString("; ") { "${it.role} at ${it.company}" }}
Education: ${profile.education.firstOrNull()?.let { "${it.degree} in ${it.fieldOfStudy} from ${it.institution}" } ?: "Not specified"}
Current Summary (if any): ${profile.summary}
${if (customInstructions.isNotBlank()) "User Request: $customInstructions" else ""}

$HALLUCINATION_RULE

Return ONLY a JSON array with 3 variants in this exact format:
[
  {
    "title": "Achievement & Impact Focused",
    "text": "...",
    "style": "Highlighting quantifiable results and project execution"
  },
  {
    "title": "Technical & Systems Focused",
    "text": "...",
    "style": "Emphasizing core technologies, algorithms and engineering depth"
  },
  {
    "title": "Concise & Modern ATS",
    "text": "...",
    "style": "High-density keyword optimized for quick scanning"
  }
]
"""
    }

    fun bulletImprovementPrompt(
        bulletText: String,
        roleContext: String,
        companyContext: String,
        mode: String,
        targetJob: String = ""
    ): String {
        return """
You are a senior tech recruiter and resume optimization engineer.
Improve the following resume bullet point using the formula: [Strong Action Verb] + [Specific Task / System] + [Quantifiable Impact or Purpose].

Original Bullet: "$bulletText"
Role: $roleContext
Company / Project: $companyContext
Target Role: $targetJob
Improvement Focus: $mode (Options: Concise, Professional, Achievement-Focused, ATS Optimized, Action Verbs)

$HALLUCINATION_RULE
Rule: If the user provided numbers (e.g. 28%, 60+, 50Hz), keep them. Do not fabricate new numbers.

Return ONLY valid JSON:
{
  "originalText": "${bulletText.replace("\"", "\\\"")}",
  "improvedText": "High-impact rewritten single bullet line",
  "whyBetter": "Explanation of what changed (e.g. Replaced weak verb with strong action verb, structured task and outcome clearly for ATS indexing).",
  "actionVerbUsed": "Verb (e.g. Architected, Engineered, Spearheaded)",
  "metricPreserved": true
}
"""
    }

    fun projectDescriptionPrompt(projectName: String, notes: String, techStack: String): String {
        return """
You are an engineering career coach. Convert this project overview into 2-3 crisp, professional resume bullet points.
Project: $projectName
Technologies: $techStack
Rough Description / Notes: $notes

$HALLUCINATION_RULE

Return ONLY valid JSON:
{
  "improvedDescription": "A concise 1-2 sentence overview of the project architecture and goal.",
  "bullets": [
    "Bullet 1 with strong technical action verb and architecture detail",
    "Bullet 2 with performance, feature delivery, or engineering highlight"
  ]
}
"""
    }

    fun extractSkillsPrompt(profileText: String): String {
        return """
Analyze this resume text and extract all technical and domain skills mentioned.
Group them into standard categories.

Resume Data:
$profileText

$HALLUCINATION_RULE
Do not invent skills that cannot be logically inferred from the text.

Return ONLY valid JSON:
{
  "skills": [
    { "name": "Python", "category": "PROGRAMMING" },
    { "name": "React", "category": "FRAMEWORKS" },
    { "name": "Docker", "category": "TOOLS" },
    { "name": "Git", "category": "TOOLS" },
    { "name": "Arduino", "category": "HARDWARE" },
    { "name": "System Architecture", "category": "SOFT_SKILLS" }
  ]
}
Note: category must be one of: PROGRAMMING, FRAMEWORKS, TOOLS, HARDWARE, SOFT_SKILLS, OTHER.
"""
    }

    fun jobAnalysisPrompt(jobDescription: String, profile: ResumeProfile): String {
        val resumeSummary = """
Candidate: ${profile.personalInfo.fullName} (${profile.personalInfo.professionalTitle})
Skills: ${profile.skills.joinToString(", ") { it.name }}
Experiences: ${profile.experiences.joinToString(" | ") { "${it.role} at ${it.company}: " + it.bullets.joinToString("; ") }}
Projects: ${profile.projects.joinToString(" | ") { "${it.name}: " + it.bullets.joinToString("; ") }}
Education: ${profile.education.joinToString(" | ") { "${it.degree} in ${it.fieldOfStudy}, ${it.institution}" }}
"""

        return """
You are an advanced ATS (Applicant Tracking System) and Career Intelligence Engine.
Analyze the following Job Description against the candidate's Resume.

Job Description:
$jobDescription

Candidate Resume:
$resumeSummary

$HALLUCINATION_RULE

Evaluate match rigorously. Return ONLY valid JSON:
{
  "jobTitle": "Extracted target title",
  "company": "Extracted company if available or Target Employer",
  "seniority": "e.g. Entry-Level, Mid-Level, Senior, Lead",
  "domain": "e.g. Cloud Infrastructure, Full-Stack Web, Embedded Systems",
  "requiredSkills": ["Skill 1", "Skill 2", "Skill 3", "Skill 4"],
  "importantKeywords": ["Keyword 1", "Keyword 2", "Keyword 3"],
  "matchScore": 85,
  "breakdown": {
    "skillsScore": 90,
    "keywordsScore": 80,
    "experienceScore": 85,
    "educationScore": 95,
    "formattingScore": 90
  },
  "missingKeywords": ["Keywords in job not found or weak in resume"],
  "recommendations": [
    "High impact recommendation 1",
    "High impact recommendation 2",
    "Medium impact recommendation 3"
  ]
}
"""
    }

    fun tailoringPrompt(jobDescription: String, profile: ResumeProfile): String {
        return """
You are an expert resume optimizer. Tailor the candidate's resume for this specific job description while strictly adhering to factual truth.

Job Description:
$jobDescription

Candidate Resume:
Summary: ${profile.summary}
Skills: ${profile.skills.joinToString(", ") { it.name }}
Experiences:
${profile.experiences.joinToString("\n") { "- ${it.role} at ${it.company}: ${it.bullets.joinToString(" | ")}" }}

$HALLUCINATION_RULE
Do NOT invent new jobs, fake degrees, or false metrics. Re-phrase existing accomplishments to align with job keywords and prioritize relevant skills.

Return ONLY valid JSON:
{
  "changesCount": 6,
  "optimizedSummary": "Tailored executive summary reflecting the target role's core keywords...",
  "changeLogs": [
    "Re-aligned professional summary around cloud and distributed systems keywords",
    "Rewrote 3 experience bullet points to emphasize RESTful APIs and containerization",
    "Prioritized top 6 matching technical skills at the front",
    "Identified 2 recommended missing skills to discuss if experienced"
  ],
  "prioritizedSkills": ["Top Skill 1", "Top Skill 2", "Top Skill 3", "Top Skill 4"],
  "missingKeywordsToConsider": ["Keyword 1", "Keyword 2"]
}
"""
    }

    fun resumeHealthPrompt(profile: ResumeProfile): String {
        return """
Perform a comprehensive diagnostic evaluation of this resume for hiring managers and ATS algorithms.

Candidate Resume:
Name: ${profile.personalInfo.fullName}
Title: ${profile.personalInfo.professionalTitle}
Summary: ${profile.summary}
Experiences: ${profile.experiences.size} positions (${profile.experiences.sumOf { it.bullets.size }} bullets)
Projects: ${profile.projects.size} projects
Skills: ${profile.skills.size} skills (${profile.skills.joinToString(", ") { it.name }})
Education: ${profile.education.size} entries

$HALLUCINATION_RULE

Return ONLY valid JSON:
{
  "overallScore": 87,
  "contentScore": 88,
  "clarityScore": 90,
  "atsCompatibilityScore": 89,
  "relevanceScore": 84,
  "strengths": [
    "Strong technical skill variety across languages and frameworks",
    "Clear project descriptions with specific hardware/software tools",
    "Clean education section with high GPA and coursework"
  ],
  "weaknesses": [
    "Could add more quantified metrics to recent internship bullets",
    "Summary can be slightly tighter and more achievement-driven"
  ],
  "highImpactRecommendations": [
    "Include measurable results in your primary work experience bullet"
  ],
  "mediumImpactRecommendations": [
    "Ensure all project repositories have active GitHub links",
    "Re-order skills starting with your strongest programming language"
  ],
  "optionalRecommendations": [
    "Add relevant certifications or hackathon honors if available"
  ]
}
"""
    }

    fun copilotPrompt(userMessage: String, profile: ResumeProfile, historySummary: String = ""): String {
        return """
You are "ResumeForge Copilot", an elite career advisor, technical recruiter, and ATS optimization mentor.
You have FULL REAL-TIME CONTEXT of the user's currently active resume:

Candidate Profile:
Name: ${profile.personalInfo.fullName}
Target Role: ${profile.targetRole}
Summary: ${profile.summary}
Skills: ${profile.skills.joinToString(", ") { it.name }}
Experiences: ${profile.experiences.joinToString("; ") { "${it.role} at ${it.company} (${it.bullets.size} bullets)" }}
Projects: ${profile.projects.joinToString("; ") { "${it.name} (${it.technologies.joinToString(", ")})" }}
ATS Estimated Score: ${profile.atsScore}/100

${if (historySummary.isNotBlank()) "Recent Conversation: $historySummary" else ""}

User Query: "$userMessage"

$HALLUCINATION_RULE
Respond with helpful, professional, precise advice. Give specific actionable bullet rewrites or recommendations tailored to their actual skills and experiences. Keep responses readable, encouraging, and structured with concise bullet points.
"""
    }
}
