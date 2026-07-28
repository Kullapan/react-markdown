package com.example.pdfdemo.controller

import com.example.pdfdemo.service.PdfService
import org.hamcrest.Matchers.containsString
import org.junit.jupiter.api.Test
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest
import org.springframework.http.HttpHeaders
import org.springframework.http.MediaType
import org.springframework.test.web.servlet.MockMvc
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get
import org.springframework.test.web.servlet.result.MockMvcResultMatchers.*

@WebMvcTest(PdfController::class, PdfService::class)
class PdfControllerTest {

    @Autowired
    private lateinit var mockMvc: MockMvc

    @Test
    fun `should return inline PDF file with 200 OK for valid document ID`() {
        mockMvc.perform(get("/api/pdf/sample"))
            .andExpect(status().isOk)
            .andExpect(header().string(HttpHeaders.CONTENT_TYPE, MediaType.APPLICATION_PDF_VALUE))
            .andExpect(header().string(HttpHeaders.CONTENT_DISPOSITION, containsString("sample-report-sample.pdf")))
    }

    @Test
    fun `should return 404 Not Found error response for invalid document ID`() {
        mockMvc.perform(get("/api/pdf/invalid-id-999"))
            .andExpect(status().isNotFound)
            .andExpect(jsonPath("$.status").value(404))
            .andExpect(jsonPath("$.error").value("Not Found"))
            .andExpect(jsonPath("$.message").exists())
    }
}
