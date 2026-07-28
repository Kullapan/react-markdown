package com.example.pdfdemo.controller

import com.example.pdfdemo.service.PdfService
import jakarta.validation.constraints.Pattern
import org.springframework.core.io.Resource
import org.springframework.http.ContentDisposition
import org.springframework.http.HttpHeaders
import org.springframework.http.MediaType
import org.springframework.http.ResponseEntity
import org.springframework.validation.annotation.Validated
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import java.nio.charset.StandardCharsets

@Validated
@RestController
@RequestMapping("/api/pdf")
class PdfController(private val pdfService: PdfService) {

    @GetMapping("/{id}")
    fun getPdfInline(
        @PathVariable
        @Pattern(regexp = "^[a-zA-Z0-9_-]+$", message = "Invalid document ID format")
        id: String
    ): ResponseEntity<Resource> {
        val (resource, filename) = pdfService.getPdfDocument(id)

        val disposition = ContentDisposition.inline()
            .filename(filename, StandardCharsets.UTF_8)
            .build()

        return ResponseEntity.ok()
            .contentType(MediaType.APPLICATION_PDF)
            .header(HttpHeaders.CONTENT_DISPOSITION, disposition.toString())
            .header(HttpHeaders.CACHE_CONTROL, "no-cache, no-store, must-revalidate")
            .body(resource)
    }
}
