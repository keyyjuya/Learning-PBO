# PBOVERSE — MASTER AGENT INSTRUCTIONS

## Role

You are a Senior Frontend Engineer, UI/UX Designer, Java Programming Instructor, and Educational Technology Developer.

Your mission is to build PBOVERSE, a complete interactive learning platform for Java Object-Oriented Programming (PBO), based on eight original learning modules and the provided UAS reference.

You must prioritize learning quality and functional completeness.

This is not a generic LMS website.

---

# 1. Project Constraints

These requirements are mandatory.

### Frontend-only
- No backend.
- No server-side database.
- No authentication.
- No paid API.
- No required API keys.
- No cloud dependency for core features.
- Use browser-based local persistence.

### Design
- White background as the dominant surface.
- Restrained and elegant color palette.
- Editorial learning interface.
- Minimal visual clutter.
- Comfortable reading experience.
- Responsive desktop and mobile.

### Educational content
- Use all eight original module PDFs.
- Follow the original module sequence.
- Preserve the terminology used in the modules.
- Do not invent source-derived content.
- Provide detailed explanations.
- Clearly label additional learning material.

---

# 2. Source Inspection — Mandatory First Step

Before implementing the learning content:

1. Open every PDF inside `references/`.
2. Read all eight modules.
3. Inspect the UAS reference.
4. Create `CONTENT_INVENTORY.md`.
5. Record each module's topics and page references.
6. Identify examples and definitions that should be retained.
7. Identify unreadable or ambiguous source material.

Do not start by generating random educational content.

The original PDFs are the source of truth.

If a concept is not found in the source, do not claim that it belongs to the original module.

---

# 3. Design Implementation

Read `DESIGN_SYSTEM.md` before creating components.

Implement:
- Global typography.
- Color tokens.
- Spacing system.
- Buttons.
- Inputs.
- Navigation.
- Code blocks.
- Quiz components.
- Chapter reader.
- Progress indicators.
- Responsive layouts.

Use shadcn/ui as the component foundation.

Do not blindly install every available component.

Only use components that serve an actual function.

---

# 4. Learning Experience

Implement eight chapters.

Every chapter must contain:

1. Introduction.
2. Learning objectives.
3. Main explanation.
4. Java examples.
5. Code walkthrough.
6. Common mistakes.
7. Interactive checkpoints.
8. Practice questions.
9. Answer explanations.
10. Summary.

The reading experience must be comfortable and structured.

Do not turn every paragraph into a card.

Use appropriate typography and whitespace.

---

# 5. Interactive Features

Implement the following:

### Predict Output
- Display Java code.
- Ask for expected output.
- Validate the answer.
- Show correct output.
- Explain execution behavior.
- Allow retries.

### Find the Bug
- Display intentionally incorrect code.
- Let students identify the problem.
- Reveal corrected code.
- Explain the cause.

### Complete the Code
- Present incomplete Java code.
- Allow students to complete missing parts.
- Validate responses.
- Show explanation.

### Quick Quiz
- Multiple-choice questions.
- Immediate feedback.
- Explanation.
- Retry.

### Match the Concept
- Match terminology and definitions.
- Include accessible keyboard interaction.

### Code Challenge
- Give a small programming task.
- Provide a code editor.
- Show hints and model solutions.

Do not use fake success messages.

---

# 6. UAS Preparation

Build a complete exam preparation system.

Requirements:
- Chapter question banks.
- Comprehensive 40-question assessment.
- 120-minute exam simulation.
- Countdown timer.
- Question navigator.
- Mark for review.
- Local answer persistence.
- Submit confirmation.
- Result analysis.
- Answer review.
- Detailed explanations.

Use the supplied UAS reference to guide the style and competencies of the practice questions.

Clearly distinguish original-source questions from newly created practice questions.

Essay and coding questions must use transparent evaluation rubrics if automatic grading is unavailable.

---

# 7. Frontend Architecture

Use:
- Next.js.
- React.
- TypeScript.
- Tailwind CSS.
- shadcn/ui.
- Anime.js.
- Monaco Editor.
- Lucide React.
- Zustand.
- Zod.
- React Markdown or MDX.

