package com.example.pdfdemo.config

import org.junit.jupiter.api.Test
import org.springframework.web.servlet.config.annotation.CorsRegistry

class CorsConfigTest {

    @Test
    fun `should register CORS mappings`() {
        val corsConfig = CorsConfig()
        val corsRegistry = CorsRegistry()
        corsConfig.addCorsMappings(corsRegistry)
    }
}
