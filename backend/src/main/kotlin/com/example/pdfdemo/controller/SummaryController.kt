package com.example.pdfdemo.controller

import com.example.pdfdemo.service.SummaryService
import jakarta.validation.constraints.Pattern
import org.springframework.core.task.TaskExecutor
import org.springframework.http.MediaType
import org.springframework.http.ResponseEntity
import org.springframework.validation.annotation.Validated
import org.springframework.web.bind.annotation.GetMapping
import org.springframework.web.bind.annotation.PathVariable
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RestController
import org.springframework.web.servlet.mvc.method.annotation.SseEmitter

@Validated
@RestController
@RequestMapping("/api/summary")
class SummaryController(
    private val summaryService: SummaryService,
    private val taskExecutor: TaskExecutor
) {

    /**
     * Returns summary markdown content directly as text/plain;charset=UTF-8
     */
    @GetMapping("/{id}", produces = ["text/plain;charset=UTF-8"])
    fun getSummaryText(
        @PathVariable
        @Pattern(regexp = "^[a-zA-Z0-9_-]+$", message = "Invalid document ID format")
        id: String
    ): ResponseEntity<String> {
        val markdownText = summaryService.getMarkdownSummary(id)
        return ResponseEntity.ok()
            .contentType(MediaType.parseMediaType("text/plain;charset=UTF-8"))
            .body(markdownText)
    }

    /**
     * Streams summary markdown content using Server-Sent Events (SSE) for real-time output preview.
     * Uses Spring-managed TaskExecutor for proper thread container lifecycle management.
     */
    @GetMapping("/{id}/stream", produces = [MediaType.TEXT_EVENT_STREAM_VALUE])
    fun streamSummary(
        @PathVariable
        @Pattern(regexp = "^[a-zA-Z0-9_-]+$", message = "Invalid document ID format")
        id: String
    ): SseEmitter {
        val emitter = SseEmitter(60_000L)
        val fullMarkdown = summaryService.getMarkdownSummary(id)

        taskExecutor.execute {
            try {
                val lines = fullMarkdown.split("\n")
                for (line in lines) {
                    emitter.send(SseEmitter.event().data(line + "\n"))
                    Thread.sleep(30) // Simulate real-time streaming effect
                }
                emitter.complete()
            } catch (ex: Exception) {
                emitter.completeWithError(ex)
            }
        }

        return emitter
    }
}
