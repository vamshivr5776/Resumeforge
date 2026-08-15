package com.example.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import com.example.data.model.ResumeProfile
import com.example.ui.theme.*
import java.text.SimpleDateFormat
import java.util.*

@Composable
fun DashboardScreen(
    resumes: List<ResumeProfile>,
    activeResumeId: String,
    onSelectResume: (String) -> Unit,
    onCreateResume: () -> Unit,
    onDuplicateResume: (String) -> Unit,
    onDeleteResume: (String) -> Unit,
    onUpdateTitle: (String, String) -> Unit,
    onLoadDemo: () -> Unit,
    onImportClick: () -> Unit,
    onExportClick: (ResumeProfile) -> Unit,
    onHomeClick: () -> Unit
) {
    var resumeToRename by remember { mutableStateOf<ResumeProfile?>(null) }
    var renameText by remember { mutableStateOf("") }
    var resumeToDelete by remember { mutableStateOf<ResumeProfile?>(null) }

    val highestAtsScore = remember(resumes) {
        resumes.maxOfOrNull { it.atsScore } ?: 85
    }

    Scaffold(
        topBar = {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .background(MidnightBg)
                    .padding(horizontal = 16.dp, vertical = 14.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    IconButton(onClick = onHomeClick) {
                        Icon(Icons.Default.ArrowBack, contentDescription = "Home", tint = Slate300)
                    }
                    Text(
                        "Career Dashboard",
                        style = MaterialTheme.typography.titleLarge,
                        fontWeight = FontWeight.Bold,
                        color = Slate100
                    )
                }

                Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    Button(
                        onClick = onCreateResume,
                        colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                        shape = RoundedCornerShape(10.dp)
                    ) {
                        Icon(Icons.Default.Add, contentDescription = null, modifier = Modifier.size(16.dp))
                        Spacer(modifier = Modifier.width(4.dp))
                        Text("New Resume", style = MaterialTheme.typography.labelSmall)
                    }
                }
            }
        },
        containerColor = MidnightBg
    ) { innerPadding ->
        LazyColumn(
            modifier = Modifier
                .fillMaxSize()
                .padding(innerPadding)
                .padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // Stats Overview
            item {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(vertical = 8.dp),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    MetricCard(
                        title = "Active Resumes",
                        value = "${resumes.size}",
                        icon = Icons.Default.Description,
                        accent = CyberCyan,
                        modifier = Modifier.weight(1f)
                    )
                    MetricCard(
                        title = "Top ATS Score",
                        value = "$highestAtsScore/100",
                        icon = Icons.Default.Speed,
                        accent = EmeraldSuccess,
                        modifier = Modifier.weight(1f)
                    )
                }
            }

            // Quick actions banner
            item {
                Surface(
                    shape = RoundedCornerShape(14.dp),
                    color = MidnightCard,
                    border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier
                            .padding(14.dp)
                            .fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(
                                "Looking for inspiration?",
                                style = MaterialTheme.typography.titleSmall,
                                fontWeight = FontWeight.Bold,
                                color = Slate100
                            )
                            Text(
                                "Load the pre-populated Alex Morgan software student demo.",
                                style = MaterialTheme.typography.bodySmall,
                                color = Slate400
                            )
                        }
                        Button(
                            onClick = onLoadDemo,
                            colors = ButtonDefaults.buttonColors(containerColor = MidnightElevated),
                            border = androidx.compose.foundation.BorderStroke(1.dp, CyberCyan.copy(alpha = 0.5f)),
                            shape = RoundedCornerShape(8.dp)
                        ) {
                            Text("Load Demo", color = CyberCyan, style = MaterialTheme.typography.labelSmall)
                        }
                    }
                }
            }

            // Header for resumes list
            item {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        "My Resumes",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = Slate100
                    )
                    TextButton(onClick = onImportClick) {
                        Icon(Icons.Default.FileUpload, contentDescription = null, modifier = Modifier.size(16.dp), tint = CyberCyan)
                        Spacer(modifier = Modifier.width(4.dp))
                        Text("Import Resume", color = CyberCyan, fontSize = 12.sp)
                    }
                }
            }

            // List of resume cards
            items(resumes) { resume ->
                val isActive = resume.id == activeResumeId
                ResumeCard(
                    resume = resume,
                    isActive = isActive,
                    onEdit = { onSelectResume(resume.id) },
                    onDuplicate = { onDuplicateResume(resume.id) },
                    onRename = {
                        resumeToRename = resume
                        renameText = resume.title
                    },
                    onDelete = { resumeToDelete = resume },
                    onExport = { onExportClick(resume) }
                )
            }

            item {
                Spacer(modifier = Modifier.height(24.dp))
            }
        }
    }

    // Rename Dialog
    resumeToRename?.let { target ->
        Dialog(onDismissRequest = { resumeToRename = null }) {
            Card(
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = MidnightCard),
                border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp)
            ) {
                Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text("Rename Resume", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
                    OutlinedTextField(
                        value = renameText,
                        onValueChange = { renameText = it },
                        singleLine = true,
                        modifier = Modifier.fillMaxWidth(),
                        textStyle = MaterialTheme.typography.bodyMedium.copy(color = Slate100),
                        colors = OutlinedTextFieldDefaults.colors(focusedBorderColor = CyberCyan, unfocusedBorderColor = Slate700)
                    )
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                        TextButton(onClick = { resumeToRename = null }) { Text("Cancel", color = Slate400) }
                        Spacer(modifier = Modifier.width(8.dp))
                        Button(
                            onClick = {
                                if (renameText.isNotBlank()) {
                                    onUpdateTitle(target.id, renameText)
                                    resumeToRename = null
                                }
                            },
                            colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo)
                        ) {
                            Text("Save")
                        }
                    }
                }
            }
        }
    }

    // Delete Confirmation Dialog
    resumeToDelete?.let { target ->
        Dialog(onDismissRequest = { resumeToDelete = null }) {
            Card(
                shape = RoundedCornerShape(16.dp),
                colors = CardDefaults.cardColors(containerColor = MidnightCard),
                border = androidx.compose.foundation.BorderStroke(1.dp, CrimsonError.copy(alpha = 0.5f)),
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp)
            ) {
                Column(modifier = Modifier.padding(18.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                    Text("Delete Resume?", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold, color = Slate100)
                    Text("Are you sure you want to delete '${target.title}'? This action cannot be undone.", style = MaterialTheme.typography.bodySmall, color = Slate300)
                    Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.End) {
                        TextButton(onClick = { resumeToDelete = null }) { Text("Cancel", color = Slate400) }
                        Spacer(modifier = Modifier.width(8.dp))
                        Button(
                            onClick = {
                                onDeleteResume(target.id)
                                resumeToDelete = null
                            },
                            colors = ButtonDefaults.buttonColors(containerColor = CrimsonError)
                        ) {
                            Text("Delete")
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun ResumeCard(
    resume: ResumeProfile,
    isActive: Boolean,
    onEdit: () -> Unit,
    onDuplicate: () -> Unit,
    onRename: () -> Unit,
    onDelete: () -> Unit,
    onExport: () -> Unit
) {
    val dateStr = remember(resume.updatedAt) {
        SimpleDateFormat("MMM dd, yyyy • hh:mm a", Locale.getDefault()).format(Date(resume.updatedAt))
    }

    Surface(
        shape = RoundedCornerShape(14.dp),
        color = MidnightCard,
        border = androidx.compose.foundation.BorderStroke(1.dp, if (isActive) ElectricIndigo else MidnightCardBorder),
        modifier = Modifier.fillMaxWidth()
    ) {
        Column(modifier = Modifier.padding(16.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column(modifier = Modifier.weight(1f)) {
                    Text(
                        resume.title,
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.Bold,
                        color = Slate100
                    )
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(
                        "Target: ${resume.targetRole}",
                        style = MaterialTheme.typography.bodySmall,
                        color = CyberCyan
                    )
                }

                // ATS Badge
                Surface(
                    shape = RoundedCornerShape(10.dp),
                    color = if (resume.atsScore >= 80) EmeraldSuccess.copy(alpha = 0.2f) else AmberWarning.copy(alpha = 0.2f),
                    border = androidx.compose.foundation.BorderStroke(1.dp, if (resume.atsScore >= 80) EmeraldSuccess else AmberWarning)
                ) {
                    Text(
                        "ATS ${resume.atsScore}%",
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp),
                        style = MaterialTheme.typography.labelSmall,
                        fontWeight = FontWeight.Bold,
                        color = if (resume.atsScore >= 80) EmeraldSuccess else AmberWarning
                    )
                }
            }

            Spacer(modifier = Modifier.height(8.dp))

            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(
                    "Template: ${resume.templateType.displayName} • $dateStr",
                    style = MaterialTheme.typography.labelSmall.copy(fontSize = 10.sp),
                    color = Slate400
                )
            }

            Divider(color = MidnightCardBorder, modifier = Modifier.padding(vertical = 10.dp))

            // Action Buttons Row
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                    IconButton(onClick = onRename, modifier = Modifier.size(32.dp)) {
                        Icon(Icons.Default.Edit, contentDescription = "Rename", tint = Slate400, modifier = Modifier.size(16.dp))
                    }
                    IconButton(onClick = onDuplicate, modifier = Modifier.size(32.dp)) {
                        Icon(Icons.Default.ContentCopy, contentDescription = "Duplicate", tint = Slate400, modifier = Modifier.size(16.dp))
                    }
                    IconButton(onClick = onExport, modifier = Modifier.size(32.dp)) {
                        Icon(Icons.Default.Download, contentDescription = "Export", tint = CyberCyan, modifier = Modifier.size(16.dp))
                    }
                    IconButton(onClick = onDelete, modifier = Modifier.size(32.dp)) {
                        Icon(Icons.Default.Delete, contentDescription = "Delete", tint = CrimsonError, modifier = Modifier.size(16.dp))
                    }
                }

                Button(
                    onClick = onEdit,
                    colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo),
                    shape = RoundedCornerShape(8.dp),
                    contentPadding = PaddingValues(horizontal = 14.dp, vertical = 6.dp)
                ) {
                    Icon(Icons.Default.PlayArrow, contentDescription = null, modifier = Modifier.size(14.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text("Open Editor", style = MaterialTheme.typography.labelSmall)
                }
            }
        }
    }
}

@Composable
fun MetricCard(
    title: String,
    value: String,
    icon: androidx.compose.ui.graphics.vector.ImageVector,
    accent: Color,
    modifier: Modifier = Modifier
) {
    Surface(
        shape = RoundedCornerShape(12.dp),
        color = MidnightCard,
        border = androidx.compose.foundation.BorderStroke(1.dp, MidnightCardBorder),
        modifier = modifier
    ) {
        Column(modifier = Modifier.padding(14.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text(title, style = MaterialTheme.typography.labelSmall, color = Slate400)
                Icon(icon, contentDescription = null, tint = accent, modifier = Modifier.size(18.dp))
            }
            Spacer(modifier = Modifier.height(6.dp))
            Text(value, style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Black, color = Slate100)
        }
    }
}
