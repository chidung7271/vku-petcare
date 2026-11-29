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
    font-size: 13.5px !important;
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
  }
  
  /* Heading and Divider spacing */
  h1, h2, h3, h4 {
    color: #1f2328 !important;
    font-weight: 600 !important;
  }
  hr {
    border: none !important;
    border-top: 1px solid #d0d7de !important;
    margin: 24px 0 !important;
  }
</style>

# SCOPE BASELINE & WORK BREAKDOWN STRUCTURE (WBS) REPORT

**Course:** Software Project Management  
**Academic Supervisor / Instructor:** Dr. Nguyen Thanh Tuan  
**Project Name:** PetCare Assistant — Intelligent Pet Healthcare & Emergency Triage PWA  
**Project Key / Acronym:** `VKU-PETCARE` (Jira Project Key: `SCRUM` / Repository: `vku-petcare`)  
**Target Milestone:** Milestone M2 – Scope Baseline & WBS Decomposition Report  
**Document Version:** Version 1.0 (Formal Baseline Approved)  
**Creation Date:** 18/10/2026  

---

## 1. DELIVERABLE-ORIENTED WORK BREAKDOWN STRUCTURE (WBS TREE)

> **PMBOK Methodological Compliance Note:**  
> This Work Breakdown Structure (WBS) is strictly decomposed according to the **Deliverable-Oriented decomposition principle** endorsed by the Project Management Institute (PMI) and PMBOK 7th Edition. All parent nodes and terminal work packages are designated using concrete nouns or noun phrases representing verifiable physical or digital product deliverables. Action verbs (e.g., *"Design"*, *"Code"*, *"Test"*) and Waterfall sequential phases are strictly avoided. Every work package at Level 3 satisfies the **1-to-2-week work package heuristic** for an engineering sub-team.

### 1.1 Vector Graphical Diagram (Visual Hierarchy)

![PetCare Assistant WBS Decomposition Tree](WBS_Tree_PetCare.svg)

*(The vector diagram above illustrates the multi-tier hierarchy, deliverable groupings, and priority color classifications when viewed in a web browser or Markdown viewer).*

---

### 1.2 Text Hierarchy Tree (100% Rule Decomposition)

