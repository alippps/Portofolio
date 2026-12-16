---
name: Alif Farhan Portfolio
description: A developer's portfolio drawn as an annotated survey sheet, dark field, hairline rules, one orange marker.
colors:
  survey-orange: "#f97316"
  survey-orange-lift: "#fb923c"
  night-ink: "#07070b"
  night-sheet: "#0e0e15"
  graphite-card: "#121218"
  chalk: "#f2f2f4"
  pencil-gray: "#8a8a9a"
  hairline: "rgba(255, 255, 255, 0.07)"
  hairline-lift: "rgba(255, 255, 255, 0.16)"
  status-green: "#4ade80"
  sent-green: "#22c55e"
  error-red: "#f87171"
typography:
  display:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(3.2rem, 7.6vw, 6.6rem)"
    fontWeight: 600
    lineHeight: 0.95
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(2rem, 3.5vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "clamp(1.3rem, 2.1vw, 1.65rem)"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  title-small:
    fontFamily: "Space Grotesk, sans-serif"
    fontSize: "1.05rem"
    fontWeight: 600
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Inter, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.8
  body-small:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 400
    lineHeight: 1.6
  nav:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 500
    letterSpacing: "0.01em"
  button:
    fontFamily: "Inter, sans-serif"
    fontSize: "0.88rem"
    fontWeight: 600
    letterSpacing: "0.01em"
  label:
    fontFamily: "ui-monospace, SFMono-Regular, Cascadia Code, Consolas, monospace"
    fontSize: "0.72rem"
    fontWeight: 400
    letterSpacing: "0.14em"
  mono-data:
    fontFamily: "ui-monospace, SFMono-Regular, Cascadia Code, Consolas, monospace"
    fontSize: "0.7rem"
    fontWeight: 400
rounded:
  tag: "4px"
  sm: "8px"
  base: "12px"
  pill: "100px"
spacing:
  gutter: "clamp(1.25rem, 5vw, 3rem)"
  container: "1200px"
  section-y: "6.5rem"
  section-y-mobile: "5rem"
  section-head: "3rem"
  subsection: "5rem"
  index-column: "200px"
  column-gap: "2rem"
  card-grid-gap: "1.5rem"
components:
  button-primary:
    backgroundColor: "{colors.survey-orange}"
    textColor: "{colors.night-ink}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.5rem"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.survey-orange-lift}"
  button-outline:
    backgroundColor: "rgba(7, 7, 11, 0.6)"
    textColor: "{colors.pencil-gray}"
    typography: "{typography.button}"
    rounded: "{rounded.sm}"
    padding: "0.75rem 1.5rem"
    height: "44px"
  button-outline-hover:
    textColor: "{colors.chalk}"
  icon-button:
    backgroundColor: "rgba(255, 255, 255, 0.04)"
    textColor: "{colors.chalk}"
    rounded: "{rounded.sm}"
    size: "40px"
  nav-pill:
    backgroundColor: "rgba(14, 14, 21, 0.6)"
    rounded: "{rounded.pill}"
    padding: "0.42rem 0.5rem"
  nav-link:
    textColor: "{colors.pencil-gray}"
    typography: "{typography.nav}"
    rounded: "{rounded.pill}"
    padding: "0.42rem 0.95rem"
  nav-link-active:
    backgroundColor: "rgba(255, 255, 255, 0.07)"
    textColor: "{colors.chalk}"
  card:
    backgroundColor: "{colors.graphite-card}"
    rounded: "{rounded.base}"
    padding: "1rem"
  text-link:
    textColor: "{colors.chalk}"
    typography: "{typography.nav}"
  text-link-muted:
    textColor: "{colors.pencil-gray}"
    typography: "{typography.nav}"
  tag:
    textColor: "{colors.pencil-gray}"
    typography: "{typography.mono-data}"
    rounded: "{rounded.tag}"
    padding: "0.22rem 0.55rem"
  input:
    backgroundColor: "{colors.graphite-card}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 0.9rem"
---

# Design System: Alif Farhan Portfolio

## Overview

**Creative North Star: "The Survey Sheet"**

The page is an annotated survey sheet of one developer. The hero is a contour field, the city carries its coordinates (6.21° S, 106.85° E), facts sit in a legend instead of chips, the 3D desk is captioned as a figure ("FIG. 01"), and lists are ruled with hairlines like a field table. Nothing shouts. The work, meaning the project screenshots, the two Three.js scenes, and the shipped links, carries the visual interest while the chrome stays quiet and exact.

