package com.example.pdfdemo

import org.junit.jupiter.api.Test
import org.springframework.boot.test.context.SpringBootTest

@SpringBootTest
class PdfDemoApplicationTest {

    @Test
    fun contextLoads() {
        // Verifies Spring application context initializes cleanly
    }

    @Test
    fun testMainApplicationEntry() {
        main(arrayOf("--spring.main.banner-mode=off"))
    }
}
