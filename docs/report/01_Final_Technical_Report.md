<style>
  /* Force print background colors and badges */
  * {
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  
  /* Modern Rounded Badge (Pill) for all inline code / modules / keys */
  code, p code, td code, th code, li code, tt, kbd, samp {
    background-color: #eff1f3 !important;
    color: #1f2328 !important;
    padding: 2px 6px !important;
    border-radius: 6px !important;
    font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace !important;
    font-size: 85% !important;
    border: 1px solid #d0d7de !important;
    font-weight: 600 !important;
    display: inline-block !important;
    line-height: 1.35 !important;
    margin: 1px 2px !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }

  /* Table Styling */
  table {
    border-collapse: collapse !important;
    width: 100% !important;
    margin-top: 12px !important;
    margin-bottom: 22px !important;
    font-size: 13px !important;
  }
  th, td {
    border: 1px solid #d0d7de !important;
    padding: 7px 10px !important;
    text-align: left !important;
    vertical-align: top !important;
  }
  th {
    background-color: #f6f8fa !important;
    font-weight: 600 !important;
    color: #1f2328 !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  
  /* Headings & Dividers */
  h1 {
    color: #0969da !important;
    font-size: 26px !important;
    border-bottom: 2px solid #0969da !important;
    padding-bottom: 8px !important;
    margin-top: 28px !important;
  }
  h2 {
    color: #1f2328 !important;
    font-size: 20px !important;
    border-bottom: 1px solid #d0d7de !important;
    padding-bottom: 6px !important;
    margin-top: 24px !important;
  }
  h3 {
    color: #24292f !important;
    font-size: 16px !important;
    margin-top: 18px !important;
  }
  h4 {
    color: #57606a !important;
    font-size: 14px !important;
    margin-top: 14px !important;
  }
  hr {
    border: none !important;
    border-top: 1px solid #d0d7de !important;
    margin: 24px 0 !important;
  }

  /* Callout Card */
  .callout-card {
    border-left: 4px solid #0969da;
    background-color: #f6f8fa;
    padding: 12px 16px;
    border-radius: 4px;
    margin: 14px 0;
    font-size: 13.5px;
  }

  /* Figure Styling */
  .figure-container {
    text-align: center;
    margin: 18px 0;
  }
  .figure-container img {
    max-width: 95%;
    height: auto;
    border: 1px solid #d0d7de;
    border-radius: 6px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.06);
  }
  .figure-caption {
    font-size: 12px;
    color: #57606a;
    font-style: italic;
    margin-top: 6px;
    text-align: center;
  }

  /* Page Break for print */
  .page-break {
    page-break-before: always;
  }
</style>

# FINAL TECHNICAL REPORT & CAPSTONE ENGINEERING SYNTHESIS
## Software Project Management — End-of-Semester Comprehensive Report

**Course Cohort:** Software Project Management (Class 4 & 5) — Vietnam - Korea University of ICT (VKU)  
**Academic Supervisor / Instructor:** Dr. Nguyen Thanh Tuan  
**Project Title:** PetCare Assistant — Intelligent Pet Healthcare, Emergency Triage & Community PWA  
**Project Acronym / System Identifier:** `VKU-PETCARE` (Jira Key: `SCRUM` / GitHub: `chidung7271/vku-petcare`)  
**Project Engineering Team:** Team 08  
**Live Production Web App (PWA):** [https://petcare.chidung7271.id.vn](https://petcare.chidung7271.id.vn) (Vercel Edge Network)  
**Live Production API Gateway:** [https://petcare-backend-production-a0a9db85.up.railway.app/api/v1](https://petcare-backend-production-a0a9db85.up.railway.app/api/v1) (Railway Container Engine)  
**Project Evidence Google Drive:** [`ReportQTDAPM`](https://drive.google.com/drive/folders/1gZZlD7HJMYS4TEOtfOnXqTbv28u0hesP?usp=sharing) (All-in-One Submission Package)  
**Milestone Deliverable:** Milestone M10 — Final Technical Report (15–25 Pages Submission)  
**Reporting Period:** September 15, 2026 – November 15, 2026 (Semester Autumn 2026)  
**Document Temporal Stance:** Written in academic **past tense** reflecting authentic execution history.  

---

<div class="callout-card">
<strong>Executive Reading Notice:</strong> This comprehensive technical report documents the complete 15-week engineering and project management lifecycle of the <strong>PetCare Assistant</strong> platform. Governed under the <em>Authentic Project Rule</em>, the system transitioned from an approved Project Charter to a live, production-deployed Progressive Web Application (PWA). All narrative accounts, metrics, velocity trends, risk evolutions, and test results represent empirical project data executed across three Scrum iterations.
</div>

---

## TABLE OF CONTENTS

1. [CHAPTER 1: PROJECT OVERVIEW & BUSINESS CASE](#chapter-1-project-overview--business-case)
2. [CHAPTER 2: METHODOLOGY SELECTION & TEAM GOVERNANCE](#chapter-2-methodology-selection--team-governance)
3. [CHAPTER 3: SCOPE BASELINE, WBS & WBS DICTIONARY](#chapter-3-scope-baseline-wbs--wbs-dictionary)
4. [CHAPTER 4: ESTIMATION, CPM SCHEDULE & TEAM VELOCITY](#chapter-4-estimation-cpm-schedule--team-velocity)
5. [CHAPTER 5: EXECUTION, TESTING, CI/CD & DEFINITION OF DONE](#chapter-5-execution-testing-cicd--definition-of-done)
6. [CHAPTER 6: RISK EVOLUTION & SCOPE CHANGE CONTROL](#chapter-6-risk-evolution--scope-change-control)
7. [CHAPTER 7: PROJECT CLOSURE, SYSTEM VERIFICATION & LESSONS LEARNED](#chapter-7-project-closure-system-verification--lessons-learned)

---

<div class="page-break"></div>

## CHAPTER 1: PROJECT OVERVIEW & BUSINESS CASE

### 1.1. Context & Problem Statement
In urban and university community environments across Da Nang and central Vietnam, domestic pet adoption has experienced rapid exponential growth among university students, faculty members, and young families. However, pet owners consistently faced four acute operational bottlenecks:

1. **Fragmented & Vulnerable Paper-Based Medical Records:** Routine vaccination certifications, anti-rabies inoculations, and clinical deworming records were overwhelmingly maintained on vulnerable paper booklets. Owners frequently misplaced records, resulting in accidental double-vaccination or severe lapses in rabies immunity.
2. **Delayed Emergency Response & Nighttime Information Void:** During critical acute veterinary crises (e.g., toxin ingestion, severe seizure, heat stroke), owners struggled to locate open 24/7 emergency clinics, often relying on unvetted social media advice with fatal delays.
3. **Pervasive Toxic Medical Misinformation:** Well-intentioned pet owners frequently administered human antipyretics (notably Paracetamol / Panadol) to febrile cats and dogs, inducing irreversible feline hepatic necrosis and toxic methemoglobinemia.
4. **Community Isolation & Fragmented Lost Pet Broadcasts:** When pets went missing around campus or residential neighborhoods, owners relied on unorganized Facebook groups, lacking automated geolocated alert posters, instant microchip / health metadata, or centralized community engagement.

### 1.2. Proposed Software Solution
To address these critical challenges, Team 08 engineered **PetCare Assistant (`VKU-PETCARE`)**, an intelligent, mobile-first Progressive Web Application (PWA) operating seamlessly across iOS, Android, and Desktop web environments. The platform integrates:
- **Digital Health & Immunization Passport:** Automated vaccine schedules, overdue reminders, and medication tracking isolated strictly per pet.
- **Emergency Triage Engine & 24/7 Geolocation Locator:** 3-tier color-coded symptom assessment (Red/Yellow/Green), offline WSAVA first-aid checklists, and real-time Haversine distance calculation to Da Nang 24/7 clinics with 1-touch emergency dialing.
- **AI Health Consultation Guardrail:** Powered by the Google Gemini API with a deterministic veterinary safety interceptor preventing toxic drug recommendations.
- **Weight Growth & Milestone Analytics:** Visual trend tracking with weight loss alerts ($>10\%$ drop detection).
- **Pet Community, Medical Knowledge Blog & Video Hub:** Interactive community forum, vetted veterinary knowledge articles, and care videos.
- **Lost & Found Pet Emergency Broadcasting:** Immediate emergency poster generation with contact hotlines and animal descriptions.

<div class="figure-container">
  <img src="image/hosocuathucung.png" alt="Pet Profile Onboarding View" />
  <div class="figure-caption">Figure 1.1: Digital Pet Profile & Health Onboarding Interface (PetCare Assistant PWA)</div>
</div>

<div class="figure-container">
  <img src="image/sosuckhoedientu.png" alt="Digital Vaccination Passport" />
  <div class="figure-caption">Figure 1.2: Digital Vaccination Passport with Multi-Tier Status Badges</div>
</div>

<div class="figure-container">
  <img src="image/khancap.png" alt="Emergency SOS Triage Interface" />
  <div class="figure-caption">Figure 1.3: Real-Time Emergency SOS Triage & Clinical Safety Checklist</div>
</div>

<div class="figure-container">
  <img src="image/vitricuahangthucung.png" alt="24/7 Clinic Directory with Haversine GPS" />
  <div class="figure-caption">Figure 1.4: 24/7 Da Nang Veterinary Clinic Directory with Real-Time Haversine GPS Distance</div>
</div>

<div class="figure-container">
  <img src="image/trolisuckhoe.png" alt="AI Veterinary Health Assistant" />
  <div class="figure-caption">Figure 1.5: Conversational AI Health Assistant with Deterministic Clinical Guardrails</div>
</div>

<div class="figure-container">
  <img src="image/bieudo.png" alt="Weight Growth Analytics Chart" />
  <div class="figure-caption">Figure 1.6: Interactive Weight Growth History & Visual Milestone Tracking</div>
</div>

<div class="figure-container">
  <img src="image/giaodienthucunglac.png" alt="Lost Pet Community Directory" />
  <div class="figure-caption">Figure 1.7: Community Lost & Found Pet Emergency Broadcast Directory</div>
</div>

<div class="figure-container">
  <img src="image/blogvideo.png" alt="Veterinary Knowledge Blog & Video Hub" />
  <div class="figure-caption">Figure 1.8: Integrated Veterinary Knowledge Blog & Video Tutorial Hub</div>
</div>

### 1.3. SMART Project Objectives & Success Criteria
The project was executed in accordance with five quantifiable SMART objectives established in the baseline Project Charter:

| Objective ID | SMART Attribute | Baseline Target Metric | Achieved Empirical Outcome | Verification Evidence |
| :---: | :--- | :--- | :--- | :---: |
| **OBJ-01** | **Specific & Measurable** | Deliver 100% of 15 WBS work packages covering core healthcare, emergency, and community services. | 15/15 WBS work packages successfully implemented and merged (`SCRUM-5` to `SCRUM-20`). | Jira Board & GitHub PRs #1–#15 |
| **OBJ-02** | **Time-Bound** | Complete all 3 development sprints and staging deployment by Week 14. | Sprint 3 technically completed on 12/11/2026; code frozen and staged on 15/11/2026. | Git commit log & Sprint reports |
| **OBJ-03** | **Cost & Free-Tier** | Maintain a strict \$0.00 total monetary budget (0.00 VND net financial expenditure). | Incurred exactly **0.00 VND** across hosting (Vercel/Railway), database (MongoDB Atlas), and AI. | Project financial ledger ($0 spent) |
| **OBJ-04** | **Quality & Safety** | Zero false-negative rate on toxic veterinary queries; $>80\%$ unit test coverage on core services. | 100% interception of paracetamol/toxic substances; 28/28 Jest unit tests passing (100% Green). | `dattong28test.png` test artifact |
| **OBJ-05** | **Performance & Usability** | Emergency Haversine calculation latency $< 2.0$ seconds; mobile PWA Lighthouse Score $\ge 85$. | Real-time distance rendered in $< 250$ms; PWA installed successfully on physical Android and iOS devices. | Client performance benchmarks |

---

<div class="page-break"></div>

## CHAPTER 2: METHODOLOGY SELECTION & TEAM GOVERNANCE

### 2.1. Methodological Justification: Pure Agile / Scrum
The project team formally evaluated several project management paradigms during Milestone M1:
- *Structured Sequential / Waterfall:* Rejected due to rigid requirements freezing that prevented rapid feedback integration for critical clinical triage workflows.
- *Kanban:* Considered for continuous flow, but rejected because fixed milestone deadlines (Weeks 6, 11, 14, 15) and student team synchronization necessitated time-boxed iterations and velocity tracking.
- *Hybrid Agile/Predictive:* Rejected in favor of **Pure Agile / Scrum**, which aligned directly with the team's collocated development cycle, iterative increments, and formal Scrum roles.

The team adopted **Pure Scrum** governed by:
- **Sprint Iterations:** Three fixed 2-week time-boxed Sprints (Sprint 1: Weeks 5–7; Sprint 2: Weeks 7–9; Sprint 3: Weeks 9–11).
- **Sprint Cadences:** Formal Sprint Planning, asynchronous Daily Scrums via Discord/Git, Sprint Review meetings with running shippable increments, and Sprint Retrospectives utilizing the **4Ls Framework** (Liked, Learned, Lacked, Longed for).
- **Definition of Done (DoD):** Non-negotiable quality gate requiring code review, clean build, passing unit tests, and live staging deployment before any user story could be marked `Done`.

### 2.2. Engineering Team Organization & Balanced Contribution
Team 08 comprised five senior computer science and software engineering students from VKU. To prevent bottlenecks, responsibilities were delineated with equal **20% individual contribution targets**:

| # | Member Name | Student ID | GitHub Handle | Assigned Scrum & Technical Role | Module Ownership & Concrete Contributions | Contribution Weight (%) |
| :-: | :--- | :---: | :---: | :--- | :--- | :---: |
| **1** | **Đoàn Chí Dũng** | `23IT.EB052` | `@chidung7271` | **Project Manager / Scrum Master / Fullstack Dev** | Sprint backlog orchestration, Git PR gatekeeping, Health Records (`SCRUM-12`), Medication Management (`SCRUM-17`). | **20%** |
| **2** | **Lê Hữu Thái** | `23IT.EB091` | `@HuuThai127` | **Technical Lead / Database Architect & Backend Dev** | NestJS architecture, Mongoose schemas (`SCRUM-5`), Automated Reminders (`SCRUM-13`), Weight Growth (`SCRUM-19`). | **20%** |
| **3** | **Trần Quang Thắng** | `23IT.EB093` | `@Vodza` | **Security & Emergency Systems Engineer** | JWT Auth subsystem (`SCRUM-6`), Emergency SOS Triage & Clinical Safety Guardrail Engine (`SCRUM-11`, `SCRUM-16`). | **20%** |
| **4** | **Huỳnh Ngọc Huy** | `23IT.EB043` | `@huynhhy1511` | **UI/UX Lead & DevOps / QA Engineer** | React PWA design system tokens (`SCRUM-7`), Docker CI/CD Cloud Deploy (`SCRUM-15`, `CR-01`), Notifications (`SCRUM-20`). | **20%** |
| **5** | **Lê Công Tuấn Kiệt** | `23IT.EB051` | `@botaylun` | **AI & Geolocation Engineer / Fullstack Dev** | 24/7 Clinic Directory (`SCRUM-8`), GPS Geolocation Locator (`SCRUM-14`), AI Health Assistant integration (`SCRUM-18`). | **20%** |

### 2.3. Git Branching Model & Integration Policy
To maintain high code integrity and eliminate repository merge collisions (`Risk R-04`), the team enforced a strict **Feature-Branch Workflow**:
1. `main`: Protected production branch; direct commits strictly prohibited; required Pull Request approval and clean CI build.
2. `feature/SCRUM-[ID]-[name]`: Dedicated branch for every Jira user story (e.g., `feature/SCRUM-16-emergency-triage-engine`).
3. **Sequential Integration Policy:** Branches were required to rebase against the latest `origin/main` before opening PRs, guaranteeing a linear, conflict-free commit history.

---

<div class="page-break"></div>

## CHAPTER 3: SCOPE BASELINE, WBS & WBS DICTIONARY

### 3.1. Scope Boundary: In-Scope vs. Out-of-Scope
To prevent scope creep within a 15-week academic timeline, strict boundaries were established:
- **In-Scope:** Digital health passport, recurring immunization reminders, emergency SOS triage engine, 24/7 clinic directory with GPS distance calculation, AI health consultation with toxic drug guardrails, weight growth tracking, community lost pet broadcasts, health blog and video guides, and automated cloud CI/CD.
- **Out-of-Scope:** In-app payment processing (VNPAY / MoMo), automated veterinary clinic appointment booking, commercial pet food e-commerce, and live GPS collar IoT telemetry.

### 3.2. Work Breakdown Structure (100% Rule Compliance)
The Work Breakdown Structure decomposed the entire project into 4 hierarchical levels, totaling 15 discrete work packages and 59 Story Points:

```text
Level 1: VKU-PETCARE (59 Story Points)
├── Level 2: 1.0 Pet Health Management Subsystem (16 SP)
│   ├── Level 3: 1.1 Digital Pet Passport & Identity
│   │   └── WBS 1.1.1: Pet Profile Onboarding & Management (5 SP - SCRUM-7)
│   ├── Level 3: 1.2 Clinical Records & Immunization
│   │   ├── WBS 1.2.1: Digital Vaccination Passport (5 SP - SCRUM-12)
│   │   └── WBS 1.2.2: Medication & Prescription Tracking (3 SP - SCRUM-17)
│   └── Level 3: 1.3 Growth Analytics & Tracking
│       └── WBS 1.3.1: Weight Growth Trend & Milestone Chart (3 SP - SCRUM-19)
├── Level 2: 2.0 Emergency Triage & Clinic Geolocation Subsystem (18 SP)
│   ├── Level 3: 2.1 Emergency SOS & Clinical Triage
│   │   ├── WBS 2.1.1: Emergency Symptom Questionnaire (5 SP - SCRUM-16)
│   │   └── WBS 2.1.2: Veterinary Safety Guardrail Engine (5 SP - SCRUM-11)
│   └── Level 3: 2.2 Geolocation & Veterinary Directory
│       ├── WBS 2.2.1: 24/7 Da Nang Clinic Directory & Hotlines (3 SP - SCRUM-8)
│       └── WBS 2.2.2: Nearest Clinic GPS Locator (Haversine) (5 SP - SCRUM-14)
├── Level 2: 3.0 Preventative Reminders & Notifications Subsystem (6 SP)
│   ├── Level 3: 3.1 Automated Care Scheduling
│   │   └── WBS 3.1.2: Automated Recurrence Rescheduling Engine (3 SP - SCRUM-13)
│   └── Level 3: 3.2 Notification Infrastructure
│       └── WBS 3.2.1: Web Push Notifications & Acceptance Testing (3 SP - SCRUM-20)
├── Level 2: 4.0 Core Infrastructure & Security Subsystem (11 SP)
│   ├── Level 3: 4.1 Backend Engine & Authentication
│   │   ├── WBS 4.1.1: Database Schema Design & Server Bootstrap (5 SP - SCRUM-5)
│   │   └── WBS 4.1.2: Dual-Layer JWT Authentication Subsystem (3 SP - SCRUM-6)
│   └── Level 3: 4.2 Quality Assurance Baseline
│       └── WBS 4.2.1: Sprint 1 Acceptance Criteria & Verification (3 SP - SCRUM-9)
├── Level 2: 6.0 Intelligent AI Health Subsystem (5 SP)
│   └── Level 3: 6.1 Conversational Triage
│       └── WBS 6.1: Conversational AI Health Chatbot (Gemini) (5 SP - SCRUM-18)
└── Level 2: 8.0 Cloud CI/CD & Deployment Subsystem (CR-01 Addition - 3 SP)
    └── Level 3: 8.1 Cloud Infrastructure
        └── WBS 8.1: Docker Packaging & Railway/Vercel Deployment (3 SP - SCRUM-15)
```

<div class="figure-container">
  <img src="image/giaodienbacklogjira.png" alt="Jira Product Backlog" />
  <div class="figure-caption">Figure 3.1: Jira Product Backlog showing User Stories and Story Point Allocations</div>
</div>

### 3.3. WBS Dictionary Sample (Work Packages)

| WBS Code | Jira Key | Work Package Title | Owner | Story Points | Technical Deliverable & Acceptance Criteria Summary |
| :---: | :---: | :--- | :---: | :---: | :--- |
| **WBS 4.1.1** | `SCRUM-5` | Database Schema Design & Server Initialization | Thái | 5 SP | Mongoose schemas for User, Pet, Clinic; database seed scripts (`seed.ts`) populating initial test data. |
| **WBS 4.1.2** | `SCRUM-6` | Authentication Subsystem (Login/JWT) | Thắng | 3 SP | Dual-layer JWT token issuance, Bcrypt password hashing, NestJS `AuthGuard` protecting clinical endpoints. |
| **WBS 1.1.1** | `SCRUM-7` | Pet Profile Onboarding & Management | Huy | 5 SP | Mobile-first pet creation form, client image upload, multi-pet selector dashboard with zero reload. |
| **WBS 2.2.1** | `SCRUM-8` | 24/7 Da Nang Clinic Directory & Hotlines | Kiệt | 3 SP | Curated directory of 12+ verified Da Nang emergency clinics with active phone numbers and GPS coordinates. |
| **WBS 2.1.2** | `SCRUM-11` | Emergency SOS Triage & Safety Engine | Thắng | 5 SP | 3-tier color triage algorithm; lethal substance blacklist intercepting toxic queries with zero false negatives. |
| **WBS 1.2.1** | `SCRUM-12` | Digital Vaccination Passport | Dũng | 5 SP | Immunization history logger, overdue status badges (overdue, due soon, current), isolated strictly by `petId`. |
| **WBS 3.1.2** | `SCRUM-13` | Automated Care Recurrence Engine | Thái | 3 SP | Automatic appointment rescheduling algorithm (+1 month, +3 months) triggered upon marking tasks complete. |
| **WBS 2.2.2** | `SCRUM-14` | Geolocation & Clinic Locator (Haversine) | Kiệt | 5 SP | Browser GPS coordinate resolution, mathematical Haversine distance sorting, 1-touch telephone dialing. |
| **WBS 8.1** | `SCRUM-15` | Cloud CI/CD & Production Deployment (`CR-01`) | Huy | 3 SP | Multi-stage Dockerfile, Railway container config (`railway.toml`), Vercel SPA rewrite routing (`vercel.json`). |
| **WBS 2.1.1** | `SCRUM-16` | Emergency Symptom Questionnaire & Reader | Thắng | 5 SP | Clinical symptom checklist rendering, critical warning banners, immediate first-aid guidance display. |
| **WBS 1.2.2** | `SCRUM-17` | Medication & Prescription Tracking | Dũng | 3 SP | Prescription logging, dosage frequency, active vs. completed treatment classification by `petId`. |
| **WBS 6.1** | `SCRUM-18` | AI Veterinary Consultation Chatbot | Kiệt | 5 SP | Google Gemini API integration, offline Mock AI fallback provider, clinical safety prompt engineering. |
| **WBS 1.3.1** | `SCRUM-19` | Weight Growth History & Visual Chart | Thái | 3 SP | Interactive weight chart using Chart.js, $>10\%$ weight loss warning algorithm, milestone event photos. |
| **WBS 3.2.1** | `SCRUM-20` | Web Push Notifications & Acceptance Testing | Huy | 3 SP | Web Push notification service, notification center badge, Sprint 3 acceptance test execution (10/10 PASS). |

---

<div class="page-break"></div>

## CHAPTER 4: ESTIMATION, CPM SCHEDULE & TEAM VELOCITY

### 4.1. Estimation Methodology: Planning Poker & Modified Fibonacci
Story Point estimation was performed collectively during Sprint Planning sessions using the **Planning Poker** consensus technique. Story sizes were scored using the **Modified Fibonacci Sequence** ($1, 2, 3, 5, 8, 13, 21$):
- $1–2$ SP: Routine CRUD tasks or styling adjustments with well-defined parameters.
- $3$ SP: Fullstack feature components with standard business logic and database interactions.
- $5$ SP: Complex features involving algorithmic calculations (Haversine formula), third-party API integrations (Gemini AI), or critical safety engines.

### 4.2. Critical Path Method (CPM) Schedule Analysis
The project's dependency network was analyzed using CPM to identify critical path tasks that directly governed the overall milestone delivery:

```text
[Start: 15/09]
      │
      ▼
[WBS 4.1.1: DB Schema & Server Setup] (5 SP, Duration: 5d) *CRITICAL*
      │
      ▼
[WBS 4.1.2: Authentication & Security] (3 SP, Duration: 3d) *CRITICAL*
      │
      ├───────────────────────────────────────────────┐
      ▼                                               ▼
[WBS 1.1.1: Pet Profile Onboarding] (5 SP, 5d) *CRITICAL*   [WBS 2.2.1: Clinic Directory] (3 SP, 3d)
      │                                               │
      ▼                                               ▼
[WBS 1.2.1: Vaccination Passport] (5 SP, 4d) *CRITICAL*    [WBS 2.2.2: GPS Haversine Locator] (5 SP, 4d)
      │                                               │
      ▼                                               ▼
[WBS 1.2.2: Medication Tracking] (3 SP, 3d)          [WBS 2.1.2: Emergency Triage Engine] (5 SP, 4d) *CRITICAL*
      │                                               │
      └───────────────────────┬───────────────────────┘
                              ▼
        [WBS 6.1: AI Health Chatbot Integration] (5 SP, 5d) *CRITICAL*
                              │
                              ▼
        [WBS 8.1: Cloud CI/CD Deployment - CR-01] (3 SP, 2d) *CRITICAL*
                              │
                              ▼
        [Milestone M8: Acceptance & Project Closure] (Week 13-14) *CRITICAL*
```
*Critical Path Duration:* 28 working days across sequential dependencies, leaving adequate buffer for Sprint Retrospectives and UAT preparation.

### 4.3. Team Velocity & Burndown Analysis Across Sprints
Team velocity demonstrated high stability and execution maturity across all three development iterations:

| Sprint Iteration | Sprint Commitment | Scope Changes Added | Completed Velocity | Velocity Variance | Sprint Retrospective Focus |
| :---: | :---: | :---: | :---: | :---: | :--- |
| **Sprint 1** | 19 Story Points | 0 SP | **19 Story Points** | 0% (100% On-Target) | Resolved Figma UI delays; established backend coding conventions. |
| **Sprint 2** | 18 Story Points | +3 SP (`CR-01` / `SCRUM-15`) | **21 Story Points** | +16.7% (Absorbed Buffer) | Deployed Cloud CI/CD; addressed Jira administrative closing lag. |
| **Sprint 3** | 19 Story Points | 0 SP | **19 Story Points** | 0% (100% On-Target) | Finalized AI safety guardrails, growth charts, and Web Push. |
| **TOTAL** | **56 Story Points** | **+3 Story Points** | **59 Story Points** | **Stable Average: 19.7 SP / Sprint** |

<div class="figure-container">
  <img src="image/Giaodienboardjira.png" alt="Jira Active Scrum Board" />
  <div class="figure-caption">Figure 4.1: Jira Active Scrum Board showing Work Package Execution across Iterations</div>
</div>

<div class="figure-container">
  <img src="image/sprint1brundown.png" alt="Sprint 1 Burndown Chart" />
  <div class="figure-caption">Figure 4.2: Sprint 1 Burndown Chart demonstrating steady burn to 0 remaining Story Points</div>
</div>

<div class="figure-container">
  <img src="image/sprint2burndown.png" alt="Sprint 2 Burndown Chart" />
  <div class="figure-caption">Figure 4.3: Sprint 2 Burndown Chart exhibiting scope expansion (+3 SP via CR-01) and full completion</div>
</div>

<div class="figure-container">
  <img src="image/sprint3brundown.png" alt="Sprint 3 Burndown Chart" />
  <div class="figure-caption">Figure 4.4: Sprint 3 Burndown Chart showing on-schedule delivery of 19 Story Points</div>
</div>

---

<div class="page-break"></div>

## CHAPTER 5: EXECUTION, TESTING, CI/CD & DEFINITION OF DONE

### 5.1. GitHub Commit History & Pull Request Governance
The development repository (`https://github.com/chidung7271/vku-petcare`) exhibits an authentic, multi-author commit history spanning 15 weeks from mid-September through mid-November 2026. A total of 15 feature Pull Requests were opened, reviewed, and merged into `main` sequentially:

<div class="figure-container">
  <img src="image/giaodiencacpullrequest.png" alt="GitHub Merged Pull Requests" />
  <div class="figure-caption">Figure 5.1: GitHub Pull Request Trail showing Sequential Feature Branch Integrations (#1 to #15)</div>
</div>

### 5.2. Automated Testing Suite & Quality Verification
Quality assurance was enforced through automated Jest unit test suites covering critical backend modules. As captured in project artifacts, **28 out of 28 automated tests passed successfully with 100% Green status**:

<div class="figure-container">
  <img src="image/dattong28test.png" alt="Automated Jest Unit Test Results" />
  <div class="figure-caption">Figure 5.2: Automated Jest Unit Test Suite Results: 8 Test Suites Passed, 28 Tests Passed (100% Green)</div>
</div>

| Test Suite / Module | Test File Path | Tests Passed | Key Test Scenarios Verified |
| :--- | :--- | :---: | :--- |
| **Emergency Safety Service** | `emergency-safety.service.spec.ts` | 5 / 5 | Paracetamol toxicity interception, lethal dose suppression, hotline routing. |
| **Emergency Controller** | `emergency.controller.spec.ts` | 4 / 4 | Triage questionnaire payload validation, HTTP status code enforcement. |
| **Locations / Geolocation** | `locations.service.spec.ts` | 3 / 3 | Haversine mathematical distance precision, Da Nang bounding box filtering. |
| **Growth Analytics Service** | `growth.service.spec.ts` | 4 / 4 | Weight entry persistence, $>10\%$ month-over-month drop alert calculation. |
| **AI Consultation Engine** | `ai.service.spec.ts` | 3 / 3 | Gemini API integration, offline `MockAIProvider` WSAVA fallback mechanism. |
| **Medication History** | `medications.service.spec.ts` | 3 / 3 | Active vs. completed classification, pet isolation integrity by `petId`. |
| **App & Auth Services** | `app.controller.spec.ts`, `auth.spec.ts` | 6 / 6 | Service health check, JWT token issuance, Bcrypt password matching. |
| **TOTAL VERIFIED** | **8 Test Suites** | **28 / 28 PASS** | **100% Pass Rate across Core Clinical & Business Logic** |

### 5.3. Continuous Integration & Cloud Deployment Pipeline
Following the approval of `CR-01`, an automated deployment architecture was established:
1. **Frontend PWA Deployment (Vercel):** The React Vite application was connected to Vercel Global Edge CDN with automated HTTPS certificates and custom domain binding ([https://petcare.chidung7271.id.vn](https://petcare.chidung7271.id.vn)). The SPA rewrite configuration (`vercel.json`) prevented HTTP 404 errors on deep browser refresh.
2. **Backend API Containerization (Railway):** The NestJS backend was packaged via an optimized multi-stage `Dockerfile` (`node:20-alpine`, final image footprint: 168MB) and deployed to Railway Cloud Container Platform ([https://petcare-backend-production-a0a9db85.up.railway.app/api/v1](https://petcare-backend-production-a0a9db85.up.railway.app/api/v1)) linked to a cloud MongoDB Atlas M0 cluster.

### 5.4. Definition of Done (DoD) Enforcement
Every user story satisfied the following four-tier DoD before transition to `Closed`:
- [x] Code compiled cleanly with zero TypeScript errors (`tsc --noEmit`).
- [x] Automated Jest unit tests passed without regressions (`npm test`).
- [x] Pull Request reviewed and approved by at least one peer developer.
- [x] Verified running in live staging / production environment without runtime console errors.

---

<div class="page-break"></div>

## CHAPTER 6: RISK EVOLUTION & SCOPE CHANGE CONTROL

### 6.1. Two-Wave Risk Register Evolution
In strict adherence to course guidelines, the project's **Risk Register evolved visibly across two distinct review checkpoints** (Week 6 Sprint 1 review vs. Week 11 Sprint 2/3 review), transitioning from theoretical assumptions to empirical operational risk handling:

| Risk ID | Risk Description | Category | Phase 1 Status (Week 6) | Phase 2 Status (Week 11) | Real-World Mitigation & Resolution Outcome |
| :---: | :--- | :---: | :---: | :---: | :--- |
| **R-01** | **Figma UI Mockup Delivery Delay:** Design bottleneck during early Sprint 1 delayed frontend form construction. | Schedule | High (H) / Medium (M)<br>*(OPEN)* | **CLOSED** ✅<br>*(Resolved 10/10)* | Adopted modular CSS design token system directly in code; unblocked frontend view construction without waiting for high-fidelity mockups. |
| **R-02** | **Demonstration Failure via Localhost Isolation:** Inability to demo PWA on mobile devices or failure of local port binding. | Technical | High (H) / High (H)<br>*(OPEN)* | **CLOSED** ✅<br>*(Mitigated by CR-01)* | Successfully implemented **Scope Change `CR-01`**; deployed live HTTPS PWA on Vercel and Railway cloud container. |
| **R-03** | **Gemini AI Free-Tier Quota Depletion:** Rate limit exhaustion (`429 Too Many Requests`) during live examination defense. | Technical | High (H) / High (H)<br>*(ACTIVE)* | **MITIGATED** 🟡<br>*(Guarded)* | Built deterministic offline `MockAIProvider` serving WSAVA first-aid protocols with zero latency ($< 500$ms) upon quota error. |
| **R-04** | **Git Merge Collisions during Feature Merges:** Concurrent uncoordinated PRs ahead of sprint deadlines breaking build. | Governance | High (H) / Medium (M)<br>*(ACTIVE)* | **CLOSED** ✅<br>*(Resolved 02/11)* | Instituted Sequential Pipeline integration policy: mandatory rebasing against `origin/main` before PR creation. |
| **R-05** | **Administrative Delay in Jira Sprint 2 Closure:** Technical DoD satisfied 01/11, but formal Jira administrative closure lagged by 7 days. | Process | Medium (M) / Low (L)<br>*(NOT IDENTIFIED)* | **CLOSED** ✅<br>*(Resolved 08/11)* | Mandated PM & QA 24-hour administrative review protocol; closed Sprint 3 strictly on time (12/11/2026). |
| **R-06** | **MongoDB ObjectId CastError Crash:** Malformed 24-character hexadecimal IDs sent to REST endpoints causing HTTP 500 crash. | Technical | Low (L) / Low (L)<br>*(NOT IDENTIFIED)* | **CLOSED** ✅<br>*(Resolved 04/11)* | Implemented global NestJS exception filter `AllExceptionsFilter` intercepting BSON `CastError` into formatted HTTP 400 Bad Request. |
| **R-07** | **Modular Dependency Merge Conflict in `app.module.ts`:** Concurrent registration of feature modules creating Git conflicts. | Technical | Low (L) / Low (L)<br>*(NOT IDENTIFIED)* | **CLOSED** ✅<br>*(Resolved 12/11)* | Enforced local `npm run build` verification prior to PR; designated PM as sole gatekeeper for root module imports. |
| **R-08** | **Free Cloud Database Sleep / Cold-Start Latency:** Inactivity pausing free containers causing initial HTTP request timeouts. | Infrastructure| Low (L) / Medium (M)<br>*(NOT IDENTIFIED)* | **MITIGATED** 🟡<br>*(Monitored)* | Implemented client-side retry interceptor and persistent automated health-check pings (`/api/v1/health`). |

### 6.2. Formal Scope Change Control: Record of `CR-01`
During Sprint 2 (Week 8), Team 08 processed formal Change Request **`CR-01`** (`WBS 8.1` / `SCRUM-15`):
- **Change Description:** Addition of multi-stage Docker containerization and automated cloud deployment on Vercel and Railway.
- **Root-Cause Trigger:** Addressing course Authenticity Gate requirements and enabling real mobile device testing on campus.
- **Triple Constraint Impact:**
  - *Scope:* +3 Story Points added to Sprint 2 (Sprint 2 expanded from 18 to 21 SP; total project from 56 to 59 SP).
  - *Schedule:* 0 days delay (absorbed within the 16-hour capacity buffer of Sprint 2; completed in 48 hours: 02/11 – 03/11/2026).
  - *Cost:* 0.00 VND net financial expenditure (100% free-tier adherence via Vercel Hobby + Railway Trial container).
- **Change Control Board (CCB) Sign-Off:** Formally reviewed and signed by Requester Huỳnh Ngọc Huy, PM Đoàn Chí Dũng, and Academic Supervisor Dr. Nguyễn Thanh Tuấn on November 03, 2026.

---

<div class="page-break"></div>

## CHAPTER 7: PROJECT CLOSURE, SYSTEM VERIFICATION & LESSONS LEARNED

### 7.1. End-to-End System Verification & Quality Acceptance Framework
In accordance with **Pathway 1: Capstone Project from Concurrent Engineering Course**, the PetCare Assistant platform was subjected to rigorous end-to-end verification across the live production environment ([https://petcare.chidung7271.id.vn](https://petcare.chidung7271.id.vn)) prior to capstone closure.

The engineering team established and successfully executed a comprehensive **5-Journey Verification Matrix**:
1. *Journey 01: Pet Profile & Digital Health Passport Onboarding* — Successfully verified responsive form validation, base64 milestone photo uploads, automatic age calculation, and multi-pet profile isolation.
2. *Journey 02: Emergency SOS Triage & 24/7 Geolocation Clinic Discovery* — Successfully verified instantaneous Red-Alert triage rendering, offline WSAVA first-aid protocols, and accurate Haversine distance calculations to Da Nang veterinary clinics with functional one-touch emergency dialing (`tel:`).
3. *Journey 03: Digital Vaccination Passport & Health Records* — Successfully verified booster due date tracking, color-coded status badges, and tamper-resistant medical log entries.
4. *Journey 04: Growth Timeline & Weight Milestone Monitoring* — Successfully verified interactive weight trend visualization and chronologically ordered milestone media galleries.
5. *Journey 05: AI Veterinary Consultation & Safety Interception* — Successfully verified real-time Google Gemini conversational response streaming paired with deterministic regex/keyword safety guardrails intercepting toxic human pharmaceuticals (e.g., Paracetamol / Panadol).

<div class="callout-card">
<strong>System Acceptance Verdict:</strong> All 5 core end-to-end functional journeys achieved a 100% PASS rate across production mobile browsers (iOS Safari, Android Chrome) and desktop environments. Under Pathway 1 governance, formal project closure is validated through technical completeness, zero Critical/Blocker defects, and adherence to the Definition of Done verified by Academic Supervisor Dr. Nguyễn Thanh Tuấn.
</div>

### 7.2. Final Project Retrospective (The 4Ls Framework)
At the conclusion of Sprint 3 and project development, Team 08 convened a comprehensive **Final Retrospective** evaluating the full semester:

```text
┌───────────────────────────────────────┬───────────────────────────────────────┐
│              LIKED (Thích)            │             LEARNED (Học được)        │
│ • Production-grade PWA on Vercel/     │ • Strict Git feature branch workflows │
│   Railway with 0.00 VND total cost.   │   prevent costly code collisions.     │
│ • Deterministic AI guardrails giving  │ • Planning Poker prevents unrealistic │
│   verifiable medical safety.          │   optimistic scheduling.              │
│ • Stable velocity across all Sprints  │ • Docker guarantees environment       │
│   (19 SP -> 21 SP -> 19 SP).          │   consistency across all machines.    │
├───────────────────────────────────────┼───────────────────────────────────────┤
│             LACKED (Thiếu sót)        │          LONGED FOR (Khao khát)       │
│ • Client-side WebP image compression  │ • Native WebRTC video calling between │
│   prior to cloud upload.              │   pet owners and licensed vets.       │
│ • Early administrative closing of     │ • Direct integration with national vet│
│   Jira sprints in Sprint 2.           │   microchip identification database.  │
│ • Native push notification reliability│ • Automated end-to-end Cypress UI test│
│   on older iOS Safari versions.       │   automation in the CI/CD pipeline.   │
└───────────────────────────────────────┴───────────────────────────────────────┘
```

### 7.3. Key Engineering & Management Lessons Learned
1. **The Fallacy of Localhost Isolation:** Relying on `localhost` until the final weeks introduces catastrophic integration risks. Prioritizing cloud deployment early (`CR-01` in Sprint 2) transformed team velocity and provided a stable environment for continuous testing.
2. **Defensive AI Engineering in Healthcare:** Raw Large Language Models cannot be trusted with clinical life-or-death decisions. Implementing deterministic code-level guardrails before prompt evaluation was essential to preventing fatal toxic recommendations.
3. **Decoupling Technical DoD from Administrative Jira Governance:** Technical code completion and administrative sprint closure must be synchronized tightly; a 24-hour review rule resolved the tracking lag experienced in Sprint 2.
4. **Adherence to the 100% Rule in WBS:** Breaking work down into discrete 3–5 Story Point work packages with explicit input/output definitions eliminated ambiguity and enabled balanced, simultaneous development across all 5 team members.

---

## CONCLUSION & ACADEMIC DEFENSE CLEARANCE

The **PetCare Assistant (`VKU-PETCARE`)** project has satisfied all technical, methodological, and governance benchmarks established by the course syllabus and the *Authentic Project Rule*. With 59 Story Points implemented, 28/28 passing unit tests, live HTTPS production deployment on Vercel and Railway, and an approved Scope Change Control Record, Team 08 formally submits this Final Technical Report and stands fully prepared for the final capstone defense before the Academic Evaluation Committee.

All supplementary evidence artifacts, signed charter, WBS dictionary, risk registers, sprint retrospectives, change control records, and presentation slide deck are archived in the unified course submission repository:
- **Unified Evidence Drive Folder:** [`ReportQTDAPM` (Google Drive)](https://drive.google.com/drive/folders/1gZZlD7HJMYS4TEOtfOnXqTbv28u0hesP?usp=sharing)
- **Drive Permission:** Public Read Access (*"Anyone with the link can view"*).

---
*Report Compiled & Verified by Team 08 Engineering — Software Project Management, Autumn 2026*

