package com.example.pdfdemo.controller

import com.example.pdfdemo.service.SummaryService
import org.hamcrest.Matchers.containsString
import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest
import org.springframework.test.web.servlet.MockMvc
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.*

@WebMvcTest(SummaryController::class, SummaryService::class)
class SummaryControllerTest {

    @Autowired
    private lateinit var mockMvc: MockMvc

    @Test
    fun `should return text plain markdown summary for sample document`() {
        mockMvc.perform(get("/api/summary/sample"))
            .andExpect(status().isOk)
            .andExpect(header().string("Content-Type", containsString("text/plain")))
            .andExpect(content().string(containsString("Executive Summary: AI-Assisted Document Analysis")))
    }

    @Test
    fun `should return text plain financial markdown summary for document 1`() {
        mockMvc.perform(get("/api/summary/1"))
            .andExpect(status().isOk)
            .andExpect(content().string(containsString("Q2 Financial Performance Analysis Report")))
    }

    @Test
    fun `should return text plain security markdown summary for document demo`() {
        mockMvc.perform(get("/api/summary/demo"))
            .andExpect(status().isOk)
            .andExpect(content().string(containsString("Security Audit & Threat Assessment Report")))
    }

    @Test
    fun `should return SSE emitter stream for summary stream endpoint`() {
        mockMvc.perform(get("/api/summary/sample/stream"))
            .andExpect(status().isOk)
            .andExpect(request().asyncStarted())
    }

    @Test
    fun `should return 404 Not Found for non existing summary ID`() {
        mockMvc.perform(get("/api/summary/non-existing-999"))
            .andExpect(status().isNotFound)
            .andExpect(jsonPath("$.status").value(404))
    }
}
