package com.example.ui.screens

import androidx.compose.animation.*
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
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.ui.theme.*

@Composable
fun LandingScreen(
    onCreateResume: () -> Unit,
    onTryDemo: () -> Unit,
    onOpenDashboard: () -> Unit,
    onSeeHowItWorks: () -> Unit
) {
    val scrollState = rememberScrollState()

    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(MidnightBg)
            .verticalScroll(scrollState)
    ) {
        // App Bar / Top Navigation
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp, vertical = 16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                Surface(
                    shape = RoundedCornerShape(10.dp),
                    color = ElectricIndigo,
                    modifier = Modifier.size(36.dp)
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Icon(Icons.Default.AutoAwesome, contentDescription = "Logo", tint = Color.White, modifier = Modifier.size(20.dp))
                    }
                }
                Column {
                    Text(
                        "ResumeForge",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Black,
                        color = Slate100
                    )
                    Text(
                        "AI Career Platform",
                        style = MaterialTheme.typography.labelSmall.copy(fontSize = 10.sp),
                        color = CyberCyan
                    )
                }
            }

            Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                TextButton(onClick = onOpenDashboard) {
                    Text("Dashboard", color = Slate300, fontWeight = FontWeight.SemiBold)
                }
                Button(
                    onClick = onTryDemo,
                    colors = ButtonDefaults.buttonColors(containerColor = MidnightElevated),
                    border = androidx.compose.foundation.BorderStroke(1.dp, CyberCyan.copy(alpha = 0.5f)),
                    shape = RoundedCornerShape(10.dp)
                ) {
                    Icon(Icons.Default.PlayArrow, contentDescription = null, modifier = Modifier.size(16.dp), tint = CyberCyan)
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Try Demo", color = CyberCyan, style = MaterialTheme.typography.labelSmall)
                }
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        // Hero Section
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 24.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            // Futuristic AI Badge
            Surface(
                shape = RoundedCornerShape(20.dp),
                color = ElectricIndigo.copy(alpha = 0.15f),
                border = androidx.compose.foundation.BorderStroke(1.dp, ElectricIndigo.copy(alpha = 0.4f))
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Box(
                        modifier = Modifier
                            .size(8.dp)
                            .background(CyberCyan, CircleShape)
                    )
                    Text(
                        "POWERED BY GEMINI AI INTELLIGENCE",
                        style = MaterialTheme.typography.labelSmall.copy(fontSize = 10.sp),
                        fontWeight = FontWeight.Bold,
                        color = Slate200,
                        letterSpacing = 1.sp
                    )
                }
            }

            Spacer(modifier = Modifier.height(20.dp))

            Text(
                "Build a resume that\ngets noticed.",
                style = MaterialTheme.typography.headlineLarge,
                fontWeight = FontWeight.ExtraBold,
                color = Slate100,
                textAlign = TextAlign.Center,
                lineHeight = 40.sp
            )

            Spacer(modifier = Modifier.height(12.dp))

            Text(
                "AI-powered resume creation, optimization and ATS analysis — from your experience to a polished professional resume in minutes.",
                style = MaterialTheme.typography.bodyMedium,
                color = Slate400,
                textAlign = TextAlign.Center,
                lineHeight = 22.sp,
                modifier = Modifier.padding(horizontal = 8.dp)
            )

            Spacer(modifier = Modifier.height(24.dp))

            // Primary & Secondary CTAs
            Column(
                modifier = Modifier.fillMaxWidth(),
                verticalArrangement = Arrangement.spacedBy(10.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Button(
                    onClick = onCreateResume,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(52.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Icon(Icons.Default.Add, contentDescription = null)
                    Spacer(modifier = Modifier.width(8.dp))
                    Text("Create My Resume", fontWeight = FontWeight.Bold, fontSize = 16.sp)
                }

                OutlinedButton(
                    onClick = onTryDemo,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(48.dp),
                    colors = ButtonDefaults.outlinedButtonColors(contentColor = CyberCyan),
                    border = androidx.compose.foundation.BorderStroke(1.dp, Slate700),
                    shape = RoundedCornerShape(14.dp)
                ) {
                    Icon(Icons.Default.PlayCircle, contentDescription = null, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(8.dp))
                    Text("Try Alex Morgan Demo Resume (Instant Preview)", fontSize = 14.sp)
                }
            }
        }

        Spacer(modifier = Modifier.height(32.dp))

        // Live Resume Preview Teaser Card
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp),
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = MidnightCard),
            border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder)
        ) {
            Column(modifier = Modifier.padding(18.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Surface(shape = CircleShape, color = EmeraldSuccess.copy(alpha = 0.2f), modifier = Modifier.size(24.dp)) {
                            Box(contentAlignment = Alignment.Center) {
                                Icon(Icons.Default.Check, contentDescription = null, tint = EmeraldSuccess, modifier = Modifier.size(14.dp))
                            }
                        }
                        Text("ATS Compatibility Score: 88/100", style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, color = Slate100)
                    }
                    Surface(shape = RoundedCornerShape(8.dp), color = MidnightElevated) {
                        Text("Live Sync", modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp), style = MaterialTheme.typography.labelSmall, color = CyberCyan)
                    }
                }

                Spacer(modifier = Modifier.height(14.dp))

                // Simulated Preview Snippet
                Surface(
                    shape = RoundedCornerShape(10.dp),
                    color = Color.White,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                        Text("ALEX MORGAN", style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Black, color = Color(0xFF0F172A))
                        Text("Full-Stack Software Engineer & Cloud Developer", style = MaterialTheme.typography.labelSmall, color = Color(0xFF2563EB), fontWeight = FontWeight.Bold)
                        Divider(color = Color(0xFF2563EB), thickness = 1.5.dp)
                        Text(
                            "• Architected 4 serverless REST API endpoints in TypeScript, reducing latency by 28%.",
                            style = MaterialTheme.typography.bodySmall.copy(fontSize = 10.sp),
                            color = Color(0xFF1E293B)
                        )
                        Text(
                            "• Designed ESP32 autonomous maze-solving robot with flood-fill navigation in C++.",
                            style = MaterialTheme.typography.bodySmall.copy(fontSize = 10.sp),
                            color = Color(0xFF1E293B)
                        )
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(32.dp))

        // Core Principles / Feature Highlights
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            Text(
                "Core Intelligence Features",
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                color = Slate100
            )

            FeatureCard(
                icon = Icons.Default.FactCheck,
                iconTint = EmeraldSuccess,
                title = "Zero Fabrication Guarantee",
                description = "Our AI improves phrasing and structure using Action+Task+Impact while strictly preserving your authentic facts, numbers, and dates."
            )

            FeatureCard(
                icon = Icons.Default.Speed,
                iconTint = CyberCyan,
                title = "Deep ATS Compatibility Analyzer",
                description = "Paste any job description to evaluate keyword density, skill coverage, and get actionable recommendations before applying."
            )

            FeatureCard(
                icon = Icons.Default.Tune,
                iconTint = ElectricViolet,
                title = "One-Click Role Tailoring",
                description = "Intelligently realigns your summary and highlights relevant project technologies to match targeted job descriptions."
            )

            FeatureCard(
                icon = Icons.Default.SmartToy,
                iconTint = AmberWarning,
                title = "Context-Aware Resume Copilot",
                description = "Interactive career assistant with full real-time context of your active resume ready to answer questions and refine bullets."
            )
        }

        Spacer(modifier = Modifier.height(32.dp))

        // How it Works 4-Step Guide
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            Text(
                "How ResumeForge Works",
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                color = Slate100
            )

            StepCard(number = "1", title = "Enter or Import Experience", description = "Fill guided sections or paste an existing resume. Supports students, freshers, and professionals.")
            StepCard(number = "2", title = "AI Refinement & Bullet Polishing", description = "One-click Action+Task+Impact transformer with side-by-side diffs and 'Why this is better' explanations.")
            StepCard(number = "3", title = "Job Match & ATS Optimization", description = "Compare against job postings, discover missing keywords, and tailor your profile for recruiters.")
            StepCard(number = "4", title = "Live Preview & Instant PDF Export", description = "Select from Modern, Executive, Technical, Academic, or Minimal templates and export print-ready PDFs.")
        }

        Spacer(modifier = Modifier.height(32.dp))

        // Template Showcase Section
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Text(
                "5 Professional ATS-Friendly Templates",
                style = MaterialTheme.typography.titleMedium,
                fontWeight = FontWeight.Bold,
                color = Slate100
            )
            Text(
                "Designed with clean typography, optimal contrast, and zero layout artifacts that break ATS parsers.",
                style = MaterialTheme.typography.bodySmall,
                color = Slate400
            )

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                TemplateBadge("Modern", ElectricIndigo, Modifier.weight(1f))
                TemplateBadge("Executive", Slate300, Modifier.weight(1f))
                TemplateBadge("Technical", CyberCyan, Modifier.weight(1f))
            }
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(8.dp)
            ) {
                TemplateBadge("Academic", Color(0xFFF472B6), Modifier.weight(1f))
                TemplateBadge("Minimal ATS", EmeraldSuccess, Modifier.weight(1f))
            }
        }

        Spacer(modifier = Modifier.height(36.dp))

        // Bottom CTA banner
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 20.dp),
            shape = RoundedCornerShape(16.dp),
            colors = CardDefaults.cardColors(containerColor = MidnightElevated),
            border = androidx.compose.foundation.BorderStroke(1.dp, ElectricIndigo.copy(alpha = 0.5f))
        ) {
            Column(
                modifier = Modifier.padding(20.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text(
                    "Ready to accelerate your career?",
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.Bold,
                    color = Slate100,
                    textAlign = TextAlign.Center
                )
                Text(
                    "Experience how intelligent AI assists you without fabricating fake information.",
                    style = MaterialTheme.typography.bodySmall,
                    color = Slate300,
                    textAlign = TextAlign.Center
                )
                Button(
                    onClick = onCreateResume,
                    modifier = Modifier.fillMaxWidth(),
                    colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                    shape = RoundedCornerShape(12.dp)
                ) {
                    Text("Start Building Free")
                }
            }
        }

        Spacer(modifier = Modifier.height(30.dp))

        // Footer
        Column(
            modifier = Modifier
                .fillMaxWidth()
                .padding(bottom = 24.dp),
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            Text("ResumeForge © 2026", style = MaterialTheme.typography.labelSmall, color = Slate500)
            Text("Turn your experience into your next opportunity.", style = MaterialTheme.typography.labelSmall, color = Slate600)
        }
    }
}

