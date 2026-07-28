package com.example.pdfdemo.config

import org.springframework.beans.factory.annotation.Value
import org.springframework.context.annotation.Configuration
import org.springframework.web.servlet.config.annotation.CorsRegistry
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer

@Configuration
class CorsConfig(
    @Value("\${app.cors.allowed-origins:http://localhost:5173,http://127.0.0.1:5173}")
    private val allowedOrigins: List<String> = listOf("http://localhost:5173", "http://127.0.0.1:5173")
) : WebMvcConfigurer {
    override fun addCorsMappings(registry: CorsRegistry) {
        registry.addMapping("/api/**")
            .allowedOrigins(*allowedOrigins.toTypedArray())
            .allowedMethods("GET", "POST", "OPTIONS")
            // SECURITY FIX: Explicit header whitelist instead of wildcard "*"
            .allowedHeaders("Content-Type", "Accept", "Authorization")
            .allowCredentials(true)
            .maxAge(3600)
    }
}