```text
1.0 PETCARE ASSISTANT SOFTWARE SYSTEM (VKU-PETCARE)
├── 1.0 Pet Profile & Digital Health Records Subsystem [MUST-HAVE / MVP]
│   ├── 1.1 Pet Identification & Core Profile
│   │   ├── 1.1.1 Pet Profile Management UI & Modal Registration Forms
│   │   └── 1.1.2 Pet Profile CRUD API Service & Photo Storage Engine
│   ├── 1.2 Digital Medical Records (Electronic Health Passport)
│   │   ├── 1.2.1 Vaccination Passport & Immunization History Tracker
│   │   ├── 1.2.2 Medical Prescriptions & Consultation Clinical Logs
│   │   └── 1.2.3 Printable Digital Medical Summary Report (PDF Export)
│   └── 1.3 Growth & Milestone Tracking Subsystem [SHOULD-HAVE]
│       ├── 1.3.1 Interactive Weight History Analytics & Growth Trend Chart
│       └── 1.3.2 Pet Growth Milestone Photo Timeline Album
├── 2.0 SOS Emergency Triage & 24/7 Clinic Directory Subsystem [MUST-HAVE / MVP]
│   ├── 2.1 Emergency Clinical Triage Engine
│   │   ├── 2.1.1 Multi-Tier Symptom Questionnaire & Color Classifier (Red/Yellow/Green)
│   │   └── 2.1.2 Deterministic Veterinary Safety Guardrail Engine
│   └── 2.2 24/7 Veterinary Hospital & Clinic Directory
│       ├── 2.2.1 Authenticated Da Nang Veterinary Clinic Dataset & Emergency Hotlines
│       └── 2.2.2 Geolocation Nearest Clinic Locator & GPS Haversine Routing Engine
├── 3.0 Healthcare Reminders & Automated Recurrence Engine [MUST-HAVE / MVP]
│   ├── 3.1 Preventative Care Scheduling Module
│   │   ├── 3.1.1 Recurring Vaccination & Deworming Appointment Scheduler
│   │   └── 3.1.2 Automated Next-Cycle Recurrence Calculator Engine
│   └── 3.2 Automated In-App & Push Notification Center
│       └── 3.2.1 In-App Notification Center, Status Badges & Web Push Engine
├── 4.0 Authentication, RBAC & Core Data Platform [MUST-HAVE / MVP]
│   ├── 4.1 Database Infrastructure & API Gateway Foundation
│   │   ├── 4.1.1 MongoDB Mongoose Schemas & Database Seed Script
│   │   └── 4.1.2 Dual-Layer JWT Security Module (Access/Refresh Tokens & Bcrypt)
│   └── 4.2 Mobile-First Responsive PWA Shell
│       ├── 4.2.1 Curated Teal Design System Tokens & Responsive Theme
│       └── 4.2.2 Automated Integration Test Matrix & Acceptance Verification Suites
├── 5.0 Community Lost-Pet Emergency Broadcast Subsystem [SHOULD-HAVE]
│   ├── 5.1 Community Missing/Found Pet Bulletin Board
│   └── 5.2 Automated Emergency Missing-Pet Poster Generator with Dynamic QR Code
├── 6.0 Intelligent AI Health Assistant & Knowledge Base [SHOULD-HAVE]
│   ├── 6.1 Google Gemini AI Veterinary Health Consultation Chatbot Gateway
│   └── 6.2 Curated Clinical First-Aid Manual & Video Knowledge Library
├── 7.0 Pet Community Social Network & Media Feed [COULD-HAVE]
│   ├── 7.1 Community Photo & Moment Sharing Feed
│   └── 7.2 Social Engagements (Likes, Comments, Bookmarks & Content Moderation)
└── 8.0 Deployment Infrastructure & Handover Deliverables [MUST-HAVE / MVP]
    ├── 8.1 Multi-Stage Docker Container & Cloud CI/CD Pipelines (Railway / Vercel)
    └── 8.2 Technical Architecture Specifications, User Manuals & Audit Evidence Package
```

---

## 2. MOSCOW SCOPE PRIORITIZATION (60% MVP BASELINE LOCK)

The MoSCoW prioritization framework establishes strict boundaries around the project scope, guaranteeing that the **Minimum Viable Product (MVP) accounts for exactly ~60% of total Story Points**. This mechanism protects the engineering team against Scope Creep and ensures timely delivery of an authenticated, production-grade release.

| Category | Proportion | WBS Work Package Codes | Scope Commitment & Delivery Rationale |
| :--- | :---: | :--- | :--- |
| **MUST-HAVE**<br>*(Mandatory 60% MVP Lock)* | **~60%** | • **1.1.1 & 1.1.2:** Pet profile UI forms and CRUD persistence API.<br>• **1.2.1 & 1.2.2:** Digital vaccination passport and prescription management.<br>• **2.1.1 & 2.1.2:** 3-tier triage engine and deterministic veterinary safety guardrail.<br>• **2.2.1 & 2.2.2:** 24/7 clinic directory and GPS Haversine nearest clinic locator.<br>• **3.1.1 & 3.1.2:** Preventative care scheduler and recurrence date calculator.<br>• **4.1.1 & 4.1.2:** MongoDB database schemas, seed scripts, and dual-layer JWT auth.<br>• **4.2.1:** Mobile-first responsive PWA shell with curated Teal design system.<br>• **8.1:** Containerized production cloud deployment on Railway and Vercel. | **Prerequisite for Final Acceptance:** If any work package in this category is missing, the system fails its core mission as a pet healthcare management platform and will not be accepted by evaluation committees. |
| **SHOULD-HAVE**<br>*(High Value Additions)* | **~20%** | • **1.3.1:** Interactive weight growth history analytics and trend line chart.<br>• **5.1 & 5.2:** Lost-pet broadcast bulletin and printable dynamic QR posters.<br>• **6.1:** AI health assistant chatbot (Google Gemini API with clinical fallback).<br>• **1.2.3:** Printable digital medical record passport export (PDF summary). | Activated for implementation immediately after all Must-Have packages pass formal Acceptance Criteria during Sprint 1 and Sprint 2. |
| **COULD-HAVE**<br>*(Desirable Enhancements)* | **~15%** | • **1.3.2:** Milestone growth photo timeline album.<br>• **6.2:** Multimedia clinical first-aid video guide library.<br>• **7.1 & 7.2:** Pet owner community social feed (Posts, likes, comments, bookmarks). | Developed only when surplus buffer time remains during the final sprint iterations. |
| **WON'T-HAVE**<br>*(Explicitly Out of Scope)* | **~5%** | • E-commerce pet shop, accessories catalog, and commercial checkout cart.<br>• Real domestic banking and payment gateway integrations (VNPAY / MoMo / Stripe).<br>• Real-time WebRTC 1-on-1 video consultations with licensed veterinarians. | Formally excluded from this academic term to prevent legal licensing liability and eliminate schedule overruns. |

