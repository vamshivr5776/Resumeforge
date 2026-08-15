package com.example.ui.screens

import androidx.compose.animation.*
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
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
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.model.*
import com.example.ui.components.*
import com.example.ui.theme.*
import com.example.viewmodel.ResumeViewModel
import java.util.UUID

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
fun EditorScreen(
    viewModel: ResumeViewModel,
    onNavigateBack: () -> Unit,
    onOpenPreview: () -> Unit
) {
    val activeResume by viewModel.activeResume.collectAsState()
    val aiStatus by viewModel.aiStatus.collectAsState()
    val summaryVariants by viewModel.summaryVariants.collectAsState()
    val bulletImprovement by viewModel.bulletImprovement.collectAsState()
    val tailoringResult by viewModel.tailoringResult.collectAsState()
    val resumeHealth by viewModel.resumeHealth.collectAsState()
    val copilotMessages by viewModel.copilotMessages.collectAsState()
    val isCopilotThinking by viewModel.isCopilotThinking.collectAsState()

    var currentStep by remember { mutableStateOf(0) }
    val steps = listOf(
        "1. Basics" to Icons.Default.Person,
        "2. Summary" to Icons.Default.Article,
        "3. Experience" to Icons.Default.Work,
        "4. Education" to Icons.Default.School,
        "5. Skills" to Icons.Default.Code,
        "6. Projects" to Icons.Default.Terminal,
        "7. Awards & Certs" to Icons.Default.MilitaryTech,
        "8. Job Target & ATS" to Icons.Default.Speed,
        "9. Preview & Layout" to Icons.Default.Visibility
    )

    var showCopilotModal by remember { mutableStateOf(false) }
    var showExportDialog by remember { mutableStateOf(false) }
    var showReorderDialog by remember { mutableStateOf(false) }

    // Bullet improvement target context
    var activeBulletIndex by remember { mutableStateOf(-1) }
    var activeExpId by remember { mutableStateOf("") }

    Scaffold(
        topBar = {
            Column(modifier = Modifier.background(MidnightBg)) {
                // Top Header Row
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 10.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        IconButton(onClick = onNavigateBack) {
                            Icon(Icons.Default.ArrowBack, contentDescription = "Back", tint = Slate300)
                        }
                        Column {
                            Text(
                                activeResume.title,
                                style = MaterialTheme.typography.titleMedium,
                                fontWeight = FontWeight.Bold,
                                color = Slate100
                            )
                            Row(
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                Box(modifier = Modifier.size(6.dp).background(EmeraldSuccess, CircleShape))
                                Text(
                                    "Auto-saved",
                                    style = MaterialTheme.typography.labelSmall.copy(fontSize = 10.sp),
                                    color = EmeraldSuccess
                                )
                            }
                        }
                    }

                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        // Health diagnostic button
                        IconButton(onClick = { viewModel.performHealthCheck() }) {
                            Icon(Icons.Default.HealthAndSafety, contentDescription = "Health Check", tint = EmeraldSuccess)
                        }
                        // Copilot floating trigger
                        FilledTonalButton(
                            onClick = { showCopilotModal = true },
                            colors = ButtonDefaults.filledTonalButtonColors(containerColor = MidnightElevated),
                            shape = RoundedCornerShape(10.dp),
                            contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp)
                        ) {
                            Icon(Icons.Default.AutoAwesome, contentDescription = null, tint = CyberCyan, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(4.dp))
                            Text("Copilot", color = CyberCyan, style = MaterialTheme.typography.labelSmall)
                        }
                        // Export button
                        Button(
                            onClick = { showExportDialog = true },
                            colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                            shape = RoundedCornerShape(10.dp),
                            contentPadding = PaddingValues(horizontal = 12.dp, vertical = 4.dp)
                        ) {
                            Icon(Icons.Default.Download, contentDescription = null, modifier = Modifier.size(16.dp))
                            Spacer(modifier = Modifier.width(4.dp))
                            Text("Export", style = MaterialTheme.typography.labelSmall)
                        }
                    }
                }

                // Horizontal Step Navigator / Tabs
                ScrollableTabRow(
                    selectedTabIndex = currentStep,
                    containerColor = MidnightSurface,
                    contentColor = CyberCyan,
                    edgePadding = 12.dp,
                    divider = {}
                ) {
                    steps.forEachIndexed { index, (label, icon) ->
                        Tab(
                            selected = currentStep == index,
                            onClick = { currentStep = index },
                            text = {
                                Text(
                                    label,
                                    style = MaterialTheme.typography.labelSmall,
                                    fontWeight = if (currentStep == index) FontWeight.Bold else FontWeight.Normal
                                )
                            },
                            icon = { Icon(icon, contentDescription = null, modifier = Modifier.size(16.dp)) }
                        )
                    }
                }
            }
        },
        containerColor = MidnightBg
    ) { innerPadding ->
        Column(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
        ) {
            // AI Status Loading / Notification Banner
            when (val status = aiStatus) {
                is AiStatus.Loading -> {
                    Surface(
                        color = MidnightElevated,
                        border = androidx.compose.foundation.BorderStroke(1.dp, CyberCyan.copy(alpha = 0.5f)),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(
                            modifier = Modifier.padding(horizontal = 16.dp, vertical = 10.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(10.dp)
                        ) {
                            CircularProgressIndicator(
                                modifier = Modifier.size(18.dp),
                                color = CyberCyan,
                                strokeWidth = 2.dp
                            )
                            Text(status.stage, style = MaterialTheme.typography.bodySmall, color = Slate100)
                        }
                    }
                }
                is AiStatus.Error -> {
                    Surface(
                        color = CrimsonError.copy(alpha = 0.15f),
                        border = androidx.compose.foundation.BorderStroke(1.dp, CrimsonError.copy(alpha = 0.5f)),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(
                            modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(status.error, style = MaterialTheme.typography.bodySmall, color = Slate100)
                            TextButton(onClick = { viewModel.dismissAiStatus() }) {
                                Text("Dismiss", color = CrimsonError, style = MaterialTheme.typography.labelSmall)
                            }
                        }
                    }
                }
                is AiStatus.Success -> {
                    Surface(
                        color = EmeraldSuccess.copy(alpha = 0.15f),
                        border = androidx.compose.foundation.BorderStroke(1.dp, EmeraldSuccess.copy(alpha = 0.5f)),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(
                            modifier = Modifier.padding(horizontal = 16.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(status.message, style = MaterialTheme.typography.bodySmall, color = Slate100)
                            TextButton(onClick = { viewModel.dismissAiStatus() }) {
                                Text("OK", color = EmeraldSuccess, style = MaterialTheme.typography.labelSmall)
                            }
                        }
                    }
                }
                else -> {}
            }

            // Main Workspace Content depending on currentStep
            Box(modifier = Modifier.weight(1f)) {
                when (currentStep) {
                    0 -> StepBasics(activeResume) { viewModel.updateActiveResume(it) }
                    1 -> StepSummary(activeResume, viewModel) { viewModel.updateActiveResume(it) }
                    2 -> StepExperience(
                        activeResume,
                        onImproveBullet = { expId, bulletIdx, bulletText, role, comp ->
                            activeExpId = expId
                            activeBulletIndex = bulletIdx
                            viewModel.improveExperienceBullet(bulletText, role, comp)
                        },
                        onUpdate = { viewModel.updateActiveResume(it) }
                    )
                    3 -> StepEducation(activeResume) { viewModel.updateActiveResume(it) }
                    4 -> StepSkills(activeResume, viewModel) { viewModel.updateActiveResume(it) }
                    5 -> StepProjects(activeResume) { viewModel.updateActiveResume(it) }
                    6 -> StepAwardsAndCerts(activeResume) { viewModel.updateActiveResume(it) }
                    7 -> StepJobTargetAndAts(activeResume, viewModel) { viewModel.updateActiveResume(it) }
                    8 -> StepPreviewAndLayout(
                        activeResume,
                        onOpenReorder = { showReorderDialog = true },
                        onOpenExport = { showExportDialog = true },
                        onOpenFullPreview = onOpenPreview,
                        onUpdate = { viewModel.updateActiveResume(it) }
                    )
                }
            }

            // Bottom Next / Back Step Navigation Bar
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(MidnightSurface)
                    .padding(horizontal = 16.dp, vertical = 10.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                TextButton(
                    onClick = { if (currentStep > 0) currentStep-- },
                    enabled = currentStep > 0
                ) {
                    Icon(Icons.Default.ArrowBack, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Previous")
                }

                Text(
                    "Step ${currentStep + 1} of ${steps.size}",
                    style = MaterialTheme.typography.labelSmall,
                    color = Slate400
                )

                Button(
                    onClick = {
                        if (currentStep < steps.size - 1) {
                            currentStep++
                        } else {
                            onOpenPreview()
                        }
                    },
                    colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                    shape = RoundedCornerShape(10.dp)
                ) {
                    Text(if (currentStep < steps.size - 1) "Next Section" else "Final Preview")
                    Spacer(modifier = Modifier.width(4.dp))
                    Icon(Icons.Default.ArrowForward, contentDescription = null, modifier = Modifier.size(16.dp))
                }
            }
        }
    }

    // Dialogs & Modals
    if (summaryVariants.isNotEmpty()) {
        SummaryVariantsDialog(
            variants = summaryVariants,
            onSelect = { selectedText ->
                viewModel.applySummary(selectedText)
            },
            onDismiss = { viewModel.updateActiveResume { it } }
        )
    }

    bulletImprovement?.let { result ->
        BulletImprovementDialog(
            result = result,
            onAccept = { improved ->
                viewModel.updateActiveResume { current ->
                    val updatedExperiences = current.experiences.map { exp ->
                        if (exp.id == activeExpId) {
                            val newBullets = exp.bullets.toMutableList()
                            if (activeBulletIndex in newBullets.indices) {
                                newBullets[activeBulletIndex] = improved
                            }
                            exp.copy(bullets = newBullets)
                        } else exp
                    }
                    current.copy(experiences = updatedExperiences)
                }
                viewModel.clearBulletImprovement()
            },
            onReject = { viewModel.clearBulletImprovement() },
            onEdit = { edited ->
                viewModel.updateActiveResume { current ->
                    val updatedExperiences = current.experiences.map { exp ->
                        if (exp.id == activeExpId) {
                            val newBullets = exp.bullets.toMutableList()
                            if (activeBulletIndex in newBullets.indices) {
                                newBullets[activeBulletIndex] = edited
                            }
                            exp.copy(bullets = newBullets)
                        } else exp
                    }
                    current.copy(experiences = updatedExperiences)
                }
                viewModel.clearBulletImprovement()
            }
        )
    }

    tailoringResult?.let { tailoring ->
        TailoringResultDialog(
            tailoring = tailoring,
            onApply = { viewModel.applyTailoring(tailoring) },
            onDismiss = { viewModel.dismissTailoring() }
        )
    }

    resumeHealth?.let { health ->
        ResumeHealthDialog(
            health = health,
            onDismiss = { viewModel.dismissHealthCheck() }
        )
    }

    if (showCopilotModal) {
        CopilotModal(
            messages = copilotMessages,
            isThinking = isCopilotThinking,
            onSendMessage = { viewModel.sendCopilotMessage(it) },
            onDismiss = { showCopilotModal = false }
        )
    }

    if (showExportDialog) {
        ExportShareDialog(
            profile = activeResume,
            onDismiss = { showExportDialog = false }
        )
    }

    if (showReorderDialog) {
        SectionReorderDialog(
            sectionOrder = activeResume.sectionOrder,
            sectionVisibility = activeResume.sectionVisibility,
            onUpdateOrder = { order, visibility ->
                viewModel.updateActiveResume { it.copy(sectionOrder = order, sectionVisibility = visibility) }
            },
            onDismiss = { showReorderDialog = false }
        )
    }
}

// ----------------------------------------------------
// Section 1: Basics
// ----------------------------------------------------
@Composable
fun StepBasics(
    profile: ResumeProfile,
    onUpdate: ((ResumeProfile) -> ResumeProfile) -> Unit
) {
    val info = profile.personalInfo
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Text("Personal Information", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
        Text("Contact information and professional online links for recruiters.", style = MaterialTheme.typography.bodySmall, color = Slate400)

        EditorTextField("Full Name *", info.fullName) { text ->
            onUpdate { it.copy(personalInfo = it.personalInfo.copy(fullName = text)) }
        }

        EditorTextField("Professional Title *", info.professionalTitle) { text ->
            onUpdate { it.copy(personalInfo = it.personalInfo.copy(professionalTitle = text), targetRole = text) }
        }

        Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Box(modifier = Modifier.weight(1f)) {
                EditorTextField("Email Address *", info.email) { text ->
                    onUpdate { it.copy(personalInfo = it.personalInfo.copy(email = text)) }
                }
            }
            Box(modifier = Modifier.weight(1f)) {
                EditorTextField("Phone Number", info.phone) { text ->
                    onUpdate { it.copy(personalInfo = it.personalInfo.copy(phone = text)) }
                }
            }
        }

        EditorTextField("Location (City, State/Country)", info.location) { text ->
            onUpdate { it.copy(personalInfo = it.personalInfo.copy(location = text)) }
        }

        EditorTextField("LinkedIn URL", info.linkedin) { text ->
            onUpdate { it.copy(personalInfo = it.personalInfo.copy(linkedin = text)) }
        }

        EditorTextField("GitHub URL", info.github) { text ->
            onUpdate { it.copy(personalInfo = it.personalInfo.copy(github = text)) }
        }

        EditorTextField("Portfolio / Website", info.portfolio) { text ->
            onUpdate { it.copy(personalInfo = it.personalInfo.copy(portfolio = text)) }
        }
    }
}

// ----------------------------------------------------
// Section 2: Summary
// ----------------------------------------------------
@Composable
fun StepSummary(
    profile: ResumeProfile,
    viewModel: ResumeViewModel,
    onUpdate: ((ResumeProfile) -> ResumeProfile) -> Unit
) {
    var customInstruction by remember { mutableStateOf("") }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text("Professional Summary", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
                Text("A high-impact executive hook tailored to your target role.", style = MaterialTheme.typography.bodySmall, color = Slate400)
            }
        }

        // AI Summary Generator card
        Surface(
            shape = RoundedCornerShape(12.dp),
            color = MidnightCard,
            border = androidx.compose.foundation.BorderStroke(1.dp, ElectricViolet.copy(alpha = 0.4f)),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    Icon(Icons.Default.AutoAwesome, contentDescription = null, tint = ElectricViolet)
                    Text("AI Summary Engine", style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold, color = Slate100)
                }
                Text(
                    "Synthesizes 3 distinct professional alternatives (Achievement-Focused, Technical, and Concise ATS) based on your real experience.",
                    style = MaterialTheme.typography.bodySmall,
                    color = Slate300
                )

                OutlinedTextField(
                    value = customInstruction,
                    onValueChange = { customInstruction = it },
                    placeholder = { Text("Optional tone guidance (e.g. 'Focus on cloud systems', 'Senior level')", color = Slate500, fontSize = 12.sp) },
                    modifier = Modifier.fillMaxWidth(),
                    singleLine = true,
                    textStyle = MaterialTheme.typography.bodySmall.copy(color = Slate100),
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = ElectricViolet,
                        unfocusedBorderColor = Slate700,
                        focusedContainerColor = MidnightSurface,
                        unfocusedContainerColor = MidnightSurface
                    )
                )

                Button(
                    onClick = { viewModel.generateSummaryOptions(customInstruction) },
                    colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Icon(Icons.Default.Psychology, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(6.dp))
                    Text("Generate 3 Summary Variants")
                }
            }
        }

        Text("Active Summary Text:", style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, color = Slate300)

        OutlinedTextField(
            value = profile.summary,
            onValueChange = { text -> onUpdate { it.copy(summary = text) } },
            placeholder = { Text("Write or generate your career summary...", color = Slate500) },
            modifier = Modifier
                .fillMaxWidth()
                .height(180.dp),
            textStyle = MaterialTheme.typography.bodyMedium.copy(color = Slate100),
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = CyberCyan,
                unfocusedBorderColor = Slate700,
                focusedContainerColor = MidnightSurface,
                unfocusedContainerColor = MidnightSurface
            )
        )
    }
}

