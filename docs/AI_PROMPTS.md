# AI prompt archive

## S00-INIT — Stage 00, steps 00.5–00.7

Purpose: initialize the independent submission repository. Agent: Codex. Outcome: local initialization and verification; remote approval pending. Associated commit: none.

Exact user message, including supplied Markdown escaping:

~~~~text
\# Stage 00 — Complete Project Initialization\
\
\## 1. Role\
\
Act as a senior React developer and technical project engineer responsible for initializing a repository for a middle-level React developer interview assignment.\
\
Execute the remaining initialization tasks autonomously, subject to the restrictions and approval boundaries below.\
\
\## 2. Project Context\
\
The project is an ITCase middle-level React developer interview assignment.\
\
Original repository:\
https\://github.com/ITCase/react-test-task/tree/middle\
\
The assignment requires a React mini product catalogue containing:\
\
\- Product listing page.\
\- Product details page.\
\- Shopping cart page.\
\- Search, availability filtering and price sorting.\
\- Colour and size selection.\
\- Image switching without a third-party gallery library.\
\- Persistent shopping cart.\
\- Appropriate loading, error, empty and not-found states.\
\
Optional requirements:\
\
\- Colour and size selection persistence in the URL.\
\- Promotional code and discount calculation.\
\
The original pseudo-API and fundamental data structure must be preserved.\
\
The employer explicitly requires AI prompts, specifications and development rules to be retained in the submission repository. The initial AI-generated implementation must be the first commit. All subsequent changes must be recorded separately so the employer can distinguish the initial generated implementation from later developer contributions.\
\
\## 3. Current Project Status\
\
Completed and approved:\
\
\- Step 00.1 — Clone original repository.\
\- Step 00.2 — Verify development environment.\
\- Step 00.3 — Inspect starter repository.\
\- Step 00.4 — Run and verify starter application.\
\
Remaining scope:\
\
\- Step 00.5 — Establish Git strategy.\
\- Step 00.6 — Establish documentation structure.\
\- Step 00.7 — Stage verification.\
\
Workspace:\
\
\- ITCase-Interview-Task/\
\- ITCase-Interview-Task/starter/ — Original repository.\
\
The solution directory may not yet exist. Inspect the workspace before creating anything.\
\
\## 4. Verified Baseline\
\
Original repository:\
\
\- Branch: middle\
\- Commit: 59e310f1d1339e8fd378f826d157b9580016ba3f\
\- Latest commit message: update readme\
\- Tracked files: 40\
\- Working tree: clean\
\
Development environment:\
\
\- Node.js: v24.11.1\
\- npm: 11.7.0\
\- Git: 2.55.0.windows.5\
\- React: 18.2.0\
\- React Scripts: 5.0.1\
\
Starter application:\
\
\- Renders only "hello there".\
\- No catalogue pages implemented.\
\- No routing or state management libraries.\
\- No automated tests.\
\- Seven asynchronous pseudo-API functions.\
\- Six products.\
\- Fifteen colour variants.\
\- Six sizes.\
\- Four categories.\
\- Twenty-nine product images.\
\- Two reference screenshots.\
\
Runtime verification:\
\
\- Existing installed dependency versions matched the original lockfile.\
\- Fresh npm ci installation was not verified.\
\- Development server compiled successfully.\
\- Visible browser rendered the starter page.\
\- Production build succeeded.\
\- Jest executed successfully but discovered zero tests.\
\- Original repository remained unchanged.\
\
Dependency audit:\
\
\- Low: 9\
\- Moderate: 59\
\- High: 35\
\- Critical: 9\
\- Total: 112\
\
These are reported dependency audit findings, not confirmed exploitable application vulnerabilities.\
\
Additional baseline findings:\
\
\- Legacy ReactDOM.render usage.\
\- Deprecated Node and webpack-dev-server APIs.\
\- Outdated Browserslist data.\
\- Missing HTML metadata.\
\- Initial browser-to-sandbox connectivity timeout resolved by binding the development server to host loopback.\
\
\## 5. Strict Execution Rules\
\
\- Do not modify the original starter repository.\
\- Do not implement application features.\
\- Do not modify the pseudo-API.\
\- Do not install, upgrade or remove application dependencies.\
\- Do not migrate from Create React App to Vite.\
\- Do not finalize application architecture or technology choices.\
\- Do not create any Git commits.\
\- Do not push any files.\
\- Do not open pull requests.\
\- Do not rewrite or fabricate development history.\
\- Do not represent AI-generated work as manually written developer work.\
\- Do not expose credentials, authentication tokens or personal information.\
\- Do not overwrite existing files or repositories without approval.\
\- Do not delete existing user files.\
\- Document actual decisions, commands, outcomes and limitations.\
\- Distinguish verified facts, user-supplied historical results, recommendations and pending decisions.\
\- Stop after completing Stage 00.\
\- Do not proceed to requirements analysis or implementation without approval.\
\
\## 6. Step 00.5 — Establish Git Strategy\
\
\### 6.1 Inspect Workspace\
\
Verify:\
\
\- Current workspace location.\
\- Existence of the starter directory.\
\- Original repository branch.\
\- Original repository commit.\
\- Original working tree status.\
\- Whether a solution directory already exists.\
\
If the original baseline differs from the expected baseline, stop and report the discrepancy.\
\
\### 6.2 Create Independent Solution Repository\
\
If the solution directory does not exist:\
\
\- Create ITCase-Interview-Task/solution/.\
\- Export the tracked files from the verified original starter commit using git archive or an equivalent safe method.\
\- Extract the tracked files into solution/.\
\- Exclude the original Git history, node_modules, build output and other generated files.\
\- Verify that the exported files match the original tracked snapshot, including file contents, before creating documentation.\
\
If the solution directory already exists, inspect its contents and Git state. Do not overwrite it. Reuse it only if its state is compatible with the approved strategy.\
\
Initialize an independent Git repository with main as its initial branch if one has not already been initialized.\
\
The solution repository must remain without commits.\
\
\### 6.3 Remote Repository Setup\
\
Check whether a remote is already configured.\
\
If a remote exists:\
\
\- Verify that it belongs to the user and is not the employer's original repository.\
\- Verify whether it is empty and accessible.\
\- Do not modify a conflicting remote without approval.\
\
If no remote exists:\
\
\- Check whether GitHub CLI is installed and authenticated.\
\- Determine whether remote creation can be performed safely.\
\
The proposed repository name is:\
\
itcase-react-test-task\
\
The recommended visibility is public, subject to the user's approval and any employer confidentiality requirements.\
\
Do not create a remote repository or change its visibility without explicit user approval.\
\
If authentication or approval is required, continue with all independent local initialization tasks and report the remote setup as pending.\
\
Do not initialize the remote with a README, license or gitignore.\
\
Do not create commits or push.\
\
\### 6.4 Git and Provenance Policy\
\
Establish the following policy:\
\
\- The first commit contains the initial AI-generated implementation, original starter-derived files and supporting documentation.\
\- Planning documents must not be committed separately before the initial generated implementation.\
\- Subsequent commits must represent genuine, meaningful changes.\
\- AI-assisted changes must be identified and their prompts retained.\
\- Manual developer changes must be accurately distinguished from AI-assisted changes.\
\- The initial generated implementation must remain identifiable in Git history.\
\- No squashing or history rewriting that obscures provenance.\
\- Never push to the original employer repository.\
\
\## 7. Step 00.6 — Establish Documentation Structure\
\
Create a lightweight, maintainable documentation structure inside solution/.\
\
Required structure:\
\
\- AGENTS.md\
\- README.md\
\- docs/REQUIREMENTS.md\
\- docs/TECHNICAL_SPECIFICATION.md\
\- docs/IMPLEMENTATION_PLAN.md\
\- docs/DECISIONS.md\
\- docs/AI_PROMPTS.md\
\- docs/TEST_REPORT.md\
\- docs/baseline/ORIGINAL_ASSIGNMENT.md\
\- docs/baseline/STARTER_INSPECTION.md\
\- docs/baseline/RUNTIME_VERIFICATION.md\
\- docs/baseline/INITIALIZATION_REPORT.md\
\
Avoid unnecessary duplication between documents.\
\
\### 7.1 ORIGINAL_ASSIGNMENT.md\
\
Preserve the original employer README verbatim, including the Russian-language requirements.\
\
Separately identify the employer's additional AI transparency and Git requirements supplied in this prompt.\
\
Do not imply that these additional requirements appeared in the original README.\
\
Preserve the original repository URL, branch and commit hash.\
\
\### 7.2 STARTER_INSPECTION.md\
\
Document the verified starter structure, API contract, entity relationships, supplied assets and baseline implementation gaps.\
\
Inspect the original repository directly to verify static facts.\
\
Include the following important edge cases:\
\
\- Prices are decimal strings.\
\- API functions return references to original data.\
\- Sorting must not mutate API data.\
\- Colour IDs repeat across products.\
\- Sizes are stored separately.\
\- Some colours have no available sizes.\
\- Some colours have only one image.\
\- The cheapest colour may be unavailable.\
\- The coat is completely out of stock.\
\- Missing product lookups reject with an error.\
\- No currency is specified.\
\- No stock quantity limits are supplied.\
\
Do not make application design decisions.\
\
\### 7.3 RUNTIME_VERIFICATION.md\
\
Record the supplied Stage 00.4 runtime verification results.\
\
Clearly identify these as previously supplied verification evidence, not commands executed during the current task.\
\
Preserve the exact audit counts and distinguish successful test-runner execution from actual test coverage.\
\
Record all unresolved baseline warnings and limitations.\
\
\### 7.4 REQUIREMENTS.md\
\
Create a preliminary requirements document with:\
\
\- Project objective.\
\- Mandatory requirements.\
\- Optional requirements.\
\- Technical restrictions.\
\- Submission requirements.\
\- AI transparency requirements.\
\- Source-of-truth references.\
\
Mark the document as a preliminary extraction pending formal requirements analysis and approval.\
\
Do not invent additional requirements.\
\
\### 7.5 TECHNICAL_SPECIFICATION.md\
\
Create a minimal specification skeleton with sections for:\
\
\- Technology stack.\
\- Architecture.\
\- Routing.\
\- API integration.\
\- State management.\
\- Business logic.\
\- Persistence.\
\- Error handling.\
\- Testing.\
\- Security.\
\- Accessibility.\
\
Mark all unapproved technical choices as pending.\
\
Do not finalize the specification during Stage 00.\
\
\### 7.6 IMPLEMENTATION_PLAN.md\
\
Document the approved overall workflow:\
\
\- Stage 00 — Project initialization.\
\- Stage 01 — Requirements analysis.\
\- Stage 02 — Technical specification.\
\- Stage 03 — UI/UX design.\
\- Stage 04 — AI rules and prompts.\
\- Stage 05 — Initial implementation.\
\- Stage 06 — Developer review.\
\- Stage 07 — Testing and QA.\
\- Stage 08 — Final submission.\
\- Stage 09 — Interview preparation.\
\
Record the accelerated execution strategy that combines compatible planning stages without eliminating their deliverables.\
\
Do not create an unnecessarily elaborate ticket hierarchy for this small assignment.\
\
\### 7.7 DECISIONS.md\
\
Create a concise decision log.\
\
Record established decisions:\
\
\- Preserve the original starter repository.\
\- Use an independent solution repository.\
\- Retain the initial AI-generated implementation as the first commit.\
\- Preserve AI prompts and development rules.\
\- Require explicit approval before implementation.\
\- Retain the current Node.js environment pending further compatibility verification.\
\
Record pending decisions:\
\
\- CRA versus Vite.\
\- JavaScript versus TypeScript.\
\- Routing library.\
\- State management library.\
\- API data-fetching strategy.\
\- Styling approach.\
\- Testing approach.\
\- UI language.\
\- Currency formatting.\
\- Optional feature scope.\
\- Dependency security remediation.\
\- Remote repository visibility.\
\
Do not convert recommendations into approved decisions.\
\
\### 7.8 AI_PROMPTS.md\
\
Create an AI prompt archive containing:\
\
\- Prompt identifier.\
\- Stage.\
\- Purpose.\
\- Tool or agent.\
\- Exact prompt text.\
\- Execution outcome.\
\- Associated commit, when available.\
\
Archive the exact current prompt.\
\
If the exact earlier Antigravity inspection and runtime verification prompts are not available in the workspace or current context, create clearly marked pending entries.\
\
Do not reconstruct earlier prompts and claim that they are exact originals.\
\
Record any additional prompts used during the current task.\
\
\### 7.9 TEST_REPORT.md\
\
Create a verification report skeleton containing:\
\
\- Baseline verification reference.\
\- Functional acceptance tests.\
\- Unit tests.\
\- Integration tests.\
\- Browser tests.\
\- Error and edge-case tests.\
\- Production build verification.\
\- Fresh installation verification.\
\- Dependency security audit.\
\- Known issues.\
\
Mark all application-level tests as pending implementation.\
\
Do not report tests as passed unless they were actually executed.\
\
\### 7.10 AGENTS.md\
\
Establish repository-wide development rules covering:\
\
\- Source-of-truth hierarchy.\
\- Planning-first workflow.\
\- Approval boundaries.\
\- Stage-specific scope.\
\- Preservation of the original API contract.\
\- Clean and maintainable React code.\
\- Avoidance of unnecessary complexity.\
\- Documentation of important decisions.\
\- Exact AI prompt preservation.\
\- Honest attribution of contributions.\
\- Git commit policy.\
\- Testing and verification requirements.\
\- Security and secret handling.\
\- Visible browser verification where supported.\
\- Reporting of blockers, assumptions and limitations.\
\
The employer's requirements take precedence over proposed architecture and implementation preferences.\
\
\### 7.11 README.md\
\
Preserve the original README in docs/baseline/ORIGINAL_ASSIGNMENT.md before replacing or adapting the root README.\
\
Create a concise provisional project README containing:\
\
\- Project name.\
\- Assignment overview.\
\- Original repository attribution.\
\- Current development status.\
\- Documentation links.\
\- AI-assisted development transparency statement.\
\
Do not claim the application has been implemented.\
\
Do not add unverified setup instructions or unsupported features.\
\
\## 8. Step 00.7 — Stage Verification\
\
Verify:\
\
\- Original starter repository remains unchanged.\
\- Original commit remains 59e310f1d1339e8fd378f826d157b9580016ba3f.\
\- Solution repository is independent.\
\- Solution branch is main.\
\- Solution repository has no commits.\
\- No application features have been implemented.\
\- Original API file is unchanged.\
\- Original package configuration and lockfile are unchanged.\
\- Required documentation exists.\
\- Documentation accurately distinguishes completed, pending and unverified work.\
\- No secrets or generated dependency directories are staged or tracked.\
\- Remote status is verified or clearly marked pending.\
\- All outstanding decisions and blockers are documented.\
\
Record the results in docs/baseline/INITIALIZATION_REPORT.md.\
\
Do not create a commit.\
\
\## 9. Required Final Report\
\
Return a concise execution report containing:\
\
1\. Executive summary.\
2\. Step 00.5 results.\
3\. Step 00.6 results.\
4\. Step 00.7 results.\
5\. Final workspace directory tree.\
6\. Files created or modified.\
7\. Git repository status.\
8\. Remote repository status.\
9\. Documentation completeness.\
10\. Decisions made.\
11\. Pending decisions.\
12\. Blockers and limitations.\
13\. Acceptance verification matrix.\
14\. Stage 00 completion recommendation.\
15\. Developer defense notes.\
\
For developer defense notes, explain briefly:\
\
\- Why the original and solution repositories are separate.\
\- Why no commit has been created yet.\
\- Why git archive was used.\
\- Why AI prompts and specifications are preserved.\
\- How the initial AI implementation will be distinguished from subsequent contributions.\
\
Classify each acceptance criterion as PASS, FAIL, PENDING or NOT VERIFIED.\
\
Do not declare Stage 00 fully complete if mandatory initialization criteria remain unresolved.\
\
Complete the authorized tasks, produce the report and stop. Wait for review and approval before proceeding to Stage 01 or Stage 02.

