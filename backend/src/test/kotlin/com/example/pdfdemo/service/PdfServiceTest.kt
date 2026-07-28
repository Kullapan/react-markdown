package com.example.pdfdemo.service

import com.example.pdfdemo.exception.ResourceNotFoundException
import org.junit.jupiter.api.Assertions.*
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test

class PdfServiceTest {

    private lateinit var pdfService: PdfService

    @BeforeEach
    fun setUp() {
        pdfService = PdfService()
    }

    @Test
    fun `should return PDF resource for valid document IDs`() {
        listOf("sample", "1", "demo").forEach { docId ->
            val (resource, filename) = pdfService.getPdfDocument(docId)
            assertNotNull(resource)
            assertTrue(resource.contentLength() > 0)
            assertEquals("sample-report-$docId.pdf", filename)
        }
    }

    @Test
    fun `should throw ResourceNotFoundException for invalid document ID`() {
        val exception = assertThrows(ResourceNotFoundException::class.java) {
            pdfService.getPdfDocument("unknown-pdf-id")
        }
        assertTrue(exception.message!!.contains("requested document"))
    }
}