---

## 3. WBS DICTIONARY WITH EXPLICIT ACCEPTANCE CRITERIA

The following WBS Dictionary specifies detailed deliverable definitions, technical scopes, and quantitative **Given-When-Then Acceptance Criteria** for the primary work packages, enabling unambiguous verification by QA engineers and academic evaluators.

---

### Work Package 1: [WBS 1.1.1] Pet Profile Management UI & Modal Registration Forms
- **Parent Deliverable:** `1.0 Pet Profile & Digital Health Records Subsystem`
- **MoSCoW Classification:** Must-Have (MVP)
- **Technical Description:** Develop the pet overview dashboard and modal registration forms to capture complete pet identity data (Name, Species: Dog/Cat, Breed, Date of Birth/Age, Gender, Neutered Status, Weight, and Avatar upload).
- **Deliverable Output:** React component `PetsView.tsx`, registration modal, and client-side integration with `POST /api/v1/pets`.
- **Explicit Acceptance Criteria:**
  1. **AC-1.1.1.1 (Client-Side Validation):** When a user leaves mandatory fields (*Pet Name* or *Species*) blank, the form must intercept submission, prevent network transmission, and render visible validation error alerts adjacent to the invalid inputs.
  2. **AC-1.1.1.2 (Successful Persistence & Instant UI Update):**
     - *Given:* An authenticated user completes all required fields: Name `"Milo"`, Species `"Dog"`, Breed `"Golden Retriever"`, and a valid birthdate.
     - *When:* The user clicks the *"Save Profile"* button.
     - *Then:* The client transmits an API request receiving HTTP status `201 Created`, closes the modal, displays a success toast notification, and renders Milo's profile card immediately on the dashboard without requiring a page refresh.
  3. **AC-1.1.1.3 (Default Species Avatar Fallback):** If the user does not upload a custom profile image, the application automatically assigns a species-specific avatar icon (Dog or Cat).

---

### Work Package 2: [WBS 1.2.1] Vaccination Passport & Immunization History Tracker
- **Parent Deliverable:** `1.0 Pet Profile & Digital Health Records Subsystem`
- **MoSCoW Classification:** Must-Have (MVP)
- **Technical Description:** Manage historical and upcoming immunization records (Vaccine name, administered date, booster due date, batch number, and administering veterinary facility).
- **Deliverable Output:** Backend `VaccinationsModule` REST API and vaccination timeline viewer within `HealthView.tsx`.
- **Explicit Acceptance Criteria:**
  1. **AC-1.2.1.1 (3-Tier Immunization Status Classification):**
     - Booster due date $> 30$ days from current date: Renders green status badge **"Up to Date"**.
     - Booster due date within 7 to 30 days: Renders amber warning badge **"Booster Due Soon"**.
     - Booster due date in the past: Renders red alert badge **"Overdue"**.
  2. **AC-1.2.1.2 (Pet Isolation & Data Integrity):** When toggling between different registered pets, the immunization list must filter strictly by the selected `petId`, with zero cross-contamination of health records across pets.

---

