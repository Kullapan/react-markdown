package com.example.pdfdemo.service

import com.example.pdfdemo.exception.ResourceNotFoundException
import org.slf4j.LoggerFactory
import org.springframework.stereotype.Service

data class DemoDocumentInfo(
    val id: String,
    val title: String,
    val category: String,
    val pages: Int
)

@Service
class SummaryService {

    companion object {
        private val logger = LoggerFactory.getLogger(SummaryService::class.java)
    }

    /**
     * List available demo documents
     */
    fun getAvailableDocuments(): List<DemoDocumentInfo> {
        return listOf(
            DemoDocumentInfo("sample", "AI Architecture Review 2026", "Architecture", 1),
            DemoDocumentInfo("1", "Financial Performance Summary Q2", "Finance", 3),
            DemoDocumentInfo("demo", "Security Audit & Vulnerability Assessment", "Security", 2)
        )
    }

    /**
     * Generates rich Markdown document summary for demo testing
     */
    fun getMarkdownSummary(docId: String): String {
        logger.info("Generating AI Markdown summary for document ID: {}", docId)

        return when (docId.lowercase()) {
            "sample" -> getArchitectureSummary()
            "1" -> getFinancialSummary()
            "demo" -> getSecuritySummary()
            else -> throw ResourceNotFoundException("The requested summary was not found.")
        }
    }

    private fun getArchitectureSummary(): String {
        return """
            # 📊 Executive Summary: AI-Assisted Document Analysis
            
            > **Document Reference:** `#SAMPLE-SUMMARY-DEMO`  
            > **Category:** System Architecture Review  
            > **Confidence Score:** 98.4%
            
            ---
            
            ## 🎯 Key Takeaways
            
            1. **Architecture Modernization**: Upgraded frontend to **React 18 + Vite** with **Tailwind CSS v4** (`@plugin "@tailwindcss/typography"`).
            2. **PDF Optimization**: Integrated `react-pdf` utilizing dedicated CDN worker thread with disabled annotation/text layers to minimize main-thread execution lag.
            3. **Spring Boot 3.x Backend**: Developed Kotlin-native controllers streaming PDF documents as `inline` resources and delivering structured Markdown data over `text/plain;charset=UTF-8`.
            
            ---
            
            ## 📈 Performance Comparison Matrix
            
            | Metric | Legacy Rendering | Optimized Architecture | Delta Improvement |
            | :--- | :--- | :--- | :--- |
            | **Main Thread Block Time** | 420 ms | **< 15 ms** | 🚀 96% reduction |
            | **PDF Initial Load Time** | 1.8 s | **0.3 s** | ⚡ 83% faster |
            | **Markdown Parsing Overhead** | 180 ms | **24 ms** | 🏎️ 86% faster |
            | **Memory Footprint** | 85 MB | **22 MB** | 📉 74% savings |
            
            ---
            
            ## 🔍 Detailed Analysis & Architectural Decisions
            
            ### 1. Frontend Web Layer
            * **Lazy Fetching Pattern**: Modal summary state is fetched **on-demand** upon first user click and cached in memory.
            * **Typography Plugin**: Utilizes `prose prose-slate` utility classes to style Markdown headings, lists, tables, and blockquotes seamlessly.
            
            ```typescript
            // Idiomatic Lazy Fetching in React
            const handleOpenModal = async () => {
              setIsModalOpen(true);
              if (!summaryData) {
                const markdownText = await fetchSummaryApi(documentId);
                setSummaryData(markdownText);
              }
            };
            ```
            
            ### 2. Backend Kotlin Layer
            * Implements `@RestControllerAdvice` global error handler to sanitize internal errors.
            * Utilizes Spring `ResponseEntity<Resource>` with `Content-Disposition: inline` for immediate in-browser document display.
            
            > [!TIP]
            > **Security Recommendation**: Ensure CORS policies strictly restrict origins to trusted Vite development servers (`http://localhost:5173`).
        """.trimIndent()
    }

    private fun getFinancialSummary(): String {
        return """
            # 💰 Q2 Financial Performance Analysis Report
            
            > **Document Reference:** `#DOC-1-FINANCIAL-Q2`  
            > **Category:** Financial Audit & Projections  
            > **Status:** Verified Audit
            
            ---
            
            ## 📊 Executive Overview
            
            * **Gross Revenue:** **$14.2M** (+18.5% YoY growth)
            * **Operational Expenses (OpEx):** **$4.8M** (-4.2% optimized efficiency)
            * **Net Profit Margin:** **32.1%** (Exceeded Q2 KPI targets)
            
            ---
            
            ## 🗓️ Quarterly Revenue Breakdown
            
            | Segment | Q1 Revenue | Q2 Revenue | Target Delta |
            | :--- | :--- | :--- | :--- |
            | **Enterprise SaaS Subscriptions** | $6.1M | **$7.8M** | 🟢 +27.8% |
            | **Cloud Infrastructure API Usage** | $4.2M | **$4.9M** | 🟢 +16.6% |
            | **Professional Services & Support** | $1.8M | **$1.5M** | 🟡 -16.6% |
            
            > [!IMPORTANT]
            > **Strategic Note**: Enterprise SaaS ARR expansion accounted for over 65% of overall quarter-over-quarter EBITDA growth.
        """.trimIndent()
    }

    private fun getSecuritySummary(): String {
        return """
            # 🛡️ Security Audit & Threat Assessment Report
            
            > **Document Reference:** `#DOC-DEMO-SECURITY-V2`  
            > **Category:** Cybersecurity Compliance  
            > **Assessment Standard:** OWASP Top 10 & ISO/IEC 27001
            
            ---
            
            ## 🔒 Vulnerability Matrix & Remediation Summary
            
            | Threat ID | Severity | Category | Remediation Status |
            | :--- | :--- | :--- | :--- |
            | **SEC-101** | 🔴 Critical | Unsanitized Exception Output | ✅ Fixed with `@RestControllerAdvice` |
            | **SEC-102** | 🟡 High | Main Thread DOM Blocking | ✅ Resolved via Web Worker CDN |
            | **SEC-103** | 🟢 Low | Permissive CORS Headers | ✅ Enforced strict origin filtering |
            
            ---
            
            ## 📌 Key Recommendations
            
            1. **Strict Content Security Policy (CSP)**: Maintain standard CDN SHA hashes for worker scripts.
            2. **API Rate Limiting**: Implement token bucket throttles for summary streaming endpoints.
            3. **Dependency Scanning**: Audit npm and Gradle dependencies against known CVE databases routinely.
        """.trimIndent()
    }
}