// ----------------------------------------------------
// Section 3: Work Experience
// ----------------------------------------------------
@Composable
fun StepExperience(
    profile: ResumeProfile,
    onImproveBullet: (expId: String, bulletIdx: Int, bulletText: String, role: String, comp: String) -> Unit,
    onUpdate: ((ResumeProfile) -> ResumeProfile) -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text("Work Experience", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
                Text("Jobs, internships, and research roles.", style = MaterialTheme.typography.bodySmall, color = Slate400)
            }
            Button(
                onClick = {
                    val newExp = ExperienceItem(
                        company = "New Company",
                        role = "Software Engineer",
                        startDate = "Jan 2025",
                        endDate = "Present",
                        isCurrent = true,
                        bullets = listOf("Developed core service functionality.")
                    )
                    onUpdate { it.copy(experiences = it.experiences + newExp) }
                },
                colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                shape = RoundedCornerShape(8.dp)
            ) {
                Icon(Icons.Default.Add, contentDescription = null, modifier = Modifier.size(14.dp))
                Spacer(modifier = Modifier.width(4.dp))
                Text("Add Job", fontSize = 12.sp)
            }
        }

        if (profile.experiences.isEmpty()) {
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = MidnightCard,
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(20.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                    Text("No work experience added yet.", style = MaterialTheme.typography.bodyMedium, color = Slate400)
                    Text("Students can add internships, TA roles, or head straight to Projects.", style = MaterialTheme.typography.labelSmall, color = Slate500)
                }
            }
        }

        profile.experiences.forEachIndexed { expIndex, exp ->
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = MidnightCard,
                border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("Position #${expIndex + 1}", style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, color = CyberCyan)
                        IconButton(
                            onClick = {
                                onUpdate { curr ->
                                    curr.copy(experiences = curr.experiences.filter { it.id != exp.id })
                                }
                            }
                        ) {
                            Icon(Icons.Default.Delete, contentDescription = "Delete", tint = CrimsonError, modifier = Modifier.size(18.dp))
                        }
                    }

                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("Company *", exp.company) { text ->
                                onUpdate { curr ->
                                    curr.copy(experiences = curr.experiences.map { if (it.id == exp.id) it.copy(company = text) else it })
                                }
                            }
                        }
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("Job Title / Role *", exp.role) { text ->
                                onUpdate { curr ->
                                    curr.copy(experiences = curr.experiences.map { if (it.id == exp.id) it.copy(role = text) else it })
                                }
                            }
                        }
                    }

                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("Start Date", exp.startDate) { text ->
                                onUpdate { curr ->
                                    curr.copy(experiences = curr.experiences.map { if (it.id == exp.id) it.copy(startDate = text) else it })
                                }
                            }
                        }
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("End Date", exp.endDate) { text ->
                                onUpdate { curr ->
                                    curr.copy(experiences = curr.experiences.map { if (it.id == exp.id) it.copy(endDate = text) else it })
                                }
                            }
                        }
                    }

                    EditorTextField("Location", exp.location) { text ->
                        onUpdate { curr ->
                            curr.copy(experiences = curr.experiences.map { if (it.id == exp.id) it.copy(location = text) else it })
                        }
                    }

                    Divider(color = Slate700)

                    // Bullets list with AI Improve
                    Text("Achievement & Responsibility Bullets:", style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = Slate300)

                    exp.bullets.forEachIndexed { bulletIdx, bullet ->
                        Surface(
                            shape = RoundedCornerShape(8.dp),
                            color = MidnightSurface,
                            border = androidx.compose.foundation.BorderStroke(1.dp, Slate700),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Column(modifier = Modifier.padding(8.dp)) {
                                OutlinedTextField(
                                    value = bullet,
                                    onValueChange = { newBullet ->
                                        onUpdate { curr ->
                                            curr.copy(experiences = curr.experiences.map { targetExp ->
                                                if (targetExp.id == exp.id) {
                                                    val newB = targetExp.bullets.toMutableList()
                                                    newB[bulletIdx] = newBullet
                                                    targetExp.copy(bullets = newB)
                                                } else targetExp
                                            })
                                        }
                                    },
                                    modifier = Modifier.fillMaxWidth(),
                                    textStyle = MaterialTheme.typography.bodySmall.copy(color = Slate100),
                                    colors = OutlinedTextFieldDefaults.colors(
                                        focusedBorderColor = CyberCyan,
                                        unfocusedBorderColor = Color.Transparent
                                    )
                                )
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    TextButton(
                                        onClick = {
                                            onImproveBullet(exp.id, bulletIdx, bullet, exp.role, exp.company)
                                        }
                                    ) {
                                        Icon(Icons.Default.AutoAwesome, contentDescription = null, tint = CyberCyan, modifier = Modifier.size(14.dp))
                                        Spacer(modifier = Modifier.width(4.dp))
                                        Text("Improve with AI", color = CyberCyan, style = MaterialTheme.typography.labelSmall)
                                    }

                                    IconButton(
                                        onClick = {
                                            onUpdate { curr ->
                                                curr.copy(experiences = curr.experiences.map { targetExp ->
                                                    if (targetExp.id == exp.id) {
                                                        targetExp.copy(bullets = targetExp.bullets.filterIndexed { i, _ -> i != bulletIdx })
                                                    } else targetExp
                                                })
                                            }
                                        }
                                    ) {
                                        Icon(Icons.Default.Close, contentDescription = "Remove bullet", tint = Slate500, modifier = Modifier.size(16.dp))
                                    }
                                }
                            }
                        }
                    }

                    TextButton(
                        onClick = {
                            onUpdate { curr ->
                                curr.copy(experiences = curr.experiences.map { targetExp ->
                                    if (targetExp.id == exp.id) {
                                        targetExp.copy(bullets = targetExp.bullets + "Delivered key engineering milestone with quantifiable impact.")
                                    } else targetExp
                                })
                            }
                        }
                    ) {
                        Icon(Icons.Default.Add, contentDescription = null, modifier = Modifier.size(14.dp))
                        Spacer(modifier = Modifier.width(4.dp))
                        Text("Add Bullet Point", fontSize = 11.sp)
                    }
                }
            }
        }
    }
}

