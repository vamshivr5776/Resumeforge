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
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import com.example.data.model.SectionType
import com.example.ui.theme.*

@Composable
fun SectionReorderDialog(
    sectionOrder: List<SectionType>,
    sectionVisibility: Map<SectionType, Boolean>,
    onUpdateOrder: (List<SectionType>, Map<SectionType, Boolean>) -> Unit,
    onDismiss: () -> Unit
) {
    var order by remember { mutableStateOf(sectionOrder) }
    var visibility by remember { mutableStateOf(sectionVisibility) }

    fun moveUp(index: Int) {
        if (index > 0) {
            val list = order.toMutableList()
            val item = list.removeAt(index)
            list.add(index - 1, item)
            order = list
        }
    }

    fun moveDown(index: Int) {
        if (index < order.size - 1) {
            val list = order.toMutableList()
            val item = list.removeAt(index)
            list.add(index + 1, item)
            order = list
        }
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
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        Icon(Icons.Default.Reorder, contentDescription = null, tint = CyberCyan)
                        Text(
                            "Reorder Resume Sections",
                            style = MaterialTheme.typography.titleMedium,
                            fontWeight = FontWeight.Bold,
                            color = Slate100
                        )
                    }
                    IconButton(onClick = onDismiss) {
                        Icon(Icons.Default.Close, contentDescription = "Close", tint = Slate400)
                    }
                }

                Text(
                    "Reorder or toggle sections to customize your layout hierarchy:",
                    style = MaterialTheme.typography.bodySmall,
                    color = Slate400,
                    modifier = Modifier.padding(vertical = 6.dp)
                )

                Column(
                    modifier = Modifier
                        .weight(1f)
                        .verticalScroll(rememberScrollState()),
                    verticalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    order.forEachIndexed { index, section ->
                        val isVisible = visibility[section] != false
                        Surface(
                            shape = RoundedCornerShape(10.dp),
                            color = MidnightSurface,
                            border = androidx.compose.foundation.BorderStroke(1.dp, if (isVisible) Slate700 else Slate800),
                            modifier = Modifier.fillMaxWidth()
                        ) {
                            Row(
                                modifier = Modifier
                                    .padding(horizontal = 12.dp, vertical = 8.dp)
                                    .fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween,
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                Row(
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                                ) {
                                    Switch(
                                        checked = isVisible,
                                        onCheckedChange = { checked ->
                                            visibility = visibility.toMutableMap().apply { put(section, checked) }
                                        },
                                        colors = SwitchDefaults.colors(
                                            checkedThumbColor = CyberCyan,
                                            checkedTrackColor = ElectricIndigo.copy(alpha = 0.5f)
                                        )
                                    )
                                    Text(
                                        section.displayName,
                                        style = MaterialTheme.typography.bodySmall,
                                        fontWeight = if (isVisible) FontWeight.SemiBold else FontWeight.Normal,
                                        color = if (isVisible) Slate100 else Slate500
                                    )
                                }

                                Row {
                                    IconButton(
                                        onClick = { moveUp(index) },
                                        enabled = index > 0
                                    ) {
                                        Icon(Icons.Default.ArrowUpward, contentDescription = "Move Up", tint = if (index > 0) CyberCyan else Slate700, modifier = Modifier.size(18.dp))
                                    }
                                    IconButton(
                                        onClick = { moveDown(index) },
                                        enabled = index < order.size - 1
                                    ) {
                                        Icon(Icons.Default.ArrowDownward, contentDescription = "Move Down", tint = if (index < order.size - 1) CyberCyan else Slate700, modifier = Modifier.size(18.dp))
                                    }
                                }
                            }
                        }
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.End
                ) {
                    TextButton(onClick = onDismiss) {
                        Text("Cancel", color = Slate400)
                    }
                    Spacer(modifier = Modifier.width(8.dp))
                    Button(
                        onClick = {
                            onUpdateOrder(order, visibility)
                            onDismiss()
                        },
                        colors = ButtonDefaults.buttonColors(containerColor = ElectricIndigo)
                    ) {
                        Text("Apply Layout")
                    }
                }
            }
        }
    }
}
