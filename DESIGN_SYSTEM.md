# PBOVERSE — DESIGN SYSTEM

**Design Direction:** Editorial Learning Experience  
**Visual Identity:** Clean, White, Elegant, Minimal  
**Primary Goal:** Comfortable and engaging learning experience.

---

# 1. Design Philosophy

PBOVERSE should feel like a premium digital textbook combined with an interactive programming workspace.

The design must prioritize:
- Readability.
- Learning focus.
- Clear information hierarchy.
- Consistency.
- Subtle interaction.
- Comfortable long reading sessions.

Avoid the appearance of a generic SaaS dashboard.

The interface should be modern without becoming visually noisy.

## Core Principles

1. White is the dominant background.
2. Use a restrained color palette.
3. Prioritize content over decoration.
4. Use cards only when they add structure.
5. Maintain consistent spacing.
6. Use animations with a clear purpose.
7. Make code examples easy to read.
8. Keep navigation predictable.

---

# 2. Color Palette

## Primary Colors

| Name | Hex | Purpose |
|---|---|---|
| White | `#FFFFFF` | Main background |
| Soft Slate | `#F8FAFC` | Secondary surface |
| Warm Neutral | `#F7F7F4` | Editorial sections |
| Dark Slate | `#17212B` | Primary text |
| Slate Gray | `#64748B` | Secondary text |
| Border | `#E5EAF0` | Borders and dividers |

## Accent Colors

| Name | Hex | Purpose |
|---|---|---|
| Muted Blue | `#315E8A` | Primary actions |
| Deep Blue | `#274D73` | Hover states |
| Muted Teal | `#4F827D` | Secondary accents |

## Semantic Colors

| Name | Hex | Purpose |
|---|---|---|
| Success | `#34765B` | Correct answers |
| Warning | `#A66A2C` | Warnings |
| Error | `#B64A4A` | Incorrect answers |

## Color Distribution

Target visual distribution:

- 75–85% white and neutral surfaces.
- 10–15% text and structural elements.
- 5–10% accent colors.

These are visual guidelines, not strict rendering percentages.

## Color Restrictions

DO NOT USE:
- Neon green.
- Neon purple.
- Rainbow gradients.
- Excessive cyan.
- Multiple competing accent colors.
- Strong glowing borders.
- Excessive glassmorphism.

Colors must communicate hierarchy or state, not simply decorate the interface.

---

# 3. Typography

## Font Family

Recommended:
- Geist Sans.
- Inter.
- JetBrains Mono for code.

## Typography Scale

| Element | Size |
|---|---|
| Main hero title | 40–48px |
| Page title | 30–36px |
| Chapter title | 28–32px |
| Section heading | 22–26px |
| Subheading | 18–20px |
| Body text | 16–18px |
| Caption | 13–14px |
| Code | 13–15px |

Use responsive scaling.

## Reading Rules

- Body line-height: 1.65–1.8.
- Article width: approximately 720–780px.
- Paragraph spacing should be generous.
- Avoid overly long text lines.
- Maintain strong contrast.

---

# 4. Layout System

## Main Container

- Maximum content width: 1280px.
- Centered page layout.
- Consistent horizontal padding.
- Responsive breakpoints.
- Avoid unnecessary nested containers.

## Chapter Reader

Desktop:
- Left sidebar: chapter contents.
- Center: main learning material.
- Right side: optional chapter progress and contextual navigation.

Mobile:
- Collapsible chapter navigation.
- Single-column reading layout.
- Accessible bottom or inline chapter navigation.
- No horizontal overflow.

## Spacing

Use a consistent spacing scale based on 4px.

Suggested values:
- 4px
- 8px
- 12px
- 16px
- 24px
- 32px
- 48px
- 64px

---

# 5. Component Design

## Navigation

- White background.
- Subtle bottom border.
- Clear active state.
- Compact layout.
- Minimal icons.
- Responsive mobile menu.

## Buttons

Primary:
- Muted blue background.
- White text.
- Clear hover state.

Secondary:
- White background.
- Neutral border.
- Dark text.