The field is dark (Night Ink) with chalk text and a single marker color, Survey Orange, used the way a surveyor uses a stake flag: sparingly, to mark a point that matters. Structure comes from 1px hairlines and a fixed index column, not from boxes, shadows, or color fills. Monospace is the annotation voice (labels, dates, coordinates, tags, captions); Space Grotesk carries headings; Inter carries reading text.

Confirmed rejections: glow, neon, and gradient text; emoji or cartoon illustration standing in for icons or personality; frosted glass cards.

**Key Characteristics:**
- Dark field, chalk text, one orange marker.
- Hairline rules and an index column instead of boxes.
- Facts written as legend entries: a mono label, then a plain value.
- Figures with captions; the 3D scenes are content, not background noise.
- Flat surfaces separated by tone; shadow only on floating chrome.

## Colors

A near-black field in three tonal steps, chalk and pencil grays for text, and one survey orange that marks rather than fills.

### Primary
- **Survey Orange** (#f97316): The only marker hue. Section-label rules, the active-nav dot, the primary button, list markers in Experience, the "FIG. 01" caption, the keyboard focus ring, text-link underlines on hover, text selection (at 32% alpha), guestbook author names, input focus borders (at 40% alpha), the contour field's accent lines, and the brick mug and code keyword on the 3D desk.
- **Survey Orange Lift** (#fb923c): Hover state of Survey Orange fills (primary button, guestbook send button). Never used at rest.

### Neutral
- **Night Ink** (#07070b): Page background and the Home, Project, and Contact sections. Also the text color on orange fills.
- **Night Sheet** (#0e0e15): Alternating section background (About, Certificate) so sections read as separate sheets without a rule.
- **Graphite Card** (#121218): Cards, the project modal, the guestbook inbox, and inputs.
- **Chalk** (#f2f2f4): Headings, primary text, and "at work" items in the Tech Stack sheet.
- **Pencil Gray** (#8a8a9a): Body copy, secondary text, labels, tags, nav links at rest.
- **Hairline** (rgba(255, 255, 255, 0.07)): Every border and rule at rest.
- **Hairline Lift** (rgba(255, 255, 255, 0.16)): Borders on hover (cards, contact links, icon buttons at 0.2).

### State
- **Status Green** (#4ade80): The "Available for freelance" dot only.
- **Sent Green** (#22c55e): The guestbook send button after a message is sent.
- **Error Red** (#f87171): Guestbook error text.

### Named Rules
**The One Marker Rule.** Survey Orange marks points; it never fills an area larger than a button. There is no second accent: `--accent2` (#22d3ee) is defined in `globals.css` but unused, and stays unused.

**The Hairline Rule.** Structure is drawn with 1px Hairline rules. On hover a border brightens to Hairline Lift; it never gains a glow or a colored edge.

## Typography

**Display Font:** Space Grotesk (fallback sans-serif), loaded from Google Fonts. Geometric with a slight technical quirk, used for every heading from the hero name down to row titles.
**Body Font:** Inter (fallback sans-serif). Neutral reading text.
**Label/Mono Font:** the system monospace stack (ui-monospace, SFMono-Regular, Cascadia Code, Consolas). The annotation voice of the sheet.

### Hierarchy
- **Display** (600, clamp(3.2rem, 7.6vw, 6.6rem), line-height 0.95, -0.035em): The hero name only. The surname sits in Pencil Gray so the line has rhythm without a gradient.
- **Headline** (600, clamp(2rem, 3.5vw, 3rem), line-height 1.1, -0.03em, balanced wrapping): Section titles.
- **Lead** (500, clamp(1.3rem, 2.1vw, 1.65rem), line-height 1.3, -0.015em, max 30ch, balanced): The positioning sentence under the hero name. One per page.
- **Title** (600, 1.2rem, -0.01em): Job role, project plate title.
- **Title Small** (600, 1.05rem, -0.01em): Row headings in the Tech Stack sheet.
- **Body** (400, 1rem, line-height 1.8, max 480 to 560px): Hero intro, About bio, section leads (0.98rem).
- **Body Small** (400, 0.88rem, line-height 1.6): Project descriptions, experience bullets (0.92rem, 1.65), contact details.
- **Label** (mono 400, 0.72rem, 0.14em tracking, uppercase): Section labels, legend headers (0.68rem), sheet column headers.
- **Mono Data** (mono 400, 0.7rem): Tags, dates (0.76rem in the timeline), coordinates, figure captions, file-type notes ("PDF").

### Named Rules
**The Annotation Rule.** Monospace is only for what a survey sheet annotates: labels, dates, coordinates, tags, captions, column headers. Headings and reading text are never monospace.

## Layout

- **Container:** 1200px max, centered, with a fluid gutter (clamp(1.25rem, 5vw, 3rem)).
- **Section rhythm:** 6.5rem vertical padding (5rem at 768px and below); section heads sit 3rem above their content (2.25rem on mobile, 1.75rem in About where the heading leads straight into the bio); sub-sections (Experience, Tech Stack) start 5rem apart (3.5rem on phones).
- **Index column:** Experience and Tech Stack share a 200px index column plus a 2rem gap, so dates and layer names align and body content starts at the same x.
- **Card grids:** Projects and certificates use fixed 3 / 2 / 1 columns via flex-wrap with centered incomplete rows (project plates: 2rem columns, 3.5rem rows; certificates: 1.2rem).
- **Hero:** full viewport height, copy vertically centered, the legend strip pinned to the bottom edge in 4 columns (2 at 900px, 1 at 640px).
- **Breakpoints:** 1024px (certificates to 2 columns), 900px (two-column layouts stack), 768px (section padding), 640px (phone: hamburger nav, single columns, sheets become blocks), 480px (footer centers).

### Named Rules
**The Index Column Rule.** Anything that lists entries over time or by category uses the 200px index column and hairline-separated rows, so the page reads as one ruled sheet.

## Elevation & Depth

Flat. Depth comes from tone: Night Ink, Night Sheet, and Graphite Card step up in lightness, and hairlines separate everything else. Cards never cast shadows, and project plates have no surface at all.

**Shadow Vocabulary**
- **Floating nav** (`0 8px 32px rgba(0, 0, 0, 0.4)`): Only on the nav pill once the page has scrolled.
- **Modal** (`0 32px 90px rgba(0, 0, 0, 0.45)`): The project case-study dialog.

**Blur Vocabulary**
- Nav pill backdrop blur 24px, mobile menu overlay 12px, modal scrim 10px, outline button 6px (so it stays legible over the moving contour field).

### Named Rules
**The Flat Sheet Rule.** Only chrome that floats above moving or scrolling content (the nav, the modal, the mobile menu) gets a shadow or a backdrop blur. Cards and panels stay flat and opaque.

## Shapes

Gently rounded and consistent: 8px for buttons, inputs, icon tiles, and previews; 12px for cards, the modal, contact links, and the guestbook; 4px for tags; full pills for the nav and the count badge. Every border is 1px. The 3D scenes fade out through soft radial or linear masks instead of ending in a hard rectangle.

## Components

### Buttons
Solid and quiet. **Primary:** Survey Orange fill, Night Ink text, 600 weight, 44px tall, 8px radius; hover shifts to Survey Orange Lift and rises 1px. **Outline:** translucent Night Ink with a 6px blur and a Hairline border, Pencil Gray text; hover brightens text to Chalk and the border to rgba(255, 255, 255, 0.2). **Icon button** (project actions, modal close): 40px square, 4% white fill, Hairline border; hover to 7% fill. Keyboard focus on every control is a 2px Survey Orange outline offset 3px (global `:focus-visible`); inputs keep their orange border tint instead.

### Navigation
A floating pill centered at the top: 60% Night Sheet with a 24px blur and a hairline border, darkening to 88% with the floating shadow after scroll. Links are Pencil Gray pills; the active link gets a 7% white fill and a 4px Survey Orange dot under it. Below 640px the links collapse into a hamburger that opens a full-screen Night Ink overlay with large Space Grotesk links.

### Section Label
The sheet's annotation mark: a 28px Survey Orange rule, then the label in mono uppercase (Label style). Used as the heading of sub-sections (Experience, Tech Stack). It never sits as an eyebrow above a section title or the hero name.

### Legend Strip (signature)
The hero's fact strip: a hairline on top, then 4 columns of `dt`/`dd` pairs, a mono label (0.68rem, 0.14em, Pencil Gray at full strength for contrast) over a plain Chalk value, with an optional mono note under it (the coordinates, "15+ projects shipped", "Open to new roles"). The status entry carries the Status Green dot and the "Download CV" text link, so the recruiter's door sits with availability while the hero keeps two buttons.

### Spec Sheet (signature)
The Tech Stack table: the section label sits in the index-column corner, mono column headers ("At work", "Side projects") beside it, then one hairline-ruled row per layer. "At work" tools are Chalk at 500 weight, side-project tools Pencil Gray, empty cells a faint dash. On phones each row becomes a block with the column name in front of each list, and empty lines are hidden.

### Timeline Row
Experience entries: date in Mono Data in the index column, then role (Title), company (Pencil Gray), square Survey Orange bullet points, and tags. Rows are separated by hairlines.

### Project Plate (signature)
A project is a plate on the sheet, not a card: a 16:9 screenshot in an 8px Hairline frame, then the title (Title) with its category in Pencil Gray on the same baseline, one description (Body Small), tags, and a hairline action row: "Details" (Chalk, arrow), "Live demo" and "Source" (Pencil Gray, icon), all text links. The Details button stretches over the whole plate, so clicking the screenshot opens the dialog; the outbound links sit above it. Hover brightens the frame to Hairline Lift and scales the screenshot to 1.02. A project without a screenshot shows the survey grid (24px, 4% white lines) with its name and category, never fake interface panels. The impact line lives in the detail dialog.

### Cards
Certificate cards, contact links, and the guestbook: Graphite Card, Hairline border, 12px radius, no shadow. Hover brightens the border to Hairline Lift; certificate cards show a 1px Survey Orange line along the top edge on hover.

### Text Links
The legend's "Download CV" (0.82rem) and the plate actions (0.85rem): weight 500, an underline offset 0.3em that is faint (or transparent) at rest and turns Survey Orange on hover, with a small leading or trailing react-icons glyph. Used where a third button would compete with the primary action.

### Tags
Mono Data on a Hairline outline, 4px radius, Pencil Gray. Used for tech on jobs and projects.

### Inputs
Guestbook name and message: Graphite Card fill, Hairline border, 8px radius, 0.83rem text, placeholder Pencil Gray at 50%. Focus removes the outline and tints the border Survey Orange at 40%. The send button is a 32px Survey Orange square inside the textarea, 35% opacity when disabled and Sent Green after sending.

### Figure (signature)
The 3D brick desk is presented as a figure: the canvas fades in when ready, the floor grid fades through a radial mask, and a hairline caption row below reads "FIG. 01" in Survey Orange next to a mono instruction ("Click to rebuild").

### Contour Field (signature)
The hero background: Three.js contour lines in near-white (#e6e6ea) with Survey Orange near the pointer, masked to fade under the nav and to stay faint behind the copy on the left.

## Do's and Don'ts

### Do:
- **Do** use Survey Orange (#f97316) only as a marker: rules, dots, the primary button, list markers, captions, focus tints.
- **Do** draw structure with 1px Hairline rules (rgba(255, 255, 255, 0.07)) and brighten them to rgba(255, 255, 255, 0.16) on hover.
- **Do** write facts as legend entries: a mono label, then a plain Chalk value.
- **Do** align dated or categorized lists on the 200px index column with a 2rem gap.
- **Do** alternate section backgrounds between Night Ink (#07070b) and Night Sheet (#0e0e15).
- **Do** caption 3D scenes and screenshots like figures, and let them fade in only once ready.
- **Do** keep every piece of content visible and static under `prefers-reduced-motion`.
- **Do** give every focusable element the 2px Survey Orange focus ring (offset 3px).

### Don't:
- **Don't** use glow, neon, or gradient text; emphasis comes from weight, size, or the Pencil Gray step.
- **Don't** use emoji or cartoon illustration as icons or decoration; icons come from react-icons.
- **Don't** put frosted glass or backdrop blur on cards; blur belongs only to floating chrome.
- **Don't** add a second accent color or use `--accent2`.
- **Don't** give cards or panels a shadow.
- **Don't** set headings or body copy in monospace.
- **Don't** place a label as an eyebrow above a section title or the hero name.
- **Don't** add icon tiles or index numbers to project plates; the screenshot identifies the project.