// ----------------------------------------------------
// Section 4: Education
// ----------------------------------------------------
@Composable
fun StepEducation(
    profile: ResumeProfile,
    onUpdate: ((ResumeProfile) -> ResumeProfile) -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text("Education", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
                Text("Degrees, university, GPA, and coursework.", style = MaterialTheme.typography.bodySmall, color = Slate400)
            }
            Button(
                onClick = {
                    val newEdu = EducationItem(
                        institution = "University Name",
                        degree = "Bachelor of Science",
                        fieldOfStudy = "Computer Science",
                        startDate = "2022",
                        endDate = "2026"
                    )
                    onUpdate { it.copy(education = it.education + newEdu) }
                },
                colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                shape = RoundedCornerShape(8.dp)
            ) {
                Icon(Icons.Default.Add, contentDescription = null, modifier = Modifier.size(14.dp))
                Spacer(modifier = Modifier.width(4.dp))
                Text("Add Degree", fontSize = 12.sp)
            }
        }

        profile.education.forEachIndexed { index, edu ->
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = MidnightCard,
                border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("Education #${index + 1}", style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, color = CyberCyan)
                        IconButton(
                            onClick = {
                                onUpdate { curr -> curr.copy(education = curr.education.filter { it.id != edu.id }) }
                            }
                        ) {
                            Icon(Icons.Default.Delete, contentDescription = "Delete", tint = CrimsonError, modifier = Modifier.size(18.dp))
                        }
                    }

                    EditorTextField("Institution / University *", edu.institution) { text ->
                        onUpdate { curr -> curr.copy(education = curr.education.map { if (it.id == edu.id) it.copy(institution = text) else it }) }
                    }

                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("Degree (e.g. BS, MS)", edu.degree) { text ->
                                onUpdate { curr -> curr.copy(education = curr.education.map { if (it.id == edu.id) it.copy(degree = text) else it }) }
                            }
                        }
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("Field of Study", edu.fieldOfStudy) { text ->
                                onUpdate { curr -> curr.copy(education = curr.education.map { if (it.id == edu.id) it.copy(fieldOfStudy = text) else it }) }
                            }
                        }
                    }

                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("Start Date", edu.startDate) { text ->
                                onUpdate { curr -> curr.copy(education = curr.education.map { if (it.id == edu.id) it.copy(startDate = text) else it }) }
                            }
                        }
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("End Date", edu.endDate) { text ->
                                onUpdate { curr -> curr.copy(education = curr.education.map { if (it.id == edu.id) it.copy(endDate = text) else it }) }
                            }
                        }
                        Box(modifier = Modifier.weight(0.8f)) {
                            EditorTextField("GPA (Optional)", edu.gpa) { text ->
                                onUpdate { curr -> curr.copy(education = curr.education.map { if (it.id == edu.id) it.copy(gpa = text) else it }) }
                            }
                        }
                    }

                    EditorTextField("Relevant Coursework", edu.coursework) { text ->
                        onUpdate { curr -> curr.copy(education = curr.education.map { if (it.id == edu.id) it.copy(coursework = text) else it }) }
                    }

                    EditorTextField("Academic Honors / Scholarships", edu.achievements) { text ->
                        onUpdate { curr -> curr.copy(education = curr.education.map { if (it.id == edu.id) it.copy(achievements = text) else it }) }
                    }
                }
            }
        }
    }
}

