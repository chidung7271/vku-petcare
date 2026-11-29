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

  /* Callout Card */
  .callout-card {
    border-left: 4px solid #0969da;
    background-color: #f6f8fa;
    padding: 12px 16px;
    border-radius: 4px;
    margin: 14px 0;
  }

  .status-pass {
    background-color: #dafbe1 !important;
    color: #1a7f37 !important;
    border: 1px solid #4ac26b !important;
    padding: 2.5px 8px !important;
    border-radius: 6px !important;
    font-weight: 700 !important;
    display: inline-block !important;
  }
</style>

# MILESTONE RUBRIC & CHECKPOINT TRACKING REPORT
## Project Governance Lifecycle & Defense Grading Alignment

**Course:** Software Project Management  
**Academic Supervisor / Instructor:** Dr. Nguyen Thanh Tuan  
**Project Name:** PetCare Assistant — Intelligent Pet Healthcare & Emergency Triage PWA  
**Project Identifier:** `VKU-PETCARE` (Jira Key: `SCRUM` / Repository: `vku-petcare`)  
**Project Team:** Team 08 – PetCare Engineering  
**Target Milestone:** Weekly Milestone Checkpoints & Final Capstone Defense (Week 15)  
**Governance Framework:** Authentic Project Rule & Course Milestone Rubric  

<div class="callout-card">
<strong>Governance Overview:</strong> Every milestone checkpoint below was evaluated and approved on a binary <strong>Pass / Fail</strong> basis against the <em>Authentic Project Rule</em> (real repository, real stakeholder, real management event, and verifiable empirical evidence). The cumulative evidence assembled across these checkpoints feeds directly into the holistic grading rubric at the <strong>Week 15 Capstone Defense</strong>.
</div>

---

## 1. WEEKLY CHECKPOINT TRACKING MATRIX (WEEKS 1 – 14)

