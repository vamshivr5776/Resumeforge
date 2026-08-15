package com.example.data.model

import java.util.UUID

enum class ResumeTemplateType(val displayName: String, val description: String) {
    MODERN("Modern", "Minimal, clean & high-contrast with subtle accent bars"),
    EXECUTIVE("Executive", "Authoritative, classic serif headers & structured layout"),
    TECHNICAL("Technical", "Engineered for software, data & hardware developers"),
    ACADEMIC("Academic", "Detailed layout prioritizing education, research & publications"),
    MINIMAL("Minimal", "Ultra-clean single-column ATS first format")
}

enum class SectionType(val displayName: String) {
    SUMMARY("Professional Summary"),
    EXPERIENCE("Work Experience"),
    PROJECTS("Projects"),
    SKILLS("Technical & Core Skills"),
    EDUCATION("Education"),
    CERTIFICATIONS("Certifications"),
    ACHIEVEMENTS("Achievements & Awards")
}

enum class SkillCategory(val displayName: String) {
    PROGRAMMING("Programming Languages"),
    FRAMEWORKS("Frameworks & Libraries"),
    TOOLS("Developer Tools & Cloud"),
    HARDWARE("Hardware & Embedded"),
    SOFT_SKILLS("Leadership & Soft Skills"),
    OTHER("Domain Knowledge")
}

enum class AchievementCategory(val displayName: String) {
    AWARDS("Awards & Honors"),
    HACKATHONS("Hackathons & Competitions"),
    SCHOLARSHIPS("Scholarships"),
    PUBLICATIONS("Publications & Research"),
    LEADERSHIP("Leadership & Community"),
    VOLUNTEER("Volunteering")
}

data class PersonalInfo(
    val fullName: String = "",
    val professionalTitle: String = "",
    val email: String = "",
    val phone: String = "",
    val location: String = "",
    val linkedin: String = "",
    val github: String = "",
    val portfolio: String = "",
    val photoUri: String? = null
)

data class ExperienceItem(
    val id: String = UUID.randomUUID().toString(),
    val company: String = "",
    val role: String = "",
    val location: String = "",
    val startDate: String = "",
    val endDate: String = "",
    val isCurrent: Boolean = false,
    val bullets: List<String> = emptyList(),
    val tools: List<String> = emptyList()
)

data class EducationItem(
    val id: String = UUID.randomUUID().toString(),
    val institution: String = "",
    val degree: String = "",
    val fieldOfStudy: String = "",
    val startDate: String = "",
    val endDate: String = "",
    val gpa: String = "",
    val coursework: String = "",
    val achievements: String = ""
)

data class SkillItem(
    val id: String = UUID.randomUUID().toString(),
    val name: String = "",
    val category: SkillCategory = SkillCategory.PROGRAMMING,
    val isDetectedByAi: Boolean = false
)

data class ProjectItem(
    val id: String = UUID.randomUUID().toString(),
    val name: String = "",
    val role: String = "",
    val description: String = "",
    val bullets: List<String> = emptyList(),
    val technologies: List<String> = emptyList(),
    val date: String = "",
    val liveUrl: String = "",
    val githubUrl: String = ""
)

data class CertificationItem(
    val id: String = UUID.randomUUID().toString(),
    val name: String = "",
    val issuingOrg: String = "",
    val issueDate: String = "",
    val credentialId: String = "",
    val credentialUrl: String = ""
)

data class AchievementItem(
    val id: String = UUID.randomUUID().toString(),
    val title: String = "",
    val description: String = "",
    val category: AchievementCategory = AchievementCategory.AWARDS,
    val date: String = "",
    val issuer: String = ""
)

data class AtsBreakdown(
    val skillsScore: Int = 0,
    val keywordsScore: Int = 0,
    val experienceScore: Int = 0,
    val educationScore: Int = 0,
    val formattingScore: Int = 0
)

data class JobTarget(
    val jobTitle: String = "",
    val company: String = "",
    val fullDescription: String = "",
    val seniority: String = "",
    val domain: String = "",
    val requiredSkills: List<String> = emptyList(),
    val importantKeywords: List<String> = emptyList(),
    val matchScore: Int = 0,
    val breakdown: AtsBreakdown = AtsBreakdown(),
    val missingKeywords: List<String> = emptyList(),
    val recommendations: List<String> = emptyList()
)

data class ResumeProfile(
    val id: String = UUID.randomUUID().toString(),
    val title: String = "Untitled Resume",
    val targetRole: String = "Software Engineer",
    val templateType: ResumeTemplateType = ResumeTemplateType.MODERN,
    val updatedAt: Long = System.currentTimeMillis(),
    val atsScore: Int = 85,
    val personalInfo: PersonalInfo = PersonalInfo(),
    val summary: String = "",
    val experiences: List<ExperienceItem> = emptyList(),
    val education: List<EducationItem> = emptyList(),
    val skills: List<SkillItem> = emptyList(),
    val projects: List<ProjectItem> = emptyList(),
    val certifications: List<CertificationItem> = emptyList(),
    val achievements: List<AchievementItem> = emptyList(),
    val jobTarget: JobTarget = JobTarget(),
    val sectionOrder: List<SectionType> = listOf(
        SectionType.SUMMARY,
        SectionType.EXPERIENCE,
        SectionType.PROJECTS,
        SectionType.SKILLS,
        SectionType.EDUCATION,
        SectionType.CERTIFICATIONS,
        SectionType.ACHIEVEMENTS
    ),
    val sectionVisibility: Map<SectionType, Boolean> = SectionType.values().associateWith { true }
)

data class BulletImprovementResult(
    val originalText: String,
    val improvedText: String,
    val whyBetter: String,
    val actionVerbUsed: String = "",
    val metricPreserved: Boolean = true
)

data class SummaryVariant(
    val title: String,
    val text: String,
    val style: String
)

data class TailoringResult(
    val changesCount: Int,
    val summary: String,
    val optimizedSummary: String,
    val optimizedBullets: List<Pair<String, String>>, // original to improved
    val prioritizedSkills: List<String>,
    val missingKeywordsToConsider: List<String>,
    val changeLogs: List<String>
)

data class ResumeHealth(
    val overallScore: Int,
    val contentScore: Int,
    val clarityScore: Int,
    val atsCompatibilityScore: Int,
    val relevanceScore: Int,
    val strengths: List<String>,
    val weaknesses: List<String>,
    val highImpactRecommendations: List<String>,
    val mediumImpactRecommendations: List<String>,
    val optionalRecommendations: List<String>
)

data class CopilotMessage(
    val id: String = UUID.randomUUID().toString(),
    val sender: String, // "USER" or "AI"
    val content: String,
    val timestamp: Long = System.currentTimeMillis(),
    val suggestedActions: List<String> = emptyList()
)

sealed class AiStatus {
    object Idle : AiStatus()
    data class Loading(val stage: String) : AiStatus() // "Thinking...", "Analyzing...", "Generating..."
    data class Success(val message: String) : AiStatus()
    data class Error(val error: String) : AiStatus()
}