// ----------------------------------------------------
// Section 5: Skills
// ----------------------------------------------------
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun StepSkills(
    profile: ResumeProfile,
    viewModel: ResumeViewModel,
    onUpdate: ((ResumeProfile) -> ResumeProfile) -> Unit
) {
    var newSkillName by remember { mutableStateOf("") }
    var selectedCategory by remember { mutableStateOf(SkillCategory.PROGRAMMING) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text("Technical & Professional Skills", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
                Text("Categorized for high ATS indexing accuracy.", style = MaterialTheme.typography.bodySmall, color = Slate400)
            }
        }

        // AI Skill Extraction Trigger Card
        Surface(
            shape = RoundedCornerShape(12.dp),
            color = MidnightCard,
            border = androidx.compose.foundation.BorderStroke(1.dp, CyberCyan.copy(alpha = 0.4f)),
            modifier = Modifier.fillMaxWidth()
        ) {
            Row(
                modifier = Modifier.padding(14.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text("Auto-Detect Skills with AI", style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold, color = Slate100)
                    Text("Extracts implied technologies & frameworks from your projects and jobs.", style = MaterialTheme.typography.bodySmall, color = Slate400)
                }
                Button(
                    onClick = { viewModel.detectSkillsFromResume() },
                    colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                    shape = RoundedCornerShape(8.dp)
                ) {
                    Icon(Icons.Default.AutoAwesome, contentDescription = null, modifier = Modifier.size(16.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Extract", style = MaterialTheme.typography.labelSmall)
                }
            }
        }

        // Add skill box
        Surface(
            shape = RoundedCornerShape(12.dp),
            color = MidnightCard,
            border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                Text("Add Custom Skill", style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, color = Slate200)

                Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                    OutlinedTextField(
                        value = newSkillName,
                        onValueChange = { newSkillName = it },
                        placeholder = { Text("e.g. Python, Docker, Redis", color = Slate500, fontSize = 12.sp) },
                        modifier = Modifier.weight(1f),
                        singleLine = true,
                        textStyle = MaterialTheme.typography.bodySmall.copy(color = Slate100),
                        colors = OutlinedTextFieldDefaults.colors(
                            focusedBorderColor = CyberCyan,
                            unfocusedBorderColor = Slate700,
                            focusedContainerColor = MidnightSurface,
                            unfocusedContainerColor = MidnightSurface
                        )
                    )

                    Button(
                        onClick = {
                            if (newSkillName.isNotBlank()) {
                                val item = SkillItem(name = newSkillName.trim(), category = selectedCategory)
                                onUpdate { it.copy(skills = it.skills + item) }
                                newSkillName = ""
                            }
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                        shape = RoundedCornerShape(8.dp)
                    ) {
                        Text("Add")
                    }
                }

                // Category selector chips
                LazyRow(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    items(SkillCategory.values()) { cat ->
                        FilterChip(
                            selected = selectedCategory == cat,
                            onClick = { selectedCategory = cat },
                            label = { Text(cat.displayName, fontSize = 11.sp) },
                            colors = FilterChipDefaults.filterChipColors(
                                selectedContainerColor = CyberCyan.copy(alpha = 0.2f),
                                selectedLabelColor = CyberCyan,
                                containerColor = MidnightSurface,
                                labelColor = Slate400
                            )
                        )
                    }
                }
            }
        }

        // Display categorized skills
        SkillCategory.values().forEach { cat ->
            val skillsInCat = profile.skills.filter { it.category == cat }
            if (skillsInCat.isNotEmpty()) {
                Surface(
                    shape = RoundedCornerShape(12.dp),
                    color = MidnightCard,
                    border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text(cat.displayName, style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, color = CyberCyan)
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(6.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            skillsInCat.forEach { skill ->
                                InputChip(
                                    selected = false,
                                    onClick = {},
                                    label = { Text(skill.name, fontSize = 12.sp, color = Slate100) },
                                    trailingIcon = {
                                        Icon(
                                            Icons.Default.Close,
                                            contentDescription = "Remove",
                                            tint = Slate400,
                                            modifier = Modifier
                                                .size(14.dp)
                                                .clickable {
                                                    onUpdate { curr -> curr.copy(skills = curr.skills.filter { it.id != skill.id }) }
                                                }
                                        )
                                    },
                                    colors = InputChipDefaults.inputChipColors(containerColor = MidnightSurface),
                                    border = InputChipDefaults.inputChipBorder(enabled = true, selected = false, borderColor = Slate700)
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}

// ----------------------------------------------------
// Section 6: Projects
// ----------------------------------------------------
@Composable
fun StepProjects(
    profile: ResumeProfile,
    onUpdate: ((ResumeProfile) -> ResumeProfile) -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text("Technical Projects", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
                Text("Vital for students and engineering candidates.", style = MaterialTheme.typography.bodySmall, color = Slate400)
            }
            Button(
                onClick = {
                    val newProj = ProjectItem(
                        name = "New Project",
                        role = "Lead Developer",
                        description = "Architected full-stack cloud application.",
                        bullets = listOf("Engineered performant data synchronization."),
                        technologies = listOf("TypeScript", "React", "Docker")
                    )
                    onUpdate { it.copy(projects = it.projects + newProj) }
                },
                colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                shape = RoundedCornerShape(8.dp)
            ) {
                Icon(Icons.Default.Add, contentDescription = null, modifier = Modifier.size(14.dp))
                Spacer(modifier = Modifier.width(4.dp))
                Text("Add Project", fontSize = 12.sp)
            }
        }

        profile.projects.forEachIndexed { index, proj ->
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = MidnightCard,
                border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text("Project #${index + 1}", style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, color = CyberCyan)
                        IconButton(
                            onClick = {
                                onUpdate { curr -> curr.copy(projects = curr.projects.filter { it.id != proj.id }) }
                            }
                        ) {
                            Icon(Icons.Default.Delete, contentDescription = "Delete", tint = CrimsonError, modifier = Modifier.size(18.dp))
                        }
                    }

                    EditorTextField("Project Name *", proj.name) { text ->
                        onUpdate { curr -> curr.copy(projects = curr.projects.map { if (it.id == proj.id) it.copy(name = text) else it }) }
                    }

                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("Role", proj.role) { text ->
                                onUpdate { curr -> curr.copy(projects = curr.projects.map { if (it.id == proj.id) it.copy(role = text) else it }) }
                            }
                        }
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("Date / Timeline", proj.date) { text ->
                                onUpdate { curr -> curr.copy(projects = curr.projects.map { if (it.id == proj.id) it.copy(date = text) else it }) }
                            }
                        }
                    }

                    EditorTextField("Technologies Used (comma separated)", proj.technologies.joinToString(", ")) { text ->
                        val techs = text.split(",").map { it.trim() }.filter { it.isNotBlank() }
                        onUpdate { curr -> curr.copy(projects = curr.projects.map { if (it.id == proj.id) it.copy(technologies = techs) else it }) }
                    }

                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("GitHub Repository", proj.githubUrl) { text ->
                                onUpdate { curr -> curr.copy(projects = curr.projects.map { if (it.id == proj.id) it.copy(githubUrl = text) else it }) }
                            }
                        }
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("Live Demo URL", proj.liveUrl) { text ->
                                onUpdate { curr -> curr.copy(projects = curr.projects.map { if (it.id == proj.id) it.copy(liveUrl = text) else it }) }
                            }
                        }
                    }

                    EditorTextField("Summary Description", proj.description) { text ->
                        onUpdate { curr -> curr.copy(projects = curr.projects.map { if (it.id == proj.id) it.copy(description = text) else it }) }
                    }

                    Text("Bullets & Impact:", style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = Slate300)
                    proj.bullets.forEachIndexed { bulletIdx, bullet ->
                        Surface(
                            shape = RoundedCornerShape(8.dp),
                            color = MidnightSurface,
                            border = androidx.compose.foundation.BorderStroke(1.dp, Slate700),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Row(
                                modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                OutlinedTextField(
                                    value = bullet,
                                    onValueChange = { newText ->
                                        onUpdate { curr ->
                                            curr.copy(projects = curr.projects.map { p ->
                                                if (p.id == proj.id) {
                                                    val newB = p.bullets.toMutableList()
                                                    newB[bulletIdx] = newText
                                                    p.copy(bullets = newB)
                                                } else p
                                            })
                                        }
                                    },
                                    modifier = Modifier.weight(1f),
                                    textStyle = MaterialTheme.typography.bodySmall.copy(color = Slate100),
                                    colors = OutlinedTextFieldDefaults.colors(
                                        focusedBorderColor = CyberCyan,
                                        unfocusedBorderColor = Color.Transparent
                                    )
                                )
                                IconButton(
                                    onClick = {
                                        onUpdate { curr ->
                                            curr.copy(projects = curr.projects.map { p ->
                                                if (p.id == proj.id) {
                                                    p.copy(bullets = p.bullets.filterIndexed { i, _ -> i != bulletIdx })
                                                } else p
                                            })
                                        }
                                    }
                                ) {
                                    Icon(Icons.Default.Close, contentDescription = null, tint = Slate500, modifier = Modifier.size(16.dp))
                                }
                            }
                        }
                    }

                    TextButton(
                        onClick = {
                            onUpdate { curr ->
                                curr.copy(projects = curr.projects.map { p ->
                                    if (p.id == proj.id) p.copy(bullets = p.bullets + "Designed and deployed service module.") else p
                                })
                            }
                        }
                    ) {
                        Icon(Icons.Default.Add, contentDescription = null, modifier = Modifier.size(14.dp))
                        Spacer(modifier = Modifier.width(4.dp))
                        Text("Add Project Bullet", fontSize = 11.sp)
                    }
                }
            }
        }
    }
}

