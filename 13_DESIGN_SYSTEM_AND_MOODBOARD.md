# 13. Design System and Moodboard — MyStudyLife Website Redesign (Task 2)

**Project:** Task 2 – Website UI Redesign (inspired by MyStudyLife, [https://mystudylife.com/](https://mystudylife.com/))  
**Organization:** Thiranex EduTech LLP (UI/UX Designing Internship)  
**Implemented Stylesheet:** [screens/task-2-redesign/styles.css](file:///d:/User/Documents/CampusFlow/screens/task-2-redesign/styles.css)  
**Visual Assets Directory:** [screens/task-2-redesign/assets/](file:///d:/User/Documents/CampusFlow/screens/task-2-redesign/assets/)  

---

## 1. Mood Board Direction & Visual Inspiration

### Design Direction
- **Aesthetic Positioning:** Commercial student productivity SaaS—calm, trustworthy, structured, and distraction-free.
- **Visual Inspiration:** Modern educational and productivity SaaS landing pages (clean white editorial surfaces paired with soft ice-blue sections, realistic product interface cards, and disciplined typography), adapted specifically for students who value clarity over decorative clutter.
- **Core Mood Keywords:** *Focused · Academic · Calm · Structured · Mobile-Ready · Dependable*
- **What Was Intentionally Avoided:** Heavy dark-mode neon gradients, generic template stock imagery, multi-color visual noise, aggressive pop-up overlays, and competing call-to-action styles.

---

## 2. Colour Palette (with Verified HEX Tokens)

All colours are defined as CSS custom properties in `:root` inside [styles.css](file:///d:/User/Documents/CampusFlow/screens/task-2-redesign/styles.css):

| Category | Token Name | HEX / Value | Intended Usage |
| :--- | :--- | :--- | :--- |
| **Primary Brand** | `--color-primary` | `#1E3A8A` | Primary CTA buttons, brand mark, step badges, active chips, overview metrics |
| **Primary Bright** | `--color-primary-bright` | `#1D4ED8` | Timetable slot indicator border, active progress/task accents |
| **Primary Hover** | `--color-primary-hover` | `#172E6E` | Hover state for primary buttons |
| **Secondary Fill** | `--color-secondary` | `#DBEAFE` | Eyebrow pill backgrounds and soft primary highlights |
| **Secondary Soft** | `--color-secondary-soft` | `#EFF6FF` | Consent strip surface, active timetable cards, secondary button hover, icon badges |
| **Background (Base)** | `--color-bg` | `#FFFFFF` | Main content sections, elevated cards, sticky header surface |
| **Background (Tinted)** | `--color-bg-tinted` | `#F8FAFF` | Alternating section backgrounds (Hero, Features, How It Works, FAQ) |
| **Muted Surface** | `--color-surface-muted` | `#F1F5F9` | Tab list container background and subtle internal dividers |
| **Text (Primary)** | `--color-text` | `#0F172A` | Dark navy headings, card titles, strong labels |
| **Text (Muted)** | `--color-text-muted` | `#475569` | Body paragraphs, navigation links, descriptions |
| **Text (Subtle)** | `--color-text-subtle` | `#64748B` | Captions, timestamps, metadata, secondary slot details |
| **Borders** | `--color-border` / `--color-border-blue` | `#E2E8F0` / `#BFDBFE` | Crisp 1px card boundaries and highlighted active borders |
| **Accent (Cyan)** | `--color-accent-cyan` / `--color-accent-cyan-bg` | `#0284C7` / `#E0F2FE` | Focus rings, section eyebrows, lab tags, prototype badges |
| **Accent (Purple)** | `--color-accent-purple` / `--color-accent-purple-bg` | `#4F46E5` / `#EEF2FF` | Secondary course/exam card accents |
| **Semantic Status** | `--color-success` / `--color-warning` | `#15803D` (`#DCFCE7`) / `#B45309` (`#FEF3C7`) | Completed task badges and urgent deadline pills |

---

## 3. Typography & Font Hierarchy

- **Font Stack:** `"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` (loaded at weights `400`, `500`, `600`, `700`, `800`).
- **Accessibility & Legibility:** Base font size is `16px` with `1.6` body line-height and high-contrast `#0F172A` / `#475569` text on light surfaces.

| Element | Scale / Weight | Line Height / Tracking |
| :--- | :--- | :--- |
| **Hero Headline (`h1`)** | `clamp(2rem, 3.3vw, 2.85rem)` (`1.875rem` on `<=600px`), `800` | `1.14`, `-0.03em` |
| **Section Heading (`h2`)** | `clamp(1.625rem, 2.6vw, 2.2rem)`, `800` | `1.2`, `-0.025em` |
| **Final CTA Heading** | `clamp(1.5rem, 2.4vw, 2rem)`, `800` | `1.2` |
| **Card / Sub-Section Title (`h3`)** | `1.125rem` (`18px`), `700` | `1.35` |
| **Hero Lead Copy** | `1.0625rem` (`17px`), `400` | `1.6` (`max-width: 56ch`) |
| **Body Copy** | `0.9375rem`–`1rem` (`15–16px`), `400` | `1.55–1.6` |
| **UI Labels / Eyebrows / Pills** | `0.75rem`–`0.875rem` (`12–14px`), `600–700` | Compact single-line |

---

## 4. Button Styles & CTA Hierarchy

To resolve `HE-07` (inconsistent competing buttons), all interactive buttons use shared `.btn` classes with visible `2px solid #0284C7` keyboard focus rings:

| Variant | Class | Visual Styling | Usage Rule |
| :--- | :--- | :--- | :--- |
| **Primary CTA** | `.btn-primary` | Solid `#1E3A8A` fill, `#FFFFFF` text, `--shadow-xs`, `#172E6E` hover | Reserved strictly for primary conversion actions (`Get Started`, `Get Started Free`, `Accept`, modal submit) |
| **Secondary CTA** | `.btn-secondary` | `#FFFFFF` fill, `#1E3A8A` text, `1px solid #BFDBFE`, `#EFF6FF` hover | Exploratory or supporting actions (`Explore Product Preview`, secondary `Sign In`, FAQ `Expand All`) |
| **Ghost / Tertiary** | `.btn-ghost` | Transparent fill, `#475569` text, `#EFF6FF` hover | Low-emphasis actions (`Sign In` in header, `Essential Only` in cookie strip) |

- **Sizes & Touch Targets:** `.btn-lg` (`min-height: 48px`), `.btn-sm` (`min-height: 38px`), `.btn-xs` (`min-height: 34px`), `.btn-full` (`100%` width, `min-height: 44px` on mobile), and `.mobile-menu-toggle` (`44x44px`).

---

## 5. Card & Surface Styles

- **Corner Radii:** `--radius-sm` (`8px` for inputs, slot cards, buttons), `--radius-md` (`12px` for FAQ items, overview cards, nested panels), `--radius-lg` (`16px` for feature, step, benefit, and modal cards), `--radius-xl` (`20px` for Hero Dashboard Mockup, Preview Shell, and Final CTA container), `--radius-pill` (`999px` for status pills and chips).
- **Elevation & Borders:** Cards pair `1px solid #E2E8F0` borders with subtle layered shadows (`--shadow-xs: 0 1px 2px rgba(15, 23, 42, 0.05)`, `--shadow-sm: 0 4px 12px rgba(15, 23, 42, 0.06)`, `--shadow-md: 0 12px 32px rgba(30, 58, 138, 0.08)`).
- **Product Preview Cards:** `.slot-card` uses a `4px` left color accent border (`#1D4ED8`, `#0284C7`, `#4F46E5`, or `#94A3B8`) over soft tinted surfaces so schedule blocks remain scannable without heavy solid blocks.

---

## 6. Spacing & Layout Principles

- **Container Width:** Centered `--container-max: 1200px` with `24px` (`--space-6`) horizontal padding on desktop/tablet and `16px` (`--space-4`) on mobile (`<=600px`).
- **Spacing Scale:** Tokenized 4px-based rhythm from `--space-1` (`0.25rem` / `4px`) up to `--space-16` (`4rem` / `64px` section vertical padding; `48px` on mobile).
- **Alternating Surface Rhythm:** Sections alternate cleanly between pure `#FFFFFF` and tinted `#F8FAFF` so section transitions remain obvious without excessive divider lines.
- **Sticky Navigation Offset:** `html { scroll-padding-top: calc(var(--header-height) + 24px); }` prevents anchored headings from landing underneath the `64px` sticky header.

---

## 7. Icon & Illustration Style

- **UI Icons:** Clean inline geometric SVG icons using `2px` (`1.8–2.2`) rounded strokes (`stroke="currentColor"`, `stroke-linecap="round"`, `stroke-linejoin="round"`), housed in `40px`–`44px` light-blue rounded icon containers inside benefit strips and benefit cards.
- **Feature Product Illustrations (`assets/`):** Five custom `320x180` flat-layered vector UI previews (`feature-timetable.svg`, `feature-assignments.svg`, `feature-exams.svg`, `feature-study.svg`, `feature-reminders.svg`) plus the `36x36` brand mark (`logo-mark.svg`). Each illustration mirrors the exact website palette (`#1E3A8A`, `#DBEAFE`, `#EFF6FF`, `#0284C7`, `#4F46E5`, `#FFFFFF`, `#E2E8F0`) so feature sections look cohesive and product-led (`HE-04`).

---

## 8. Responsive Design Principles

- **Grid Fluidity:** All multi-column CSS Grids use `minmax(0, 1fr)` to prevent content blowout and guarantee zero horizontal overflow (`overflow-x: clip` on `body`).
- **Breakpoints:**
  - **Desktop (`1440px` default):** 2-column above-the-fold Hero (`1.02fr : 0.98fr`), 4-column benefits strip, asymmetric 6-column features grid (`span 3` top pair + `span 2` bottom trio), 4-column timetable preview, 3-column steps/benefits, and 4-column footer.
  - **Tablet (`<=1024px` / `768px`):** Hero stacks to 1 column; benefits strip, features, timetable preview, and footer adapt to 2 columns; steps/benefits/overview stack to 1 column.
  - **Navigation Breakpoint (`<=820px`):** Desktop links and header buttons collapse into an accessible `#mobile-menu-toggle` + `#mobile-nav-drawer` with `>=44px` touch rows.
  - **Mobile (`<=600px` / `390px`):** All grids collapse to 1 column, hero/final CTAs stack full-width, preview tabs stack vertically, and the top consent strip stacks cleanly above the header without obscuring any content.
- **Motion Sensitivity:** `@media (prefers-reduced-motion: reduce)` disables smooth-scroll animation cleanly.
