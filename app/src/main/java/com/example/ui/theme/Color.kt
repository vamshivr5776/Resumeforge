package com.example.ui.theme

import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color

// Futuristic & Professional Dark / Light Palette
val MidnightBg = Color(0xFF090D16)
val MidnightSurface = Color(0xFF0F172A)
val MidnightCard = Color(0xFF162036)
val MidnightCardBorder = Color(0xFF243356)
val MidnightElevated = Color(0xFF1E2D4A)

val ElectricIndigo = Color(0xFF6366F1)
val ElectricViolet = Color(0xFF8B5CF6)
val CyberCyan = Color(0xFF06B6D4)
val EmeraldSuccess = Color(0xFF10B981)
val AmberWarning = Color(0xFFF59E0B)
val CrimsonError = Color(0xFFEF4444)

val Slate50 = Color(0xFFF8FAFC)
val Slate100 = Color(0xFFF1F5F9)
val Slate200 = Color(0xFFE2E8F0)
val Slate300 = Color(0xFFCBD5E1)
val Slate400 = Color(0xFF94A3B8)
val Slate500 = Color(0xFF64748B)
val Slate600 = Color(0xFF475569)
val Slate700 = Color(0xFF334155)
val Slate800 = Color(0xFF1E293B)
val Slate900 = Color(0xFF0F172A)

// Gradients
val AiGradient = Brush.horizontalGradient(
    colors = listOf(ElectricIndigo, ElectricViolet, CyberCyan)
)

val GlowGradient = Brush.radialGradient(
    colors = listOf(ElectricIndigo.copy(alpha = 0.25f), Color.Transparent)
)

val CardGlow = Brush.verticalGradient(
    colors = listOf(MidnightElevated, MidnightCard)
)
