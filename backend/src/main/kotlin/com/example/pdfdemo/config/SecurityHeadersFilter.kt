package com.example.pdfdemo.config

import jakarta.servlet.FilterChain
import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse
import org.springframework.stereotype.Component
import org.springframework.web.filter.OncePerRequestFilter

/**
 * SECURITY: Adds essential HTTP security response headers to every response.
 * Mitigates clickjacking, MIME-sniffing, and referrer information leakage.
 */
@Component
class SecurityHeadersFilter : OncePerRequestFilter() {
    override fun doFilterInternal(
        request: HttpServletRequest,
        response: HttpServletResponse,
        chain: FilterChain
    ) {
        response.setHeader("X-Content-Type-Options", "nosniff")
        response.setHeader("X-Frame-Options", "DENY")
        response.setHeader("Referrer-Policy", "no-referrer")
        // Modern CSP defense-in-depth header
        response.setHeader("Content-Security-Policy", "default-src 'self'")
        // Disable deprecated XSS protection header per modern OWASP/MDN guidelines to prevent auditor exploitation
        response.setHeader("X-XSS-Protection", "0")
        // Enforce HTTPS via HSTS
        response.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains")
        // Restrict browser features and hardware access
        response.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
        chain.doFilter(request, response)
    }
}