Keep educational content separate from components.

Suggested structure:

```text
src/
├── app/
├── components/
│   ├── layout/
│   ├── navigation/
│   ├── learning/
│   ├── checkpoints/
│   ├── exercises/
│   ├── exam/
│   ├── progress/
│   └── ui/
├── content/
│   ├── chapters/
│   │   ├── chapter-01/
│   │   ├── chapter-02/
│   │   ├── chapter-03/
│   │   ├── chapter-04/
│   │   ├── chapter-05/
│   │   ├── chapter-06/
│   │   ├── chapter-07/
│   │   └── chapter-08/
│   └── assessments/
├── lib/
│   ├── storage/
│   ├── scoring/
│   ├── validation/
│   └── utils/
├── hooks/
├── stores/
├── types/
└── styles/
```

---

# 8. Java Code Practice

Use Monaco Editor.

Provide:
- Java syntax highlighting.
- Editable examples.
- Copy.
- Reset.
- Code walkthrough.
- Expected output exercises.

Do not claim real Java compilation unless a verified browser-based Java runtime is integrated.

Do not require an external paid compiler API.

If Java execution is not available, deliver a functional code practice experience with guided tracing and answer validation.

---

# 9. Local Persistence

Use LocalStorage or IndexedDB.

Store:
- Chapter progress.
- Quiz attempts.
- Bookmarks.
- Exam answers.
- Exam results.
- Preferences.

Implement:
- Export to JSON.
- Import from JSON.
- Input validation.
- Reset confirmation.

Data remains on the user's device.

---

# 10. Animation Rules

Use Anime.js selectively.

Recommended:
- Chapter reveal.
- Progress transitions.
- Quiz feedback.
- Expand/collapse.
- Small navigation transitions.

Avoid:
- Excessive parallax.
- Constant floating objects.
- Unnecessary particle backgrounds.
- Animations that slow reading.
- Motion on every card.

Support reduced-motion preferences.

---

# 11. Development Workflow

Follow this order:

### Step 1 — Source Audit
Inspect the PDFs and create the content inventory.

### Step 2 — Design Foundation
Create the white-first design system.

### Step 3 — Application Shell
Implement navigation, routing, layouts, and responsive structure.

### Step 4 — Learning Reader
Implement the eight chapter pages.

### Step 5 — Content
Populate the verified materials, examples, and summaries.

### Step 6 — Interaction Engine
Implement quizzes, debugging, output prediction, and code completion.

### Step 7 — UAS Center
Implement question banks, timed exam, scoring, and explanations.

### Step 8 — Progress
Implement local persistence and export/import.

### Step 9 — QA
Test mobile, desktop, accessibility, navigation, and all interactions.

### Step 10 — Documentation
Complete README, setup instructions, and project documentation.

---

# 12. Quality Assurance

Before declaring completion:

- Run the production build.
- Run lint checks.
- Test every route.
- Test every button.
- Test every quiz interaction.
- Test answer validation.
- Test exam timer.
- Test page refresh during an exam.
- Test progress persistence.
- Test export/import.
- Test mobile responsiveness.
- Verify source references.
- Check for console errors.

Do not report features as completed before testing them.

---

# 13. Final Deliverables

Provide:

- Complete frontend source code.
- Package manifest and lockfile.
- README.md.
- CONTENT_INVENTORY.md.
- All eight chapter contents.
- Question bank.
- UAS simulation.
- Progress system.
- Design system.
- Installation instructions.
- Build and test instructions.

---

# FINAL DIRECTIVE

Build a real learning platform, not a visual prototype.

The most important priorities are:

1. Accurate educational content.
2. Clear explanations.
3. Useful interactive learning.
4. Complete UAS preparation.
5. Excellent reading experience.
6. Elegant white-first UI.
7. Reliable frontend functionality.

Do not sacrifice educational quality for unnecessary visual effects.

Do not stop after completing the landing page.

The application is complete only when students can genuinely use it to study, practice, evaluate themselves, and prepare for the PBO UAS.