package com.example.pdfdemo.service

import com.example.pdfdemo.exception.ResourceNotFoundException
import org.junit.jupiter.api.Assertions.*
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test

class SummaryServiceTest {

    private lateinit var summaryService: SummaryService

    @BeforeEach
    fun setUp() {
        summaryService = SummaryService()
    }

    @Test
    fun `should return list of available demo documents`() {
        val documents = summaryService.getAvailableDocuments()
        assertEquals(3, documents.size)
        assertTrue(documents.any { it.id == "sample" })
        assertTrue(documents.any { it.id == "1" })
        assertTrue(documents.any { it.id == "demo" })
    }

    @Test
    fun `should return security summary markdown when docId is demo`() {
        val summary = summaryService.getMarkdownSummary("demo")
        assertTrue(summary.contains("Security Audit & Threat Assessment Report"))
        assertTrue(summary.contains("OWASP Top 10"))
    }

    @Test
    fun `should throw ResourceNotFoundException when docId is invalid`() {
        val exception = assertThrows(ResourceNotFoundException::class.java) {
            summaryService.getMarkdownSummary("invalid_doc_id")
        }
        assertTrue(exception.message!!.contains("requested summary"))
    }
}
