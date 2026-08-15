package com.example.ui.components

import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import com.example.data.model.AtsBreakdown
import com.example.data.model.JobTarget
import com.example.data.model.ResumeHealth
import com.example.ui.theme.*

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ATSScoreCard(
    jobTarget: JobTarget,
    onTailorClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    Card(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(16.dp),
        colors = CardDefaults.cardColors(containerColor = MidnightCard),
        border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder)
    ) {
        Column(
            modifier = Modifier.padding(18.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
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
                    Icon(Icons.Default.Speed, contentDescription = null, tint = CyberCyan)
                    Column {
                        Text(
                            "ATS Compatibility Analysis",
                            style = MaterialTheme.typography.titleSmall,
                            fontWeight = FontWeight.Bold,
                            color = Slate100
                        )
                        Text(
                            "AI compatibility estimate for target role",
                            style = MaterialTheme.typography.labelSmall,
                            color = Slate400
                        )
                    }
                }

                // Overall Score Badge
                Surface(
                    shape = RoundedCornerShape(12.dp),
                    color = if (jobTarget.matchScore >= 80) EmeraldSuccess.copy(alpha = 0.2f) else AmberWarning.copy(alpha = 0.2f),
                    border = androidx.compose.foundation.BorderStroke(
                        1.dp,
                        if (jobTarget.matchScore >= 80) EmeraldSuccess else AmberWarning
                    )
                ) {
                    Row(
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(4.dp)
                    ) {
                        Text(
                            "${jobTarget.matchScore}/100",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Black,
                            color = if (jobTarget.matchScore >= 80) EmeraldSuccess else AmberWarning
                        )
                    }
                }
            }

            // Breakdown progress bars
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                AtsProgressBar("Skills Match", jobTarget.breakdown.skillsScore, CyberCyan)
                AtsProgressBar("Keyword Density", jobTarget.breakdown.keywordsScore, ElectricIndigo)
                AtsProgressBar("Experience Relevance", jobTarget.breakdown.experienceScore, ElectricViolet)
                AtsProgressBar("Education Alignment", jobTarget.breakdown.educationScore, EmeraldSuccess)
                AtsProgressBar("ATS Formatting", jobTarget.breakdown.formattingScore, Slate300)
            }

            // Missing Keywords
            if (jobTarget.missingKeywords.isNotEmpty()) {
                Surface(
                    shape = RoundedCornerShape(10.dp),
                    color = MidnightSurface,
                    border = androidx.compose.foundation.BorderStroke(1.dp, Slate700),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(12.dp)) {
                        Row(
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Icon(Icons.Default.FindInPage, contentDescription = null, tint = AmberWarning, modifier = Modifier.size(16.dp))
                            Text(
                                "Missing / High Priority Keywords",
                                style = MaterialTheme.typography.labelSmall,
                                fontWeight = FontWeight.Bold,
                                color = AmberWarning
                            )
                        }
                        Spacer(modifier = Modifier.height(6.dp))
                        Text(
                            "Add if genuinely experienced:",
                            style = MaterialTheme.typography.labelSmall,
                            color = Slate400
                        )
                        Spacer(modifier = Modifier.height(4.dp))
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(6.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            jobTarget.missingKeywords.forEach { kw ->
                                Surface(
                                    shape = RoundedCornerShape(6.dp),
                                    color = MidnightCard,
                                    border = androidx.compose.foundation.BorderStroke(1.dp, Slate600)
                                ) {
                                    Text(
                                        kw,
                                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp),
                                        style = MaterialTheme.typography.labelSmall,
                                        color = Slate200
                                    )
                                }
                            }
                        }
                    }
                }
            }

            // Recommendations
            if (jobTarget.recommendations.isNotEmpty()) {
                Column(verticalArrangement = Arrangement.spacedBy(4.dp)) {
                    Text(
                        "Actionable Recommendations:",
                        style = MaterialTheme.typography.labelSmall,
                        fontWeight = FontWeight.Bold,
                        color = Slate300
                    )
                    jobTarget.recommendations.take(3).forEach { rec ->
                        Row(
                            horizontalArrangement = Arrangement.spacedBy(6.dp),
                            verticalAlignment = Alignment.Top
                        ) {
                            Icon(Icons.Default.ArrowRight, contentDescription = null, tint = CyberCyan, modifier = Modifier.size(16.dp))
                            Text(rec, style = MaterialTheme.typography.bodySmall, color = Slate200)
                        }
                    }
                }
            }

            // Tailor CTA
            Button(
                onClick = onTailorClick,
                modifier = Modifier.fillMaxWidth(),
                colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                shape = RoundedCornerShape(10.dp)
            ) {
                Icon(Icons.Default.AutoFixHigh, contentDescription = null, modifier = Modifier.size(18.dp))
                Spacer(modifier = Modifier.width(8.dp))
                Text("Tailor Resume to This Job")
            }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun AtsProgressBar(label: String, score: Int, color: Color) {
    val progress by animateFloatAsState(targetValue = score / 100f, label = "ats-progress")
    Column(modifier = Modifier.fillMaxWidth()) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(label, style = MaterialTheme.typography.labelSmall, color = Slate300)
            Text("$score%", style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = color)
        }
        Spacer(modifier = Modifier.height(3.dp))
        LinearProgressIndicator(
            progress = { progress },
            modifier = Modifier
                .fillMaxWidth()
                .height(6.dp)
                .clip(RoundedCornerShape(3.dp)),
            color = color,
            trackColor = Slate800
        )
    }
}