// ----------------------------------------------------
// Section 7: Awards & Certs
// ----------------------------------------------------
@Composable
fun StepAwardsAndCerts(
    profile: ResumeProfile,
    onUpdate: ((ResumeProfile) -> ResumeProfile) -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        // Certifications
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text("Certifications", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
                Text("Verified credentials and cloud certifications.", style = MaterialTheme.typography.bodySmall, color = Slate400)
            }
            Button(
                onClick = {
                    val cert = CertificationItem(name = "AWS Certified Developer", issuingOrg = "Amazon Web Services", issueDate = "2025")
                    onUpdate { it.copy(certifications = it.certifications + cert) }
                },
                colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                shape = RoundedCornerShape(8.dp)
            ) {
                Icon(Icons.Default.Add, contentDescription = null, modifier = Modifier.size(14.dp))
                Spacer(modifier = Modifier.width(4.dp))
                Text("Add Cert", fontSize = 12.sp)
            }
        }

        profile.certifications.forEach { cert ->
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = MidnightCard,
                border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(cert.name.ifBlank { "Certification" }, style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold, color = Slate100)
                        IconButton(
                            onClick = {
                                onUpdate { curr -> curr.copy(certifications = curr.certifications.filter { it.id != cert.id }) }
                            }
                        ) {
                            Icon(Icons.Default.Delete, contentDescription = null, tint = CrimsonError, modifier = Modifier.size(18.dp))
                        }
                    }
                    EditorTextField("Certification Name", cert.name) { text ->
                        onUpdate { curr -> curr.copy(certifications = curr.certifications.map { if (it.id == cert.id) it.copy(name = text) else it }) }
                    }
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("Issuing Organization", cert.issuingOrg) { text ->
                                onUpdate { curr -> curr.copy(certifications = curr.certifications.map { if (it.id == cert.id) it.copy(issuingOrg = text) else it }) }
                            }
                        }
                        Box(modifier = Modifier.weight(1f)) {
                            EditorTextField("Issue Date", cert.issueDate) { text ->
                                onUpdate { curr -> curr.copy(certifications = curr.certifications.map { if (it.id == cert.id) it.copy(issueDate = text) else it }) }
                            }
                        }
                    }
                }
            }
        }

        Divider(color = Slate800, modifier = Modifier.padding(vertical = 4.dp))

        // Achievements
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text("Achievements & Hackathons", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
                Text("Competitions, honors, and leadership wins.", style = MaterialTheme.typography.bodySmall, color = Slate400)
            }
            Button(
                onClick = {
                    val ach = AchievementItem(
                        title = "1st Place Winner - AI Hackathon",
                        description = "Built open-source platform out of 200+ teams.",
                        category = AchievementCategory.HACKATHONS,
                        date = "2025"
                    )
                    onUpdate { it.copy(achievements = it.achievements + ach) }
                },
                colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                shape = RoundedCornerShape(8.dp)
            ) {
                Icon(Icons.Default.Add, contentDescription = null, modifier = Modifier.size(14.dp))
                Spacer(modifier = Modifier.width(4.dp))
                Text("Add Honor", fontSize = 12.sp)
            }
        }

        profile.achievements.forEach { ach ->
            Surface(
                shape = RoundedCornerShape(12.dp),
                color = MidnightCard,
                border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(ach.title.ifBlank { "Achievement" }, style = MaterialTheme.typography.titleSmall, fontWeight = FontWeight.Bold, color = Slate100)
                        IconButton(
                            onClick = {
                                onUpdate { curr -> curr.copy(achievements = curr.achievements.filter { it.id != ach.id }) }
                            }
                        ) {
                            Icon(Icons.Default.Delete, contentDescription = null, tint = CrimsonError, modifier = Modifier.size(18.dp))
                        }
                    }
                    EditorTextField("Honor / Award Title", ach.title) { text ->
                        onUpdate { curr -> curr.copy(achievements = curr.achievements.map { if (it.id == ach.id) it.copy(title = text) else it }) }
                    }
                    EditorTextField("Description", ach.description) { text ->
                        onUpdate { curr -> curr.copy(achievements = curr.achievements.map { if (it.id == ach.id) it.copy(description = text) else it }) }
                    }
                }
            }
        }
    }
}