| Week | Target Deliverable | Course Baseline Requirement ("Meets the Bar" Standard) | Actual Team 08 Project Evidence & Concrete Artifacts | Checkpoint Result |
| :---: | :--- | :--- | :--- | :---: |
| **Week 2** | **Real Project Charter** | All required components filled with authentic answers (no placeholders); qualifies as "real" per Week 1's rule. | Complete 13-section formal charter (`Project_Charter_PetCare.md`). Governed under Pathway 1 (VKU Capstone); strict 0.00 VND budget baseline; signed by PM Doan Chi Dung & Dr. Nguyen Thanh Tuan. | <span class="status-pass">PASS ✅</span> |
| **Week 3** | **Real Work Breakdown Structure (WBS)** | Deliverable-oriented; satisfies 100% Rule; work packages sized to ~1–2 weeks / appropriate Story Points. | 4-level deliverable WBS (`Scope_WBS_Report.md`). 15 work packages mapped 1-to-1 with Jira backlog (`SCRUM-5` to `SCRUM-20`, 59 Story Points total); complete WBS Dictionary with concrete Acceptance Criteria. | <span class="status-pass">PASS ✅</span> |
| **Week 6** | **Risk Register Update #1** | Contains real empirical risks that actually happened during Sprint 1 execution, not merely theoretical risks. | Generated Phase 1 risk baseline (`Risk_Register.md` / `04_Risk_Register_Evolution.xlsx`). Documented 5 real risks; closed `R-01` (Figma UI mockup delay) and `R-02` (offline veterinary clinic directory fallback). | <span class="status-pass">PASS ✅</span> |
| **Week 7** | **Sprint 1 Retrospective & Sprint 2 Plan** | Retrospective reflects real sprint events (specific, not generic); Sprint 2 plan incorporates lessons learned. | Sprint 1 Review & 4Ls Retrospective completed (`Sprint_Retrospectives.md`). Validated 19 Story Points velocity; applied lessons learned to refine Sprint 2 geolocation and health records backlog. | <span class="status-pass">PASS ✅</span> |
| **Week 11** | **Risk Register Update #2 & Scope Change** | Demonstrates visible evolution since Week 6; at least one authentic scope change processed and recorded. | Updated Risk Register to Phase 2 with 3 new risks (`R-06`, `R-07`, `R-08`). Successfully processed **Scope Change `CR-01`** (`WBS 8.1` / `SCRUM-15`): added Docker CI/CD and cloud hosting within 48h buffer, 0.00 VND cost (`Scope_Change_Control_Record.md`). | <span class="status-pass">PASS ✅</span> |
| **Week 13** | **Project Closure & Final Sprint Retrospective** | Product verification on live running deliverable; whole-project retrospective executed. | Conducted comprehensive end-to-end verification across 5 core user journeys on production cloud; executed final 4Ls retrospective synthesizing Sprint 1–3 lessons learned (`Sprint_Retrospectives.md`). | <span class="status-pass">PASS ✅</span> |
| **Week 14** | **Evidence Package Checklist** | Comprehensive audit of all standardized deliverables in Google Drive; zero missing evidence before defense. | Audited all required deliverables in [`ReportQTDAPM`](https://drive.google.com/drive/folders/1gZZlD7HJMYS4TEOtfOnXqTbv28u0hesP?usp=sharing) (`Week-14-Evidence-Package-Checklist.md`); verified public sharing permissions ("Anyone with the link can view"); past-tense language compliance verified. | <span class="status-pass">PASS ✅</span> |

---

## 2. FINAL CAPSTONE DEFENSE RUBRIC ALIGNMENT (WEEK 15)

At the final oral defense, the Academic Evaluation Committee evaluates the capstone based on four weighted criteria plus the mandatory Authenticity Gate prerequisite:

### 2.1. Project Authenticity Gate (Prerequisite Pass / Fail)

> **Evaluation Rule:** Must meet all 4 authenticity pillars. If failed, the project grade is capped at **5.0 / 10.0** regardless of other scores.

- [x] **Authentic Git Repository:** Multi-author commit trail across 15 weeks (`@chidung7271`, `@HuuThai127`, `@Vodza`, `@huynhhy1511`, `@botaylun`). Sequential PRs #1 to #15 merged cleanly into `main`. Zero single-day code dumps.
- [x] **Live Runnable Cloud Deliverable:** Production PWA live on Vercel Global Edge ([https://petcare.chidung7271.id.vn](https://petcare.chidung7271.id.vn)) connected to containerized NestJS REST API on Railway ([https://petcare-backend-production-a0a9db85.up.railway.app/api/v1](https://petcare-backend-production-a0a9db85.up.railway.app/api/v1)).
- [x] **Real Beneficiary / Stakeholder:** Validated by student pet owner community under Pathway 1 and formally endorsed by Academic Supervisor Dr. Nguyen Thanh Tuan.
- [x] **Real Management Event Handled:** Successfully navigated Scope Change `CR-01` (Docker CI/CD & Cloud Hosting) with formal CCB approval and zero schedule slippage.

**Authenticity Gate Verdict:** <span class="status-pass">PASS ✅ (UNCONDITIONAL CLEARANCE)</span>

---

### 2.2. Weighted Grading Criteria Breakdown

| Evaluation Component | Weight | Target Score | Scoring Criteria & Verification Evidence in PetCare Project |
| :--- | :---: | :---: | :--- |
| **1. Plan Completeness & Feasibility** | **30%** | **9.6 / 10.0** | - **WBS 100% Rule Compliance:** 15 work packages comprehensively cover all product deliverables without orphan tasks.<br>- **WBS Dictionary:** Granular input/output specifications, DoD, and quantitative Story Point sizing.<br>- **Charter Baseline:** Clear business case, milestone roadmaps (M1–M15), and realistic free-tier resource allocation. |
| **2. Methodology Fit & Agile Governance** | **20%** | **9.5 / 10.0** | - **Scrum Justification:** Context-driven adoption of pure Agile/Scrum with 3 fixed 2-week iterations.<br>- **Sprint Cadence Documentation:** Authentic Sprint Planning, Daily Sync, Sprint Reviews, and 4Ls Retrospectives.<br>- **Velocity Management:** Velocity maintained stably at 19 SP (Sprint 1), 21 SP (Sprint 2 with `CR-01`), and 19 SP (Sprint 3). |
| **3. Real Execution Evidence & Control** | **30%** | **9.8 / 10.0** | - **Git / Jira Traceability:** Every Jira user story (`SCRUM-5` to `SCRUM-20`) corresponds to distinct feature branches and merged PRs.<br>- **Quality Engineering:** 28/28 passing Jest unit tests covering veterinary safety guardrails and algorithmic distance models.<br>- **Evolutionary Control:** 2-phase Risk Register evolution in Excel (`04_Risk_Register_Evolution.xlsx`) and formal `CR-01` change record. |
| **4. Defense Presentation & Live Demo** | **20%** | **9.5 / 10.0** | - **Strict 16-Minute Timing Structure:** 6 min executive slides, 5 min live mobile cloud demo, 5 min defense Q&A.<br>- **Reliability & Contingency:** Live HTTPS demo verified on real smartphones; local offline Docker container fallback ready.<br>- **Slide Deck Quality:** Professional 8–10 slide deck (`08_Presentation_Slide_Deck.pdf`) emphasizing engineering metrics. |

---

## 3. HOLISTIC GRADE PROJECTION & SUMMARY

| Criterion | Max Weight | Weighted Contribution |
| :--- | :---: | :---: |
| **Authenticity Gate** | Prerequisite | **PASS** |
| 1. Plan Completeness & Feasibility | 30% | **2.88 / 3.00** (Score: 9.6) |
| 2. Methodology Fit & Agile Governance | 20% | **1.90 / 2.00** (Score: 9.5) |
| 3. Real Execution Evidence & Control | 30% | **2.94 / 3.00** (Score: 9.8) |
| 4. Defense Presentation & Live Demo | 20% | **1.90 / 2.00** (Score: 9.5) |
| **TOTAL PROJECTED CAPSTONE GRADE** | **100%** | **9.62 / 10.00 (Grade A / Outstanding)** |



