package com.example.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.*
import com.example.ui.theme.*

@Composable
fun LiveResumeDocument(
    profile: ResumeProfile,
    modifier: Modifier = Modifier
) {
    // Paper sheet container mimicking an A4 document page
    Surface(
        modifier = modifier
            .fillMaxWidth()
            .wrapContentHeight(),
        shape = RoundedCornerShape(8.dp),
        color = Color.White,
        shadowElevation = 8.dp
    ) {
        Column(
            modifier = Modifier
                .padding(24.dp)
                .fillMaxWidth()
        ) {
            when (profile.templateType) {
                ResumeTemplateType.MODERN -> ModernTemplate(profile)
                ResumeTemplateType.EXECUTIVE -> ExecutiveTemplate(profile)
                ResumeTemplateType.TECHNICAL -> TechnicalTemplate(profile)
                ResumeTemplateType.ACADEMIC -> AcademicTemplate(profile)
                ResumeTemplateType.MINIMAL -> MinimalTemplate(profile)
            }
        }
    }
}

@Composable
fun ModernTemplate(profile: ResumeProfile) {
    val darkText = Color(0xFF0F172A)
    val mutedText = Color(0xFF475569)
    val accentColor = Color(0xFF3B82F6)

    Column(verticalArrangement = Arrangement.spacedBy(14.dp)) {
        // Header
        Column {
            Text(
                profile.personalInfo.fullName.ifBlank { "Your Full Name" },
                style = MaterialTheme.typography.headlineMedium,
                fontWeight = FontWeight.Black,
                color = darkText
            )
            Text(
                profile.personalInfo.professionalTitle.ifBlank { "Professional Title" },
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.SemiBold,
                color = accentColor
            )
            Spacer(modifier = Modifier.height(6.dp))
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                if (profile.personalInfo.email.isNotBlank()) Text(profile.personalInfo.email, style = MaterialTheme.typography.bodySmall, color = mutedText)
                if (profile.personalInfo.phone.isNotBlank()) Text("• " + profile.personalInfo.phone, style = MaterialTheme.typography.bodySmall, color = mutedText)
                if (profile.personalInfo.location.isNotBlank()) Text("• " + profile.personalInfo.location, style = MaterialTheme.typography.bodySmall, color = mutedText)
            }
            if (profile.personalInfo.linkedin.isNotBlank() || profile.personalInfo.github.isNotBlank()) {
                Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    if (profile.personalInfo.linkedin.isNotBlank()) Text(profile.personalInfo.linkedin, style = MaterialTheme.typography.bodySmall, color = accentColor)
                    if (profile.personalInfo.github.isNotBlank()) Text(profile.personalInfo.github, style = MaterialTheme.typography.bodySmall, color = accentColor)
                }
            }
        }

        Divider(color = accentColor, thickness = 2.dp)

        // Sections
        profile.sectionOrder.forEach { section ->
            if (profile.sectionVisibility[section] != false) {
                when (section) {
                    SectionType.SUMMARY -> {
                        if (profile.summary.isNotBlank()) {
                            SectionHeader(section.displayName, accentColor, darkText)
                            Text(profile.summary, style = MaterialTheme.typography.bodySmall, color = darkText, lineHeight = 18.sp)
                        }
                    }
                    SectionType.EXPERIENCE -> {
                        if (profile.experiences.isNotEmpty()) {
                            SectionHeader(section.displayName, accentColor, darkText)
                            profile.experiences.forEach { exp ->
                                ExperienceEntry(exp, darkText, mutedText, accentColor)
                            }
                        }
                    }
                    SectionType.PROJECTS -> {
                        if (profile.projects.isNotEmpty()) {
                            SectionHeader(section.displayName, accentColor, darkText)
                            profile.projects.forEach { proj ->
                                ProjectEntry(proj, darkText, mutedText, accentColor)
                            }
                        }
                    }
                    SectionType.SKILLS -> {
                        if (profile.skills.isNotEmpty()) {
                            SectionHeader(section.displayName, accentColor, darkText)
                            SkillsEntry(profile.skills, darkText, mutedText)
                        }
                    }
                    SectionType.EDUCATION -> {
                        if (profile.education.isNotEmpty()) {
                            SectionHeader(section.displayName, accentColor, darkText)
                            profile.education.forEach { edu ->
                                EducationEntry(edu, darkText, mutedText)
                            }
                        }
                    }
                    SectionType.CERTIFICATIONS -> {
                        if (profile.certifications.isNotEmpty()) {
                            SectionHeader(section.displayName, accentColor, darkText)
                            profile.certifications.forEach { cert ->
                                CertificationEntry(cert, darkText, mutedText)
                            }
                        }
                    }
                    SectionType.ACHIEVEMENTS -> {
                        if (profile.achievements.isNotEmpty()) {
                            SectionHeader(section.displayName, accentColor, darkText)
                            profile.achievements.forEach { ach ->
                                AchievementEntry(ach, darkText, mutedText)
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun ExecutiveTemplate(profile: ResumeProfile) {
    val navyText = Color(0xFF0F1E36)
    val mutedText = Color(0xFF334155)
    val accentNavy = Color(0xFF1E3A8A)

    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        // Centered Header
        Column(
            modifier = Modifier.fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text(
                profile.personalInfo.fullName.ifBlank { "Full Name" }.uppercase(),
                style = MaterialTheme.typography.headlineMedium,
                fontWeight = FontWeight.Bold,
                color = navyText,
                fontFamily = FontFamily.Serif,
                letterSpacing = 1.sp
            )
            Text(
                profile.personalInfo.professionalTitle.ifBlank { "Executive Title" },
                style = MaterialTheme.typography.titleSmall,
                color = accentNavy,
                fontFamily = FontFamily.Serif
            )
            Spacer(modifier = Modifier.height(4.dp))
            Text(
                listOfNotNull(
                    profile.personalInfo.email.ifBlank { null },
                    profile.personalInfo.phone.ifBlank { null },
                    profile.personalInfo.location.ifBlank { null },
                    profile.personalInfo.linkedin.ifBlank { null }
                ).joinToString(" | "),
                style = MaterialTheme.typography.labelSmall,
                color = mutedText
            )
        }

        Divider(color = accentNavy, thickness = 1.dp)

        profile.sectionOrder.forEach { section ->
            if (profile.sectionVisibility[section] != false) {
                when (section) {
                    SectionType.SUMMARY -> {
                        if (profile.summary.isNotBlank()) {
                            ExecutiveSectionHeader(section.displayName, accentNavy)
                            Text(profile.summary, style = MaterialTheme.typography.bodySmall, color = navyText, lineHeight = 18.sp, fontFamily = FontFamily.Serif)
                        }
                    }
                    SectionType.EXPERIENCE -> {
                        if (profile.experiences.isNotEmpty()) {
                            ExecutiveSectionHeader(section.displayName, accentNavy)
                            profile.experiences.forEach { exp ->
                                ExperienceEntry(exp, navyText, mutedText, accentNavy)
                            }
                        }
                    }
                    SectionType.EDUCATION -> {
                        if (profile.education.isNotEmpty()) {
                            ExecutiveSectionHeader(section.displayName, accentNavy)
                            profile.education.forEach { edu ->
                                EducationEntry(edu, navyText, mutedText)
                            }
                        }
                    }
                    SectionType.PROJECTS -> {
                        if (profile.projects.isNotEmpty()) {
                            ExecutiveSectionHeader(section.displayName, accentNavy)
                            profile.projects.forEach { proj ->
                                ProjectEntry(proj, navyText, mutedText, accentNavy)
                            }
                        }
                    }
                    SectionType.SKILLS -> {
                        if (profile.skills.isNotEmpty()) {
                            ExecutiveSectionHeader(section.displayName, accentNavy)
                            SkillsEntry(profile.skills, navyText, mutedText)
                        }
                    }
                    SectionType.CERTIFICATIONS -> {
                        if (profile.certifications.isNotEmpty()) {
                            ExecutiveSectionHeader(section.displayName, accentNavy)
                            profile.certifications.forEach { cert ->
                                CertificationEntry(cert, navyText, mutedText)
                            }
                        }
                    }
                    SectionType.ACHIEVEMENTS -> {
                        if (profile.achievements.isNotEmpty()) {
                            ExecutiveSectionHeader(section.displayName, accentNavy)
                            profile.achievements.forEach { ach ->
                                AchievementEntry(ach, navyText, mutedText)
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun TechnicalTemplate(profile: ResumeProfile) {
    val darkText = Color(0xFF1E293B)
    val mutedText = Color(0xFF475569)
    val techCyan = Color(0xFF0284C7)

    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.Top
        ) {
            Column(modifier = Modifier.weight(1f)) {
                Text(
                    profile.personalInfo.fullName.ifBlank { "Full Name" },
                    style = MaterialTheme.typography.headlineSmall,
                    fontWeight = FontWeight.ExtraBold,
                    color = darkText
                )
                Text(
                    profile.personalInfo.professionalTitle.ifBlank { "Software Engineer" },
                    style = MaterialTheme.typography.titleSmall,
                    fontWeight = FontWeight.Bold,
                    color = techCyan
                )
            }
            Column(horizontalAlignment = Alignment.End) {
                if (profile.personalInfo.email.isNotBlank()) Text(profile.personalInfo.email, style = MaterialTheme.typography.labelSmall, color = mutedText)
                if (profile.personalInfo.github.isNotBlank()) Text(profile.personalInfo.github, style = MaterialTheme.typography.labelSmall, color = techCyan, fontWeight = FontWeight.Bold)
                if (profile.personalInfo.linkedin.isNotBlank()) Text(profile.personalInfo.linkedin, style = MaterialTheme.typography.labelSmall, color = mutedText)
            }
        }

        Divider(color = Color(0xFFE2E8F0), thickness = 1.dp)

        // Highlight Technical Skills first for technical profiles
        if (profile.skills.isNotEmpty()) {
            TechnicalSectionHeader("TECHNICAL SKILLS", techCyan, darkText)
            SkillsEntry(profile.skills, darkText, mutedText)
        }

        profile.sectionOrder.filter { it != SectionType.SKILLS }.forEach { section ->
            if (profile.sectionVisibility[section] != false) {
                when (section) {
                    SectionType.EXPERIENCE -> {
                        if (profile.experiences.isNotEmpty()) {
                            TechnicalSectionHeader("WORK EXPERIENCE", techCyan, darkText)
                            profile.experiences.forEach { exp ->
                                ExperienceEntry(exp, darkText, mutedText, techCyan)
                            }
                        }
                    }
                    SectionType.PROJECTS -> {
                        if (profile.projects.isNotEmpty()) {
                            TechnicalSectionHeader("ENGINEERING PROJECTS", techCyan, darkText)
                            profile.projects.forEach { proj ->
                                ProjectEntry(proj, darkText, mutedText, techCyan)
                            }
                        }
                    }
                    SectionType.EDUCATION -> {
                        if (profile.education.isNotEmpty()) {
                            TechnicalSectionHeader("EDUCATION", techCyan, darkText)
                            profile.education.forEach { edu ->
                                EducationEntry(edu, darkText, mutedText)
                            }
                        }
                    }
                    SectionType.ACHIEVEMENTS -> {
                        if (profile.achievements.isNotEmpty()) {
                            TechnicalSectionHeader("HACKATHONS & HONORS", techCyan, darkText)
                            profile.achievements.forEach { ach ->
                                AchievementEntry(ach, darkText, mutedText)
                            }
                        }
                    }
                    SectionType.SUMMARY -> {
                        if (profile.summary.isNotBlank()) {
                            TechnicalSectionHeader("PROFILE SUMMARY", techCyan, darkText)
                            Text(profile.summary, style = MaterialTheme.typography.bodySmall, color = darkText, lineHeight = 17.sp)
                        }
                    }
                    SectionType.CERTIFICATIONS -> {
                        if (profile.certifications.isNotEmpty()) {
                            TechnicalSectionHeader("CERTIFICATIONS", techCyan, darkText)
                            profile.certifications.forEach { cert ->
                                CertificationEntry(cert, darkText, mutedText)
                            }
                        }
                    }
                    else -> {}
                }
            }
        }
    }
}

@Composable
fun AcademicTemplate(profile: ResumeProfile) {
    val darkText = Color(0xFF1E293B)
    val mutedText = Color(0xFF475569)
    val maroon = Color(0xFF831843)

    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = Modifier.fillMaxWidth()) {
            Text(
                profile.personalInfo.fullName.ifBlank { "Full Name" },
                style = MaterialTheme.typography.headlineMedium,
                fontWeight = FontWeight.Bold,
                color = darkText
            )
            Text(
                listOfNotNull(
                    profile.personalInfo.email.ifBlank { null },
                    profile.personalInfo.phone.ifBlank { null },
                    profile.personalInfo.location.ifBlank { null }
                ).joinToString(" • "),
                style = MaterialTheme.typography.bodySmall,
                color = mutedText
            )
        }

        Divider(color = maroon, thickness = 1.dp)

        // Education first for Academic
        if (profile.education.isNotEmpty()) {
            SectionHeader("Education & Academic Background", maroon, darkText)
            profile.education.forEach { edu ->
                EducationEntry(edu, darkText, mutedText)
            }
        }

        profile.sectionOrder.filter { it != SectionType.EDUCATION }.forEach { section ->
            if (profile.sectionVisibility[section] != false) {
                when (section) {
                    SectionType.PROJECTS -> {
                        if (profile.projects.isNotEmpty()) {
                            SectionHeader("Research & Engineering Projects", maroon, darkText)
                            profile.projects.forEach { proj ->
                                ProjectEntry(proj, darkText, mutedText, maroon)
                            }
                        }
                    }
                    SectionType.EXPERIENCE -> {
                        if (profile.experiences.isNotEmpty()) {
                            SectionHeader("Academic & Professional Experience", maroon, darkText)
                            profile.experiences.forEach { exp ->
                                ExperienceEntry(exp, darkText, mutedText, maroon)
                            }
                        }
                    }
                    SectionType.ACHIEVEMENTS -> {
                        if (profile.achievements.isNotEmpty()) {
                            SectionHeader("Honors, Awards & Publications", maroon, darkText)
                            profile.achievements.forEach { ach ->
                                AchievementEntry(ach, darkText, mutedText)
                            }
                        }
                    }
                    SectionType.SKILLS -> {
                        if (profile.skills.isNotEmpty()) {
                            SectionHeader("Skills & Competencies", maroon, darkText)
                            SkillsEntry(profile.skills, darkText, mutedText)
                        }
                    }
                    SectionType.SUMMARY -> {
                        if (profile.summary.isNotBlank()) {
                            SectionHeader("Research Overview", maroon, darkText)
                            Text(profile.summary, style = MaterialTheme.typography.bodySmall, color = darkText)
                        }
                    }
                    SectionType.CERTIFICATIONS -> {
                        if (profile.certifications.isNotEmpty()) {
                            SectionHeader("Certifications", maroon, darkText)
                            profile.certifications.forEach { cert ->
                                CertificationEntry(cert, darkText, mutedText)
                            }
                        }
                    }
                    else -> {}
                }
            }
        }
    }
}

@Composable
fun MinimalTemplate(profile: ResumeProfile) {
    val darkText = Color(0xFF111827)
    val mutedText = Color(0xFF6B7280)

    Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
        Column {
            Text(
                profile.personalInfo.fullName.ifBlank { "Full Name" },
                style = MaterialTheme.typography.titleLarge,
                fontWeight = FontWeight.Bold,
                color = darkText
            )
            Text(
                "${profile.personalInfo.email} | ${profile.personalInfo.phone} | ${profile.personalInfo.location}",
                style = MaterialTheme.typography.bodySmall,
                color = mutedText
            )
        }

        Divider(color = Color(0xFFE5E7EB), thickness = 1.dp)

        profile.sectionOrder.forEach { section ->
            if (profile.sectionVisibility[section] != false) {
                when (section) {
                    SectionType.SUMMARY -> {
                        if (profile.summary.isNotBlank()) {
                            Text(section.displayName.uppercase(), style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = darkText)
                            Text(profile.summary, style = MaterialTheme.typography.bodySmall, color = darkText)
                        }
                    }
                    SectionType.EXPERIENCE -> {
                        if (profile.experiences.isNotEmpty()) {
                            Text(section.displayName.uppercase(), style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = darkText)
                            profile.experiences.forEach { exp ->
                                ExperienceEntry(exp, darkText, mutedText, darkText)
                            }
                        }
                    }
                    SectionType.PROJECTS -> {
                        if (profile.projects.isNotEmpty()) {
                            Text(section.displayName.uppercase(), style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = darkText)
                            profile.projects.forEach { proj ->
                                ProjectEntry(proj, darkText, mutedText, darkText)
                            }
                        }
                    }
                    SectionType.EDUCATION -> {
                        if (profile.education.isNotEmpty()) {
                            Text(section.displayName.uppercase(), style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = darkText)
                            profile.education.forEach { edu ->
                                EducationEntry(edu, darkText, mutedText)
                            }
                        }
                    }
                    SectionType.SKILLS -> {
                        if (profile.skills.isNotEmpty()) {
                            Text(section.displayName.uppercase(), style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = darkText)
                            SkillsEntry(profile.skills, darkText, mutedText)
                        }
                    }
                    SectionType.CERTIFICATIONS -> {
                        if (profile.certifications.isNotEmpty()) {
                            Text(section.displayName.uppercase(), style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = darkText)
                            profile.certifications.forEach { cert ->
                                CertificationEntry(cert, darkText, mutedText)
                            }
                        }
                    }
                    SectionType.ACHIEVEMENTS -> {
                        if (profile.achievements.isNotEmpty()) {
                            Text(section.displayName.uppercase(), style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = darkText)
                            profile.achievements.forEach { ach ->
                                AchievementEntry(ach, darkText, mutedText)
                            }
                        }
                    }
                }
            }
        }
    }
}

// Subcomponents for entries
@Composable
fun SectionHeader(title: String, accent: Color, text: Color) {
    Column(modifier = Modifier.padding(top = 4.dp, bottom = 2.dp)) {
        Text(
            title.uppercase(),
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.Bold,
            color = accent,
            letterSpacing = 1.sp
        )
        Spacer(modifier = Modifier.height(2.dp))
        Divider(color = accent.copy(alpha = 0.3f), thickness = 1.dp)
    }
}

@Composable
fun ExecutiveSectionHeader(title: String, accent: Color) {
    Column(modifier = Modifier.padding(top = 4.dp, bottom = 2.dp)) {
        Text(
            title.uppercase(),
            style = MaterialTheme.typography.labelMedium,
            fontWeight = FontWeight.Bold,
            color = accent,
            fontFamily = FontFamily.Serif
        )
        Spacer(modifier = Modifier.height(2.dp))
        Divider(color = accent, thickness = 1.dp)
    }
}

@Composable
fun TechnicalSectionHeader(title: String, accent: Color, text: Color) {
    Column(modifier = Modifier.padding(top = 4.dp, bottom = 2.dp)) {
        Row(
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            Box(
                modifier = Modifier
                    .size(6.dp)
                    .background(accent, RoundedCornerShape(1.dp))
            )
            Text(
                title,
                style = MaterialTheme.typography.labelMedium,
                fontWeight = FontWeight.Bold,
                color = text
            )
        }
        Spacer(modifier = Modifier.height(2.dp))
        Divider(color = Color(0xFFE2E8F0), thickness = 1.dp)
    }
}

@Composable
fun ExperienceEntry(exp: ExperienceItem, darkText: Color, mutedText: Color, accent: Color) {
    Column(modifier = Modifier.padding(vertical = 4.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                exp.role.ifBlank { "Position Role" },
                style = MaterialTheme.typography.bodyMedium,
                fontWeight = FontWeight.Bold,
                color = darkText
            )
            Text(
                "${exp.startDate} – ${if (exp.isCurrent) "Present" else exp.endDate}",
                style = MaterialTheme.typography.bodySmall,
                color = mutedText
            )
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(
                exp.company.ifBlank { "Company Name" },
                style = MaterialTheme.typography.bodySmall,
                fontWeight = FontWeight.SemiBold,
                color = accent
            )
            if (exp.location.isNotBlank()) {
                Text(exp.location, style = MaterialTheme.typography.labelSmall, color = mutedText)
            }
        }
        Spacer(modifier = Modifier.height(4.dp))
        exp.bullets.forEach { bullet ->
            Row(
                modifier = Modifier.padding(vertical = 1.dp),
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalAlignment = Alignment.Top
            ) {
                Text("•", style = MaterialTheme.typography.bodySmall, color = darkText)
                Text(bullet, style = MaterialTheme.typography.bodySmall, color = darkText, lineHeight = 17.sp)
            }
        }
    }
}

@Composable
fun ProjectEntry(proj: ProjectItem, darkText: Color, mutedText: Color, accent: Color) {
    Column(modifier = Modifier.padding(vertical = 4.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                Text(
                    proj.name.ifBlank { "Project Name" },
                    style = MaterialTheme.typography.bodyMedium,
                    fontWeight = FontWeight.Bold,
                    color = darkText
                )
                if (proj.githubUrl.isNotBlank()) {
                    Text("| ${proj.githubUrl}", style = MaterialTheme.typography.labelSmall, color = accent)
                }
            }
            if (proj.date.isNotBlank()) {
                Text(proj.date, style = MaterialTheme.typography.bodySmall, color = mutedText)
            }
        }
        if (proj.technologies.isNotEmpty()) {
            Text(
                "Technologies: " + proj.technologies.joinToString(", "),
                style = MaterialTheme.typography.labelSmall,
                fontWeight = FontWeight.Medium,
                color = mutedText
            )
        }
        if (proj.description.isNotBlank()) {
            Text(proj.description, style = MaterialTheme.typography.bodySmall, color = darkText)
        }
        proj.bullets.forEach { bullet ->
            Row(
                modifier = Modifier.padding(vertical = 1.dp),
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalAlignment = Alignment.Top
            ) {
                Text("•", style = MaterialTheme.typography.bodySmall, color = darkText)
                Text(bullet, style = MaterialTheme.typography.bodySmall, color = darkText, lineHeight = 17.sp)
            }
        }
    }
}

@Composable
fun EducationEntry(edu: EducationItem, darkText: Color, mutedText: Color) {
    Column(modifier = Modifier.padding(vertical = 3.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                "${edu.degree} in ${edu.fieldOfStudy}".ifBlank { "Degree & Field" },
                style = MaterialTheme.typography.bodyMedium,
                fontWeight = FontWeight.Bold,
                color = darkText
            )
            Text(
                "${edu.startDate} – ${edu.endDate}",
                style = MaterialTheme.typography.bodySmall,
                color = mutedText
            )
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(edu.institution.ifBlank { "University / Institution" }, style = MaterialTheme.typography.bodySmall, color = mutedText)
            if (edu.gpa.isNotBlank()) {
                Text("GPA: ${edu.gpa}", style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = darkText)
            }
        }
        if (edu.coursework.isNotBlank()) {
            Text("Relevant Coursework: ${edu.coursework}", style = MaterialTheme.typography.labelSmall, color = mutedText)
        }
        if (edu.achievements.isNotBlank()) {
            Text("Honors: ${edu.achievements}", style = MaterialTheme.typography.labelSmall, color = mutedText)
        }
    }
}

@Composable
fun SkillsEntry(skills: List<SkillItem>, darkText: Color, mutedText: Color) {
    val grouped = skills.groupBy { it.category }
    Column(verticalArrangement = Arrangement.spacedBy(3.dp), modifier = Modifier.padding(vertical = 2.dp)) {
        grouped.forEach { (category, list) ->
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(6.dp),
                verticalAlignment = Alignment.Top
            ) {
                Text(
                    "${category.displayName}:",
                    style = MaterialTheme.typography.labelSmall,
                    fontWeight = FontWeight.Bold,
                    color = darkText
                )
                Text(
                    list.joinToString(", ") { it.name },
                    style = MaterialTheme.typography.bodySmall,
                    color = mutedText
                )
            }
        }
    }
}

@Composable
fun CertificationEntry(cert: CertificationItem, darkText: Color, mutedText: Color) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(vertical = 2.dp),
        horizontalArrangement = Arrangement.SpaceBetween
    ) {
        Column {
            Text(cert.name, style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold, color = darkText)
            Text(cert.issuingOrg, style = MaterialTheme.typography.labelSmall, color = mutedText)
        }
        Text(cert.issueDate, style = MaterialTheme.typography.labelSmall, color = mutedText)
    }
}

@Composable
fun AchievementEntry(ach: AchievementItem, darkText: Color, mutedText: Color) {
    Column(modifier = Modifier.padding(vertical = 2.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(ach.title, style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold, color = darkText)
            Text(ach.date, style = MaterialTheme.typography.labelSmall, color = mutedText)
        }
        if (ach.description.isNotBlank()) {
            Text(ach.description, style = MaterialTheme.typography.bodySmall, color = mutedText)
        }
    }
}
