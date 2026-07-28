# 📄 AI-Powered PDF Viewer & Markdown Summary Application

A full-stack React & Spring Boot demo application featuring **inline PDF document rendering** and **AI-assisted summary previews** formatted with **Markdown typography styling**, built with enterprise-grade security hardening and AI agent skills integration.

---

## 🚀 Tech Stack Overview

### Frontend
- **Framework & Tooling:** React 18, Vite 5, TypeScript 5
- **Styling:** Tailwind CSS v4 (`@import "tailwindcss"; @plugin "@tailwindcss/typography";`)
- **PDF Rendering:** `react-pdf` (configured with CDN Web Worker & optimized rendering layers)
- **Markdown Parser:** `react-markdown` with `remark-gfm`
- **Iconography:** `lucide-react`

### Backend
- **Language & Framework:** Kotlin 1.9.25, Spring Boot 3.3.5 (Java 17)
- **Build Tool:** Gradle (Kotlin DSL `build.gradle.kts`)
- **Testing & Coverage:** JUnit 5, JaCoCo (80% minimum coverage rule enforced)
- **API Formats:** `application/pdf` (inline), `text/plain;charset=UTF-8` (Markdown data), `text/event-stream` (SSE)

---

## ⚡ Key Architectural & Security Highlights

### 1. Dedicated CDN Web Worker for `react-pdf`
To prevent rendering scripts from blocking the main browser execution thread, the PDF worker path is directed to an external CDN matching the `pdfjs-dist` version:
```typescript
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;
```

### 2. High-Performance PDF Rendering
Text and annotation layers are disabled on canvas pages where interactive text selection is not required, drastically reducing DOM complexity and memory usage:
```tsx
<Page pageNumber={pageNumber} renderTextLayer={false} renderAnnotationLayer={false} />
```

### 3. Tailwind CSS v4 Typography Styling
Markdown data fetched from the API is rendered inside `<ReactMarkdown>` using pure Tailwind typography classes:
```tsx
<article className="prose prose-slate max-w-none dark:prose-invert">
  <ReactMarkdown remarkPlugins={[remarkGfm]}>{summaryData}</ReactMarkdown>
</article>
```

### 4. Lazy Fetching & Caching Strategy
Summary Markdown state is requested on-demand only when the user opens the modal for the first time. Once retrieved, the result is cached in React state (`summaryMap`), eliminating redundant API calls.

### 5. Bundle Code Splitting in Vite
Heavy vendor libraries (`react-pdf`, `pdfjs-dist`, `react-markdown`) are split into isolated chunks via Rollup `manualChunks`:
```typescript
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'pdf-vendor': ['react-pdf', 'pdfjs-dist'],
          'markdown-vendor': ['react-markdown', 'remark-gfm'],
        },
      },
    },
  },
});
```

### 6. Security Hardening & Controls
- **HTTP Security Headers:** Integrated `SecurityHeadersFilter` enforcing `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: no-referrer`, `Content-Security-Policy`, `Strict-Transport-Security` (HSTS), and `Permissions-Policy`.
- **RFC 5987 Content-Disposition:** Uses Spring `ContentDisposition` builder for safe UTF-8 filename encoding and header injection prevention.
- **Resource & DoS Protection:** Configured `spring.task.execution.pool` bounds (`core-size: 5`, `max-size: 20`, `queue-capacity: 50`) to safeguard SSE streaming against thread pool exhaustion.
- **Information Disclosure Mitigation:** Suppressed framework stack traces and Whitelabel error pages via `server.error` configuration; sanitized exception messages to prevent user input reflection.
- **Externalized CORS Configuration:** Configured `CorsConfig` to dynamically bind allowed origins from `application.yml`.

---

## 🤖 Agent Skills & Copilot Instructions

This codebase includes custom AI Agent Skills and Copilot Instructions located in `.agents/skills/` and `.github/`, allowing AI coding assistants (GitHub Copilot, Antigravity Agent, etc.) to automatically apply domain-specific engineering standards, performance guidelines, and security review workflows.

```
react-markdown/
├── .github/
│   └── copilot-instructions.md        # SE Team Copilot Core Instructions & Skill Routing
└── .agents/
    └── skills/
        ├── kotlin-springboot/         # Kotlin + Spring Boot Best Practices
        ├── react-best-practices/      # Vercel React & Next.js Performance Guide
        └── security-review/           # AI-Powered Codebase Security Scanner
```

### 📜 1. Global Copilot Instructions ([`copilot-instructions.md`](file://./.github/copilot-instructions.md))
Defines the mandatory behavior and output standards for AI assistants interacting with this project:
- **Role:** Senior Software Engineer delivering production-ready, highly readable code.
- **Language Standard:** Thai explanation with technical terms in English.
- **Contextual Skill Routing:** Automatically detects active files (`.kt`, `.tsx`, security audit requests) and applies the corresponding agent skill.
- **Mandatory Skill Declaration:** AI responses state active skills using the badge header:
  > 🛠️ **Active Skill Applied:** `[skill-name]` (`.agents/skills/[skill-name]/SKILL.md`)

---

### 🛠️ 2. Available Agent Skills

#### A. Kotlin & Spring Boot Skill ([`kotlin-springboot`](file://./.agents/skills/kotlin-springboot/SKILL.md))
- **Trigger:** Active file is `.kt`, `.java`, or involves Spring Boot components.
- **Key Guidelines:**
  - **Constructor Injection:** Use primary constructor injection (`private val`) exclusively.
  - **Immutable Data Classes:** Use Kotlin `data class` for DTOs and value objects.
  - **Package by Feature:** Organize packages by domain capability rather than layer.
  - **Error Handling:** Centralized exception handling via `@RestControllerAdvice`.
  - **Companion Loggers:** Standardized `LoggerFactory.getLogger` within companion objects.