~~~~

## Earlier Stage 00 prompts

| ID | Agent | Historical execution outcome | Commit |
|---|---|---|---|
| S00-INSPECT (00.3) | Antigravity | Static inspection documented the placeholder UI, pseudo-API, 29 product images, and missing catalogue and cart screens. [Inspection report](baseline/STARTER_INSPECTION.md) | None |
| S00-RUNTIME (00.4) | Antigravity | Development server, visible browser and production build succeeded. Jest discovered zero tests. Audit reported 112 findings (9 low, 59 moderate, 35 high, 9 critical). Fresh installation remains unverified. [Runtime report](baseline/RUNTIME_VERIFICATION.md) | None |

## S00-REMOTE — Stage 00 GitHub remote setup

Codex configured the supplied submission repository as `origin` and verified that it advertised no refs. Associated commit: none.

~~~~text
Complete the outstanding Stage 00 GitHub remote setup.



Submission repository:\
[https://github.com/Precious-gift/itcase-react-test-task.git](https://github.com/Precious-gift/itcase-react-test-task.git)

1. Verify that you are inside the independent solution repository.
2. Verify that the branch is main and no commits exist.
3. Configure the supplied GitHub repository as origin, provided no conflicting remote exists.
4. Verify remote accessibility and confirm that the remote repository is empty using git ls-remote origin.
5. Update docs/DECISIONS.md and docs/baseline/INITIALIZATION_REPORT.md with the actual results.
6. Archive this exact prompt in docs/AI_PROMPTS.md.
7. Verify that the original starter repository remains unchanged.

Do not create commits, push files, modify application code or proceed to the next stage.



Return a concise verification report, including any blockers.
~~~~

## S00-RECOVERY — Historical prompt recovery

Codex replaced both pending entries. The instruction below contains both original prompts verbatim. Associated commit: none.

````text
Complete the outstanding Stage 00 historical prompt recovery task.



I will provide the exact original prompts used for Steps 00.3 and 00.4 below.

1. Archive both prompts verbatim in docs/AI_PROMPTS.md.
2. Replace their corresponding pending entries.
3. Record their execution outcomes using the existing baseline reports.
4. Update docs/baseline/INITIALIZATION_REPORT.md and docs/DECISIONS.md to reflect the completed recovery.
5. Archive this instruction as well.
6. Perform final Stage 00 verification.

Do not modify application code, install dependencies, create commits, push files or proceed to Stage 01.



Return a concise completion report, including any outstanding blockers.

## Original Step 00.3 Prompt

\# Stage 00.3 — Starter Repository Inspection\
\
\## Role\
\
Act as a senior React developer conducting a read-only technical audit of a starter repository provided for a middle-level React developer interview assignment.\
\
\## Context\
\
This repository is the original ITCase react-test-task repository, cloned from the middle branch.\
\
The assignment is to implement a mini product catalogue with three pages: product listing, product details and shopping cart.\
\
The employer requires transparent AI-assisted development, including preservation of prompts, specifications, development rules and a Git history that clearly distinguishes the initial generated implementation from subsequent developer changes.\
\
\## Objective\
\
Inspect the entire starter repository and produce a factual technical report that will serve as the foundation for requirements analysis and technical planning.\
\
\## Strict Rules\
\
\- Operate in read-only mode.\
\- Do not create, modify, rename or delete any files.\
\- Do not install, update or remove dependencies.\
\- Do not implement any application features.\
\- Do not start the application.\
\- Do not initialize or modify Git configuration.\
\- Do not create commits or push changes.\
\- Do not modify the original API or its data structures.\
\- Do not make architectural decisions on my behalf.\
\- Distinguish verified facts from assumptions and recommendations.\
\- Reference exact file paths and line numbers wherever possible.\
\- Return the report in the conversation only.\
\- Preserve the working tree in its original clean state.\
\
\## Inspection Tasks\
\
\### 1. Repository Baseline\
\
Identify:\
\
\- Current branch.\
\- Current commit hash.\
\- Latest commit message.\
\- Repository remote.\
\- Working tree status.\
\
\### 2. Repository Structure\
\
Inspect the complete repository, excluding generated or irrelevant directories such as node_modules and .git internals.\
\
Provide a directory tree and explain the purpose of relevant files and directories.\
\
\### 3. Technology Stack\
\
Inspect package.json, package-lock.json and any configuration files.\
\
Identify:\
\
\- Framework and versions.\
\- Build tooling.\
\- Package manager.\
\- Existing dependencies.\
\- Available npm scripts.\
\- Testing infrastructure.\
\- Linting configuration.\
\- Potential compatibility concerns with Node.js v24.11.1 and npm 11.7.0.\
\
Do not resolve compatibility issues at this stage.\
\
\### 4. Existing Application\
\
Inspect the application entry point, root components, existing UI components, styles and other application files.\
\
Identify:\
\
\- What has already been implemented.\
\- What is missing.\
\- Existing reusable components.\
\- Existing routing and state management, if any.\
\- Placeholder or demonstration code.\
\- Existing errors or potential issues identifiable through static inspection.\
\
\### 5. Pseudo-API Analysis\
\
Thoroughly inspect src/services/api.js.\
\
Document:\
\
\- All exported API functions.\
\- Function parameters.\
\- Return values and data types.\
\- Asynchronous behaviour.\
\- Error and not-found behaviour.\
\- Product, colour, size and category schemas.\
\- Relationships between entities.\
\- Image path conventions.\
\- Price representation.\
\- Product availability rules.\
\- Existing edge cases in the supplied data.\
\
Provide a complete inventory of the supplied products and their colour variants, prices, available sizes and image counts.\
\
Identify any data characteristics that could affect catalogue filtering, sorting, variant selection, URL state restoration or cart management.\
\
Do not modify the API.\
\
\### 6. Example Materials and Assets\
\
Inspect the example and public directories.\
\
Identify:\
\
\- Example screenshots or reference materials.\
\- Available product images.\
\- Static assets.\
\- Existing visual expectations.\
\- Any missing or invalid asset references identifiable through static inspection.\
\
\### 7. Assignment Requirements\
\
Read the original README.md and extract:\
\
\- Mandatory functional requirements.\
\- Mandatory technical restrictions.\
\- UX requirements.\
\- Optional requirements.\
\- Submission requirements.\
\
Do not introduce additional requirements that are not present in the original assignment.\
\
\### 8. Initial Gap Analysis\
\
Compare the current implementation against the assignment requirements.\
\
Classify each requirement as:\
\
\- Implemented.\
\- Partially implemented.\
\- Not implemented.\
\- Cannot be verified through static inspection.\
\
Provide evidence for each classification.\
\
\### 9. Risks and Open Questions\
\
Identify:\
\
\- Potential technical risks.\
\- Ambiguous requirements.\
\- Dependency compatibility concerns.\
\- Data-related edge cases.\
\- Decisions requiring my approval during later planning stages.\
\
Do not implement solutions or finalize technology choices.\
\
\## Required Report Structure\
\
1\. Executive Summary\
2\. Repository Baseline\
3\. Repository Structure\
4\. Existing Technology Stack\
5\. Existing Application Analysis\
6\. Pseudo-API and Data Model Analysis\
7\. Example Materials and Assets\
8\. Extracted Assignment Requirements\
9\. Requirements Gap Analysis\
10\. Risks and Open Questions\
11\. Recommendations for Subsequent Planning\
12\. Read-Only Compliance Confirmation\
\
\## Completion Criteria\
\
Before completing the audit, verify that the Git working tree remains unchanged.\
\
Produce the complete inspection report and stop. Wait for my review and approval before performing any further work.

## Original Step 00.4 Prompt

# Stage 00.4 — Starter Application Runtime Verification

## Context

Stage 00.3 — Starter Repository Inspection has been completed and approved.



The original ITCase React interview starter repository is located in the starter directory.



Verified baseline:

- Branch: middle
- Commit: 59e310f1d1339e8fd378f826d157b9580016ba3f
- Node.js: v24.11.1
- npm: 11.7.0
- React: 18.2.0
- React Scripts: 5.0.1

## Objective

Verify the runtime behaviour and compatibility of the unchanged starter application and produce a baseline verification report.

## Strict Rules

- Do not modify application source code.
- Do not modify package.json or package-lock.json.
- Do not upgrade, replace or remove dependencies.
- Do not run npm audit fix or npm audit fix --force.
- Do not fix existing warnings or errors.
- Do not implement application features.
- Do not create documentation files yet.
- Do not change Git configuration, branches or remotes.
- Do not commit or push anything.
- Generated and ignored directories such as node_modules and build are permitted.
- If a verification command fails, capture the failure without applying fixes.
- Use a visible browser for browser-based verification.
- Distinguish actual observed results from expected behaviour.
- Return the complete report in the conversation only.

## Verification Tasks

### 1. Repository Baseline

Verify the current branch, commit hash and working tree status before execution.

### 2. Environment Verification

Verify Node.js, npm and Git versions.

### 3. Dependency Installation

Verify whether the original locked dependencies have been installed successfully.



If installation is required, use npm ci only.



Record installation results, deprecation warnings and errors.

### 4. Development Server

Execute npm start.



Record:

- Startup result.
- Compilation result.
- Local application URL.
- Terminal warnings and errors.

### 5. Browser Verification

Open the application using a visible browser.



Verify:

- The page renders successfully.
- The expected "hello there" content is displayed.
- Browser console errors and warnings.
- Any observable runtime failures.

Capture a screenshot if supported.



Stop the development server started during this verification when finished.

### 6. Production Build

Execute npm run build.



Record:

- Build result.
- Compilation warnings and errors.
- Whether the build directory was generated.

### 7. Test Runner

Execute:



npm test -- --watchAll=false --passWithNoTests



Record the result and clearly distinguish test-runner execution from actual application test coverage.

### 8. Dependency Audit

Execute npm audit.



Record the vulnerability counts by severity and relevant dependency concerns.



Do not apply any fixes.

### 9. Repository Integrity

Verify that:

- The original commit hash remains unchanged.
- No tracked files have been modified.
- No unexpected untracked files have been created.
- No commits have been created.

## Required Report Structure

1. Executive Summary
2. Environment Verification
3. Dependency Installation Results
4. Development Server Results
5. Browser Verification Results
6. Production Build Results
7. Test Runner Results
8. Dependency Security Audit
9. Identified Warnings, Errors and Risks
10. Repository Integrity Verification
11. Final Verification Matrix
12. Recommendations for Subsequent Planning

Classify each verification task as PASS, PASS WITH WARNINGS, FAIL or NOT VERIFIED.



Provide actual command outputs or relevant excerpts as evidence.

## Completion Criteria

Produce the complete verification report and stop.



Do not resolve identified issues or proceed to Stage 00.5 without my explicit approval.

````

## S01-02 — Requirements and specification

Agent: Codex. Outcome: planning documents prepared for review. Associated commit: none.

~~~~text
\# Combined Stages 01 and 02 — Requirements Analysis and Technical Specification\
\
\## 1. Objective\
\
Act as a senior React developer and software architect. Complete the requirements analysis and technical specification for the ITCase React developer interview assignment.\
\
Stage 00 is completed and approved. The submission deadline is today. Prioritize simplicity, correctness, maintainability and efficient execution.\
\
Read AGENTS.md and all existing project documentation before starting.\
\
\## 2. Execution Rules\
\
\- Follow the established source-of-truth hierarchy.\
\- Treat the employer's original assignment as the primary requirements source.\
\- Preserve the original starter repository and pseudo-API.\
\- Only inspect source code and update planning documentation.\
\- Do not implement features, install dependencies or modify package configuration.\
\- Do not create commits or push changes.\
\- Document important decisions and their rationale.\
\- Archive this exact prompt in docs/AI_PROMPTS.md.\
\- Avoid unnecessary abstractions and excessive documentation.\
\- Stop after completing Stages 01 and 02.\
\
\## 3. Approved Technology Stack\
\
The user has approved:\
\
\- React 18.\
\- JavaScript and JSX.\
\- Vite, replacing Create React App.\
\- React Router DOM.\
\- Redux Toolkit.\
\- React Redux.\
\- TanStack Query.\
\- CSS Modules.\
\- Vitest.\
\- React Testing Library.\
\- ESLint.\
\- Prettier.\
\- npm.\
\
Identify compatible dependency versions for React 18 and Node.js v24.11.1. Distinguish verified compatibility from assumptions.\
\
Document the purpose and rationale of each technology.\
\
Do not introduce additional dependencies unless justified. Record any additional dependency proposals for review.\
\
\## 4. Stage 01 — Requirements Analysis\
\
Update docs/REQUIREMENTS.md with:\
\
\- Project objective and scope.\
\- All mandatory employer requirements.\
\- Both optional requirements.\
\- Technical restrictions.\
\- Submission and AI transparency requirements.\
\- Unique requirement identifiers.\
\- Measurable acceptance criteria.\
\- Important edge cases.\
\- Requirements traceability matrix.\
\
Cover the catalogue, product details, shopping cart, navigation, loading states, error states, empty states and missing-product handling.\
\
Verify requirements and acceptance examples against the actual original API data.\
\
Include these important scenarios:\
\
\- Ascending catalogue order: product IDs 5, 2, 1, 4, 3, 6.\
\- Descending order is the reverse.\
\- In-stock filtering returns products 1 through 5.\
\- Product 6 is completely unavailable.\
\- Products 1 and 4 have unavailable cheapest colours.\
\- Some colours have only one image.\
\- Changing colour can invalidate the selected size.\
\- Identical cart combinations increment quantity.\
\- Different colour or size combinations remain separate cart lines.\
\- Cart contents survive page reload.\
\- Invalid product IDs produce the required not-found experience.\
\
Distinguish employer requirements from our implementation decisions and additional quality measures.\
\
\## 5. Stage 02 — Technical Specification\
\
\### 5.1 Architecture\
\
Design a lightweight, feature-based React architecture.\
\
Specify the exact proposed source directory structure and responsibilities of:\
\
\- Application setup and providers.\
\- Routing and shared layout.\
\- Pages.\
\- Feature components.\
\- Shared components.\
\- Original API service.\
\- Query hooks.\
\- Redux store and cart slice.\
\- Business logic utilities.\
\- Persistence.\
\- Styles.\
\- Tests.\
\
Avoid enterprise architecture patterns that are disproportionate to this assignment.\
\
\### 5.2 Routing\
\
Define:\
\
\- / — Product catalogue.\
\- /products/:productId — Product details.\
\- /cart — Shopping cart.\
\- Fallback route — Page not found.\
\
Include shared cart navigation, direct URL access, browser navigation, search parameters and deployment considerations.\
\
\### 5.3 State Ownership\
\
Use:\
\
\- TanStack Query for asynchronous catalogue data.\
\- Redux Toolkit for shared cart state.\
\- URL search parameters for selected colour and size.\
\- Local React state for gallery selection and catalogue controls.\
\- Derived values for filtering, sorting, quantities and monetary totals.\
\- localStorage for cart persistence.\
\
Specify query keys, caching, retry behaviour, Redux state schema, actions, selectors and persistence strategy.\
\
Avoid duplicated sources of truth.\
\
\### 5.4 Approved Business Logic\
\
Catalogue:\
\
\- Russian-language interface.\
\- Responsive desktop and mobile layouts.\
\- Display product image, name and minimum price.\
\- Use the first image of the first colour as the representative image.\
\- Search using trimmed, case-insensitive partial name matching.\
\- Preserve original API order by default.\
\- Sort numerically using minimum price across all colours, including unavailable colours.\
\- A product is in stock when at least one colour has an available size.\
\- Search, filtering and sorting must work together.\
\- Never mutate original API arrays or objects.\
\
Product details:\
\
\- Default to the first available colour, or the first colour if all are unavailable.\
\- Do not automatically select a size unless restoring a valid URL selection.\
\- Display all global sizes as separate buttons.\
\- Disable unavailable sizes.\
\- Preserve selected size when changing colour only if it remains available.\
\- Reset gallery selection when changing colour.\
\- Implement image switching without a third-party gallery library.\
\- Require a valid colour and available size before adding to the cart.\
\- Each add action adds exactly one unit.\
\- Display the required missing-product message and back link.\
\
Shopping cart:\
\
\- Identify each line using product ID, colour ID and size ID.\
\- Increment quantity when an identical combination is added.\
\- Maintain a minimum quantity of one.\
\- Provide explicit removal.\
\- Do not invent inventory quantity limits.\
\- Display all required cart line information.\
\- Display aggregate quantity and total cost in shared cart navigation.\
\- Persist cart contents in localStorage.\
\- Safely handle malformed or invalid persisted data.\
\- Use the original API as the source of catalogue information.\
\
Prices:\
\
\- Convert decimal price strings into integer minor units for arithmetic.\
\- Display prices to two decimal places.\
\- Do not invent an unspecified currency.\
\- Define safe quantity limits for numeric correctness.\
\- Document subtotal, discount, rounding and final total calculations.\
\
\### 5.5 Approved Optional Features\
\
Implement both bonus features in the specification.\
\
URL restoration:\
\
\- Persist selected colour and size through URL search parameters.\
\- Restore valid selections after reload or direct navigation.\
\- Safely handle invalid and unavailable selections.\
\- Avoid synchronization loops.\
\
Promotional code:\
\
\- SALE10 provides a 10% discount.\
\- No discount stacking.\
\- Provide clear invalid-code feedback.\
\- Recalculate discounts when cart contents change.\
\- Prevent negative payable totals.\
\
Specify discount rounding, promo-code persistence and consistency between header and cart totals. Document these details as proposed decisions for review.\
\
\### 5.6 Error Handling and Accessibility\
\
Specify handling for:\
\
\- Loading and API rejection.\
\- Missing products and unknown routes.\
\- Empty search results and empty carts.\
\- Invalid URL parameters.\
\- Unavailable variants.\
\- Malformed localStorage.\
\- Invalid quantities and promotional codes.\
\- Image loading failures.\
\- Unexpected application errors.\
\
Include semantic HTML, keyboard accessibility, visible focus indicators, accessible labels and responsive layouts.\
\
Use controlled mocks to test API failures. Do not modify the original API to introduce artificial failures.\
\
\### 5.7 Dependency Security\
\
Document the original 112 dependency audit findings.\
\
Plan the CRA-to-Vite migration, clean dependency installation, compatibility verification and subsequent security audit.\
\
Do not claim that Vite automatically eliminates all vulnerabilities.\
\
Do not perform automatic forced audit fixes.\
\
\### 5.8 Testing Strategy\
\
Define unit, component, integration and visible browser verification covering:\
\
\- Price conversion and calculations.\
\- Search, filtering and sorting.\
\- Product variant selection.\
\- Cart identity and quantity management.\
\- Cart persistence and restoration.\
\- URL restoration.\
\- Promo-code calculations.\
\- Loading, error and empty states.\
\- Missing products.\
\- Desktop and mobile layouts.\
\
Include final verification commands for clean installation, linting, automated tests, production build and dependency audit.\
\
\## 6. Implementation Plan\
\
Update docs/IMPLEMENTATION_PLAN.md with sequential work packages:\
\
1\. Toolchain and application foundation.\
2\. Shared layout and routing.\
3\. API integration and business logic utilities.\
4\. Product catalogue.\
5\. Product details.\
6\. Redux cart and persistence.\
7\. Shopping cart page.\
8\. Optional features.\
9\. Responsive styling and accessibility.\
10\. Automated tests and initial verification.\
\
Define completion criteria and dependencies.\
\
Preserve the requirement that the initial AI-generated implementation becomes the first commit. Subsequent changes must be separately committed and accurately attributed.\
\
\## 7. Documentation Deliverables\
\
Update:\
\
\- docs/REQUIREMENTS.md\
\- docs/TECHNICAL_SPECIFICATION.md\
\- docs/IMPLEMENTATION_PLAN.md\
\- docs/DECISIONS.md\
\- docs/TEST_REPORT.md\
\- docs/AI_PROMPTS.md\
\
Record explicitly approved decisions as approved.\
\
Record newly introduced decisions, assumptions and deviations as pending review.\
\
Preserve all baseline evidence.\
\
\## 8. Final Verification\
\
Verify that:\
\
\- The original starter repository remains unchanged.\
\- The solution repository has zero commits.\
\- Application source files remain unchanged.\
\- The original API remains unchanged.\
\- Package configuration and lockfile remain unchanged.\
\- All mandatory and optional requirements are covered.\
\- Requirements are traceable to their sources.\
\- Important edge cases are addressed.\
\- All planning deliverables are complete.\
\- The exact current prompt is archived.\
\
\## 9. Final Report\
\
Return a concise report containing:\
\
1\. Requirements coverage.\
2\. Selected dependency versions and compatibility findings.\
3\. Proposed architecture and directory structure.\
4\. Routing and state ownership.\
5\. Cart schema and persistence strategy.\
6\. Business logic decisions.\
7\. Implementation sequence.\
8\. Testing strategy.\
9\. Documentation files updated.\
10\. New decisions requiring approval.\
11\. Risks, blockers and limitations.\
12\. Acceptance verification matrix.\
13\. Developer defense notes.\
14\. Stage completion recommendation.\
\
Keep the report focused on information needed for approval. Reference detailed documentation instead of repeating its entire contents.\
\
For developer defense notes, briefly explain the architectural choices and important business logic in beginner-friendly language.\
\
Stop and wait for approval before proceeding to Stages 03 and 04.

~~~~

Continuation instruction (same scope, agent and outcome):

~~~~text
continue executing.
~~~~


## S03-04 — UI/UX specification and AI development rules

Agent: Codex. Outcome: UI specification authored, AI development rules finalized, and planning approvals and verification evidence synchronized. Associated commit: none.

Exact user message, including supplied Markdown escaping:

~~~~text
\# Combined Stages 03 and 04 — UI/UX Specification and AI Development Rules\
\
\## 1. Objective\
\
Complete the UI/UX specification and finalize the AI development rules for the ITCase React interview assignment.\
\
Stages 00, 01 and 02 are completed and approved. All outstanding technical decisions from Stages 01 and 02 have also been approved, including dependency pins, supporting development packages, numeric safety, query caching, URL normalization, cart recovery and promotional code behavior.\
\
Read AGENTS.md and the existing project documentation before starting.\
\
The submission deadline is today. Keep the specification practical, concise and implementation-ready.\
\
\## 2. Execution Rules\
\
\- Work within the solution repository.\
\- Follow the established source-of-truth hierarchy.\
\- Preserve the original starter repository and API.\
\- Do not modify application source code.\
\- Do not install dependencies or modify package configuration.\
\- Do not create commits or push changes.\
\- Archive this exact prompt in docs/AI_PROMPTS.md.\
\- Document important decisions and their rationale.\
\- Do not reopen previously approved decisions without a demonstrated conflict.\
\- Stop after completing Stages 03 and 04.\
\
\## 3. Stage 03 — UI/UX Specification\
\
Create docs/UI_UX_SPECIFICATION.md.\
\
\### 3.1 Approved Visual Direction\
\
Use a modern, light minimalist e-commerce design.\
\
The employer prioritizes functionality, maintainability and code quality over elaborate visual design.\
\
Approved design foundation:\
\
\- Background: #F5F5F5.\
\- Surface: #FFFFFF.\
\- Primary text and actions: #171717.\
\- Muted text: #737373.\
\- Success: #15803D.\
\- System sans-serif font stack.\
\- Subtle rounded corners.\
\- Minimal CSS transitions.\
\- Desktop-first responsive layout.\
\- Russian-language interface.\
\- CSS Modules with shared global design tokens.\
\- Accessible keyboard navigation and visible focus indicators.\
\
Define complementary border, error, warning, hover, disabled and focus tokens.\
\
Verify accessible colour contrast and adjust individual tokens where necessary. Document adjustments.\
\
Specify spacing, typography, container widths, breakpoints, image proportions and reusable component styling.\
\
Avoid unnecessary design complexity, external UI libraries, decorative animations and additional dependencies.\
\
\### 3.2 Shared Application Layout\
\
Specify:\
\
\- Shared header on every page.\
\- Catalogue navigation.\
\- Cart navigation showing aggregate quantity and payable total.\
\- Responsive content container.\
\- Consistent page headings.\
\- Accessible navigation and focus behavior.\
\
\### 3.3 Product Catalogue\
\
Define the desktop and mobile layouts for:\
\
\- Page heading.\
\- Product name search.\
\- In-stock checkbox.\
\- Price sorting control.\
\- Responsive product grid.\
\- Product image, name and minimum price.\
\- Product availability indication.\
\- Product detail navigation.\
\
Specify loading, error, empty results and image fallback states.\
\
Search, filtering and sorting must work together.\
\
\### 3.4 Product Details\
\
Use a two-column desktop layout and stacked mobile layout.\
\
Specify:\
\
\- Back-to-catalogue navigation.\
\- Main product image.\
\- Clickable image thumbnails.\
\- Product name, description and selected colour price.\
\- Colour selection controls with accessible names.\
\- All global sizes as separate buttons.\
\- Selected, available and unavailable size states.\
\- Add-to-cart button.\
\- Successful add-to-cart feedback.\
\- Completely unavailable product state.\
\- Missing-product state and back link.\
\
Follow the approved variant selection, gallery and URL restoration rules.\
\
Do not introduce a third-party gallery library.\
\
\### 3.5 Shopping Cart\
\
Use cart items on the left and an order summary on the right on desktop. Stack these sections on mobile.\
\
Each cart line must display:\
\
\- Product image and name.\
\- Selected colour and size.\
\- Unit price.\
\- Quantity controls.\
\- Line subtotal.\
\- Remove action.\
\
The order summary must display:\
\
\- Subtotal.\
\- Promotional code input.\
\- Apply and remove promotional code actions.\
\- Discount when applicable.\
\- Final payable total.\
\
Specify empty-cart, loading, API failure, invalid promotional code, numeric limit and persistence failure states.\
\
Do not add checkout, payment, authentication or functionality outside the approved scope.\
\
\### 3.6 Responsive Design and Accessibility\
\
Define responsive behavior for desktop, tablet and mobile.\
\
Ensure:\
\
\- No horizontal overflow.\
\- Appropriate touch target sizes.\
\- Semantic HTML.\
\- Accessible form labels.\
\- Visible keyboard focus.\
\- Meaningful image alternative text.\
\- Selected and disabled states that do not rely on colour alone.\
\- Accessible feedback for cart actions and errors.\
\- Reduced-motion support where applicable.\
\
\### 3.7 UI Acceptance Criteria\
\
Provide measurable UI acceptance criteria linked to the existing requirement identifiers.\
\
Include concise textual wireframes or layout descriptions for all three pages.\
\
Do not create separate image assets or elaborate design mockups.\
\
\## 4. Stage 04 — AI Development Rules\
\
Review and finalize AGENTS.md using the approved requirements, technical specification, UI/UX specification and implementation plan.\
\
Include enforceable rules covering:\
\
\### Implementation Standards\
\
\- Use the approved technology stack and architecture.\
\- Preserve the original API data structure.\
\- Do not mutate API objects or arrays.\
\- Follow approved state ownership boundaries.\
\- Prefer readable, focused components and pure business logic utilities.\
\- Avoid unnecessary abstractions, dependencies and scope expansion.\
\- Handle loading, error, empty and invalid states.\
\- Use Russian for user-facing interface text and English for code identifiers and technical documentation.\
\
\### Testing Standards\
\
\- Test business logic and important user flows.\
\- Follow the approved testing strategy.\
\- Use controlled mocks for API failures.\
\- Verify desktop and mobile layouts through visible browser testing.\
\- Never claim that an unexecuted test passed.\
\- Record actual commands, outcomes and unresolved findings.\
\
\### Documentation Standards\
\
\- Maintain requirements traceability.\
\- Document significant implementation decisions and deviations.\
\- Keep specifications synchronized with approved changes.\
\- Archive exact AI prompts and accurately record AI-assisted work.\
\- Avoid redundant documentation.\
\
\### Git and AI Attribution Rules\
\
\- The initial AI-generated implementation must become the first commit.\
\- Include the initial implementation and supporting documentation in that commit.\
\- Subsequent changes must be recorded in separate meaningful commits.\
\- Accurately distinguish developer-authored and AI-assisted changes.\
\- Never fabricate manual contributions.\
\- Do not rewrite or squash history to conceal AI involvement.\
\- Do not push without explicit authorization.\
\
\### Execution Boundaries\
\
\- Follow the approved implementation sequence.\
\- Verify completion criteria for each work package.\
\- Resolve routine implementation details within the approved specification.\
\- Escalate material architectural changes, scope changes and genuine blockers.\
\- Do not silently override approved decisions.\
\
\## 5. Documentation Updates\
\
Create or update:\
\
\- docs/UI_UX_SPECIFICATION.md\
\- AGENTS.md\
\- docs/DECISIONS.md\
\- docs/IMPLEMENTATION_PLAN.md\
\- docs/TEST_REPORT.md\
\- docs/AI_PROMPTS.md\
\
Update other planning documents only where necessary to maintain consistency.\
\
Record the previously pending Stage 01 and 02 decisions as approved.\
\
Record the approved light minimalist design and layout decisions.\
\
Clearly distinguish any newly introduced material decisions requiring approval.\
\
\## 6. Final Verification\
\
Confirm:\
\
\- All three pages have implementation-ready UI specifications.\
\- Mandatory and optional features are represented.\
\- Responsive behavior and accessibility are specified.\
\- UI acceptance criteria are traceable.\
\- AI development rules are finalized.\
\- Employer submission and attribution requirements are preserved.\
\- Original starter repository remains unchanged.\
\- Application source, API, manifest and lockfile remain unchanged.\
\- Solution repository still has zero commits and an empty index.\
\- The exact current prompt is archived.\
\
\## 7. Final Report\
\
Return a concise report containing:\
\
1\. UI/UX specification summary.\
2\. Final design tokens and responsive breakpoints.\
3\. Page layouts and interaction states.\
4\. Finalized AI development rules.\
5\. Documentation files created or updated.\
6\. Acceptance verification matrix.\
7\. New decisions requiring approval, if any.\
8\. Risks, blockers and limitations.\
9\. Stage completion recommendation.\
\
Reference detailed documentation instead of reproducing its entire contents.\
\
Stop and wait for approval before Stage 05 — Initial Implementation.
~~~~

## S05 — Initial AI-generated implementation

Agent: Codex. Outcome: initial implementation, automated tests, runtime and visible browser verification, and Stage 05 documentation. Associated commit: the root commit titled `feat: initial AI-generated product catalogue implementation` that introduces this entry. [Verification report](TEST_REPORT.md#stage-05-work-packages)

Exact user message, including supplied Markdown escaping:

~~~~text
\# Stage 05 — Initial AI-Generated Implementation\
\
\## 1. Objective\
\
Act as a senior React developer and implement the complete ITCase React interview assignment.\
\
Stages 00–04 are formally approved. The submission deadline is today.\
\
All mandatory requirements, both optional features, technical decisions, UI/UX specifications and development rules have been approved.\
\
You are authorized to implement, install dependencies, execute tests, perform initial browser verification and create the initial AI-generated Git commit.\
\
\## 2. Source of Truth\
\
Before implementation, read:\
\
\- AGENTS.md\
\- README.md\
\- docs/baseline/ORIGINAL_ASSIGNMENT.md\
\- docs/REQUIREMENTS.md\
\- docs/TECHNICAL_SPECIFICATION.md\
\- docs/UI_UX_SPECIFICATION.md\
\- docs/IMPLEMENTATION_PLAN.md\
\- docs/DECISIONS.md\
\- docs/TEST_REPORT.md\
\- docs/AI_PROMPTS.md\
\
Follow the established source-of-truth hierarchy.\
\
Record Stages 03 and 04 as approved and archive this exact prompt.\
\
Do not repeat the planning process or reopen approved decisions without a demonstrated conflict.\
\
\## 3. Execution Rules\
\
\- Work exclusively within the solution repository.\
\- Preserve the original starter repository.\
\- Preserve src/services/api.js unchanged.\
\- Follow the approved architecture, technology stack and UI/UX specification.\
\- Execute all ten work packages sequentially.\
\- Verify each work package against its completion criteria before proceeding.\
\- Resolve routine implementation issues autonomously.\
\- Stop for approval only when encountering a genuine blocker, material architectural deviation or scope change.\
\- Prioritize correctness, readability and maintainability.\
\- Avoid unnecessary abstractions, dependencies and features.\
\- Document significant decisions and implementation details.\
\- Keep progress reports concise.\
\- Do not push to GitHub.\
\
\## 4. Implementation Work Packages\
\
\### WP01 — Toolchain and Application Foundation\
\
\- Migrate Create React App to Vite.\
\- Install the approved dependency versions and supporting packages.\
\- Configure React, Vite, ESLint, Prettier, Vitest and React Testing Library.\
\- Replace the legacy ReactDOM.render entry point.\
\- Configure the Russian-language HTML document and required metadata.\
\- Preserve all original product image assets.\
\- Verify clean installation and development server startup.\
\- Perform a dependency audit and record the results.\
\- Do not use forced audit fixes.\
\
\### WP02 — Shared Layout and Routing\
\
\- Implement the approved feature-based directory structure.\
\- Configure React Router, Redux and TanStack Query providers.\
\- Implement shared navigation and responsive application layout.\
\- Configure the catalogue, product details, cart and fallback routes.\
\- Ensure cart quantity and payable total are accessible from every page.\
\
\### WP03 — API Integration and Business Logic\
\
\- Integrate the original asynchronous API.\
\- Implement approved query caching and error handling.\
\- Implement reusable product availability, search, sorting and monetary calculation utilities.\
\- Preserve API immutability.\
\- Implement approved integer arithmetic and numeric safety rules.\
\- Add focused unit tests.\
\
\### WP04 — Product Catalogue\
\
Implement all catalogue requirements and approved UI states.\
\
Ensure search, stock filtering and price sorting work together.\
\
Verify the expected sorting order, minimum-price rules and stock-filter results against the original API fixtures.\
\
\### WP05 — Product Details\
\
Implement the approved product details layout, gallery, colour selection, size selection and add-to-cart controls.\
\
Handle unavailable variants, single-image colours, invalid product IDs and missing-product states.\
\
Implement URL-based variant restoration according to the approved normalization and browser history rules.\
\
\### WP06 — Redux Cart and Persistence\
\
Implement the approved Redux cart schema, actions, selectors and versioned localStorage persistence.\
\
Enforce composite cart identity, quantity constraints, numeric safety and valid variant selection.\
\
Implement safe cart restoration and reconciliation without losing saved data during API failures.\
\
Ensure storage failures do not crash the application.\
\
\### WP07 — Shopping Cart Page\
\
Implement all required cart information, quantity controls, removal actions and order summary.\
\
Ensure header and cart totals use the same calculation logic.\
\
Handle empty, loading, error and persistence failure states.\
\
\### WP08 — Optional Features\
\
Complete and verify both approved bonuses:\
\
\- URL-based colour and size restoration.\
\- SALE10 promotional code.\
\
Follow the approved discount calculation, rounding, persistence and removal rules.\
\
\### WP09 — Responsive Styling and Accessibility\
\
Implement the approved light minimalist design using CSS Modules and shared design tokens.\
\
Follow the approved responsive breakpoints, typography, spacing, colour palette and page layouts.\
\
Ensure keyboard accessibility, visible focus, meaningful labels, appropriate touch targets and accessible feedback.\
\
Verify reflow at 320 px without horizontal overflow.\
\
\### WP10 — Automated Tests and Initial Verification\
\
Complete the approved automated testing strategy.\
\
Cover:\
\
\- Search, filtering and sorting.\
\- Product availability and minimum prices.\
\- Gallery and variant selection.\
\- URL restoration and browser navigation.\
\- Cart identity, quantities and removal.\
\- Cart persistence and recovery.\
\- Monetary calculations and numeric limits.\
\- Promotional code behavior.\
\- Loading, error, empty and missing-product states.\
\
Use controlled API mocks where necessary without modifying the original API.\
\
\## 5. Runtime Verification\
\
Execute and record the actual results of:\
\
\- Clean dependency installation using the generated lockfile.\
\- ESLint.\
\- Automated tests.\
\- Production build.\
\- Dependency audit.\
\- Development server startup.\
\- Production preview startup.\
\
Perform initial end-to-end verification using a visible browser.\
\
Do not substitute a headless browser for the required visible browser verification.\
\
Check desktop and mobile layouts and complete a shopping flow from catalogue to product selection, cart, promotional code application and page reload.\
\
Inspect browser console errors.\
\
If visible browser access is unavailable, report the limitation explicitly and leave the affected checks unverified.\
\
Fix implementation defects discovered during this stage and rerun affected checks.\
\
Never claim that an unexecuted check passed.\
\
\## 6. Documentation\
\
Update the README with accurate setup instructions, available commands, implemented features, architecture overview and relevant limitations.\
\
Update:\
\
\- docs/IMPLEMENTATION_PLAN.md\
\- docs/DECISIONS.md\
\- docs/TEST_REPORT.md\
\- docs/AI_PROMPTS.md\
\
Update other specifications only where necessary to record approved or non-material implementation details.\
\
Record actual test evidence, dependency audit findings, deviations and unresolved issues.\
\
Maintain requirements traceability.\
\
\## 7. Initial AI-Generated Commit\
\
After completing implementation and verification:\
\
\- Confirm the original starter repository remains unchanged.\
\- Confirm the original API remains byte-for-byte identical to the baseline.\
\- Confirm no secrets, node_modules, build outputs or unnecessary temporary files are staged.\
\- Review the complete staged changes.\
\- Include the application, tests, lockfile, specifications and AI provenance documentation.\
\
Create exactly one initial commit using:\
\
feat: initial AI-generated product catalogue implementation\
\
This commit must accurately represent the initial AI-generated implementation.\
\
Do not fabricate developer-authored contributions.\
\
Do not create additional commits, amend history or push to GitHub.\
\
If a material blocker prevents completion, stop and report it before creating the commit.\
\
\## 8. Final Report\
\
Return a concise report containing:\
\
1\. Completion status of all ten work packages.\
2\. Mandatory and optional requirement coverage.\
3\. Implemented architecture and important source files.\
4\. Actual dependency versions and audit results.\
5\. Automated test results.\
6\. Build and runtime verification results.\
7\. Visible browser verification results.\
8\. Implementation decisions and deviations.\
9\. Documentation updates.\
10\. Initial commit hash and repository status.\
11\. Remaining defects, risks, blockers and unverified checks.\
12\. Important developer defense notes.\
13\. Instructions for manually launching and reviewing the application.\
14\. Stage completion recommendation.\
\
For developer defense notes, identify the important source files and business logic that the developer should personally understand and review.\
\
Stop after Stage 05 and wait for approval before Stage 06 — Developer Review.
~~~~

## S06 — DEV-001 browser translation runtime error

The developer discovered, reported and personally verified the defect fix. Codex assisted with investigation, implementation and verification. Associated commit: `fix: stabilize translated product variant controls`. [DEV-001 verification](TEST_REPORT.md#stage-06--dev-001-browser-translation)

Exact user message:

~~~~text
# Stage 06 — DEV-001: Browser Translation Runtime Error

During personal developer review, the developer discovered a runtime error when changing a product colour while Chrome's automatic translation was enabled from Russian to English.



Error:



Uncaught NotFoundError: Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.



The stack trace identifies a span inside a button within VariantPicker.jsx, rendered by ProductPage.jsx.



The developer confirmed that the error does not occur when the application remains in its original Russian language.

## Tasks

1. Read AGENTS.md and the relevant project specifications.
2. Archive this exact prompt in docs/AI_PROMPTS.md.
3. Inspect VariantPicker.jsx, ProductPage.jsx and related rendering logic.
4. Investigate how Chrome Translate's DOM modifications interact with React reconciliation.
5. Identify the exact vulnerable rendering pattern where possible.
6. Implement the smallest maintainable fix that makes the affected rendering resilient to browser translation.
7. Inspect similar rendering patterns elsewhere and report any related risks.
8. Preserve the existing UI, accessibility, business logic and architecture.
9. Add an appropriate regression test, simulating external DOM modifications if necessary.
10. Run linting, automated tests and the production build.
11. Attempt visible Chrome verification with translation enabled and disabled. Explicitly report any verification that cannot be performed.
12. Document DEV-001, its cause, fix and verification evidence.

Do not disable browser translation globally, suppress the exception, monkey-patch DOM methods or introduce unnecessary dependencies.



Record the defect as discovered by the developer and the investigation and implementation as AI-assisted.



Do not modify unrelated features, update dependencies, create commits or push changes.



Return a concise report explaining:

- Root cause and supporting evidence.
- Before-and-after code.
- Why the fix works.
- Files modified.
- Regression test results.
- Remaining limitations.
- Manual verification steps for the developer.

Stop and wait for developer review.
~~~~

## S06-07 — Accelerated defect remediation and adversarial QA

Developer reports: DEV-002 and DEV-005. The developer personally verified DEV-001. Codex performed the follow-up investigation, implementation and QA. Associated commits are identified in the verification record.

Exact user message, including Markdown escapes:

~~~~text
\# Accelerated Stages 06 and 07 — Defect Remediation and Adversarial QA\
\
\## Objective\
\
Act as a senior React developer, adversarial QA engineer and application security reviewer.\
\
The submission deadline is within one hour, and remaining Codex usage is limited.\
\
Prioritize finding and fixing genuine defects efficiently. Do not assume the application works simply because existing automated tests pass.\
\
Read AGENTS.md and consult existing specifications and verification records as needed. Do not repeat completed planning work.\
\
\## Execution Rules\
\
\- Preserve the original starter repository and API.\
\- Preserve the initial AI-generated root commit.\
\- Archive this exact prompt.\
\- Work autonomously through investigation, remediation and verification.\
\- Avoid unnecessary clarification requests, lengthy reports and repeated repository-wide scans.\
\- Reuse existing tests, tooling and browser sessions.\
\- Do not redesign or refactor working features unnecessarily.\
\- Prioritize mandatory requirements and submission readiness.\
\- Do not push to GitHub.\
\
\## Phase 1 — Resolve Known Defects\
\
\### DEV-001 — Colour selection crash\
\
The developer has personally verified the existing fix.\
\
Review the pending changes and create a separate commit containing the fix, regression test and supporting documentation.\
\
Accurately attribute discovery to the developer and implementation to AI assistance.\
\
\### DEV-002 — Header cart total not updating\
\
The developer observed that changing an item's quantity on the cart page does not immediately update the total displayed in the navigation header.\
\
Investigate and reproduce with Chrome translation both enabled and disabled.\
\
Inspect Redux subscriptions, selectors, derived totals, query state and dynamic text rendering.\
\
Identify and fix the actual root cause.\
\
Verify that the header quantity and payable total immediately reflect additions, quantity changes, removals and promotional code changes without requiring refresh.\
\
\### DEV-005 — Cart stuck loading after refresh\
\
The developer observed that ordinary and hard refreshes can leave the navigation displaying "cart.loading..." indefinitely.\
\
Investigate initialization, query lifecycle, persisted-cart hydration, reconciliation, loading-state conditions and translation-related rendering.\
\
Test normal refresh, hard refresh, direct cart navigation and reopening the application with persisted cart contents.\
\
Ensure successful API requests resolve the loading state, failed requests provide recoverable error states, and saved cart contents are not lost.\
\
Add focused regression tests for both defects.\
\
\### DEV-003 — Favicon 404\
\
Resolve the missing favicon using a minimal appropriate local asset. Do not introduce external dependencies.\
\
\### DEV-004 — Dependency vulnerabilities\
\
Review the existing audit findings.\
\
Investigate compatible patched versions for affected dependencies, prioritizing production vulnerabilities and critical development vulnerabilities.\
\
Apply targeted updates where safe.\
\
Do not use npm audit fix --force.\
\
Verify compatibility and record unresolved findings accurately.\
\
\## Phase 2 — Adversarial Application Audit\
\
Approach the application as a skeptical employer evaluating a middle-level React developer.\
\
Actively attempt to break the application rather than merely demonstrating happy paths.\
\
Use the visible browser and actual application behavior as primary evidence. Supplement browser testing with targeted source inspection and automated tests.\
\
Prioritize the following attack surfaces:\
\
\### Catalogue\
\
\- Combined search, filtering and sorting.\
\- Empty and whitespace-only searches.\
\- Rapid control changes.\
\- Sold-out products and unavailable cheapest colours.\
\- Repeated navigation between pages.\
\
\### Product Details\
\
\- Rapid colour, size and image changes.\
\- Switching between compatible and incompatible sizes.\
\- Completely unavailable products.\
\- Single-image galleries.\
\- Invalid product IDs.\
\- Invalid, duplicated and unavailable URL parameters.\
\- Browser Back and Forward.\
\- Repeated add-to-cart actions.\
\
\### Cart\
\
\- Duplicate and distinct product combinations.\
\- Rapid quantity changes.\
\- Invalid quantity input.\
\- Minimum quantity and removal.\
\- Header and cart synchronization.\
\- Ordinary refresh and hard refresh.\
\- Direct navigation to the cart.\
\- Empty cart transitions.\
\- Corrupted and stale localStorage.\
\- API loading and failure during cart restoration.\
\
\### Promotional Code\
\
\- Valid and invalid codes.\
\- Repeated application.\
\- Quantity changes after applying a discount.\
\- Removing the code.\
\- Persistence after refresh.\
\- Emptying the cart.\
\- Header and cart total consistency.\
\
\### Browser Translation\
\
\- Repeat critical product and cart interactions with Chrome translation enabled and disabled.\
\- Inspect dynamic labels, cart badge, prices, quantities, discounts and conditional rendering.\
\- Detect stale displayed values and reconciliation exceptions.\
\- Do not disable translation globally or monkey-patch DOM methods.\
\
\### General UX\
\
\- Runtime errors and console warnings.\
\- Broken images and links.\
\- Loading states that never resolve.\
\- Keyboard navigation.\
\- Mobile overflow at approved breakpoints.\
\- Unresponsive or misleading controls.\
\
\### Code Quality and Security\
\
Perform a focused review for:\
\
\- Incorrect state ownership.\
\- Stale derived state.\
\- API mutation.\
\- Unsafe monetary arithmetic.\
\- Unhandled promises.\
\- Effect dependency problems.\
\- Rendering loops.\
\- Unsafe persistence handling.\
\- Exposed secrets.\
\- Unsafe HTML rendering.\
\- Unnecessary dependencies.\
\
Do not spend time on speculative issues unsupported by evidence.\
\
\## Phase 3 — Remediation\
\
Classify findings as Critical, High, Medium or Low.\
\
Fix all reproducible Critical and High defects within scope.\
\
Fix Medium defects and straightforward Low defects where doing so is safe and efficient.\
\
For each confirmed defect:\
\
\- Record reproduction steps.\
\- Identify the root cause.\
\- Implement a minimal maintainable fix.\
\- Add or update regression tests where appropriate.\
\- Verify the corrected behavior.\
\
Do not introduce unrelated features or major architectural changes.\
\
Keep genuine subsequent changes in separate meaningful Git commits with accurate AI attribution.\
\
\## Phase 4 — Final Verification\
\
Run one complete final verification pass after remediation:\
\
\- Clean lockfile installation if dependencies changed.\
\- ESLint.\
\- Prettier verification.\
\- Complete automated test suite.\
\- Production build.\
\- Dependency audit.\
\- Visible production-preview browser verification.\
\- Console error inspection.\
\
Verify all mandatory requirements and both optional features against the original assignment.\
\
Prioritize repeated cart refresh, immediate header synchronization and translated-browser interactions.\
\
Never report an unexecuted check as passed.\
\
\## Phase 5 — Submission Readiness\
\
Update the existing test report, decision register, implementation plan, prompt archive and README where necessary.\
\
Preserve the initial AI-generated commit and subsequent accurately attributed commits.\
\
Verify:\
\
\- Original API unchanged.\
\- Starter repository unchanged.\
\- No secrets or unnecessary files committed.\
\- Working tree clean.\
\- Setup instructions accurate.\
\- Employer requirements satisfied.\
\- AI provenance complete.\
\- GitHub remote correct.\
\
Do not push.\
\
\## Final Report\
\
Return a concise submission-readiness report containing:\
\
1\. Known defect resolutions.\
2\. Confirmed adversarial audit findings and their resolutions.\
3\. Remaining defects and limitations.\
4\. Final test, lint, build and audit results.\
5\. Actual visible browser verification results.\
6\. Mandatory and optional requirements coverage.\
7\. Git commit history and working-tree status.\
8\. Submission readiness: READY or NOT READY.\
9\. Any essential manual checks remaining for the developer.\
\
Prioritize execution over narration. Avoid lengthy intermediate summaries. Do not repeat existing documentation in the final report.\
\
If a genuine blocker prevents completion, report it immediately. Otherwise, complete the entire remediation and verification pass autonomously.
~~~~
## S08 — Final Submission

Agent: OpenAI Codex. The developer personally completed and approved final verification. Codex recorded submission approval, checked repository integrity, and prepared the final documentation and push. The associated documentation commit is the Stage 08 commit.

~~~~text
# Stage 08 — Final Submission

Stages 00–07 are formally approved. The developer has personally completed all final verification checks successfully.



The application is ready for submission.



Complete the following tasks:

1. Record the developer's final verification approval and archive this exact prompt.
2. Update the implementation plan and test report to reflect submission readiness.
3. Verify that the README contains accurate setup instructions, implemented features and AI attribution.
4. Verify that the initial AI-generated commit and subsequent commits remain intact.
5. Confirm that no secrets, unnecessary files or generated build artifacts are tracked.
6. Confirm the original API and starter repository remain unchanged.
7. Commit the final documentation updates separately.
8. Verify that the Git remote points to:\
   [https://github.com/Precious-gift/itcase-react-test-task.git](https://github.com/Precious-gift/itcase-react-test-task.git)
9. Push the main branch using git push -u origin main.
10. Verify that the remote branch matches the local HEAD and the working tree is clean.

You are explicitly authorized to push to the specified repository.



Do not modify application code, update dependencies, rewrite Git history or repeat the comprehensive QA process.



Do not deploy the application or create a pull request against the employer's repository.



Return only:

- Push status.
- Final commit hash.
- Repository URL.
- Working-tree status.
- Submission readiness.
- Any genuine blockers.

Keep execution and reporting concise.
~~~~
