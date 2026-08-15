package com.example.ui.components

import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.print.PrintAttributes
import android.print.PrintManager
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.Toast
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import com.example.data.model.ResumeProfile
import com.example.data.model.SectionType
import com.example.ui.theme.*

@Composable
fun ExportShareDialog(
    profile: ResumeProfile,
    onDismiss: () -> Unit
) {
    val context = LocalContext.current
    var selectedTab by remember { mutableStateOf(0) } // 0: PDF / Print, 1: Plain Text ATS

    val atsPlainText = remember(profile) {
        generateAtsPlainText(profile)
    }

    Dialog(onDismissRequest = onDismiss) {
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .fillMaxHeight(0.85f),
            shape = RoundedCornerShape(20.dp),
            colors = CardDefaults.cardColors(containerColor = MidnightCard),
            border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder)
        ) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(20.dp)
            ) {
                // Header
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Icon(Icons.Default.Download, contentDescription = null, tint = CyberCyan)
                        Text(
                            "Export & Share Resume",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = Slate100
                        )
                    }
                    IconButton(onClick = onDismiss) {
                        Icon(Icons.Default.Close, contentDescription = "Close", tint = Slate400)
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))

                // Tabs
                TabRow(
                    selectedTabIndex = selectedTab,
                    containerColor = MidnightSurface,
                    contentColor = CyberCyan,
                    divider = {}
                ) {
                    Tab(
                        selected = selectedTab == 0,
                        onClick = { selectedTab = 0 },
                        text = { Text("PDF Document", fontWeight = FontWeight.SemiBold) },
                        icon = { Icon(Icons.Default.PictureAsPdf, contentDescription = null, modifier = Modifier.size(16.dp)) }
                    )
                    Tab(
                        selected = selectedTab == 1,
                        onClick = { selectedTab = 1 },
                        text = { Text("ATS Plain Text", fontWeight = FontWeight.SemiBold) },
                        icon = { Icon(Icons.Default.Description, contentDescription = null, modifier = Modifier.size(16.dp)) }
                    )
                }

                Spacer(modifier = Modifier.height(14.dp))

                if (selectedTab == 0) {
                    Column(
                        modifier = Modifier
                            .weight(1f)
                            .verticalScroll(rememberScrollState()),
                        verticalArrangement = Arrangement.spacedBy(14.dp)
                    ) {
                        Surface(
                            shape = RoundedCornerShape(12.dp),
                            color = MidnightSurface,
                            border = androidx.compose.foundation.BorderStroke(1.dp, Slate700),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                                Row(
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                                ) {
                                    Icon(Icons.Default.CheckCircle, contentDescription = null, tint = EmeraldSuccess, modifier = Modifier.size(16.dp))
                                    Text(
                                        "Template: ${profile.templateType.displayName}",
                                        style = MaterialTheme.typography.labelMedium,
                                        fontWeight = FontWeight.Bold,
                                        color = Slate100
                                    )
                                }
                                Text(
                                    "Your resume is formatted with strict typography, high-contrast margins, and ATS parsing safeguards.",
                                    style = MaterialTheme.typography.bodySmall,
                                    color = Slate300
                                )
                            }
                        }

                        Button(
                            onClick = {
                                printResumeToPdf(context, profile)
                            },
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(48.dp),
                            colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Icon(Icons.Default.Print, contentDescription = null)
                            Spacer(modifier = Modifier.width(8.dp))
                            Text("Print / Save as PDF")
                        }

                        OutlinedButton(
                            onClick = {
                                val shareIntent = Intent(Intent.ACTION_SEND).apply {
                                    type = "text/plain"
                                    putExtra(Intent.EXTRA_SUBJECT, "${profile.personalInfo.fullName} - Resume")
                                    putExtra(Intent.EXTRA_TEXT, atsPlainText)
                                }
                                context.startActivity(Intent.createChooser(shareIntent, "Share Resume"))
                            },
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(48.dp),
                            colors = ButtonDefaults.outlinedButtonColors(contentColor = CyberCyan),
                            border = androidx.compose.foundation.BorderStroke(1.dp, CyberCyan),
                            shape = RoundedCornerShape(12.dp)
                        ) {
                            Icon(Icons.Default.Share, contentDescription = null)
                            Spacer(modifier = Modifier.width(8.dp))
                            Text("Share Resume")
                        }
                    }
                } else {
                    Column(
                        modifier = Modifier
                            .weight(1f)
                    ) {
                        Surface(
                            shape = RoundedCornerShape(10.dp),
                            color = MidnightSurface,
                            border = androidx.compose.foundation.BorderStroke(1.dp, Slate700),
                            modifier = Modifier
                                .weight(1f)
                                .fillMaxWidth()
                        ) {
                            SelectionContainerWrapper {
                                Text(
                                    atsPlainText,
                                    modifier = Modifier
                                        .padding(12.dp)
                                        .verticalScroll(rememberScrollState()),
                                    style = MaterialTheme.typography.bodySmall.copy(fontSize = 11.sp),
                                    color = Slate200,
                                    lineHeight = 16.sp
                                )
                            }
                        }

                        Spacer(modifier = Modifier.height(12.dp))

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(8.dp)
                        ) {
                            Button(
                                onClick = {
                                    val clipboard = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                                    val clip = ClipData.newPlainText("ATS Resume", atsPlainText)
                                    clipboard.setPrimaryClip(clip)
                                    Toast.makeText(context, "Copied ATS resume to clipboard!", Toast.LENGTH_SHORT).show()
                                },
                                modifier = Modifier.weight(1f),
                                colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                                shape = RoundedCornerShape(10.dp)
                            ) {
                                Icon(Icons.Default.ContentCopy, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(modifier = Modifier.width(6.dp))
                                Text("Copy Text", fontSize = 12.sp)
                            }

                            Button(
                                onClick = {
                                    val shareIntent = Intent(Intent.ACTION_SEND).apply {
                                        type = "text/plain"
                                        putExtra(Intent.EXTRA_SUBJECT, "${profile.personalInfo.fullName} - ATS Resume")
                                        putExtra(Intent.EXTRA_TEXT, atsPlainText)
                                    }
                                    context.startActivity(Intent.createChooser(shareIntent, "Share ATS Text"))
                                },
                                modifier = Modifier.weight(1f),
                                colors = ButtonDefaults.buttonColors(containerColor = MidnightElevated),
                                shape = RoundedCornerShape(10.dp)
                            ) {
                                Icon(Icons.Default.Share, contentDescription = null, modifier = Modifier.size(16.dp))
                                Spacer(modifier = Modifier.width(6.dp))
                                Text("Share Text", fontSize = 12.sp)
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun SelectionContainerWrapper(content: @Composable () -> Unit) {
    androidx.compose.foundation.text.selection.SelectionContainer {
        content()
    }
}

fun generateAtsPlainText(profile: ResumeProfile): String {
    return buildString {
        appendLine("==================================================")
        appendLine(profile.personalInfo.fullName.uppercase())
        appendLine(profile.personalInfo.professionalTitle)
        appendLine("${profile.personalInfo.email} | ${profile.personalInfo.phone} | ${profile.personalInfo.location}")
        if (profile.personalInfo.linkedin.isNotBlank()) appendLine("LinkedIn: ${profile.personalInfo.linkedin}")
        if (profile.personalInfo.github.isNotBlank()) appendLine("GitHub: ${profile.personalInfo.github}")
        appendLine("==================================================")
        appendLine()

        if (profile.summary.isNotBlank()) {
            appendLine("PROFESSIONAL SUMMARY")
            appendLine("--------------------")
            appendLine(profile.summary)
            appendLine()
        }

        if (profile.skills.isNotEmpty()) {
            appendLine("TECHNICAL & PROFESSIONAL SKILLS")
            appendLine("-------------------------------")
            profile.skills.groupBy { it.category }.forEach { (cat, list) ->
                appendLine("${cat.displayName}: ${list.joinToString(", ") { it.name }}")
            }
            appendLine()
        }

        if (profile.experiences.isNotEmpty()) {
            appendLine("WORK EXPERIENCE")
            appendLine("---------------")
            profile.experiences.forEach { exp ->
                appendLine("${exp.role} | ${exp.company} | ${exp.startDate} - ${if (exp.isCurrent) "Present" else exp.endDate}")
                if (exp.location.isNotBlank()) appendLine("Location: ${exp.location}")
                exp.bullets.forEach { b -> appendLine("• $b") }
                appendLine()
            }
        }

        if (profile.projects.isNotEmpty()) {
            appendLine("PROJECTS")
            appendLine("--------")
            profile.projects.forEach { proj ->
                appendLine("${proj.name} | ${proj.role} (${proj.date})")
                if (proj.technologies.isNotEmpty()) appendLine("Technologies: ${proj.technologies.joinToString(", ")}")
                if (proj.description.isNotBlank()) appendLine(proj.description)
                proj.bullets.forEach { b -> appendLine("• $b") }
                appendLine()
            }
        }

        if (profile.education.isNotEmpty()) {
            appendLine("EDUCATION")
            appendLine("---------")
            profile.education.forEach { edu ->
                appendLine("${edu.degree} in ${edu.fieldOfStudy}")
                appendLine("${edu.institution} | ${edu.startDate} - ${edu.endDate}")
                if (edu.gpa.isNotBlank()) appendLine("GPA: ${edu.gpa}")
                if (edu.coursework.isNotBlank()) appendLine("Coursework: ${edu.coursework}")
                appendLine()
            }
        }

        if (profile.certifications.isNotEmpty()) {
            appendLine("CERTIFICATIONS")
            appendLine("--------------")
            profile.certifications.forEach { cert ->
                appendLine("${cert.name} - ${cert.issuingOrg} (${cert.issueDate})")
            }
            appendLine()
        }

        if (profile.achievements.isNotEmpty()) {
            appendLine("ACHIEVEMENTS & AWARDS")
            appendLine("---------------------")
            profile.achievements.forEach { ach ->
                appendLine("${ach.title} (${ach.date}): ${ach.description}")
            }
        }
    }
}

fun printResumeToPdf(context: Context, profile: ResumeProfile) {
    try {
        val printManager = context.getSystemService(Context.PRINT_SERVICE) as? PrintManager
        if (printManager == null) {
            Toast.makeText(context, "Print service is unavailable on this device", Toast.LENGTH_SHORT).show()
            return
        }

        val webView = WebView(context)
        webView.webViewClient = object : WebViewClient() {
            override fun onPageFinished(view: WebView?, url: String?) {
                val printAdapter = webView.createPrintDocumentAdapter("${profile.personalInfo.fullName.ifBlank { "Resume" }}_ResumeForge")
                val jobName = "${profile.personalInfo.fullName.ifBlank { "Resume" }} Document"
                printManager.print(jobName, printAdapter, PrintAttributes.Builder().build())
            }
        }

        val html = generateResumeHtml(profile)
        webView.loadDataWithBaseURL(null, html, "text/html", "utf-8", null)
    } catch (e: Exception) {
        Toast.makeText(context, "Failed to start print: ${e.localizedMessage}", Toast.LENGTH_SHORT).show()
    }
}

fun generateResumeHtml(profile: ResumeProfile): String {
    return """
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; margin: 30px; color: #111827; line-height: 1.5; font-size: 13px; }
  h1 { font-size: 24px; margin: 0 0 4px 0; color: #0f172a; text-transform: uppercase; }
  .title { font-size: 14px; font-weight: 600; color: #2563eb; margin-bottom: 6px; }
  .contacts { font-size: 11px; color: #64748b; margin-bottom: 12px; }
  .section-title { font-size: 12px; font-weight: bold; color: #1e3a8a; border-bottom: 1.5px solid #2563eb; padding-bottom: 2px; margin-top: 14px; margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px; }
  .item-header { display: flex; justify-content: space-between; font-weight: bold; font-size: 12px; }
  .item-sub { display: flex; justify-content: space-between; font-size: 11px; color: #475569; font-weight: 600; }
  ul { margin: 4px 0 10px 18px; padding: 0; }
  li { margin-bottom: 2px; }
  .skills-row { margin-bottom: 4px; font-size: 12px; }
  .skills-row strong { color: #0f172a; }
</style>
</head>
<body>
  <h1>${profile.personalInfo.fullName}</h1>
  <div class="title">${profile.personalInfo.professionalTitle}</div>
  <div class="contacts">
    ${profile.personalInfo.email} &bull; ${profile.personalInfo.phone} &bull; ${profile.personalInfo.location}
    ${if (profile.personalInfo.linkedin.isNotBlank()) "&bull; " + profile.personalInfo.linkedin else ""}
    ${if (profile.personalInfo.github.isNotBlank()) "&bull; " + profile.personalInfo.github else ""}
  </div>

  ${if (profile.summary.isNotBlank()) "<div class='section-title'>Professional Summary</div><p>" + profile.summary + "</p>" else ""}

  ${if (profile.skills.isNotEmpty()) {
        "<div class='section-title'>Technical & Professional Skills</div>" +
        profile.skills.groupBy { it.category }.map { (cat, list) ->
            "<div class='skills-row'><strong>${cat.displayName}:</strong> ${list.joinToString(", ") { it.name }}</div>"
        }.joinToString("")
    } else ""}

  ${if (profile.experiences.isNotEmpty()) {
        "<div class='section-title'>Work Experience</div>" +
        profile.experiences.map { exp ->
            "<div class='item-header'><span>${exp.role}</span><span>${exp.startDate} – ${if (exp.isCurrent) "Present" else exp.endDate}</span></div>" +
            "<div class='item-sub'><span>${exp.company}</span><span>${exp.location}</span></div>" +
            "<ul>" + exp.bullets.map { "<li>$it</li>" }.joinToString("") + "</ul>"
        }.joinToString("")
    } else ""}

  ${if (profile.projects.isNotEmpty()) {
        "<div class='section-title'>Projects</div>" +
        profile.projects.map { proj ->
            "<div class='item-header'><span>${proj.name} ${if (proj.githubUrl.isNotBlank()) "(${proj.githubUrl})" else ""}</span><span>${proj.date}</span></div>" +
            "${if (proj.technologies.isNotEmpty()) "<div class='item-sub'>Technologies: ${proj.technologies.joinToString(", ")}</div>" else ""}" +
            "<ul>" + proj.bullets.map { "<li>$it</li>" }.joinToString("") + "</ul>"
        }.joinToString("")
    } else ""}

  ${if (profile.education.isNotEmpty()) {
        "<div class='section-title'>Education</div>" +
        profile.education.map { edu ->
            "<div class='item-header'><span>${edu.degree} in ${edu.fieldOfStudy}</span><span>${edu.startDate} – ${edu.endDate}</span></div>" +
            "<div class='item-sub'><span>${edu.institution}</span><span>${if (edu.gpa.isNotBlank()) "GPA: " + edu.gpa else ""}</span></div>" +
            "${if (edu.coursework.isNotBlank()) "<div style='font-size:11px;color:#475569;'>Coursework: ${edu.coursework}</div>" else ""}"
        }.joinToString("")
    } else ""}

</body>
</html>
"""
}
