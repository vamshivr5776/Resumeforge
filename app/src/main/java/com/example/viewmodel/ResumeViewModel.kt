package com.example.viewmodel

import androidx.lifecycle.ViewModel
import androidx.lifecycle.viewModelScope
import com.example.ai.GeminiService
import com.example.data.model.*
import com.example.data.repository.ResumeRepository
import kotlinx.coroutines.flow.*
import kotlinx.coroutines.launch

class ResumeViewModel(
    private val repository: ResumeRepository = ResumeRepository(),
    private val aiService: GeminiService = GeminiService()
) : ViewModel() {

    val resumes: StateFlow<List<ResumeProfile>> = repository.resumes
    val activeResumeId: StateFlow<String> = repository.activeResumeId

    private val _activeResume = MutableStateFlow<ResumeProfile>(repository.getActiveResume())
    val activeResume: StateFlow<ResumeProfile> = _activeResume.asStateFlow()

    // AI Operation Status
    private val _aiStatus = MutableStateFlow<AiStatus>(AiStatus.Idle)
    val aiStatus: StateFlow<AiStatus> = _aiStatus.asStateFlow()

    // Generated Alternatives
    private val _summaryVariants = MutableStateFlow<List<SummaryVariant>>(emptyList())
    val summaryVariants: StateFlow<List<SummaryVariant>> = _summaryVariants.asStateFlow()

    private val _bulletImprovement = MutableStateFlow<BulletImprovementResult?>(null)
    val bulletImprovement: StateFlow<BulletImprovementResult?> = _bulletImprovement.asStateFlow()

    private val _tailoringResult = MutableStateFlow<TailoringResult?>(null)
    val tailoringResult: StateFlow<TailoringResult?> = _tailoringResult.asStateFlow()

    private val _resumeHealth = MutableStateFlow<ResumeHealth?>(null)
    val resumeHealth: StateFlow<ResumeHealth?> = _resumeHealth.asStateFlow()

    // Copilot Chat
    private val _copilotMessages = MutableStateFlow<List<CopilotMessage>>(
        listOf(
            CopilotMessage(
                sender = "AI",
                content = "👋 Hello! I'm ResumeForge Copilot. I have full context of your resume. Ask me to refine your summary, optimize bullets for ATS, recommend keywords, or target a specific job role!",
                suggestedActions = listOf(
                    "Explain my ATS score",
                    "Make my summary more technical",
                    "What missing keywords should I add?",
                    "Tailor for a Senior Engineer role"
                )
            )
        )
    )
    val copilotMessages: StateFlow<List<CopilotMessage>> = _copilotMessages.asStateFlow()

    private val _isCopilotThinking = MutableStateFlow(false)
    val isCopilotThinking: StateFlow<Boolean> = _isCopilotThinking.asStateFlow()

    init {
        viewModelScope.launch {
            repository.activeResumeId.collect { id ->
                val current = repository.getActiveResume()
                _activeResume.value = current
            }
        }
    }

    fun selectResume(id: String) {
        repository.setActiveResume(id)
        _activeResume.value = repository.getActiveResume()
        _summaryVariants.value = emptyList()
        _bulletImprovement.value = null
        _tailoringResult.value = null
    }

    fun createNewResume(title: String = "Software Engineer Resume", role: String = "Software Engineer") {
        val created = repository.createNewResume(title, role)
        _activeResume.value = created
    }

    fun loadAlexMorganDemo() {
        val demo = DemoData.createAlexMorganResume()
        repository.addResume(demo)
        _activeResume.value = demo
    }

    fun duplicateResume(id: String) {
        val dup = repository.duplicateResume(id)
        if (dup != null) {
            _activeResume.value = dup
        }
    }

    fun deleteResume(id: String) {
        repository.deleteResume(id)
        _activeResume.value = repository.getActiveResume()
    }

    fun updateActiveResume(updater: (ResumeProfile) -> ResumeProfile) {
        val updated = updater(_activeResume.value)
        _activeResume.value = updated
        repository.updateResume(updated)
    }

    // AI Generation Actions
    fun generateSummaryOptions(customPrompt: String = "") {
        viewModelScope.launch {
            _aiStatus.value = AiStatus.Loading("Analyzing career history & generating tailored summaries...")
            try {
                val variants = aiService.generateSummaries(_activeResume.value, _activeResume.value.targetRole, customPrompt)
                _summaryVariants.value = variants
                _aiStatus.value = AiStatus.Success("Generated ${variants.size} distinct summary variants")
            } catch (e: Exception) {
                _aiStatus.value = AiStatus.Error("Summary generation failed: ${e.localizedMessage ?: "Unknown error"}")
            }
        }
    }

    fun applySummary(newSummary: String) {
        updateActiveResume { it.copy(summary = newSummary) }
        _summaryVariants.value = emptyList()
    }

    fun improveExperienceBullet(
        bulletText: String,
        role: String,
        company: String,
        mode: String = "Achievement-Focused"
    ) {
        viewModelScope.launch {
            _aiStatus.value = AiStatus.Loading("Transforming bullet into Action-Task-Impact format...")
            try {
                val result = aiService.improveBullet(
                    bulletText = bulletText,
                    role = role,
                    company = company,
                    mode = mode,
                    targetJob = _activeResume.value.targetRole
                )
                _bulletImprovement.value = result
                _aiStatus.value = AiStatus.Success("AI improvement ready for review")
            } catch (e: Exception) {
                _aiStatus.value = AiStatus.Error("Bullet improvement failed: ${e.localizedMessage}")
            }
        }
    }

    fun clearBulletImprovement() {
        _bulletImprovement.value = null
    }

    fun detectSkillsFromResume() {
        viewModelScope.launch {
            _aiStatus.value = AiStatus.Loading("Extracting technical, framework & soft skills...")
            try {
                val profile = _activeResume.value
                val fullText = buildString {
                    append(profile.summary).append("\n")
                    profile.experiences.forEach { exp ->
                        append("${exp.role} at ${exp.company}: ").append(exp.bullets.joinToString(" ")).append("\n")
                    }
                    profile.projects.forEach { proj ->
                        append("${proj.name}: ").append(proj.description).append(" ").append(proj.bullets.joinToString(" ")).append("\n")
                    }
                }
                val detected = aiService.extractSkills(fullText)
                val existingNames = profile.skills.map { it.name.lowercase() }.toSet()
                val newSkills = detected.filter { it.name.lowercase() !in existingNames }
                
                if (newSkills.isNotEmpty()) {
                    updateActiveResume { it.copy(skills = it.skills + newSkills) }
                    _aiStatus.value = AiStatus.Success("Extracted ${newSkills.size} new skills into your profile")
                } else {
                    _aiStatus.value = AiStatus.Success("All detected skills are already present in your profile")
                }
            } catch (e: Exception) {
                _aiStatus.value = AiStatus.Error("Skill extraction failed: ${e.localizedMessage}")
            }
        }
    }

    fun analyzeJobTarget(jobDescription: String) {
        viewModelScope.launch {
            _aiStatus.value = AiStatus.Loading("Analyzing job requirements & computing ATS compatibility...")
            try {
                val jobTarget = aiService.analyzeJobDescription(jobDescription, _activeResume.value)
                updateActiveResume {
                    it.copy(
                        jobTarget = jobTarget,
                        atsScore = jobTarget.matchScore
                    )
                }
                _aiStatus.value = AiStatus.Success("ATS Compatibility: ${jobTarget.matchScore}% Match")
            } catch (e: Exception) {
                _aiStatus.value = AiStatus.Error("Job analysis failed: ${e.localizedMessage}")
            }
        }
    }

    fun tailorResumeToJob(jobDescription: String) {
        viewModelScope.launch {
            _aiStatus.value = AiStatus.Loading("Tailoring resume, re-aligning keywords & restructuring...")
            try {
                val tailoring = aiService.tailorResume(jobDescription, _activeResume.value)
                _tailoringResult.value = tailoring
                _aiStatus.value = AiStatus.Success("Resume tailored: ${tailoring.changesCount} optimizations prepared")
            } catch (e: Exception) {
                _aiStatus.value = AiStatus.Error("Tailoring failed: ${e.localizedMessage}")
            }
        }
    }

    fun applyTailoring(tailoring: TailoringResult) {
        updateActiveResume { curr ->
            curr.copy(
                summary = if (tailoring.optimizedSummary.isNotBlank()) tailoring.optimizedSummary else curr.summary,
                atsScore = (curr.atsScore + 8).coerceAtMost(98)
            )
        }
        _tailoringResult.value = null
        _aiStatus.value = AiStatus.Success("Tailored optimizations applied successfully!")
    }

    fun dismissTailoring() {
        _tailoringResult.value = null
    }

    fun performHealthCheck() {
        viewModelScope.launch {
            _aiStatus.value = AiStatus.Loading("Running comprehensive diagnostic resume health check...")
            try {
                val health = aiService.analyzeResumeHealth(_activeResume.value)
                _resumeHealth.value = health
                _aiStatus.value = AiStatus.Success("Health check complete: ${health.overallScore}/100")
            } catch (e: Exception) {
                _aiStatus.value = AiStatus.Error("Health check failed: ${e.localizedMessage}")
            }
        }
    }

    fun dismissHealthCheck() {
        _resumeHealth.value = null
    }

    fun dismissAiStatus() {
        _aiStatus.value = AiStatus.Idle
    }

    // Copilot Chat
    fun sendCopilotMessage(userText: String) {
        val userMsg = CopilotMessage(sender = "USER", content = userText)
        val currentMsgs = _copilotMessages.value.toMutableList().apply { add(userMsg) }
        _copilotMessages.value = currentMsgs
        _isCopilotThinking.value = true

        viewModelScope.launch {
            val historySummary = currentMsgs.takeLast(4).joinToString("\n") { "${it.sender}: ${it.content}" }
            val replyText = aiService.chatWithCopilot(userText, _activeResume.value, historySummary)
            val aiMsg = CopilotMessage(
                sender = "AI",
                content = replyText,
                suggestedActions = listOf("Apply to Resume", "Explain ATS factors", "Give more examples")
            )
            _copilotMessages.value = _copilotMessages.value + aiMsg
            _isCopilotThinking.value = false
        }
    }
}
