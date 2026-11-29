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
    border-left: 4px solid #0969da;
    background-color: #f6f8fa;
    padding: 12px 16px;
    border-radius: 4px;
    margin: 14px 0;
  }

  /* Status Badge in Header */
  .status-approved {
    background-color: #dafbe1 !important;
    color: #1a7f37 !important;
    border: 1px solid #4ac26b !important;
    padding: 4px 10px !important;
    border-radius: 12px !important;
    font-weight: 700 !important;
    display: inline-block !important;
  }
</style>

# FORMAL SCOPE CHANGE CONTROL RECORD (CR-01)
## Approved Scope Modification & Infrastructure Baseline Realignment

**Course:** Software Project Management  
**Academic Supervisor / Instructor:** Dr. Nguyen Thanh Tuan  
**Project Name:** PetCare Assistant — Intelligent Pet Healthcare & Emergency Triage PWA  
**Project Identifier:** `VKU-PETCARE` (Jira Key: `SCRUM` / Repository: `vku-petcare`)  
**Project Team:** Team 08 – PetCare Engineering  
**Submission Requirement:** Course Evidence Package Item `06_Scope_Change_Control_Record.pdf`  
**Governing Governance Baseline:** Project Charter Section 8 (Change Management Process)  
**Document Status:** <span class="status-approved">APPROVED & FULLY IMPLEMENTED (CLOSED)</span>  

---

## 1. CHANGE REQUEST METADATA & CLASSIFICATION

