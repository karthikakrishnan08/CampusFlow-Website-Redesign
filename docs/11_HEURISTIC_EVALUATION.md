# 11. Heuristic Evaluation — MyStudyLife Website

**Project:** Task 2 – Website UI Redesign (CampusFlow Internship)  
**Organization:** Thiranex EduTech LLP (UI/UX Designing Internship)  
**Website Evaluated:** MyStudyLife ([https://mystudylife.com/](https://mystudylife.com/))  
**Evaluation Method:** **Screenshot-Based Preliminary Heuristic Evaluation** (Expert Inspection)  
**Evaluation Framework:** Jakob Nielsen's 10 Usability Heuristics & UI Visual Hierarchy Principles  

> [!IMPORTANT]
> **Preliminary Evaluation Notice:**  
> This report is a **screenshot-based preliminary heuristic evaluation** based strictly on the seven observed UI/UX issues provided for Task 2. **No real users were interviewed, surveyed, or usability-tested** for this evaluation, and no additional unverified website problems have been added beyond the observed findings.

---

## 1. Website Overview

**MyStudyLife** ([https://mystudylife.com/](https://mystudylife.com/)) is a cross-platform digital student planner available across web, iOS, and Android, designed to help learners manage class timetables, homework/tasks, and exams. As observed on its public marketing website, the landing experience presents the product's core features, FAQ section, multiple calls to action (CTAs), and offerings tailored across multiple audiences—including **students, parents, schools, and districts**.

---

## 2. Positive Usability Observations

Based strictly on the reviewed page structure and observed elements, the current website demonstrates several helpful baseline patterns worth retaining or refining in a redesign:

- **Persistent Navigation Access:** Keeping a sticky navigation bar in view ensures visitors can jump to key sections or primary actions at any point without scrolling back to the top of the page.
- **Strong Above-the-Fold Presence:** The prominent hero heading immediately signals the main topic upon landing, establishing clear visual emphasis at the top of the page.
- **Visual Grouping with Icons:** Using icons alongside feature text helps break up dense copy and gives users quick visual anchors while scanning feature lists.
- **Compact FAQ Footprint:** Grouping frequently asked questions inside expandable accordions prevents an excessively long vertical page and lets visitors scan question titles before reading full answers.
- **Multiple Conversion Touchpoints:** Placing CTAs across different sections gives visitors repeated opportunities to act once they feel convinced, rather than forcing them to scroll back to a single button.

---

## 3. Heuristic Evaluation Findings (7 Observed Issues)

### Issue Summary Matrix

| ID | Observed Issue | Primary Heuristic Principle | Severity |
| :--- | :--- | :--- | :--- |
| **HE-01** | Cookie banner obstructs page content | User control and freedom / Aesthetic and minimalist design | **Medium** |
| **HE-02** | Large hero heading takes considerable screen space | Aesthetic and minimalist design / Flexibility and efficiency of use | **Medium** |
| **HE-03** | Sticky navigation occupies vertical space while scrolling | Aesthetic and minimalist design / Flexibility and efficiency of use | **Low** |
| **HE-04** | Feature sections rely heavily on text and icons | Match between system and the real world / Recognition rather than recall | **Medium** |
| **HE-05** | Multiple audiences (students, parents, schools, districts) blur primary audience clarity | Match between system and the real world / Consistency and standards | **Medium** |
| **HE-06** | FAQ answers require users to expand individual questions | Flexibility and efficiency of use / Recognition rather than recall | **Low** |
| **HE-07** | Multiple CTA placements need a more consistent visual hierarchy | Consistency and standards / Aesthetic and minimalist design | **Medium** |

---

### Detailed Issue Analysis

#### HE-01: Cookie banner obstructs page content
- **Heuristic Principle Involved:** User control and freedom; Aesthetic and minimalist design
- **Observation:** Upon initial page view, the cookie consent banner covers and obstructs underlying page content.
- **Why It May Affect Usability:** When a consent prompt blocks the primary landing area, first-time visitors cannot freely scan the hero message or interface previews until they dismiss the banner. This introduces immediate friction during the critical first seconds of evaluation.
- **Recommended Improvement:** Replace the obstructive overlay/banner placement with a compact, non-blocking bottom or corner consent bar (or docked footer banner) with concise choices so the main hero content remains readable before consent is given.
- **Severity:** **Medium**

---

#### HE-02: Large hero heading takes considerable screen space
- **Heuristic Principle Involved:** Aesthetic and minimalist design; Flexibility and efficiency of use
- **Observation:** The primary hero headline occupies a substantial portion of vertical above-the-fold screen space.
- **Why It May Affect Usability:** Oversized hero typography pushes supporting subtext, product visuals, and primary actions further down the viewport. Users—especially on smaller laptop or mobile screens—must scroll before seeing concrete evidence of what the planner looks like and how to get started.
- **Recommended Improvement:** Tighten the hero heading scale, line-height, and vertical padding so the headline, concise value proposition, primary CTA, and a clear product preview fit comfortably within the initial viewport.
- **Severity:** **Medium**

---

#### HE-03: Sticky navigation occupies vertical space while scrolling
- **Heuristic Principle Involved:** Aesthetic and minimalist design; Flexibility and efficiency of use
- **Observation:** The sticky top navigation bar remains fixed at the top of the screen and continues to consume vertical viewport space while scrolling.
- **Why It May Affect Usability:** Although persistent navigation aids wayfinding, an overly tall sticky header reduces the active reading area during long page scrolls and can crowd section headings on compact screens.
- **Recommended Improvement:** Use a slimmer sticky header on scroll (reducing vertical padding once scrolled) or keep only essential top-level links and one clear CTA inside the sticky bar to preserve content breathing room.
- **Severity:** **Low**

---

#### HE-04: Feature sections rely heavily on text and icons
- **Heuristic Principle Involved:** Match between system and the real world; Recognition rather than recall
- **Observation:** Feature sections communicate product capabilities primarily through descriptive text paired with small icons rather than prominent product UI visuals.
- **Why It May Affect Usability:** Text-and-icon blocks require visitors to read paragraphs and mentally visualize how the app works. Showing real interface layouts or visual workflows enables recognition rather than mental imagination, helping students quickly evaluate whether the tool fits their daily routine.
- **Recommended Improvement:** Pair concise, scannable feature bullets with annotated UI screenshots, device mockups, or focused visual previews demonstrating each core workflow (such as timetable views, task tracking, and reminders).
- **Severity:** **Medium**

---

#### HE-05: Website serves multiple audiences, which may make the primary audience less clear
- **Heuristic Principle Involved:** Match between system and the real world; Consistency and standards
- **Observation:** The website addresses multiple distinct audiences—students, parents, schools, and districts—across the experience, making it less immediately clear who the primary audience is.
- **Why It May Affect Usability:** Each audience has different goals and evaluation criteria (for example, an individual student looking for a free daily planner versus a school administrator evaluating institutional rollout). Mixing audience messaging without clear separation forces visitors to filter out irrelevant sections and increases uncertainty about which plan or CTA applies to them.
- **Recommended Improvement:** Anchor the main landing flow around one clear primary audience (e.g., students) in the hero section, and provide distinct, clearly labeled pathways—such as segmented navigation links or audience switcher tabs ("For Students", "For Parents", "For Schools & Districts")—for secondary groups.
- **Severity:** **Medium**

---

#### HE-06: FAQ answers require users to expand individual questions
- **Heuristic Principle Involved:** Flexibility and efficiency of use; Recognition rather than recall
- **Observation:** FAQ answers are hidden by default inside accordion controls, requiring users to click or tap each individual question to read its answer.
- **Why It May Affect Usability:** While accordions shorten overall page height, hiding every answer slows down visitors who want to skim answers quickly or use browser page search (`Ctrl+F`) to find specific details before signing up.
- **Recommended Improvement:** Keep the top 2–3 high-interest questions expanded by default, group FAQs into clear categories, or add an **"Expand All / Collapse All"** toggle so users can choose between compact browsing and rapid scanning.
- **Severity:** **Low**

---

#### HE-07: Multiple CTA placements need a more consistent visual hierarchy
- **Heuristic Principle Involved:** Consistency and standards; Aesthetic and minimalist design
- **Observation:** Multiple calls to action appear across different sections of the page without a clearly consistent visual hierarchy separating primary actions from secondary ones.
- **Why It May Affect Usability:** When several buttons or links across sections compete with similar visual prominence or inconsistent styling, visitors must pause to figure out which action is the main next step versus a secondary option, increasing decision friction.
- **Recommended Improvement:** Establish a strict, consistent CTA hierarchy across the entire page: reserve one high-contrast primary button style for the main conversion action (e.g., signing up/getting started) and apply uniform secondary styles (outlined buttons or text links) for exploratory actions (e.g., learning more or institutional inquiries).
- **Severity:** **Medium**

---

## 4. Evaluation Limitations

To maintain rigorous UX research standards, the following limitations apply to this preliminary evaluation:

1. **Screenshot-Based Inspection Only:** Findings are derived solely from static screenshot review of the seven listed observations, not from live interactive browser exploration across desktop and mobile breakpoints.
2. **No Primary User Testing:** No real students, parents, or school administrators were interviewed or usability-tested on the website; usability impacts listed above represent heuristic hypotheses rather than observed user behavior.
3. **Limited Page & Flow Coverage:** This evaluation reflects the observed landing/marketing surface and does not cover post-login application workflows, checkout/pricing flows, or assistive technology (screen reader / keyboard-only) accessibility testing.
4. **Scope Restriction:** No additional problems beyond the seven provided observations were added or assumed.

---

## 5. Summary of Redesign Opportunities (Task 2 Direction)

Synthesizing the seven findings reveals five focused redesign opportunities for **Task 2 – Website UI Redesign**:

| Redesign Pillar | Issues Addressed | Target Outcome |
| :--- | :--- | :--- |
| **1. Unobstructed, Focused Above-the-Fold Hero** | `HE-01`, `HE-02` | Compact hero typography and non-blocking cookie placement so value proposition, product preview, and primary CTA appear cleanly on first load. |
| **2. Audience-First Information Architecture** | `HE-05` | Clear separation between primary student messaging and secondary pathways for parents, schools, and districts. |
| **3. Visual Product Storytelling** | `HE-04` | Replace text-and-icon-heavy feature blocks with real UI previews and concise benefit-driven copy. |
| **4. Consistent CTA & Navigation Hierarchy** | `HE-03`, `HE-07` | Slimmer scroll-friendly sticky header and a unified Primary vs. Secondary CTA system across every section. |
| **5. Scannable Self-Service Support (FAQ)** | `HE-06` | Categorized FAQs with top questions pre-expanded or an Expand All control for effortless scanning. |
