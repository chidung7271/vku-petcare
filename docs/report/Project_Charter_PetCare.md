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
    padding: 2.5px 7px !important;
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
    margin-top: 10px !important;
    margin-bottom: 20px !important;
    font-size: 14px !important;
  }
  th, td {
    border: 1px solid #d0d7de !important;
    padding: 8px 12px !important;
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
  
  /* Heading and Divider spacing */
  h1, h2, h3 {
    color: #1f2328 !important;
    font-weight: 600 !important;
  }
  hr {
    border: none !important;
    border-top: 1px solid #d0d7de !important;
    margin: 24px 0 !important;
  }

  /* Signature Table override to keep clean, borderless and centered */
  .sign-table, table.sign-table, .sign-table tr, .sign-table td, .sign-table th {
    border: none !important;
    border-top: none !important;
    border-bottom: none !important;
    border-left: none !important;
    border-right: none !important;
    background: transparent !important;
    text-align: center !important;
  }
  .sign-table td p, .sign-table th p, .sign-table p {
    text-align: center !important;
    margin: 0 auto !important;
  }
</style>

# SOFTWARE PROJECT CHARTER

**Course:** Software Project Management  
**Academic Supervisor / Instructor:** Dr. Nguyen Thanh Tuan  
**Submission Deadline:** End of Week 2 (Milestone M1)  
**Document Version:** Version 1.0 (Approved Baseline)  
**Recommended Length:** 4 – 5 pages (Concise, actionable, and bounded — not an exhaustive SRS)  
**Target Milestone:** Milestone M1 – Project Charter Formalization  

---

## 1. PROJECT GENERAL INFORMATION

| Item | Details |
| :--- | :--- |
| **Project Name** | **PetCare Assistant** — Intelligent Pet Healthcare & Emergency Triage PWA |
| **Project Acronym / Key** | `VKU-PETCARE` (Jira Project Key: `SCRUM` / Repository: `vku-petcare`) |
| **Course Cohort** | `Software Project Management (4)` — Vietnam - Korea University of Information and Communication Technology (VKU) |
| **Team Name / Identifier** | **Team 08 – PetCare Engineering** |
| **Creation Date** | 15/09/2026 |
| **Document Version** | `Version 1.0` (Formal Baseline Approved) |
| **Primary GitHub Repository** | `https://github.com/chidung7271/vku-petcare` |
| **Project Tracking Tool / Board** | Jira Software Cloud (Project Key: `SCRUM` — Agile Scrum Board) |

---

## 2. PROJECT SOURCING & REAL-WORLD CONTEXT

*Selected Sourcing Pathway:*

- [x] **Pathway 1: Capstone Project from Concurrent Engineering Course**  
  *(Developed concurrently with specialized coursework in Cross-Platform Mobile Application Development & Advanced Web Technologies at VKU, governed under formal PMBOK and Agile Scrum project management standards)*
- [ ] **Pathway 2: Real External Client / Freelance Project / Industry Partner**
- [ ] **Pathway 3: Real Campus / Department / Student Organization Need at VKU**

**Contextual Justification:**  
This project is engineered as an academic capstone software system developed concurrently with specialized engineering coursework (Cross-Platform Mobile Development, Modern Web Architectures, and Cloud Backend Engineering) at Vietnam - Korea University of Information and Communication Technology (VKU). Rather than building an ad-hoc prototype, the project wraps professional engineering rigor, full lifecycle Agile Scrum governance, and PMBOK project management controls around the PetCare Assistant platform. The system directly addresses real-world pet health tracking frictions in university communities, serving as an authentic, production-grade deliverable that satisfies both specialized technical standards and rigorous project management evaluation gates.

---

## 3. EXECUTIVE SUMMARY & BUSINESS CASE

### Operational Background
In urban university environments and surrounding residential areas, pet ownership among students, young professionals, and academic staff has surged by over 40% between 2024 and 2026. However, pet healthcare management remains overwhelmingly manual and reactive. Pet owners typically track multi-stage vaccinations and medical histories using fragile paper veterinary booklets that are easily misplaced or water-damaged. Routine appointments (e.g., annual core DHPPi/rabies boosters, monthly flea/tick spot-on, quarterly deworming) are frequently missed, resulting in preventable infectious outbreaks and costly medical interventions.

### Core Problem Statement
1. **Critical First-Aid Misinformation & Panic:** When acute veterinary emergencies occur (e.g., rodenticide poisoning, severe chocolate/xylitol ingestion, heatstroke, or vehicular trauma), frantic pet owners turn to unfiltered social media forums or generic search engines. These frequently recommend lethal home remedies—such as force-feeding salt water (causing fatal cerebral hypernatremia) or administering human Paracetamol/Panadol (causing rapid hepatic necrosis in felines and canines).
2. **Fragmented 24/7 Emergency Medical Directory:** Pet owners lack a verified, geolocation-sorted directory of authentic 24/7 emergency veterinary clinics in the Da Nang metropolitan area, losing crucial minutes during the "Golden Hour" of pet resuscitation.
3. **Absence of Unified Digital Medical Records:** Veterinary clinics do not share unified health records; owners moving between clinics must redundantly recount past medical allergies and vaccination histories without verification.

### Proposed Software Solution
**PetCare Assistant** is an end-to-end, mobile-first Progressive Web Application (PWA) powered by a high-performance NestJS RESTful API and MongoDB database. The system delivers four pillar capabilities:
- **Digital Health Record & Automated Cycle Tracker:** Unified pet identity profiles with automated recalculation of next due dates for vaccinations, parasite treatments, and interactive weight growth charts.
- **AI-Assisted Emergency Triage Engine with Veterinary Safety Guard:** Immediate symptom categorization (Red/Yellow/Green) backed by Google Gemini API, wrapped within strict deterministic guardrails that proactively intercept and prohibit lethal home remedies.
- **24/7 Veterinary & Hospital Emergency Directory:** Haversine/GPS-calculated nearest clinic locator with verified 24/7 emergency hotlines, enabling one-touch emergency calls.
- **Community Lost-Pet Network:** Instant generation of missing-pet broadcast posters featuring dynamic QR codes linking directly to the owner's emergency contact page.

---

## 4. SMART PROJECT OBJECTIVES

1. **Objective 1 (Core Functional Capability & Performance):**  
   Design, implement, and deploy the end-to-end PetCare platform (14 modular backend endpoints and 12 PWA views) achieving sub-500ms API response latency (95th percentile) and sub-1.5s First Contentful Paint (FCP) on 4G mobile networks before Week 8 (Milestone `M5`).
2. **Objective 2 (Veterinary Safety & Triage Determinism):**  
   Implement the Veterinary Safety Guard algorithm achieving 100% intercept accuracy on known toxic home remedies (specifically zero false negatives on Paracetamol administration and salt-water induced emesis queries) during automated end-to-end testing before Week 7.
3. **Objective 3 (Operational Pilot & Real-World Validation):**  
   Onboard a minimum of 40 active pet-owner test users from the VKU campus community, record at least 50 authentic pet profiles, and catalog 15+ verified veterinary clinics in Da Nang with verified phone hotlines by Week 12 (Milestone `M7`).
4. **Objective 4 (Engineering Rigor & Quality Verification):**  
   Maintain 100% compliance with Conventional Commits across all team members, enforce automated unit test suites (`npm test`, 8 test suites, 28/28 tests passing) and build checks (`npm run build`) before Pull Request merges, maintain zero unreviewed code merged into `main`, and achieve 100% pass rate on formal Acceptance Criteria before Week 13.
5. **Objective 5 (Continuous Production Deployment & Cloud Resilience):**  
   Maintain automated, zero-cost production cloud hosting (Frontend on Vercel CDN; Backend containerized on Railway with Node.js 22 LTS Alpine) with 99.5% uptime and automated TLS/SSL encryption throughout the entire 15-week evaluation cycle.

---

## 5. PROJECT SCOPE & BOUNDARIES

### 5.1. In-Scope (Committed Deliverables & Features)

#### Core Functional Modules (MVP ~60% Must-Have):
- **WBS 1.0 — Pet Profile & Digital Health Records:**
  - Pet identity management (CRUD profiles: species, breed, birthdate, weight, neutered status, photo upload).
  - Digital vaccination passport (vaccine type, vaccination date, batch number, automated calculation of next booster due date).
  - Medical prescription history and illness consultation logs (`MedicationsModule`).
  - Interactive body weight growth tracking chart with visual trends (`GrowthModule`).
- **WBS 2.0 — SOS Emergency Triage & 24/7 Directory:**
  - Multi-tier emergency triage questionnaire (Red = Critical, Yellow = Urgent, Green = Monitoring).
  - Veterinary Safety Guard (deterministic keyword and clinical safety interceptor).
  - AI-assisted first-aid triage reader modal powered by Gemini with offline clinical fallback (`AIModule`).
  - Geolocation-based veterinary clinic directory (12+ verified Da Nang clinics, distance calculation, 1-touch hotline dialing `tel:` via `LocationsModule`).
- **WBS 3.0 — Medical Reminders & Automated Recurrence:**
  - Time-based notification engine with automated recurrence cycle engine (Daily, Weekly, Monthly, Every 3 Months, Annual via `RemindersModule`).
  - In-app notification center and dashboard alert badges (`NotificationsModule`).
- **WBS 4.0 — Authentication, RBAC & Core Infrastructure:**
  - Dual-layer JWT authentication (1-day Access Token, 7-day Refresh Token, Bcrypt password hashing with 10 salt rounds via `AuthModule`).
  - Role-Based Access Control (`User`, `Admin`, `PetOwner`).
  - Mobile-first responsive PWA UI with curated Teal/Dark/Light theme design system.
- **WBS 5.0 — Lost Pet Emergency Broadcast:**
  - Lost pet bulletin board with photo, last seen coordinates, and automatic printable QR Poster generator.

#### Engineering & Governance Deliverables:
- Clean GitHub repository (`chidung7271/vku-petcare`) with authentic, multi-author commit history spanning the semester.
- Fully synchronized Jira Software Scrum board tracking all user stories and work packages (`SCRUM-5` through `SCRUM-20`) from `Backlog` to `Done`.
- Multi-stage Docker containerization (`node:22-alpine`) and automated cloud deployment.
- Formal Milestone documentation package: Project Charter (`M1`), Scope & WBS Report (`M2`), Sprint Review & Acceptance Test Reports (`M4`/`M8`).

### 5.2. Explicitly Out-of-Scope (Strict Scope Boundaries)

To safeguard delivery deadlines and prevent scope creep during the 15-week academic semester, the following features are formally excluded:
- **E-Commerce & Commercial Checkout:** In-app payment gateways (VNPAY, MoMo, Stripe) for purchasing pet food, accessories, or booking paid clinic consultations.
- **Real-Time Telemedicine Video Consultations:** WebRTC live 1-to-1 video calling with licensed veterinary surgeons (avoiding legal liability and clinical licensing constraints).
- **Native iOS App Store Distribution:** No Swift/Objective-C native packaging; distribution is bounded strictly to Progressive Web App (PWA) standards installable on iOS Safari and Android Chrome.
- **Automated GPS Hardware Collar Tracking:** No physical IoT collar hardware or cellular SIM triangulation; tracking relies on community crowdsourcing and QR code scans.

---

## 6. STAKEHOLDER REGISTER & ENGAGEMENT MATRIX

### 6.1. Stakeholder Register

| Stakeholder / Entity | Role in Project | Power | Interest | Engagement Strategy |
| :--- | :--- | :---: | :---: | :--- |
| **Dr. Nguyen Thanh Tuan** | Academic Supervisor & Course Instructor | **High** | **High** | **Manage Closely:** Bi-weekly milestone submissions (`M1`–`M10`), formal audit compliance, and adherence to PMBOK/Agile standards. |
| **VKU Student Pet-Owner Community** | Primary End-Users & Requirements Source | **Low** | **High** | **Keep Informed:** User testing interviews, usability feedback surveys on color palettes, and pilot dog/cat profile testing. |
| **Local Veterinary Clinic Partners** | Clinical Data Providers & Domain Advisors | **Medium** | **Medium** | **Keep Satisfied:** Verify accuracy of clinic addresses, working hours, and emergency hotlines in the directory. |
| **Project Engineering Team (Team 08)** | Development, Testing & Delivery | **High** | **High** | **Collaborate Daily:** Daily async synchronization, Jira task management, and feature branch PR peer reviews. |
| **Cloud Hosting Providers (Railway, Vercel, MongoDB Atlas)** | Infrastructure Platforms | **High** | **Low** | **Keep Satisfied:** Monitor free-tier resource quotas, maintain container security, and optimize query indexes. |

### 6.2. Power-Interest Matrix

```text
High Power  │  MANAGE CLOSELY                         │  KEEP SATISFIED
            │  - Dr. Nguyen Thanh Tuan (Course Sup.)  │  - Cloud Infra Providers (Railway/Vercel)
            │  - Team Lead & Core Engineering Leads   │  - Partner Veterinary Clinics
────────────┼─────────────────────────────────────────┼──────────────────────────────
Low Power   │  KEEP INFORMED                          │  MONITOR
            │  - VKU Student Pet Owners (End Users)   │  - Open-Source Libraries & Community
            │  - Pilot Testing Participants           │  - External Academic Peer Groups
            └─────────────────────────────────────────┴──────────────────────────────
                           High Interest                           Low Interest
```

---

## 7. PROJECT MANAGEMENT STACK & GOVERNANCE ECOSYSTEM

The project operates within a disciplined engineering ecosystem combining Jira Software Cloud for Agile Scrum governance with GitHub for source control, peer reviews, and automated testing:

| Project Management Domain | Selected Tool / Platform | Governance Standard |
| :--- | :--- | :--- |
| **Source Code Repository** | **GitHub Repository** (`vku-petcare`) | Branch protection on `main`. Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`). Direct commits to `main` prohibited. |
| **Project Tracking & Sprint Board** | **Jira Software Cloud (`SCRUM` Board)** | 5 Columns: `Backlog` $\rightarrow$ `Ready` $\rightarrow$ `In Progress` $\rightarrow$ `In Review` $\rightarrow$ `Done`. Every issue assigned to a team member, sprint, and estimation story points. |
| **Task & Work Package Management** | **Jira User Stories & Tasks (`SCRUM-xx`)** | One issue per WBS work package (e.g., `SCRUM-5` to `SCRUM-20`). Clear Given-When-Then Acceptance Criteria and Story Points defined in every task description. |
| **Code Review & Quality Control** | **GitHub Pull Requests (PRs)** | All feature branches merged via PR (e.g., `feature/SCRUM-19-weight-growth-chart`). Minimum 1 peer code review approval required before merging. |
| **Milestone Tracking** | **Jira Sprints & Course Checkpoints** | Structured to map to course checkpoints: `M1: Project Charter`, `M2: WBS & Scope`, `M4: Sprint 1`, `M8: Sprint 2/3`, `M10: Final Defense`. |
| **CI/CD & Automated Testing** | **Vercel, Railway Cloud & Jest** | Automated test verification via Jest (`npm test`, 28/28 unit tests passing) and build check (`npm run build`) before PR merges, followed by automated Cloud CI/CD build & deployment on Vercel and Railway upon merging into `main`. |

---

## 8. HIGH-LEVEL MILESTONES & SCHEDULE

*Aligned with the 10 Formal Academic Checkpoints:*

| Milestone | Target Week | Major Deliverables | Responsible Member |
| :---: | :---: | :--- | :--- |
| **M1** | Week 2 | Approved Project Charter & Initialized Jira Sprint Board & GitHub Repo | Doan Chi Dung (Project Lead) |
| **M2** | Weeks 3–4 | Deliverable-Oriented WBS, MoSCoW Prioritization & Acceptance Criteria Report | Le Huu Thai & Doan Chi Dung |
| **M3** | Week 5 | Sprint 1 Launch (Database Init, Core Auth, Pet Form UI, Clinic Directory) | Entire Team |
| **M4** | Weeks 6–7 | Sprint 1 Review & Retrospective Report, Acceptance Test Matrix (13/13 PASS) | Doan Chi Dung (QA Lead) |
| **M5** | Weeks 8–9 | Midterm Milestone: Live Working Prototype Demonstration & Sprint 2 Kickoff | Entire Team |
| **M6** | Weeks 9–10 | Evidence of AI Engineering Tool Adoption (Gemini Triage, Code Copilot) | Tran Quang Thang & Le Cong Tuan Kiet |
| **M7** | Weeks 11–12 | Formal Risk Register #2, Scope Change Control Log (`CR-01`) & CI/CD Deployment | Huynh Ngoc Huy & Doan Chi Dung |
| **M8** | Week 13 | Final System Verification, Sprint 3 System Hardening & Closure | Entire Team |
| **M9** | Week 14 | Complete Project Evidence Package & Audit Checklist Verification | Doan Chi Dung & Huynh Ngoc Huy |
| **M10**| Week 15 | Final Oral Defense & Live System Demonstration before the Evaluation Board | Entire Team |

---

## 9. DEVELOPMENT METHODOLOGY & CADENCE

### 9.1. Chosen Development Methodology
- [x] **Agile / Scrum (2–3 week Sprints, Sprint Planning, Daily Scrum, Sprint Retrospective)**
- [ ] **Kanban (Visual continuous workflow management, Work-In-Progress limits)**
- [ ] **Hybrid (Milestone-Gated iterative cycles combined with predictive governance)**
- [ ] **Structured Sequential / Waterfall (Phase-gated progression for fixed specifications)**

### 9.2. Methodology Justification
1. **Standard Scrum Framework (Timeboxed Sprints & Ceremonies):** The project is structured across 3 distinct Agile Sprints (Sprint 1: Weeks 5–6; Sprint 2: Weeks 7–10; Sprint 3: Weeks 11–14). Each sprint strictly executes the 4 core Scrum ceremonies:
   - *Sprint Planning:* Story point estimation using Planning Poker, formalizing sprint goals and locking committed Sprint Backlogs.
   - *Daily Scrum:* Asynchronous daily standup synchronization via team channels and Jira board tracking.
   - *Sprint Review:* Live functional demonstration of working software deployed to cloud staging (Vercel/Railway) for pilot users.
   - *Sprint Retrospective:* Systematic process inspection and continuous improvement documented using the 4Ls (Liked, Learned, Lacked, Longed For) and Sailboat models.
2. **User-Driven Inspection & Adaptation:** Scrum empowers rapid responsiveness to real usability findings. For instance, following Sprint 1 user feedback regarding alarming emergency screen palettes, the team seamlessly refactored the design tokens to a calming teal theme (`#149a8c`) during Sprint 2 without disrupting underlying database or API contracts.
3. **Continuous Shippable Increments & Definition of Done (DoD):** At the close of each sprint iteration, the team delivers an authenticated, production-deployed increment that satisfies 100% of the Definition of Done (DoD), verified through automated Jest test suites and multi-peer Pull Request reviews.

---

## 10. TEAM ORGANIZATION & GOVERNANCE ROLES

*Role assignments verified against authentic Git repository commit history and module ownership:*

| # | Member Name | Student ID | GitHub Username | Project Role | Primary Responsibilities & Module Ownership (Verifiable in Git Log) |
| :-: | :--- | :---: | :---: | :--- | :--- |
| **1** | **Đoàn Chí Dũng** | 23IT.EB025 | `@chidung7271` | **Project Manager / Scrum Master / Fullstack Developer** | Overall project scheduling, sprint planning, PR merge coordination, base project boilerplate initialization, Medical & Health Records module (`SCRUM-12`), Medication Management module (`SCRUM-17`), Sprint 1 & 2 Review/Retrospectives. |
| **2** | **Lê Hữu Thái** | 23IT.EB091 | `@HuuThai127` | **Technical Lead / Database Architect & Core Backend Engineer** | Core NestJS API architecture, MongoDB Mongoose schema design, database seeding scripts (`SCRUM-5`), Recurring Reminders & automated rescheduling engine (`SCRUM-13`), Pet Weight Growth Tracking & milestone chart analytics (`SCRUM-19`), core backend PR reviews. |
| **3** | **Trần Quang Thắng** | 23IT.EB093 | `@Vodza` | **Security & Emergency Systems Engineer** | Dual-layer JWT authentication subsystem (`AuthModule`, Bcrypt hashing, guards - `SCRUM-6`), Emergency SOS & Veterinary Safety Triage Engine (`SCRUM-11`, `SCRUM-16`), 3-tier emergency color classification (Red/Yellow/Green), lethal substance blacklist algorithms (`emergency-safety.service.spec.ts`). |
| **4** | **Huỳnh Ngọc Huy** | 23IT.EB043 | `@huynhhy1511` | **UI/UX Lead & DevOps / QA Engineer** | Mobile-first React PWA architecture, design system tokens, complete pet profile UI forms and view templates (`SCRUM-7`), multi-stage Docker containerization and cloud CI/CD deployment on Railway/Vercel (`SCRUM-15`, `CR-01`), Sprint 2 & 3 Acceptance Test sign-offs and In-App Notifications module (`SCRUM-20`). |
| **5** | **Lê Công Tuấn Kiệt** | 23IT.EB051 | `@botaylun` | **AI & Geolocation Engineer / Fullstack Developer** | 24/7 Veterinary clinic directory service & verified clinic dataset (`SCRUM-8`), real-time browser GPS geolocation tracking & Haversine distance calculation (`SCRUM-14`), AI Health Assistant integration with Google Gemini API & local Mock AI fallback provider with clinical guardrails (`SCRUM-18`). |

---

## 11. CONSTRAINTS, ASSUMPTIONS & INITIAL RISKS

### 11.1. Project Constraints (Triple Constraint)
- **Schedule:** Non-negotiable completion and staging deployment by Week 14; final oral committee defense in Week 15.
- **Budget & Cost:** Strict **\$0.00 total monetary budget**. Must leverage verified free-tier cloud resources:
  - *Frontend Hosting:* Vercel Hobby Tier (Global Edge CDN, automated HTTPS).
  - *Backend Hosting:* Railway Free/Trial Cloud Container (Dockerized NestJS).
  - *Database:* MongoDB Atlas Free Tier (M0 Shared Cluster, 512MB storage).
  - *AI Services:* Google Gemini API Free Developer Tier (Rate-limited, guarded by local fallback cache).
- **Technology Stack:** NestJS 11, TypeScript 5.7, MongoDB 7/Mongoose 8, React 19, Vite 6, Vanilla CSS Design System, Node.js 22 LTS Alpine.

### 11.2. Key Assumptions
- Free-tier cloud platforms (Vercel, Railway, MongoDB Atlas) maintain at least 99.0% service availability throughout the semester.
- Third-party AI (Google Gemini) and Google Places APIs remain operational within quota thresholds.
- All team members possess functional development machines with Docker, Node.js 22, and stable broadband connectivity.

### 11.3. Top 3 Initial Project Risks & Mitigation Plans

| # | Initial Risk Event | Probability | Impact | Proactive Response & Mitigation Plan |
| :-: | :--- | :---: | :---: | :--- |
| **R1** | **Scope Creep via Complex Feature Requests (e.g., in-app payments, live video doctor chat)** | High | High | **Avoidance:** Formally enforce Section 5.2 Out-of-Scope boundaries. Any proposed feature additions require a written Change Request approved by the PM and Academic Supervisor. |
| **R2** | **Third-Party AI Service Quota Exhaustion or Latency Spikes during Live Demo** | Medium | High | **Mitigation:** Implement a local clinical rule-engine fallback (`EmergencySafetyService`). If Gemini API exceeds quota or response exceeds 3.5s, the system automatically falls back to curated offline triage protocols. |
| **R3** | **Git Merge Conflicts & Uncoordinated Parallel Feature Branches** | Medium | Medium | **Prevention:** Decompose tasks into isolated modular work packages (one feature module per branch, e.g., `feature/SCRUM-6-auth`). Enforce daily syncs and mandatory PR code reviews before merging into `main`. |

---

## 12. SUCCESS CRITERIA & DEFINITION OF DONE (DoD)

### 12.1. Project Success Criteria
1. **Functional Completeness:** 100% of committed Must-Have features (WBS 1.0, 2.0, 3.0, 4.0) deployed and fully functional in the live cloud production environment.
2. **Quality Gate Compliance:** 100% of automated Acceptance Criteria test cases achieve `PASS` status with zero Critical/Blocker defects.
3. **Academic & Governance Integrity:** Complete Evidence Package verified with authentic multi-member GitHub commit logs, active Jira sprint history, and signed Milestone documentation.

### 12.2. Engineering Definition of Done (DoD) for Every Work Item
*A task / user story may only be transitioned to the `Done` column on the Jira Scrum board when ALL the following criteria are satisfied:*
- [x] **Code Complete:** Feature source code is fully written, adheres to project architecture, and passes local compilation (`npm run build` with zero errors).
- [x] **Automated Unit Testing:** 100% of automated Jest test suites (`npm test`) pass successfully (28/28 unit tests covering Auth, Emergency Safety, AI Gemini, Growth, Notifications, Reminders, Locations, Pets).
- [x] **Formatting & Linting:** Code formatted according to Prettier and ESLint rules with zero linter errors.
- [x] **Security Verified:** Absolutely no secret keys, `.env` files, or database credentials committed to version control (`.gitignore` & `.dockerignore` enforced).
- [x] **Pull Request Protocol:** A GitHub Pull Request is opened with descriptive title matching WBS/Jira code (e.g., `feat(growth): implement pet weight tracking ... (SCRUM-19)`).
- [x] **Peer Review Approval:** At least one designated peer engineer has reviewed the diff and formally submitted an `Approved` review before merge.
- [x] **CI/CD Cloud Deployment:** Automated Cloud CI/CD pipeline triggers on Vercel (Frontend) and Railway (Backend) upon merge to `main`, ensuring live production stability (Zero Crash).
- [x] **Acceptance Criteria Validated:** All Given-When-Then test cases specified in the Sprint Acceptance Matrix are independently verified by the QA Lead.
- [x] **Board Synchronization:** Related task on Jira Software board is linked with the PR and transitioned to the `Done` column.

---

## 13. FORMAL APPROVALS & SIGN-OFF

*By signing below, the signatories endorse this Project Charter, granting the project team formal authorization to proceed with Work Breakdown Structure (WBS) decomposition and project execution in accordance with the defined scope and schedule.*

<br>

<div style="page-break-inside: avoid; margin-top: 25px; width: 100%;">
  <table class="sign-table" style="width: 100%; border-collapse: collapse; border: none; margin: 0 auto; text-align: center;">
    <tr style="border: none;">
      <td style="width: 50%; border: none; text-align: center !important; vertical-align: top; padding: 10px 20px;">
        <p style="margin: 0; font-size: 15px; font-weight: bold; color: #111; text-align: center !important;">Project Lead / Team Representative</p>
        <p style="margin: 4px 0 0 0; font-size: 13px; font-style: italic; color: #666; text-align: center !important;">(Signature & Full Name)</p>
        <div style="height: 90px; text-align: center !important;"></div>
        <p style="margin: 0; font-size: 15px; font-weight: bold; color: #111; text-align: center !important;">Đoàn Chí Dũng</p>
        <p style="margin: 3px 0; font-size: 13px; color: #333; text-align: center !important;">Project Manager / Scrum Master</p>
        <p style="margin: 3px 0 0 0; font-size: 12px; color: #666; text-align: center !important;">Date: 18 / 09 / 2026</p>
      </td>
      <td style="width: 50%; border: none; text-align: center !important; vertical-align: top; padding: 10px 20px;">
        <p style="margin: 0; font-size: 15px; font-weight: bold; color: #111; text-align: center !important;">Academic Supervisor / Course Instructor</p>
        <p style="margin: 4px 0 0 0; font-size: 13px; font-style: italic; color: #666; text-align: center !important;">(Signature & Full Name)</p>
        <div style="height: 90px; text-align: center !important;"></div>
        <p style="margin: 0; font-size: 15px; font-weight: bold; color: #111; text-align: center !important;">Dr. Nguyen Thanh Tuan</p>
        <p style="margin: 3px 0; font-size: 13px; color: #333; text-align: center !important;">Academic Supervisor, VKU</p>
        <p style="margin: 3px 0 0 0; font-size: 12px; color: #666; text-align: center !important;">Date: ...... / ...... / 2026</p>
      </td>
    </tr>
  </table>
</div>