// ----------------------------------------------------
// Section 8: Target Job & ATS Analyzer
// ----------------------------------------------------
@Composable
fun StepJobTargetAndAts(
    profile: ResumeProfile,
    viewModel: ResumeViewModel,
    onUpdate: ((ResumeProfile) -> ResumeProfile) -> Unit
) {
    var jobText by remember { mutableStateOf(profile.jobTarget.fullDescription) }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Column {
            Text("Job Description Intelligence & ATS", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
            Text("Paste the target job description to run deep ATS matching and one-click tailoring.", style = MaterialTheme.typography.bodySmall, color = Slate400)
        }

        // Sample Jobs quick selection
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(6.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text("Try Sample Job:", style = MaterialTheme.typography.labelSmall, color = Slate400)
            DemoData.sampleJobDescriptions.forEach { (label, text) ->
                Surface(
                    shape = RoundedCornerShape(8.dp),
                    color = MidnightCard,
                    border = androidx.compose.foundation.BorderStroke(1.dp, Slate700),
                    onClick = {
                        jobText = text
                        viewModel.analyzeJobTarget(text)
                    }
                ) {
                    Text(
                        label,
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
                        style = MaterialTheme.typography.labelSmall.copy(fontSize = 10.sp),
                        color = CyberCyan
                    )
                }
            }
        }

        OutlinedTextField(
            value = jobText,
            onValueChange = { jobText = it },
            placeholder = { Text("Paste full job description requirements here...", color = Slate500, fontSize = 12.sp) },
            modifier = Modifier
                .fillMaxWidth()
                .height(150.dp),
            textStyle = MaterialTheme.typography.bodySmall.copy(color = Slate100),
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = CyberCyan,
                unfocusedBorderColor = Slate700,
                focusedContainerColor = MidnightSurface,
                unfocusedContainerColor = MidnightSurface
            )
        )

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Button(
                onClick = {
                    if (jobText.isNotBlank()) {
                        viewModel.analyzeJobTarget(jobText)
                    }
                },
                modifier = Modifier.weight(1f),
                colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                shape = RoundedCornerShape(10.dp)
            ) {
                Icon(Icons.Default.Search, contentDescription = null, modifier = Modifier.size(16.dp))
                Spacer(modifier = Modifier.width(6.dp))
                Text("Analyze ATS Match")
            }

            Button(
                onClick = {
                    if (jobText.isNotBlank()) {
                        viewModel.tailorResumeToJob(jobText)
                    }
                },
                modifier = Modifier.weight(1f),
                colors = ButtonDefaults.buttonColors(containerColor = MidnightElevated),
                border = androidx.compose.foundation.BorderStroke(1.dp, CyberCyan.copy(alpha = 0.5f)),
                shape = RoundedCornerShape(10.dp)
            ) {
                Icon(Icons.Default.AutoFixHigh, contentDescription = null, tint = CyberCyan, modifier = Modifier.size(16.dp))
                Spacer(modifier = Modifier.width(6.dp))
                Text("Tailor Resume", color = CyberCyan)
            }
        }

        // Live ATS Score Card
        ATSScoreCard(
            jobTarget = profile.jobTarget,
            onTailorClick = {
                if (jobText.isNotBlank()) {
                    viewModel.tailorResumeToJob(jobText)
                } else if (profile.jobTarget.fullDescription.isNotBlank()) {
                    viewModel.tailorResumeToJob(profile.jobTarget.fullDescription)
                }
            }
        )
    }
}