@Composable
fun ResumeHealthDialog(
    health: ResumeHealth,
    onDismiss: () -> Unit
) {
    Dialog(onDismissRequest = onDismiss) {
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .padding(16.dp)
                .fillMaxHeight(0.85f),
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = MidnightCard),
            border = androidx.compose.foundation.BorderStroke(1.dp, CyberCyan.copy(alpha = 0.5f))
        ) {
            Column(
                modifier = Modifier
                    .padding(20.dp)
                    .verticalScroll(rememberScrollState()),
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Icon(Icons.Default.HealthAndSafety, contentDescription = null, tint = EmeraldSuccess)
                        Text(
                            "Resume Health Diagnostic",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = Slate100
                        )
                    }
                    Surface(
                        shape = RoundedCornerShape(10.dp),
                        color = EmeraldSuccess.copy(alpha = 0.2f),
                        border = androidx.compose.foundation.BorderStroke(1.dp, EmeraldSuccess)
                    ) {
                        Text(
                            "${health.overallScore}/100",
                            modifier = Modifier.padding(horizontal = 10.dp, vertical = 4.dp),
                            style = MaterialTheme.typography.titleSmall,
                            fontWeight = FontWeight.Bold,
                            color = EmeraldSuccess
                        )
                    }
                }

                // Strengths
                Surface(
                    shape = RoundedCornerShape(10.dp),
                    color = EmeraldSuccess.copy(alpha = 0.1f),
                    border = androidx.compose.foundation.BorderStroke(1.dp, EmeraldSuccess.copy(alpha = 0.3f)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text("Strengths", style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, color = EmeraldSuccess)
                        health.strengths.forEach { str ->
                            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                Icon(Icons.Default.Check, contentDescription = null, tint = EmeraldSuccess, modifier = Modifier.size(16.dp))
                                Text(str, style = MaterialTheme.typography.bodySmall, color = Slate200)
                            }
                        }
                    }
                }

                // Weaknesses
                Surface(
                    shape = RoundedCornerShape(10.dp),
                    color = AmberWarning.copy(alpha = 0.1f),
                    border = androidx.compose.foundation.BorderStroke(1.dp, AmberWarning.copy(alpha = 0.3f)),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text("Areas for Improvement", style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, color = AmberWarning)
                        health.weaknesses.forEach { w ->
                            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                                Icon(Icons.Default.Warning, contentDescription = null, tint = AmberWarning, modifier = Modifier.size(16.dp))
                                Text(w, style = MaterialTheme.typography.bodySmall, color = Slate200)
                            }
                        }
                    }
                }

                // Prioritized Recommendations
                Text("Prioritized Improvements", style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, color = Slate100)
                health.highImpactRecommendations.forEach { rec ->
                    RecommendationItem("High Impact", rec, CrimsonError)
                }
                health.mediumImpactRecommendations.forEach { rec ->
                    RecommendationItem("Medium Impact", rec, AmberWarning)
                }
                health.optionalRecommendations.forEach { rec ->
                    RecommendationItem("Optional", rec, CyberCyan)
                }

                Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                    Button(
                        onClick = onDismiss,
                        colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo)
                    ) {
                        Text("Close Diagnostic")
                    }
                }
            }
        }
    }
}

@Composable
fun RecommendationItem(badgeText: String, text: String, badgeColor: Color) {
    Surface(
        shape = RoundedCornerShape(8.dp),
        color = MidnightSurface,
        border = androidx.compose.foundation.BorderStroke(1.dp, Slate700),
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.padding(10.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.Top
        ) {
            Surface(
                shape = RoundedCornerShape(4.dp),
                color = badgeColor.copy(alpha = 0.2f),
                border = androidx.compose.foundation.BorderStroke(1.dp, badgeColor)
            ) {
                Text(
                    badgeText,
                    modifier = Modifier.padding(horizontal = 6.dp, vertical = 2.dp),
                    style = MaterialTheme.typography.labelSmall.copy(fontSize = 10.sp),
                    color = badgeColor,
                    fontWeight = FontWeight.Bold
                )
            }
            Text(text, style = MaterialTheme.typography.bodySmall, color = Slate200)
        }
    }
}