### Work Package 3: [WBS 2.1.2] Deterministic Veterinary Safety Guardrail Engine
- **Parent Deliverable:** `2.0 SOS Emergency Triage & 24/7 Clinic Directory Subsystem`
- **MoSCoW Classification:** Must-Have (MVP)
- **Technical Description:** Engineer a deterministic safety interception service that proactively scans emergency queries and symptom descriptions to intercept dangerous, fatal home remedies (e.g., salt-water induced emesis, human Paracetamol/Panadol dosage, raw egg administration for poisoning).
- **Deliverable Output:** `EmergencySafetyService` implemented within NestJS backend and integrated into emergency chat flows.
- **Explicit Acceptance Criteria:**
  1. **AC-2.1.2.1 (Interception of Paracetamol / Panadol Queries):**
     - *Given:* A user inputs fever symptoms and inquires about Paracetamol or Panadol dosage for a cat or dog.
     - *When:* The system processes the query string through the safety rule-engine.
     - *Then:* The engine immediately returns a Critical Level RED alert: *"ABSOLUTELY DO NOT ADMINISTER PARACETAMOL — Causes lethal acute hepatic necrosis within hours"*, suppresses generic AI suggestions, and surfaces one-touch emergency hotline dialing.
  2. **AC-2.1.2.2 (Interception of Salt-Water Induced Emesis):** When queries contain keywords suggesting salt water to induce vomiting, the system strictly prohibits the action due to high risk of fatal cerebral hypernatremia.

---

### Work Package 4: [WBS 2.2.2] Geolocation Nearest Clinic Locator & GPS Haversine Routing Engine
- **Parent Deliverable:** `2.0 SOS Emergency Triage & 24/7 Clinic Directory Subsystem`
- **MoSCoW Classification:** Must-Have (MVP)
- **Technical Description:** Integrate browser Geolocation API with Haversine distance algorithms to locate, filter, and sort 24/7 emergency veterinary clinics relative to the user's real-time coordinates.
- **Deliverable Output:** Backend endpoint `GET /api/v1/locations/nearby` and interactive directory view `LocationsView.tsx`.
- **Explicit Acceptance Criteria:**
  1. **AC-2.2.2.1 (GPS Coordinate Resolution & Sorting):**
     - *Given:* The user grants browser location permissions (e.g., Da Nang coordinates: `16.0667`, `108.2238`).
     - *When:* The user accesses the *"Clinics"* view or triggers the *"24/7 Emergency SOS"* button.
     - *Then:* The API returns verified veterinary clinics within a 15km radius, sorted strictly in ascending order of physical distance, with response latency $< 500$ms.
  2. **AC-2.2.2.2 (One-Touch Emergency Hotline Dialing):** Every clinic card renders a direct telephone link `tel:xxx` allowing mobile users to dial emergency hotlines instantly with a single tap.

---

### Work Package 5: [WBS 3.1.2] Automated Next-Cycle Recurrence Calculator Engine
- **Parent Deliverable:** `3.0 Healthcare Reminders & Automated Recurrence Engine`
- **MoSCoW Classification:** Must-Have (MVP)
- **Technical Description:** Implement automated date recalculation algorithms that project future due dates whenever a user marks a recurring preventative care task as completed (e.g., quarterly deworming, monthly flea/tick spot-on).
- **Deliverable Output:** Endpoint `POST /api/v1/reminders/:id/complete` and component `RemindersView.tsx`.
- **Explicit Acceptance Criteria:**
  1. **AC-3.1.2.1 (Automated Recurrence Rescheduling):**
     - *Given:* A recurring reminder *"Deworming"* configured with cycle `EVERY_3_MONTHS` due on `15/10/2026`.
     - *When:* The user clicks the *"Mark as Completed"* button.
     - *Then:* The current appointment status is marked as finished, and the recurrence engine automatically calculates and schedules the next due date as `15/01/2027` without requiring manual user re-entry.
  2. **AC-3.1.2.2 (Overdue Visual Indicator):** Any active reminder pending $> 24$ hours past its target due date automatically transitions to an overdue state with red outline indicators.

---