// ----------------------------------------------------
// Section 9: Preview & Layout
// ----------------------------------------------------
@Composable
fun StepPreviewAndLayout(
    profile: ResumeProfile,
    onOpenReorder: () -> Unit,
    onOpenExport: () -> Unit,
    onOpenFullPreview: () -> Unit,
    onUpdate: ((ResumeProfile) -> ResumeProfile) -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(16.dp)
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(14.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column {
                Text("Resume Layout & Templates", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
                Text("Select your professional template format.", style = MaterialTheme.typography.bodySmall, color = Slate400)
            }
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                OutlinedButton(
                    onClick = onOpenReorder,
                    shape = RoundedCornerShape(8.dp),
                    colors = ButtonDefaults.outlinedButtonColors(contentColor = CyberCyan),
                    border = androidx.compose.foundation.BorderStroke(1.dp, Slate700)
                ) {
                    Icon(Icons.Default.Reorder, contentDescription = null, modifier = Modifier.size(14.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Reorder", fontSize = 11.sp)
                }
                Button(
                    onClick = onOpenExport,
                    shape = RoundedCornerShape(8.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo)
                ) {
                    Icon(Icons.Default.Download, contentDescription = null, modifier = Modifier.size(14.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Export", fontSize = 11.sp)
                }
            }
        }

        // Template selector pills
        Text("Template Style:", style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.Bold, color = Slate300)
        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            items(ResumeTemplateType.values()) { tmpl ->
                FilterChip(
                    selected = profile.templateType == tmpl,
                    onClick = { onUpdate { it.copy(templateType = tmpl) } },
                    label = { Text(tmpl.displayName) },
                    colors = FilterChipDefaults.filterChipColors(
                        selectedContainerColor = ElectricIndigo,
                        selectedLabelColor = Color.White,
                        containerColor = MidnightCard,
                        labelColor = Slate300
                    )
                )
            }
        }

        // Live Document Preview Container
        Surface(
            shape = RoundedCornerShape(12.dp),
            color = MidnightCard,
            border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(modifier = Modifier.padding(12.dp)) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("Live Document Sheet Preview", style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, color = Slate200)
                    TextButton(onClick = onOpenFullPreview) {
                        Text("Full Screen Zoom", color = CyberCyan, fontSize = 11.sp)
                    }
                }

                Spacer(modifier = Modifier.height(6.dp))

                LiveResumeDocument(profile = profile)
            }
        }
    }
}

// ----------------------------------------------------
// Reusable Editor Input Field
// ----------------------------------------------------
@Composable
fun EditorTextField(
    label: String,
    value: String,
    onValueChange: (String) -> Unit
) {
    Column(modifier = Modifier.fillMaxWidth()) {
        Text(label, style = MaterialTheme.typography.labelSmall, fontWeight = FontWeight.SemiBold, color = Slate300)
        Spacer(modifier = Modifier.height(4.dp))
        OutlinedTextField(
            value = value,
            onValueChange = onValueChange,
            modifier = Modifier.fillMaxWidth(),
            singleLine = true,
            textStyle = MaterialTheme.typography.bodySmall.copy(color = Slate100),
            colors = OutlinedTextFieldDefaults.colors(
                focusedBorderColor = CyberCyan,
                unfocusedBorderColor = Slate700,
                focusedContainerColor = MidnightSurface,
                unfocusedContainerColor = MidnightSurface
            ),
            shape = RoundedCornerShape(10.dp)
        )
    }
}
