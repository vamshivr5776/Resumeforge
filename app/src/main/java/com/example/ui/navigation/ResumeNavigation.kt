package com.example.ui.navigation

import androidx.compose.runtime.*
import androidx.lifecycle.viewmodel.compose.viewModel
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.example.data.model.DemoData
import com.example.data.model.ResumeProfile
import com.example.ui.components.ExportShareDialog
import com.example.ui.components.ImportResumeDialog
import com.example.ui.screens.DashboardScreen
import com.example.ui.screens.EditorScreen
import com.example.ui.screens.LandingScreen
import com.example.ui.screens.PreviewScreen
import com.example.viewmodel.ResumeViewModel

sealed class Screen(val route: String) {
    object Landing : Screen("landing")
    object Dashboard : Screen("dashboard")
    object Editor : Screen("editor")
    object Preview : Screen("preview")
}

@Composable
fun ResumeAppNavigation(
    navController: NavHostController = rememberNavController(),
    viewModel: ResumeViewModel = viewModel()
) {
    val resumes by viewModel.resumes.collectAsState()
    val activeResumeId by viewModel.activeResumeId.collectAsState()

    var showImportDialog by remember { mutableStateOf(false) }
    var exportProfileTarget by remember { mutableStateOf<ResumeProfile?>(null) }

    NavHost(
        navController = navController,
        startDestination = Screen.Landing.route
    ) {
        composable(Screen.Landing.route) {
            LandingScreen(
                onCreateResume = {
                    viewModel.createNewResume("My Software Resume", "Software Engineer")
                    navController.navigate(Screen.Editor.route)
                },
                onTryDemo = {
                    viewModel.loadAlexMorganDemo()
                    navController.navigate(Screen.Editor.route)
                },
                onOpenDashboard = {
                    navController.navigate(Screen.Dashboard.route)
                },
                onSeeHowItWorks = {
                    navController.navigate(Screen.Dashboard.route)
                }
            )
        }

        composable(Screen.Dashboard.route) {
            DashboardScreen(
                resumes = resumes,
                activeResumeId = activeResumeId,
                onSelectResume = { id ->
                    viewModel.selectResume(id)
                    navController.navigate(Screen.Editor.route)
                },
                onCreateResume = {
                    viewModel.createNewResume("New Professional Resume", "Software Engineer")
                    navController.navigate(Screen.Editor.route)
                },
                onDuplicateResume = { id ->
                    viewModel.duplicateResume(id)
                },
                onDeleteResume = { id ->
                    viewModel.deleteResume(id)
                },
                onUpdateTitle = { id, newTitle ->
                    viewModel.updateActiveResume { if (it.id == id) it.copy(title = newTitle) else it }
                },
                onLoadDemo = {
                    viewModel.loadAlexMorganDemo()
                    navController.navigate(Screen.Editor.route)
                },
                onImportClick = {
                    showImportDialog = true
                },
                onExportClick = { profile ->
                    exportProfileTarget = profile
                },
                onHomeClick = {
                    navController.navigate(Screen.Landing.route) {
                        popUpTo(Screen.Landing.route) { inclusive = true }
                    }
                }
            )
        }

        composable(Screen.Editor.route) {
            EditorScreen(
                viewModel = viewModel,
                onNavigateBack = {
                    navController.popBackStack()
                },
                onOpenPreview = {
                    navController.navigate(Screen.Preview.route)
                }
            )
        }

        composable(Screen.Preview.route) {
            PreviewScreen(
                viewModel = viewModel,
                onNavigateBack = {
                    navController.popBackStack()
                }
            )
        }
    }

    if (showImportDialog) {
        ImportResumeDialog(
            onImportText = { text ->
                viewModel.createNewResume("Imported Resume", "Software Engineer")
                viewModel.updateActiveResume { curr ->
                    curr.copy(
                        summary = text.take(300),
                        atsScore = 75
                    )
                }
                navController.navigate(Screen.Editor.route)
            },
            onLoadDemo = {
                viewModel.loadAlexMorganDemo()
                navController.navigate(Screen.Editor.route)
            },
            onDismiss = { showImportDialog = false }
        )
    }

    exportProfileTarget?.let { profile ->
        ExportShareDialog(
            profile = profile,
            onDismiss = { exportProfileTarget = null }
        )
    }
}