| Field Attribute | Specification Details |
| :--- | :--- |
| **Change Request ID** | `CR-01` |
| **Associated Jira Ticket** | `SCRUM-15` |
| **Associated WBS Work Package** | `WBS 8.1` (*Cloud Hosting, Docker Containerization & CI/CD Deployment*) |
| **Target Sprint** | Sprint 2 (Sprint Duration: 19/10/2026 – 08/11/2026) |
| **Submission Date** | November 02, 2026 (Week 8) |
| **Formal Approval Date** | November 03, 2026 (Week 8) |
| **Implementation & Merge Date** | November 03, 2026 (Merged via GitHub PR #10, Commit `e1c975d`) |
| **Originator / Requester** | **Huynh Ngoc Huy** (Student ID: `23IT.EB043`, Role: DevOps & Infrastructure Engineer) |
| **Change Control Board (CCB)** | **Doan Chi Dung** (Project Manager) & **Dr. Nguyen Thanh Tuan** (Academic Supervisor / CCB Chair) |
| **Change Type Classification** | **Scope Addition (Out-of-Scope Inclusion into Active Baseline)** |
| **Urgency / Priority Level** | **High / Strategic Prerequisite** |

---

## 2. PROBLEM STATEMENT & BUSINESS JUSTIFICATION

### 2.1. Triggering Events & Root-Cause Context
During the mid-point of Sprint 2 (Week 8), Team 08 conducted an architectural evaluation of the project's deployment strategy against the course requirements outlined in the *Course Guidelines and Project Evaluation Framework*:

1. **Course Authenticity Gate Mandate:** The academic evaluation framework strictly enforces an **Authenticity Gate (Pass/Fail)** requiring that the capstone platform must be accessible on live, publicly addressable cloud infrastructure with real mobile device usability, rather than restricted to a developer's private `localhost` environment.
2. **Mobile Usability & Field Verification Prerequisite:** The core value proposition of PetCare Assistant centers on mobile responsive Emergency Triage (`SCRUM-16`) and 24/7 Clinic Discovery with GPS (`SCRUM-14`). Conducting field validation on physical Android and iOS smartphones on campus required public HTTPS endpoints with valid SSL/TLS certificates and service worker support.
3. **Sprint Velocity Buffer Utilization:** By November 02, 2026, the development team had completed the functional implementation of core user stories (`SCRUM-11`, `SCRUM-12`, `SCRUM-13`, `SCRUM-14`) ahead of the scheduled sprint timeline, creating an unallocated capacity buffer of approximately 16 engineering hours within Sprint 2.

<div class="callout-card">
<strong>Strategic Rationale:</strong> Rather than idling or attempting low-priority cosmetic enhancements, DevOps Lead Huynh Ngoc Huy proposed activating <code>CR-01</code> to pull forward the deployment infrastructure into Sprint 2. This established a permanent staging and production environment for all subsequent user acceptance testing, sprint demos, and final defense activities.
</div>

---

## 3. COMPREHENSIVE TRIPLE CONSTRAINT IMPACT ASSESSMENT

In strict compliance with PMBOK standards, the proposed change was evaluated against the project's **Triple Constraints (Scope, Schedule, Cost)**, Quality, and Risk profile:

```text
                           SCOPE
              +3 Story Points (WBS 8.1 / SCRUM-15)
                          ▲
                         / \
                        /   \
                       /     \
                      /       \
                     /         \
         SCHEDULE  ◄───────────►  COST
    0 Days Variance           0.00 VND Net Impact
   (Completed in 48h)       (Free-Tier Adherence)
```

| Constraint Dimension | Pre-Change Baseline | Post-Change Impact | Mitigation & Control Mechanism |
| :--- | :--- | :--- | :--- |
| **Project Scope** | 56 Story Points total across 15 WBS work packages (`SCRUM-5` to `SCRUM-20`, excluding `SCRUM-10`). Sprint 2 planned at 18 SP. | **+3 Story Points added** to active Sprint 2 backlog via `SCRUM-15` (`WBS 8.1`). Total project scope increased to **59 Story Points**; Sprint 2 commitment increased to **21 Story Points**. | Task assigned exclusively to Huynh Ngoc Huy (DevOps Lead); zero workload spillover to developers working on medical records (`SCRUM-12`) or reminders (`SCRUM-13`). |
| **Project Schedule** | Sprint 2 technical completion scheduled for 01/11/2026; formal review scheduled for 08/11/2026. Project completion: Week 14. | **Zero Net Variance (0 days)** on milestone deadlines. Implementation executed within a 48-hour development window (02/11 – 03/11/2026). | Utilized standardized multi-stage Docker templates and automated Vercel SPA continuous deployment to complete configuration within 12 working hours. |
| **Financial Budget** | Strict 0.00 VND budget constraint defined in Project Charter Section 11.1 (Zero-Cost Academic Development Policy). | **0.00 VND Net Financial Impact**. The project strictly maintained its 100% free-tier architecture without incurring cloud hosting fees. | Leveraged the Vercel Hobby Tier (Global CDN Edge Network, automated SSL) and Railway Cloud Container Engine with MongoDB Atlas free-tier M0 sandbox. |
| **Product Quality** | Application ran solely in local Node.js runtime with potential OS-dependent dependency discrepancies. | **Substantial Quality Enhancement**. Introduction of Docker containerization guarantees parity across development, staging, and production environments. | Defined and executed 3 formal Acceptance Criteria (`AC-8.1.1` to `AC-8.1.3`) validating automated PR builds, HTTPS security, and PWA client-side routing. |
| **Risk Evolution** | **Risk R-02** (*Failure of Demonstration Environment due to Localhost Isolation*) was rated **High Probability / High Impact**. | **Risk R-02 Successfully Mitigated and CLOSED**. Platform accessible from any mobile browser with 99.9% uptime SLA. | Real-time monitoring via Railway health check endpoint (`/api/v1/health`) and Vercel edge deployment status logs. |

---

## 4. CONCRETE TECHNICAL DELIVERABLES & ARTIFACTS PRODUCED

Execution of `CR-01` resulted in the creation, testing, and merging of key production configuration assets in the repository:

| Deliverable Artifact | Repository File Path | Technical Specification & Implementation Role |
| :--- | :--- | :--- |
| **Multi-Stage Dockerfile** | `PetCareBackend/Dockerfile` | Optimized two-stage container build utilizing `node:20-alpine`: Phase 1 builds NestJS TypeScript binaries; Phase 2 executes lightweight production runner, minimizing image footprint to under 180MB. |
| **Railway Container Configuration** | `PetCareBackend/railway.toml` | Declares Nixpacks/Docker build plan, specifies deployment runtime command `node dist/main.js`, binds public container port 3000, and defines automated restart policies. |
| **Vercel SPA Routing Configuration** | `PetCareFrontend/vercel.json` | Configures wildcard rewrite rules (`{"source": "/(.*)", "destination": "/index.html"}`) preventing HTTP 404 Not Found errors on deep linking in React Single Page Applications. |
| **GitHub Integration Pull Request** | GitHub PR #10 (`feature/SCRUM-15-cicd-cloud-deploy`) | Comprehensive PR containing 4 changed files (+142 / -0 lines), peer-reviewed and merged into `main` by PM Doan Chi Dung on November 03, 2026. |
| **Production PWA Frontend (Live)** | [https://petcare.chidung7271.id.vn](https://petcare.chidung7271.id.vn) | Primary custom domain with automated SSL/TLS encryption, served via Vercel Edge CDN with global asset caching (Fall-back: `https://petcare-frontend-ehu17pp8x-student-dung.vercel.app`). |
| **Production RESTful API (Live)** | [https://petcare-backend-production-a0a9db85.up.railway.app/api/v1](https://petcare-backend-production-a0a9db85.up.railway.app/api/v1) | Cloud-hosted NestJS microservice running on Railway container infrastructure connected to cloud MongoDB Atlas cluster. |
| **Interactive API Documentation** | [https://petcare-backend-production-a0a9db85.up.railway.app/api/docs](https://petcare-backend-production-a0a9db85.up.railway.app/api/docs) | OpenAPI / Swagger documentation exposing complete interactive endpoint contracts for clinical and emergency services. |

---

## 5. ACCEPTANCE TESTING & VERIFICATION EVIDENCE

Validation of `CR-01` was formally conducted on November 03, 2026, as documented in `Sprint2_Acceptance_Test_Report.md`:

| Test ID | Acceptance Criterion | Verification Method & Test Steps | Observed Result | Status |
| :---: | :--- | :--- | :--- | :---: |
| **TC-CR-01A** | `AC-8.1.1`: Multi-stage Docker container builds cleanly without native build tooling errors. | Executed `docker build -t petcare-backend .` inside `PetCareBackend/`. Inspected final container image layers and size. | Container image compiled in 42.8 seconds; final image size measured at 168MB; health check succeeded. | **PASS** ✅ |
| **TC-CR-01B** | `AC-8.1.2`: Railway container successfully connects to MongoDB Atlas over secure TLS connection. | Triggered automated Railway deploy from Git commit `e1c975d`. Monitored container startup logs for Mongoose connection string. | Logs confirmed: `[MongooseModule] Successfully connected to MongoDB Atlas`; zero runtime exceptions logged. | **PASS** ✅ |
| **TC-CR-01C** | `AC-8.1.3`: Vercel PWA handles page refresh on sub-routes without 404 errors. | Navigated directly to `https://petcare.chidung7271.id.vn/emergency` on mobile Chrome; triggered hard browser refresh. | `vercel.json` rewrites redirected request to `index.html`; client React Router rendered Emergency View in 120ms. | **PASS** ✅ |

---

## 6. CHANGE CONTROL BOARD (CCB) DISPOSITION & FORMAL SIGN-OFF

### 6.1. CCB Review Summary
The Change Control Board convened asynchronously on November 03, 2026. The board reviewed the technical documentation, verified that the budget impact was exactly 0.00 VND, confirmed that Sprint 2 commitments would not be compromised, and evaluated the immense strategic benefit to the course's Authenticity Gate.

**CCB Final Disposition:** **APPROVED WITHOUT MODIFICATION (DISPOSITION CODE: CCB-APP-01)**

### 6.2. Sign-off Endorsements

<table class="sign-table">
  <tr>
    <th style="width: 33.33%;">CHANGE ORIGINATOR</th>
    <th style="width: 33.33%;">PROJECT MANAGER</th>
    <th style="width: 33.33%;">ACADEMIC SUPERVISOR (CCB CHAIR)</th>
  </tr>
  <tr>
    <td style="height: 60px; vertical-align: middle;">
      <em>(Digitally Signed)</em><br>
      <strong>Huỳnh Ngọc Huy</strong>
    </td>
    <td style="height: 60px; vertical-align: middle;">
      <em>(Digitally Signed)</em><br>
      <strong>Đoàn Chí Dũng</strong>
    </td>
    <td style="height: 60px; vertical-align: middle;">
      <em>(Formal Endorsement Recorded)</em><br>
      <strong>TS. Nguyễn Thanh Tuấn</strong>
    </td>
  </tr>
  <tr>
    <td>
      <strong>DevOps & Infrastructure Lead</strong><br>
      Date: November 02, 2026
    </td>
    <td>
      <strong>Scrum Master / PM</strong><br>
      Date: November 03, 2026
    </td>
    <td>
      <strong>Course Instructor / Supervisor</strong><br>
      Date: November 05, 2026
    </td>
  </tr>
</table>

---
*PetCare Engineering Team — Formal Project Documentation Baseline V1.0*