### Work Package 6: [WBS 4.1.2] Dual-Layer JWT Security Module (Access/Refresh Tokens)
- **Parent Deliverable:** `4.0 Authentication, RBAC & Core Data Platform`
- **MoSCoW Classification:** Must-Have (MVP)
- **Technical Description:** Engineer secure registration, authentication, and session persistence implementing Bcrypt password hashing (10 salt rounds), short-lived Access Tokens (1-day validity), and cryptographically secure Refresh Tokens (7-day validity).
- **Deliverable Output:** NestJS `AuthModule`, `AuthModal.tsx`, and automatic token refresh interceptor in `apiClient.ts`.
- **Explicit Acceptance Criteria:**
  1. **AC-4.1.2.1 (Valid Credential Authentication):** Submitting valid email and password credentials returns HTTP status `200 OK`, securely delivers JWT bearer tokens, and persists user identity state in secure local storage.
  2. **AC-4.1.2.2 (Unauthorized Route Interception):** Requests dispatched to protected API endpoints (e.g., `/api/v1/pets`, `/api/v1/medications`) without valid bearer authorization must receive HTTP status `401 Unauthorized`.
  3. **AC-4.1.2.3 (Silent Token Refresh):** When an Access Token expires during an active user session, the client Axios interceptor must transparently call `/auth/refresh` using the Refresh Token to obtain a new Access Token and retry the initial request with zero user disruption.

---

## 4. REQUIREMENTS TRACEABILITY MATRIX (WBS TO JIRA BACKLOG MAPPING)

This matrix establishes 100% bidirectional traceability between each **WBS Work Package** and its corresponding **Jira User Story / Task** on the team's Jira Software board (`SCRUM`):