@Composable
fun FeatureCard(icon: androidx.compose.ui.graphics.vector.ImageVector, iconTint: Color, title: String, description: String) {
    Surface(
        shape = RoundedCornerShape(14.dp),
        color = MidnightCard,
        border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.padding(16.dp),
            horizontalArrangement = Arrangement.spacedBy(14.dp),
            verticalAlignment = Alignment.Top
        ) {
            Surface(
                shape = RoundedCornerShape(10.dp),
                color = iconTint.copy(alpha = 0.15f),
                border = androidx.compose.foundation.BorderStroke(1.dp, iconTint.copy(alpha = 0.3f)),
                modifier = Modifier.size(40.dp)
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Icon(icon, contentDescription = null, tint = iconTint, modifier = Modifier.size(22.dp))
                }
            }
            Column {
                Text(title, style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold, color = Slate100)
                Spacer(modifier = Modifier.height(4.dp))
                Text(description, style = MaterialTheme.typography.bodySmall, color = Slate400, lineHeight = 18.sp)
            }
        }
    }
}

@Composable
fun StepCard(number: String, title: String, description: String) {
    Surface(
        shape = RoundedCornerShape(12.dp),
        color = MidnightCard,
        border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(
            modifier = Modifier.padding(14.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalAlignment = Alignment.Top
        ) {
            Surface(
                shape = CircleShape,
                color = ElectricIndigo,
                modifier = Modifier.size(28.dp)
            ) {
                Box(contentAlignment = Alignment.Center) {
                    Text(number, style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Black, color = Color.White)
                }
            }
            Column {
                Text(title, style = MaterialTheme.typography.bodyMedium, fontWeight = FontWeight.Bold, color = Slate100)
                Spacer(modifier = Modifier.height(2.dp))
                Text(description, style = MaterialTheme.typography.bodySmall, color = Slate400)
            }
        }
    }
}

@Composable
fun TemplateBadge(name: String, accent: Color, modifier: Modifier = Modifier) {
    Surface(
        shape = RoundedCornerShape(10.dp),
        color = MidnightCard,
        border = androidx.compose.foundation.BorderStroke(1.dp, accent.copy(alpha = 0.5f)),
        modifier = modifier
    ) {
        Column(
            modifier = Modifier.padding(12.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            Box(modifier = Modifier.size(10.dp).background(accent, CircleShape))
            Text(name, style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = Slate200)
        }
    }
}