Ghost:
- Transparent background.
- Subtle hover surface.

Avoid oversized buttons.

## Cards

Cards should be used for:
- Chapter navigation.
- Exercise grouping.
- Exam results.
- Progress summaries.

Avoid placing every paragraph or piece of text inside a card.

## Code Blocks

Use:
- JetBrains Mono.
- Syntax highlighting.
- Clear line spacing.
- Line numbers when helpful.
- Copy button.
- Subtle neutral container.

A dark editor panel may be used as a focused workspace, while the overall website remains white.

## Learning Checkpoints

Use a distinct but subtle surface.

Include:
- Question indicator.
- Question text.
- Answer controls.
- Submit action.
- Feedback area.
- Explanation.

Feedback must not depend on color alone.

## Progress Indicators

Use muted blue or teal.

Avoid unnecessary gradients and decorative circular charts.

---

# 6. Page Design Guidelines

## Landing Page

Structure:
1. Compact navigation.
2. Hero section.
3. Clear learning proposition.
4. Start learning CTA.
5. Eight-module learning path.
6. Interactive learning introduction.
7. UAS preparation section.
8. Footer.

Keep the first viewport focused.

Avoid huge decorative illustrations that push the main content down.

## Learning Dashboard

Show:
- Continue learning.
- Module progress.
- Recent activity.
- Recommended next chapter.
- UAS preparation shortcut.

Do not overload the page with statistics.

## Chapter Page

Must prioritize reading.

Include:
- Chapter title.
- Learning objectives.
- Table of contents.
- Main lesson.
- Code examples.
- Inline checkpoints.
- Chapter summary.
- Previous/next navigation.

## Practice Center

Include:
- Filter by chapter.
- Filter by question type.
- Difficulty filter.
- Question progress.
- Explanation.

## UAS Simulation

Must be clean and focused.

Include:
- Timer.
- Question number.
- Question navigation.
- Answer area.
- Mark for review.
- Submit action.

Avoid decorative distractions during the exam.

## Progress Page

Include:
- Overall progress.
- Chapter completion.
- Quiz performance.
- Exam history.
- Weak learning areas.

Present meaningful information rather than vanity metrics.

---

# 7. Motion Design

Use Anime.js for purposeful animation.

Recommended:
- Short fade-in.
- Subtle stagger reveal.
- Progress transitions.
- Expand/collapse.
- Answer feedback.
- Small navigation transitions.

Motion duration should generally remain short and unobtrusive.

Avoid:
- Constant particle backgrounds.
- Large parallax movements.
- Endless floating animations.
- Excessive card hover transformations.
- Animations that block reading.

Support `prefers-reduced-motion`.

---

# 8. Responsive Behavior

## Desktop
- Full navigation.
- Multi-column learning layout where useful.
- Comfortable reading width.

## Tablet
- Reduced sidebar width.
- Simplified navigation.
- Responsive grids.

## Mobile
- Single-column layout.
- Collapsible navigation.
- Large enough touch targets.
- Scrollable code blocks.
- Sticky controls only when useful.

Test at:
- 360px.
- 390px.
- 768px.
- 1024px.
- 1440px.

---

# 9. Accessibility

- Semantic HTML.
- Keyboard-accessible controls.
- Visible focus indicators.
- Proper form labels.
- Accessible contrast.
- Reduced-motion support.
- Alternative interactions for drag-and-drop.
- Clear error messages.

---

# 10. Design Quality Checklist

- [ ] White background is dominant.
- [ ] Accent colors are restrained.
- [ ] No excessive gradients.
- [ ] No unnecessary glassmorphism.
- [ ] Typography is consistent.
- [ ] Reading width is comfortable.
- [ ] Code is readable.
- [ ] Cards are used meaningfully.
- [ ] Navigation is predictable.
- [ ] Mobile layout works.
- [ ] Animations are subtle.
- [ ] Accessibility is considered.

**Design objective:** A calm, elegant, modern learning environment where students spend their attention understanding Java and PBO, not navigating distracting visual elements.