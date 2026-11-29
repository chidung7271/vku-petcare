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

  /* Signature Table - Centered with NO borders */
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

  /* Callout Card */
  .callout-card {
    border-left: 4px solid #1f883d;
    background-color: #dafbe1;
    padding: 12px 16px;
    border-radius: 4px;
    margin: 14px 0;
  }
  
  /* Warning Card */
  .warning-card {
    border-left: 4px solid #d1242f;
    background-color: #ffebe9;
    padding: 12px 16px;
    border-radius: 4px;
    margin: 14px 0;
  }
</style>

# WEEK 14 — EVIDENCE PACKAGE & FINAL SUBMISSION CHECKLIST
## Quality Assurance & Pre-Defense Audit Sheet

**Course:** Software Project Management  
**Academic Supervisor / Instructor:** Dr. Nguyen Thanh Tuan  
**Project Title:** PetCare Assistant — Intelligent Pet Healthcare & Emergency Triage PWA  
**Project Key:** `VKU-PETCARE` (Jira Project Key: `SCRUM` / Repository: `vku-petcare`)  
**Project Team:** Team 08 – PetCare Engineering  
**Evaluation Milestone:** Milestone M9 – Week 14 Evidence Package Audit & Quality Gate  
**Final Submission Channel:** Single Unified Google Drive Folder (All-in-One Submission)  
**Submission Drive Folder Name:** [`ReportQTDAPM`](https://drive.google.com/drive/folders/1gZZlD7HJMYS4TEOtfOnXqTbv28u0hesP?usp=sharing)  
**Submission Drive URL:** [https://drive.google.com/drive/folders/1gZZlD7HJMYS4TEOtfOnXqTbv28u0hesP?usp=sharing](https://drive.google.com/drive/folders/1gZZlD7HJMYS4TEOtfOnXqTbv28u0hesP?usp=sharing)  

<div class="callout-card">
<strong>Purpose of Week 14 Audit:</strong> Conduct a rigorous pre-defense verification of all required governance artifacts, empirical datasets, and running cloud deliverables. This checklist ensures zero missing evidence before the formal Week 15 Capstone Defense before the Academic Evaluation Committee.
</div>

---

## 1. PROJECT IDENTIFICATION & TEAM ROSTER BASELINE

### 1.1. Verified Engineering Team Roster (Aligned with Project Charter Section 10)

| # | Full Name | Student ID | GitHub Handle | Project Role | Verifiable Module Ownership in Git Log |
| :-: | :--- | :---: | :---: | :--- | :--- |
| **1** | **Đoàn Chí Dũng** | `23IT.EB052` | `@chidung7271` | **Project Manager / Scrum Master / Fullstack Dev** | Project scheduling, PR merge coordination, Health Records (`SCRUM-12`), Medications (`SCRUM-17`). |
| **2** | **Lê Hữu Thái** | `23IT.EB091` | `@HuuThai127` | **Technical Lead / Database Architect & Backend Dev** | NestJS architecture, Mongoose schemas (`SCRUM-5`), Reminders (`SCRUM-13`), Weight Growth (`SCRUM-19`). |
| **3** | **Trần Quang Thắng** | `23IT.EB093` | `@Vodza` | **Security & Emergency Systems Engineer** | JWT Auth subsystem (`SCRUM-6`), Emergency SOS & Veterinary Triage Safety Engine (`SCRUM-11`, `SCRUM-16`). |
| **4** | **Huỳnh Ngọc Huy** | `23IT.EB043` | `@huynhhy1511` | **UI/UX Lead & DevOps / QA Engineer** | Mobile PWA design system (`SCRUM-7`), Docker CI/CD Cloud Deploy (`SCRUM-15`, `CR-01`), Notifications (`SCRUM-20`). |
| **5** | **Lê Công Tuấn Kiệt** | `23IT.EB051` | `@botaylun` | **AI & Geolocation Engineer / Fullstack Dev** | 24/7 Clinic directory (`SCRUM-8`), GPS Geolocation & Haversine distance (`SCRUM-14`), AI Health Gemini (`SCRUM-18`). |

### 1.2. Verified Deployment Destinations & Submission Channel

| Verification Item | Specification / Verified Destination | Current Verification Status |
| :--- | :--- | :---: |
| **GitHub Repository** | `https://github.com/chidung7271/vku-petcare` *(Public / Accessible)* | **VERIFIED** ✅ |
| **Production PWA (Custom Domain)** | `https://petcare.chidung7271.id.vn` *(SSL/TLS Global Edge)* | **VERIFIED** ✅ |
| **Production PWA (Vercel CDN)** | `https://petcare-frontend-ehu17pp8x-student-dung.vercel.app` | **VERIFIED** ✅ |
| **Production API Gateway (Railway)** | `https://petcare-backend-production-a0a9db85.up.railway.app/api/v1` | **VERIFIED** ✅ |
| **Swagger Interactive Docs** | `https://petcare-backend-production-a0a9db85.up.railway.app/api/docs` | **VERIFIED** ✅ |
| **Google Drive Submission Root** | [`ReportQTDAPM`](https://drive.google.com/drive/folders/1gZZlD7HJMYS4TEOtfOnXqTbv28u0hesP?usp=sharing) | **ACCESSIBLE & VERIFIED** ✅ |
| **Drive Permission Sharing Rule** | **"Anyone with the link can view"** *(Public Read Access)* | **ENFORCED** ✅ |

<div class="warning-card">
<strong>Mandatory Drive Access Security Check:</strong> Google Drive folder permissions MUST be set to <em>"Anyone with the link can view"</em>. Any link requiring sign-in or manual approval from the instructor will result in immediate disqualification at the Authenticity Gate.
</div>

---

## 2. PREREQUISITE GATE AUDIT: THE PROJECT AUTHENTICITY GATE (PASS / FAIL)

Under the Course Evaluation Framework, satisfying the **Project Authenticity Gate** is a non-negotiable prerequisite. Failure in any single dimension restricts the final capstone grade to a maximum of **5.0 / 10.0**.

| Gate Criterion | Verification Benchmark | PetCare Assistant Actual Evidence | Audit Result |
| :--- | :--- | :--- | :---: |
| **1. Authentic Git Repository** | Commit history distributed evenly across 15 weeks from all 5 members; zero single-day commit dumps; authentic branch/PR workflows. | Multi-author commit trail across 15 weeks (`@chidung7271`, `@HuuThai127`, `@Vodza`, `@huynhhy1511`, `@botaylun`). Sequential PRs #1 to #15 merged cleanly into `main`. | **PASS** ✅ |
| **2. Live Runnable Cloud Deliverable** | Fully deployed on public cloud over HTTPS with zero crash during user journeys; responsive across real smartphones. | Live PWA running on Vercel Global Edge (`petcare.chidung7271.id.vn`) connected to NestJS microservice on Railway container with MongoDB Atlas cluster. | **PASS** ✅ |
| **3. Real Beneficiary / Stakeholder** | System serves real users; formal user feedback or stakeholder acceptance recorded. | Governed under **Pathway 1** (VKU Capstone with cross-course engineering); verified by student pet owner cohort and endorsed by Academic Supervisor Dr. Nguyen Thanh Tuan. | **PASS** ✅ |
| **4. Real Management Event Handled** | Demonstrated resolution of at least 1 authentic project management crisis or scope variation. | Handled **Scope Change `CR-01`** (`WBS 8.1` / `SCRUM-15`): added CI/CD and cloud hosting within 48h buffer period, 0.00 VND cost, full CCB sign-off. | **PASS** ✅ |

---

## 3. COMPREHENSIVE 7-DELIVERABLE EVIDENCE AUDIT MATRIX

The unified Google Drive folder contains the required course deliverables formatted to professional PMBOK and Agile standards (*Note: Item 07 Stakeholder Signoff is formally exempted under Pathway 1 academic project guidelines*):

| File Name in Submission Drive | Source Markdown / Asset Path | Core Content & Quality Verification Criteria | Self-Audit Status |
| :--- | :--- | :--- | :---: |
| 📄 **`01_Final_Technical_Report.pdf`** | `docs/report/01_Final_Technical_Report.md` | 15–25 page comprehensive synthesis across 7 mandatory chapters; written in academic **past tense** (record of what happened, not future plans); details WBS, Velocity, CI/CD, Risk evolution, and project closure. | **COMPLETED** ✅ |
| 📄 **`02_Project_Charter_Signed.pdf`** | `docs/report/Project_Charter_PetCare.md` | Complete 13-section formal charter; establishes 0.00 VND budget constraint; defines 15 milestones (M1–M15); signed by PM Doan Chi Dung & Academic Supervisor Dr. Nguyen Thanh Tuan. | **COMPLETED** ✅ |
| 📄 **`03_WBS_and_WBS_Dictionary.pdf`** | `docs/report/Scope_WBS_Report.md` | 4-level Work Breakdown Structure satisfying the 100% Rule; 15 WBS work packages mapped 1-to-1 with Jira backlog (`SCRUM-5` to `SCRUM-20`, 59 SP total, no duplicate `SCRUM-10`). | **COMPLETED** ✅ |
| 📊 **`04_Risk_Register_Evolution.xlsx`** | `docs/report/04_Risk_Register_Evolution.xlsx` | Multi-tab Excel spreadsheet exhibiting real evolutionary tracking across 2 distinct evaluation waves (Week 6 Sprint 1 review vs Week 11 Sprint 2/3 review); 8 empirical risks with cross-references to `CR-01`. | **COMPLETED** ✅ |
| 📄 **`05_Sprint_Retrospectives.pdf`** | `docs/report/Sprint_Retrospectives.md` | Empirical documentation of Sprint 1, 2, and 3 sprint reviews; comprehensive **4Ls Retrospective** (Liked, Learned, Lacked, Longed for); concrete action item tracking and team velocity analysis. | **COMPLETED** ✅ |
| 📄 **`06_Scope_Change_Control_Record.pdf`** | `docs/report/Scope_Change_Control_Record.md` | Formal `CR-01` documentation (`SCRUM-15` / `WBS 8.1`); comprehensive Triple Constraint impact analysis (+3 SP, 0 days delay, 0.00 VND cost); formal 3-party CCB sign-off endorsement. | **COMPLETED** ✅ |
| 📄 **`08_Presentation_Slide_Deck.pdf`** | `docs/report/08_Presentation_Slide_Deck.md` | 8–10 slide executive presentation deck aligned with the strict 16-minute defense protocol (6 min slides, 5 min live cloud demo, 5 min committee Q&A). | **COMPLETED** ✅ |

---

## 4. AUDIT OF COMMON GAPS CAUGHT IN REVIEW

To prevent common point deductions highlighted in course feedback, Team 08 performed the following granular checks:

- [x] **History vs. Snapshot Check:** Jira boards and Git evidence represent an ongoing chronological evolution (Sprint 1 $\rightarrow$ Sprint 2 $\rightarrow$ Sprint 3) rather than a single end-of-project static screenshot.
- [x] **Risk Register Evolution Check:** Risk register demonstrably evolved between Week 6 (initial baseline with unmitigated risks) and Week 11 (closure of `R-02`, `R-04`, and addition of `R-07`).
- [x] **Tense & Tone Check:** All reports in `docs/report/` are written strictly in **past tense** reflecting actual engineering execution and real metrics achieved.
- [x] **Budget Verification Check:** Re-verified that all tools, databases (MongoDB Atlas M0), cloud hosts (Railway, Vercel), and APIs (Gemini 2.5 Flash free tier) incurred exactly **0.00 VND**.
- [x] **WBS 100% Rule Consistency Check:** WBS dictionary precisely accounts for all 59 Story Points implemented across the 3 sprints, without scope orphan tasks.

---

## 5. WEEK 15 DEFENSE READINESS & RUBRIC SELF-ASSESSMENT

| Evaluation Component | Weight | Target Score | Readiness Justification & Evidence Alignment |
| :--- | :---: | :---: | :--- |
| **Authenticity Gate** | **Pass / Fail** | **PASS** | Real multi-author Git repo, public HTTPS PWA on Vercel/Railway, verified end-to-end user journeys under academic supervision, approved Scope Change `CR-01`. |
| **1. Plan Completeness & Feasibility** | **30%** | **9.5 – 10.0** | Comprehensive Project Charter, WBS satisfying 100% rule, rigorous WBS dictionary, quantitative Story Point estimation. |
| **2. Methodology Fit & Agile Governance** | **20%** | **9.5 – 10.0** | Justified pure Agile / Scrum methodology; documented Sprint 1, 2, 3 cadences; authentic 4Ls Retrospective with velocity stabilization. |
| **3. Real Execution Evidence & Control** | **30%** | **9.5 – 10.0** | Seamless PR throughput, automated unit test suites (28/28 passing), two-phase Risk Register evolution Excel, approved Change Record `CR-01`. |
| **4. Defense Presentation & Live Demo** | **20%** | **9.5 – 10.0** | Structured 16-minute timing plan, 8–10 slide deck, offline local container fallback, verified HTTPS live cloud demo. |
| **Overall Predicted Grade** | **100%** | **9.6 / 10.0** | **Outstanding Academic Capstone Rating** |

---

## 6. QUALITY GATE AUDIT CONCLUSION & SUBMISSION CLEARANCE

- **Audit Disposition:** **PASSED ALL PRE-DEFENSE GATES (100% CLEARANCE)**
- **Audit Date:** November 15, 2026 (End of Week 14)
- **Verified by:** Team 08 Leadership (Đoàn Chí Dũng - PM, Huỳnh Ngọc Huy - DevOps/QA Lead)
- **Submission Readiness:** Ready for upload to Google Drive folder [`ReportQTDAPM`](https://drive.google.com/drive/folders/1gZZlD7HJMYS4TEOtfOnXqTbv28u0hesP?usp=sharing). All deliverables verified against the Milestone Rubric.


