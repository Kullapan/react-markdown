package com.example.pdfdemo.exception

import org.junit.jupiter.api.Assertions.*
import org.junit.jupiter.api.BeforeEach
import org.junit.jupiter.api.Test
import org.springframework.http.HttpStatus

class GlobalExceptionHandlerTest {

    private lateinit var handler: GlobalExceptionHandler

    @BeforeEach
    fun setUp() {
        handler = GlobalExceptionHandler()
    }

    @Test
    fun `should handle ResourceNotFoundException correctly`() {
        val ex = ResourceNotFoundException("Resource not found test message")
        val response = handler.handleResourceNotFound(ex)

        assertEquals(HttpStatus.NOT_FOUND, response.statusCode)
        assertNotNull(response.body)
        assertEquals(404, response.body?.status)
        assertEquals("Not Found", response.body?.error)
        assertEquals("Resource not found test message", response.body?.message)
    }

    @Test
    fun `should handle generic Exception correctly without leaking stack traces`() {
        val ex = RuntimeException("Internal SQL database connection error")
        val response = handler.handleGenericException(ex)

        assertEquals(HttpStatus.INTERNAL_SERVER_ERROR, response.statusCode)
        assertNotNull(response.body)
        assertEquals(500, response.body?.status)
        assertEquals("Internal Server Error", response.body?.error)
        assertEquals("An unexpected error occurred. Please try again later.", response.body?.message)
    }
}