#### B. Vercel React Best Practices Skill ([`react-best-practices`](file://./.agents/skills/react-best-practices/SKILL.md))
- **Trigger:** Active file is `.tsx`, `.jsx`, or involves React/UI performance.
- **Key Guidelines:**
  - **Waterfall Elimination:** Parallelize async requests with `Promise.all` and Suspense boundaries.
  - **Bundle Optimization:** Direct imports, lazy loading with `next/dynamic` or `React.lazy`.
  - **Re-render Minimization:** Functional `setState`, derived state without effects, stable callback refs.
  - **Rendering & JS Speed:** Use `content-visibility` for long lists, `Map`/`Set` for $O(1)$ lookups.

#### C. Security Review Skill ([`security-review`](file://./.agents/skills/security-review/SKILL.md))
- **Trigger:** Requested via `/security-review` command or security audit queries ("audit codebase", "check vulnerabilities").
- **Workflow & Capabilities:**
  - **Scope Resolution:** Scans specified directories or full project context.
  - **Live Dependency Audit:** Checks dependencies for known CVEs (`npm audit`, `./gradlew dependencyCheckAnalyze`).
  - **Secrets Exposure Scan:** Scans source, config, and CI files for hardcoded tokens, keys, and credentials.
  - **Vulnerability Deep Scan:** Traces user input to dangerous sinks (SQLi, XSS, Command Injection, BOLA/IDOR, CSRF, SSRF, Deserialization).
  - **Severity Report & Patch Proposals:** Outputs findings categorized by severity (🔴 CRITICAL, 🟠 HIGH, 🟡 MEDIUM, 🔵 LOW, ⚪ INFO) with non-breaking code patches for human approval.

---

## 📂 Project Structure

```
react-markdown/
├── .github/
│   └── copilot-instructions.md             # AI Copilot Instructions & Skill Matrix
├── .agents/
│   └── skills/                             # Custom AI Agent Skills
│       ├── kotlin-springboot/              # Kotlin & Spring Boot best practices
│       ├── react-best-practices/           # React performance optimization rules
│       └── security-review/                # Security scanner workflow & references
│
├── frontend/                               # React + Vite + Tailwind CSS v4 App
│   ├── src/
│   │   ├── components/
│   │   │   ├── PdfViewer.tsx               # Optimized react-pdf viewer
│   │   │   ├── SummaryModal.tsx            # Lazy-loaded Markdown modal
│   │   │   └── Header.tsx                  # Application top bar
│   │   ├── services/
│   │   │   └── api.ts                      # API fetcher & offline fallback
│   │   ├── types/
│   │   │   └── pdf.ts                      # TypeScript type definitions
│   │   ├── index.css                       # Tailwind v4 CSS configuration
│   │   ├── App.tsx                         # Main container & state management
│   │   └── main.tsx
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts                      # Vite build & chunking setup
│
└── backend/                                # Kotlin Spring Boot 3.3.5 App
    ├── src/main/kotlin/com/example/pdfdemo/
    │   ├── PdfDemoApplication.kt
    │   ├── config/
    │   │   ├── CorsConfig.kt               # Dynamic CORS configuration
    │   │   └── SecurityHeadersFilter.kt    # HTTP security response headers filter
    │   ├── controller/
    │   │   ├── PdfController.kt            # Inline PDF delivery endpoint (RFC 5987)
    │   │   └── SummaryController.kt        # Markdown & SSE delivery endpoints
    │   ├── service/
    │   │   ├── PdfService.kt               # PDF document generator
    │   │   └── SummaryService.kt           # Markdown summary generator
    │   └── exception/
    │       └── GlobalExceptionHandler.kt   # Secure exception handler
    ├── src/main/resources/
    │   └── application.yml                 # Server error, task executor & CORS config
    └── build.gradle.kts                    # Gradle build & JaCoCo coverage setup
```

---

## 🛠️ Getting Started

### 1. Prerequisites
- Node.js (v18+) & `npm`
- Java JDK 17+

### 2. Running the Backend (Kotlin + Spring Boot)
```bash
cd backend
./gradlew bootRun
```
*Or using installed Gradle:*
```bash
cd backend
gradle bootRun
```
The REST API server will run at `http://localhost:8080`.

#### Backend API Endpoints:
- `GET /api/pdf/{id}` – Returns PDF resource (`Content-Type: application/pdf`, `Content-Disposition: inline`)
- `GET /api/summary/{id}` – Returns Markdown text (`text/plain;charset=UTF-8`)
- `GET /api/summary/{id}/stream` – Streams Markdown lines via Server-Sent Events (`text/event-stream`)

### 3. Running the Frontend (React + Vite)
```bash
cd frontend
npm install
npm run dev
```
The frontend dev server will launch at `http://localhost:5173`.

---

## 🧪 Building & Testing

### Frontend Type Checking & Production Build
```bash
cd frontend
npm run build
```

Expected Bundle Chunks Output:
- `dist/assets/pdf-vendor-*.js` (~382 kB)
- `dist/assets/markdown-vendor-*.js` (~157 kB)
- `dist/assets/PdfViewer-*.js` (~6 kB)
- `dist/assets/SummaryModal-*.js` (~5.9 kB)

### Backend Testing & Code Coverage
```bash
cd backend
gradle test
```
- Executes unit & integration tests (`PdfControllerTest`, `SummaryControllerTest`, `SecurityHeadersFilterTest`, etc.)
- Generates JaCoCo test coverage report enforcing a minimum 80% line coverage threshold.
