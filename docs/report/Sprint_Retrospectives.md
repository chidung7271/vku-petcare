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
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  
  /* Headings & Dividers */
  h1, h2, h3, h4 {
    color: #1f2328 !important;
    font-weight: 600 !important;
  }
  hr {
    border: none !important;
    border-top: 1px solid #d0d7de !important;
    margin: 24px 0 !important;
  }

  /* Retrospective Box Styling */
  .retro-box {
    border: 1px solid #d0d7de;
    border-radius: 8px;
    padding: 14px 18px;
    margin-bottom: 16px;
    background-color: #ffffff;
    page-break-inside: avoid;
  }
  .retro-box h4 {
    margin-top: 0;
    margin-bottom: 8px;
    font-size: 15px;
  }
  .retro-liked { border-left: 5px solid #2da44e; background-color: #f6fcf8; }
  .retro-learned { border-left: 5px solid #0969da; background-color: #f6faff; }
  .retro-lacked { border-left: 5px solid #cf222e; background-color: #fff8f8; }
  .retro-longed { border-left: 5px solid #8250df; background-color: #faf8ff; }
</style>

# SPRINT RETROSPECTIVES & FINAL RETROSPECTIVE REPORT
## (4Ls RETROSPECTIVE FRAMEWORK)

**Course:** Software Project Management  
**Academic Supervisor / Instructor:** Dr. Nguyen Thanh Tuan  
**Project Name:** PetCare Assistant — Intelligent Pet Healthcare & Emergency Triage PWA  
**Project Key / Acronym:** `VKU-PETCARE` (Jira Project Key: `SCRUM` / Repository: `vku-petcare`)  
**Project Team:** Team 08 – PetCare Engineering  
**Submission Requirement:** Course Evidence Package Item `05_Sprint_Retrospectives.pdf`  
**Methodological Compliance:** Agile Scrum Framework & 4Ls Retrospective Model  
**Document Version:** Version 1.0 (Formal Audit Baseline)  

---

## EXECUTIVE SUMMARY & GOVERNANCE CONTEXT

In accordance with Agile Scrum methodology and the evaluation rubric of the Software Project Management course, this document compiles the formal minutes and empirical findings from all sprint retrospective meetings conducted across the project lifecycle:
1. **Sprint 1 Retrospective (Milestone M4 / Week 7):** Early-stage collaboration audit, tool synchronization, and interface contract alignment.
2. **Sprint 2 Retrospective (Milestone M7 / Week 11):** Mid-stage velocity review, scope expansion processing (`CR-01`), and administrative overrun resolution.
3. **Sprint 3 Retrospective (Milestone M8 / Week 12):** Late-stage technical review covering AI integration, unit test matrix, and CI/CD stability.
4. **Final Whole-Project Retrospective (Milestone M8 / Week 13 - Project Closure):** Comprehensive project-wide synthesis utilizing the industry-standard **4Ls Framework** (*Liked, Learned, Lacked, Longed For*), providing transparent lessons learned for academic defense.

---

## 1. SPRINT 1 RETROSPECTIVE REPORT (MILESTONE M4)
*Session Date: October 19, 2026 | Facilitator: Doan Chi Dung (Scrum Master) | Velocity Delivered: 19 / 19 SP (100%)*

### 1.1. Sprint 1 Context & Increment Delivered
- **Sprint Goal:** Initialize core database infrastructure, dual-layer JWT authentication, responsive pet registration profile UI, and verified emergency clinic directory.
- **Completed Work Packages:**
  - `SCRUM-5` (5 SP - Le Huu Thai): MongoDB Mongoose schemas (`User`, `Pet`, `Location`) and database seed scripts (20 clinics).
  - `SCRUM-6` (3 SP - Tran Quang Thang): Dual-layer JWT authentication, Bcrypt password hashing, and route protection guards.
  - `SCRUM-7` (5 SP - Huynh Ngoc Huy): Responsive pet profile forms, client-side validation, and species avatar fallbacks.
  - `SCRUM-8` (3 SP - Le Cong Tuan Kiet): Curated directory of 12+ verified Da Nang clinics with 1-touch emergency hotline dialing.
  - `SCRUM-9` (3 SP - Doan Chi Dung): Sprint 1 Acceptance Criteria Test Report (13/13 test cases passed).

### 1.2. Retrospective Observations (Sprint 1 Retro Minutes)

#### 👍 What Went Well:
- **Full Team Commitment:** All 5 members actively claimed tickets and met their commitments ahead of the deadline.
- **Tooling Automation:** GitHub webhook synchronization with Jira Software functioned seamlessly, linking pull requests to issue keys.
- **Foundational Stability:** NestJS modular architecture proved robust, passing local compilation with zero warnings.

#### ⚠️ What Went Poorly & Challenges Encountered:
- **Frontend-Backend Integration Bottleneck:** Frontend engineers experienced delays due to unstandardized REST API Data Transfer Object (DTO) contracts. API response shapes had to be adjusted retroactively.
- **Manual Data Extraction Friction:** Extracting and validating Da Nang veterinary clinic coordinates and hotline numbers was performed manually, consuming disproportionate engineering hours.

#### 🎯 Action Items for Sprint 2:
1. **API-First Contract Definition:** Mandate Swagger/OpenAPI documentation and TypeScript interface sharing before frontend implementation commences.
2. **Algorithmic Automation:** Transition from manual directory lookups to automated client-side Geolocation and Haversine distance calculations.

---

## 2. SPRINT 2 RETROSPECTIVE REPORT (MILESTONE M7)
*Session Date: November 08, 2026 | Facilitator: Doan Chi Dung (Scrum Master) | Velocity Delivered: 21 / 21 SP (100%)*

### 2.1. Sprint 2 Context & Increment Delivered
- **Sprint Goal:** Engineer clinical veterinary safety guardrails, digital vaccination passport, automated reminder recurrence engine, GPS clinic sorting, and cloud CI/CD infrastructure.
- **Completed Work Packages:**
  - `SCRUM-11` (5 SP - Tran Quang Thang): Emergency SOS triage and veterinary safety rules (intercepting Paracetamol and salt-water emesis).
  - `SCRUM-12` (5 SP - Doan Chi Dung): Digital vaccination passport with multi-tier status badges (Up to Date, Due Soon, Overdue).
  - `SCRUM-13` (3 SP - Le Huu Thai): Automated appointment recurrence date projection engine (`+1 month`, `+3 months`).
  - `SCRUM-14` (5 SP - Le Cong Tuan Kiet): Real-time browser GPS resolution and mathematical Haversine clinic distance sorting.
  - `SCRUM-15` (3 SP - Huynh Ngoc Huy): Scope Change `CR-01` execution — multi-stage Docker packaging, Railway backend hosting, and Vercel CDN deployment.

### 2.2. Empirical Governance Analysis: Sprint Overrun & Scope Change
- **Jira Sprint 2 Closure Delay (7-Day Administrative Overrun):**
  - *Context:* Sprint 2 engineering was completed and verified on November 01, 2026. However, formal administrative closure on Jira was executed on November 08, 2026.
  - *Root Cause Analysis:* The delay was purely procedural (administrative sign-off delay between QA audit and Jira board transition) rather than a technical delivery failure.
  - *Corrective Governance:* Defined an unambiguous boundary separating the engineering Definition of Done (DoD) from administrative Jira sprint closure protocols.
- **Management of Scope Change `CR-01`:**
  - The addition of cloud hosting infrastructure (`SCRUM-15`, +3 SP) expanded Sprint 2 velocity from 18 SP to 21 SP. The change was formally approved by Academic Supervisor Dr. Nguyen Thanh Tuan, demonstrating real-world adaptive change management.

### 2.3. Retrospective Observations (Sprint 2 Retro Minutes)

#### 👍 What Went Well:
- **Zero Merge Conflicts:** Enforcing the Sequential Pipeline integration strategy eliminated all git collisions.
- **Clinical Safety Integrity:** Deterministic safety rules successfully suppressed hazardous home remedies with zero false negatives.
- **Live Production Deployment:** The PWA was successfully deployed live on Vercel ([https://petcare.chidung7271.id.vn](https://petcare.chidung7271.id.vn) / [https://petcare-frontend-ehu17pp8x-student-dung.vercel.app](https://petcare-frontend-ehu17pp8x-student-dung.vercel.app)) and Railway Cloud ([https://petcare-backend-production-a0a9db85.up.railway.app/api/v1](https://petcare-backend-production-a0a9db85.up.railway.app/api/v1)) under free-tier constraints (0.00 VND cost).

#### ⚠️ What Could Be Improved:
- **Jira Hygiene Discipline:** Administrative sprint closure must occur synchronously with technical delivery to avoid artificial Velocity distortion.
- **Informal Communication Channeling:** Minor architectural discussions occurred in informal chat groups without corresponding Jira ticket comments.

#### 🎯 Action Items for Sprint 3:
1. **Capitalize on Cloud Staging:** Leverage the live production deployment to build high-value user features (AI Health Assistant, Growth Charts, In-App Notifications).
2. **Synchronous Milestone Close:** Enforce formal sprint sign-off within 24 hours of technical completion.

---

## 3. SPRINT 3 RETROSPECTIVE REPORT (MILESTONE M8)
*Session Date: November 15, 2026 | Facilitator: Doan Chi Dung (Scrum Master) | Velocity Delivered: 19 / 19 SP (100%)*

### 3.1. Sprint 3 Context & Increment Delivered
- **Sprint Goal:** Integrate Google Gemini AI conversational veterinary assistant with deterministic safety guardrails, medication prescription history, weight growth analytics chart, and in-app push notifications.
- **Completed Work Packages:**
  - `SCRUM-16` (5 SP - Tran Quang Thang): 3-tier emergency symptom questionnaire, action checklists, and emergency triage reader modal.
  - `SCRUM-17` (3 SP - Doan Chi Dung): Medication dosage and prescription tracking isolated strictly by `petId`.
  - `SCRUM-18` (5 SP - Le Cong Tuan Kiet): Google Gemini API health chatbot with automated `MockAIProvider` clinical offline failover.
  - `SCRUM-19` (3 SP - Le Huu Thai): Interactive weight history line chart (Chart.js) and milestone photo timeline album.
  - `SCRUM-20` (3 SP - Huynh Ngoc Huy): In-app notification center, Web Push Notifications, 10/10 AC verification, and 28/28 passing Jest unit tests.

### 3.2. Retrospective Observations (Sprint 3 Retro Minutes)

#### 👍 What Went Well:
- **Punctual Sprint Closure:** Sprint 3 was formally closed on Jira exactly on schedule (November 15, 2026), restoring the team's planned Velocity (19 SP).
- **Comprehensive Test Automation:** 100% of Jest unit tests (28/28) passed cleanly across Auth, Emergency, AI, Growth, Notifications, Reminders, Locations, and Pets.
- **High-Impact AI Safety:** Gemini conversational assistant operated with a rapid sub-2.0s response latency, backed by offline WSAVA first-aid protocols.

#### ⚠️ What Could Be Improved:
- **Client-Side Media Optimization:** Pet milestone photos and weight avatar uploads should integrate client-side WebP compression to minimize cloud bandwidth consumption.
- **Network Fluctuation Buffering:** When mobile connectivity drops, real-time streaming AI responses should display visual connection-retry banners.

#### 🎯 Action Items for Project Closure & Defense:
1. **Code Freeze Enforcement:** Lock the `main` branch against new feature additions; focus exclusively on regression testing and live demo dry runs.
2. **Evidence Package Assembly:** Compile all 8 standardized deliverables into the submission Google Drive directory.

---

## 4. FINAL WHOLE-PROJECT RETROSPECTIVE (4Ls FRAMEWORK SYNTHESIS)
*Session Date: November 15, 2026 | Scope: Entire Semester (Weeks 1 to 14) | Participants: All 5 Engineering Members*

The 4Ls Retrospective model provides an objective, holistic evaluation of the team's entire engineering and governance journey across the academic semester:

<div class="retro-box retro-liked">
  <h4>1. LIKED (What the Team Appreciated & Found Valuable)</h4>
  <ul>
    <li><strong>Clinical Teal Design System:</strong> Replacing aggressive emergency red branding with soothing Clinical Teal (<code>#149a8c</code>) substantially enhanced user confidence during high-stress pet triage scenarios.</li>
    <li><strong>Sequential Integration Pipeline:</strong> Requiring mandatory branch rebasing onto <code>origin/main</code> and peer PR reviews eliminated git merge conflicts throughout Sprints 2 and 3.</li>
    <li><strong>Deterministic Safety Guardrail Architecture:</strong> Combining Google Gemini AI with hardcoded clinical safety rules provided the optimal balance between natural language fluency and medical liability safety.</li>
    <li><strong>Zero-Cost Production Infrastructure:</strong> Successfully deployed a production-grade containerized system on Railway Cloud and Vercel CDN while adhering strictly to the 0.00 VND free-tier budget constraint.</li>
    <li><strong>Equitable Workload Distribution:</strong> All 5 team members maintained consistent, balanced Story Point contributions across all three sprints (Total: 59 SP delivered).</li>
  </ul>
</div>

<div class="retro-box retro-learned">
  <h4>2. LEARNED (Key Technical & Management Insights Acquired)</h4>
  <ul>
    <li><strong>PMBOK 100% Rule Decomposition:</strong> Learned how to decompose deliverables strictly using noun-based product work packages rather than waterfall phase activities.</li>
    <li><strong>Agile Velocity & Timebox Discipline:</strong> Experienced firsthand how administrative delays in Jira ticket transitions can distort burndown metrics, learning to decouple technical DoD from administrative closing workflows.</li>
    <li><strong>Cloud Container Optimization:</strong> Discovered multi-stage Docker build patterns (<code>builder</code> vs lightweight Alpine <code>runner</code>), reducing backend container footprints from 850MB to under 120MB.</li>
    <li><strong>Automated Test-Driven Rigor:</strong> Understood that achieving 28/28 passing Jest unit tests is vital for preventing regressions when modular NestJS services are integrated concurrently.</li>
    <li><strong>Formal Scope Change Control:</strong> Practiced standard PMBOK Triple Constraint impact analysis through Scope Change <code>CR-01</code>, evaluating trade-offs between scope (+3 SP), schedule (0 days), and cost (0 VND).</li>
  </ul>
</div>

<div class="retro-box retro-lacked">
  <h4>3. LACKED (What Was Missing or Discovered Late in the Project)</h4>
  <ul>
    <li><strong>Early Automated CI/CD Pipelines:</strong> In Sprint 1, deployments were manual; delaying CI/CD setup until Sprint 2 (via <code>CR-01</code>) created brief infrastructure friction during initial testing.</li>
    <li><strong>Shared DTO Repository from Day One:</strong> The lack of a shared API schema contract in Week 5 caused minor integration delays between React frontend views and NestJS controllers.</li>
    <li><strong>Automated Client-Side Image Compression:</strong> The upload system lacked client-side WebP compression, creating avoidable payload burdens when pet photos were uploaded on cellular data.</li>
  </ul>
</div>

<div class="retro-box retro-longed">
  <h4>4. LONGED FOR (What the Team Wishes It Had or Plans for Future Engineering)</h4>
  <ul>
    <li><strong>Automated End-to-End Testing (Cypress / Playwright):</strong> While unit tests achieved 100% coverage, automated end-to-end browser testing would have further accelerated sprint acceptance audits.</li>
    <li><strong>WebSocket Real-Time Notifications:</strong> Upgrading the polling-based notification center to bidirectional WebSockets would enable instantaneous push alerts across active mobile clients.</li>
    <li><strong>Veterinary Clinic Partnership API:</strong> Directly integrating authenticated clinic scheduling APIs rather than relying on curated emergency directories.</li>
  </ul>
</div>

---

## 5. SUMMARY OF RETROSPECTIVE ACTION ITEMS & PROJECT CLOSURE READINESS

Across the three executed sprints, the retrospective inspection and adaptation mechanism successfully resolved core engineering and governance bottlenecks:
1. **Contract Reliability:** Transitioned from ad-hoc DTO integrations in Sprint 1 to unified TypeScript schemas and shared interfaces in Sprints 2 and 3.
2. **Quality & Test Rigor:** Scaled from initial manual testing to an automated Jest unit testing suite covering 28/28 test cases with 100% pass rate.
3. **Pipeline Stability:** Mitigated git collisions by strictly applying the Sequential Integration Pipeline, achieving zero merge conflicts across 15 Pull Requests.
4. **Scope Governance:** Successfully absorbed Scope Change `CR-01` (Cloud CI/CD), expanding baseline delivery to 59 Story Points without schedule slippage.

With Sprint 3 successfully reviewed and verified against Definition of Done criteria on November 15, 2026, the team enters formal **Code Freeze**, transitioning all resources toward final technical synthesis and capstone defense preparations.

