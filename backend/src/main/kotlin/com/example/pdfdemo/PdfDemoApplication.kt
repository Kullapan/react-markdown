package com.example.pdfdemo

import org.springframework.boot.autoconfigure.SpringBootApplication
import org.springframework.boot.runApplication

@SpringBootApplication
class PdfDemoApplication

fun main(args: Array<String>) {
    runApplication<PdfDemoApplication>(*args)
}