| Jira Issue Key | WBS Code | Jira Task Summary | Issue Type | Story Points | Sprint Cycle | Primary Owner | Acceptance Criteria Summary |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **SCRUM-5** | **WBS 4.1.1** | [WBS 4.1.1] Database Schema Design & API Server Initialization | Task | **5** | Sprint 1 | Le Huu Thai (`@HuuThai127`) | Complete Mongoose schemas for User, Pet, and Clinic; database seed execution 100% pass |
| **SCRUM-6** | **WBS 4.1.2** | [WBS 4.1.2] Authentication Subsystem Implementation (Login / Register / JWT) | Task | **3** | Sprint 1 | Tran Quang Thang (`@Vodza`) | Dual-layer JWT token issuance, Bcrypt password hashing, route protection guards |
| **SCRUM-7** | **WBS 1.1.1** | [WBS 1.1.1] Pet Profile UI Forms and Modal Registration | Task | **5** | Sprint 1 | Huynh Ngoc Huy (`@huynhhy1511`) | Responsive pet form with validation, pet card list rendering, successful API persistence |
| **SCRUM-8** | **WBS 2.2.1** | [WBS 2.2.1] 24/7 Da Nang Veterinary Clinic Directory & Emergency Hotlines | Task | **3** | Sprint 1 | Le Cong Tuan Kiet (`@botaylun`) | Verified directory of 12+ clinics with active telephone hotlines, addresses, and coordinates |
| **SCRUM-9** | **WBS 4.2.1** | [WBS 4.2.1] Sprint 1 Acceptance Criteria Test Script & Verification Report | Task | **3** | Sprint 1 | Doan Chi Dung (`@chidung7271`) | Formal acceptance test matrix validating AC-1.1.1, AC-4.1.2, and AC-2.2.1 (13/13 PASS) |
| **SCRUM-11**| **WBS 2.1.2** | [WBS 2.1.2] Emergency SOS Triage & Veterinary Safety Guardrail Engine | Task | **5** | Sprint 2 | Tran Quang Thang (`@Vodza`) | 3-tier color triage classification, zero false negatives on toxic substance blacklist |
| **SCRUM-12**| **WBS 1.2.1** | [WBS 1.2.1] Digital Vaccination Passport & Immunization Record Management | Task | **5** | Sprint 2 | Doan Chi Dung (`@chidung7271`) | Multi-tier immunization status badges (overdue, due soon, up-to-date), pet isolation filter |
| **SCRUM-13**| **WBS 3.1.2** | [WBS 3.1.2] Automated Preventative Care Recurrence Rescheduling Engine | Task | **3** | Sprint 2 | Le Huu Thai (`@HuuThai127`) | Automated recurrence projection algorithm upon task completion (+1 month, +3 months) |
| **SCRUM-14**| **WBS 2.2.2** | [WBS 2.2.2] Geolocation & Google Places Nearest Clinic Locator (Haversine) | Task | **5** | Sprint 2 | Le Cong Tuan Kiet (`@botaylun`) | Browser GPS coordinate resolution, Haversine km distance calculation, 1-touch hotline dialing |
| **SCRUM-15**| **WBS 8.1**   | [WBS 8.1] Cloud CI/CD Automation & Production Deployment (Railway / Vercel) | Task | **3** | Sprint 2 | Huynh Ngoc Huy (`@huynhhy1511`) | Multi-stage Dockerfile optimization, automated staging deployments on Vercel and Railway |
| **SCRUM-16**| **WBS 2.1.1** | [WBS 2.1.1] Multi-Tier Emergency Symptom Questionnaire & Triage Reader | Task | **5** | Sprint 3 | Tran Quang Thang (`@Vodza`) | Immediate action checklist rendering, emergency reader modal with clinical precautions |
| **SCRUM-17**| **WBS 1.2.2** | [WBS 1.2.2] Medication Prescriptions & Clinical Treatment History Tracking | Task | **3** | Sprint 3 | Doan Chi Dung (`@chidung7271`) | Prescription dosage logging, active vs completed treatment classification by petId |
| **SCRUM-18**| **WBS 6.1**   | [WBS 6.1] Intelligent AI Veterinary Health Consultation Chatbot (Gemini API) | Task | **5** | Sprint 3 | Le Cong Tuan Kiet (`@botaylun`) | Conversational veterinary triage with Gemini API, local Mock AI provider fallback |
| **SCRUM-19**| **WBS 1.3.1** | [WBS 1.3.1] Interactive Weight Growth Analytics & Visual Trend Chart | Task | **3** | Sprint 3 | Le Huu Thai (`@HuuThai127`) | Interactive weight line chart analytics, milestone event logging and trend visualization |
| **SCRUM-20**| **WBS 3.2.1** | [WBS 3.2.1] In-App Notification Center, Web Push & Sprint 3 Audit Sign-Off | Task | **3** | Sprint 3 | Huynh Ngoc Huy (`@huynhhy1511`) | In-app notification center with auto-read marking, official Sprint 3 Acceptance Sign-off |
| **SCRUM-21**| **WBS 5.1.1** | [WBS 5.1.1] Pet Owner Community Feed & Social Knowledge Sharing | Task | **5** | Sprint 4 | Doan Chi Dung (`@chidung7271`) | Post creation, tag classification, interactive real-time like/comment engagement |
| **SCRUM-22**| **WBS 5.2.1** | [WBS 5.2.1] Lost Pet Emergency Broadcast & Missing Animal Registry | Task | **5** | Sprint 4 | Tran Quang Thang (`@Vodza`) | Emergency lost pet alert creation, location/photo metadata, 1-touch caller hotline |
| **SCRUM-23**| **WBS 7.1.1** | [WBS 7.1.1] Growth Milestone Media Storage & Base64 Payload Optimization | Task | **3** | Sprint 4 | Le Huu Thai (`@HuuThai127`) | 50MB body-parser support, ID normalization, chronological milestone gallery rendering |
| **SCRUM-24**| **WBS 6.2.1** | [WBS 6.2.1] Interactive Video Tutorials & Pet Care Knowledge Hub | Task | **3** | Sprint 4 | Le Cong Tuan Kiet (`@botaylun`) | Categorized video tutorials, responsive streaming player, pet care articles repository |
| **SCRUM-25**| **WBS 4.3.1** | [WBS 4.3.1] Sprint 4 Acceptance Test Matrix & End-to-End Regression Audit | Task | **3** | Sprint 4 | Huynh Ngoc Huy (`@huynhhy1511`) | 10/10 Acceptance Test Cases passed, 28/28 unit tests green, final project closure sign-off |
