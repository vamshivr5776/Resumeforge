package com.example.data.repository

import com.example.data.model.DemoData
import com.example.data.model.ResumeProfile
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import java.util.UUID

class ResumeRepository {

    private val _resumes = MutableStateFlow<List<ResumeProfile>>(listOf(DemoData.createAlexMorganResume()))
    val resumes: StateFlow<List<ResumeProfile>> = _resumes.asStateFlow()

    private val _activeResumeId = MutableStateFlow<String>("demo-alex-morgan")
    val activeResumeId: StateFlow<String> = _activeResumeId.asStateFlow()

    fun getActiveResume(): ResumeProfile {
        return _resumes.value.find { it.id == _activeResumeId.value }
            ?: _resumes.value.firstOrNull()
            ?: DemoData.createAlexMorganResume().also { addResume(it) }
    }

    fun setActiveResume(id: String) {
        _activeResumeId.value = id
    }

    fun addResume(profile: ResumeProfile) {
        val current = _resumes.value.toMutableList()
        current.add(0, profile)
        _resumes.value = current
        _activeResumeId.value = profile.id
    }

    fun updateResume(updated: ResumeProfile) {
        val current = _resumes.value.map {
            if (it.id == updated.id) updated.copy(updatedAt = System.currentTimeMillis()) else it
        }
        _resumes.value = current
    }

    fun duplicateResume(id: String): ResumeProfile? {
        val original = _resumes.value.find { it.id == id } ?: return null
        val copy = original.copy(
            id = UUID.randomUUID().toString(),
            title = "${original.title} (Copy)",
            updatedAt = System.currentTimeMillis()
        )
        val current = _resumes.value.toMutableList()
        val index = current.indexOfFirst { it.id == id }
        if (index != -1) {
            current.add(index + 1, copy)
        } else {
            current.add(0, copy)
        }
        _resumes.value = current
        _activeResumeId.value = copy.id
        return copy
    }

    fun deleteResume(id: String) {
        val current = _resumes.value.filter { it.id != id }
        if (current.isEmpty()) {
            val fresh = DemoData.createAlexMorganResume()
            _resumes.value = listOf(fresh)
            _activeResumeId.value = fresh.id
        } else {
            _resumes.value = current
            if (_activeResumeId.value == id) {
                _activeResumeId.value = current.first().id
            }
        }
    }

    fun createNewResume(title: String = "My Professional Resume", targetRole: String = "Software Engineer"): ResumeProfile {
        val newResume = ResumeProfile(
            id = UUID.randomUUID().toString(),
            title = title,
            targetRole = targetRole,
            updatedAt = System.currentTimeMillis(),
            atsScore = 70
        )
        addResume(newResume)
        return newResume
    }
}
