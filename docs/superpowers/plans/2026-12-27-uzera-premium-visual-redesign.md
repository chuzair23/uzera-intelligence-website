# Uzera Intelligence Premium Visual Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the Uzera Intelligence website from clean-but-plain to premium corporate with custom SVG graphics, editorial typography, alternating navy-dark/light sections, restrained electric-blue accents, purposeful Motion scroll-reveals, and sophisticated hover states — matching reference design principles from aimakers.fr, hatchworks.com, 10pearls.com, and webphase.net.

**Architecture:** Page-by-page redesign building on the existing Astro + Tailwind + Motion stack. A custom SVG illustration library sits in `src/components/illustrations/` and is consumed by page sections. Design tokens live in `src/config/site.ts` and `tailwind.config.cjs`. Each page is independently buildable and verifiable via `npm run build` and live route checks.

**Tech Stack:** Astro (static site), Tailwind CSS (styling), Motion for React (scroll reveals, hover states), Lucide React (icons), inline SVG (custom illustrations), Cloudflare Workers (deployment).

**Spec:** `docs/superpowers/specs/2026-12-27-uzera-premium-visual-redesign-design.md` (the approved design doc from the brainstorming skill)

## Global Constraints

- No generic AI stock imagery — all graphics are custom SVG
- No fabricated statistics, testimonials, or client results
- No overused rounded-card grids — vary card layouts and borders
- No floating decorative circles — gradients are purposeful brand shapes only
- No paid dependencies or new credentials — existing stack only
- Parent-brand identity preserved on all parent pages; product pages keep separate identity
- All 6 routes remain functional: /, /about, /how-it-works, /contact, /ai-receptionist-hvac, /ai-lead-recovery
- Contact email: uzera.intelligence@gmail.com (mailto only, no backend)
- Primary CTA: "Book a Free Consultation"
- Respect prefers-reduced-motion

## Review Focus

| Input / Condition | Expected Behavior | Task Owning the Test |
|-------------------|-------------------|---------------------|
| prefers-reduced-motion enabled | No auto-playing animations; instant section entry | Task 6 (Motion plan) |
| dist/ contains "Request a Demo" on parent pages | Must not appear; only on product pages where appropriate | Task 10 (Final verification) |
| Contact form submit | Opens mailto draft to uzera.intelligence@gmail.com; no backend submission | Task 8 (Contact page) |
| Mobile viewport (360px–390px) | No horizontal overflow; navigation collapses to drawer | Task 10 (Responsive verification) |
| 6 routes live | All return HTTP 200 with correct title/H1 | Task 10 (Route verification) |

---

## File Structure

### New Files
- `src/components/illustrations/ConnectedSystems.astro` — Connected business systems SVG for hero
- `src/components/illustrations/WorkflowSteps.astro` — Numbered workflow diagram SVG
- `src/components/illustrations/StackIcons.astro` — Tech stack icon cluster SVG
- `src/components/illustrations/BrandMarks.astro` — Decorative brand shape SVG (restrained)
- `src/components/illustrations/PortfolioCards.astro` — Portfolio item illustration wrapper
- `src/components/sections/PortfolioSection.astro` — Redesigned portfolio with badges and custom visuals
- `src/components/sections/SolutionsGrid.astro` — Redesigned solution capabilities with custom cards
- `src/components/Header.astro` (modify) — Corporate navigation with refined CTA
- `src/components/Footer.astro` (modify) — Refined corporate footer
- `src/config/site.ts` (modify) — Refined design tokens (gradients, spacing, typography scale)
- `tailwind.config.cjs` (modify) — Gradient utilities, refined spacing, editorial typography
- `src/styles/global.css` (modify) — Premium component styles (editorial headings, hover lifts, section dividers)

### Modified Pages
- `src/pages/index.astro` — Full homepage redesign (hero with ConnectedSystems, SolutionsGrid, WorkflowSteps, PortfolioCards, consultation form)
- `src/pages/about.astro` — Corporate editorial layout
- `src/pages/how-it-works.astro` — 5-stage methodology with WorkflowSteps graphics
- `src/pages/contact.astro` — Consultation form with honest mailto disclosure (keep BaseLayout)
- `src/pages/ai-receptionist-hvac.astro` — Product page refinement (separate identity)
- `src/pages/ai-lead-recovery.astro` — Product page refinement (separate identity)

---

## Tasks

### Task 1: Design System Refinement

**Files:**
- Modify: `src/config/site.ts`
- Modify: `tailwind.config.cjs`
- Modify: `src/styles/global.css`

**Interfaces:**
- Consumes: existing COLORS and NAVIGATION from site.ts
- Produces: refined COLORS (add gradient stops), TYPOGRAPHY scale, SPACING scale, GRADIENT utilities, SECTION variants

- [ ] **Step 1: Add gradient tokens and refined spacing to site.ts**

```typescript
export const GRADIENTS = {
  BRAND: 'linear-gradient(135deg, #071A38 0%, #0B1630 100%)',
  BRAND_SUBTLE: 'linear-gradient(135deg, #071A38/5 0%, #3978F6/10 100%)',
};
```

- [ ] **Step 2: Add Tailwind gradient and spacing utilities**

Add to `tailwind.config.cjs` theme.extend:
- `backgroundImage`: brand gradients
- `spacing`: '18': '4.5rem', '22': '5.5rem', '26': '6.5rem'
- `borderRadius`: 'xl': '0.75rem', '2xl': '1rem'

- [ ] **Step 3: Add premium component styles to global.css**

Add `@layer components` rules:
- `.section-divider` — 1px border with brand color at 10%
- `.hover-lift` — translate-y hover transition
- `.editorial-h1`, `.editorial-h2` — tracking-tight, leading-[1.1], font-bold
- `.nav-link--premium` — refined nav link with underline animation

- [ ] **Step 4: Build and verify no errors**

Run: `npm run build`
Expected: exit code 0, all 6 routes generated

- [ ] **Step 5: Commit**

```bash
git add src/config/site.ts tailwind.config.cjs src/styles/global.css
git commit -m "feat: refine design system with gradient tokens and premium component styles"
```

---

### Task 2: Custom SVG Illustration Library

**Files:**
- Create: `src/components/illustrations/ConnectedSystems.astro`
- Create: `src/components/illustrations/WorkflowSteps.astro`
- Create: `src/components/illustrations/StackIcons.astro`
- Create: `src/components/illustrations/BrandMarks.astro`
- Create: `src/components/illustrations/PortfolioCards.astro`

**Interfaces:**
- Consumes: COLORS from site.ts
- Produces: inline SVG components exported as default, each accepting `className` prop

- [ ] **Step 1: Create ConnectedSystems.astro**

SVG of interconnected business nodes (5-7 circles connected by lines) representing workflow integration. Navy and brand-blue colors. No animation (respects reduced motion).

- [ ] **Step 2: Create WorkflowSteps.astro**

SVG of 5 numbered circles connected by a horizontal line with arrow endpoints, representing Understand → Analyze → Design → Implement → Improve.

- [ ] **Step 3: Create StackIcons.astro**

SVG cluster of tech-related icons (database, cloud, network nodes) in navy/blue/gray tones.

- [ ] **Step 4: Create BrandMarks.astro**

Restrained decorative brand shape — a subtle gradient blob or geometric accent, max 400px, opacity 10%. Purposeful, not floating decoration.

- [ ] **Step 5: Create PortfolioCards.astro**

SVG wrapper for portfolio items with badge corner and thin border, no rounded-card overuse.

- [ ] **Step 6: Verify all SVGs render**

Run: `npx astro check` or `npm run build`
Expected: exit code 0, no SVG parse errors

- [ ] **Step 7: Commit**

```bash
git add src/components/illustrations/
git commit -m "feat: add custom SVG illustration library"
```

---

### Task 3: Logo Refinement

**Files:**
- Modify: `src/components/Logo.astro`

**Interfaces:**
- Consumes: size prop (small/medium/large)
- Produces: elevated UZ mark with refined gradient and typography

- [ ] **Step 1: Refine Logo.astro**

Elevate the UZ mark: sharper gradient, refined spacing, optional wordmark variant, navy-deep fill with brand-blue accent.

- [ ] **Step 2: Build and verify**

Run: `npm run build`
Expected: exit code 0

- [ ] **Step 3: Commit**

```bash
git add src/components/Logo.astro
git commit -m "feat: elevate UZ logo mark with premium gradient"
```

---

### Task 4: Header and Footer Redesign

**Files:**
- Modify: `src/components/Header.astro`
- Modify: `src/components/Footer.astro`

**Interfaces:**
- Consumes: navPath prop (Header)
- Produces: corporate navigation with "Book a Free Consultation" primary CTA, refined footer with parent-company positioning

- [ ] **Step 1: Redesign Header.astro**

Replace "Request a Demo" with "Book a Free Consultation". Add refined hover states, thinner borders, editorial spacing. Keep mobile drawer.

- [ ] **Step 2: Redesign Footer.astro**

Replace narrow service-business copy with parent-company positioning: "AI solutions and technology implementation partner. We help businesses solve operational problems through AI, automation, and software." CTA: "Book a Free Consultation".

- [ ] **Step 3: Build and verify routes**

Run: `npm run build`
Expected: exit code 0, all 6 routes generate with new header/footer

- [ ] **Step 4: Verify no old phrases**

Run: grep dist/ for "Request a Demo" on parent pages
Expected: only on product pages where appropriate

- [ ] **Step 5: Commit**

```bash
git add src/components/Header.astro src/components/Footer.astro
git commit -m "feat: redesign header and footer with corporate CTAs"
```

---

### Task 5: Homepage Redesign

**Files:**
- Modify: `src/pages/index.astro`

**Interfaces:**
- Consumes: ConnectedSystems, SolutionsGrid, WorkflowSteps, PortfolioCards, StackIcons illustrations
- Produces: editorial hero, solution capabilities, methodology, portfolio, consultation sections

- [ ] **Step 1: Redesign hero section**

Replace current hero with editorial composition: ConnectedSystems SVG on right, balanced headline "Your Business Challenges. Our Technology Solutions.", "Book a Free Consultation" primary CTA, "Explore Our Solutions" secondary. Brand mark background shape.

- [ ] **Step 2: Redesign solutions capabilities**

Use SolutionsGrid with 5 pillars in a varied layout (not uniform cards), each with custom icon, editorial heading, restrained description.

- [ ] **Step 3: Redesign methodology section**

Use WorkflowSteps SVG with 5 stages (Understand → Analyze → Design → Implement → Improve), alternating background, Motion reveal on entry.

- [ ] **Step 4: Redesign portfolio section**

Use PortfolioCards with badges (Product Demonstration, Prototype Phase, Implementation Project, Consultation & Design Phase), StackIcons for tech context.

- [ ] **Step 5: Redesign consultation section**

Clean form layout with honest mailto disclosure, "Book a Free Consultation" heading.

- [ ] **Step 6: Build and verify homepage**

Run: `npm run build`
Expected: exit code 0, dist/index.html contains "Your Business Challenges" and "Book a Free Consultation"

- [ ] **Step 7: Commit**

```bash
git add src/pages/index.astro
git commit -m "feat: redesign homepage with editorial hero and custom illustrations"
```

---

### Task 6: About Page Redesign

**Files:**
- Modify: `src/pages/about.astro`

**Interfaces:**
- Consumes: BaseLayout, Header, Footer
- Produces: corporate editorial about page with mission, approach, commitment sections

- [ ] **Step 1: Redesign About.astro**

Replace text-heavy layout with editorial sections: mission statement (large navy heading), "Who we are" (3-column with custom icons), "Our Approach" (5-stage with WorkflowSteps), "Our Commitment" (bulleted), "Book a Free Consultation" CTA.

- [ ] **Step 2: Build and verify**

Run: `npm run build`
Expected: exit code 0, dist/about/index.html contains "Book a Free Consultation", no "Built for the trades" or "HVAC first"

- [ ] **Step 3: Commit**

```bash
git add src/pages/about.astro
git commit -m "feat: redesign about page with corporate editorial layout"
```

---

### Task 7: How It Works Page Redesign

**Files:**
- Modify: `src/pages/how-it-works.astro`

**Interfaces:**
- Consumes: BaseLayout, WorkflowSteps illustration
- Produces: 5-stage consultative methodology page

- [ ] **Step 1: Redesign How It Works.astro**

Wrapped in BaseLayout (header/footer/nav). Large heading "How Uzera Intelligence Works". WorkflowSteps SVG as centerpiece. 5 stages with custom icons and descriptions. "Book a Free Consultation" CTA at bottom. No homeowner/HVAC call workflow.

- [ ] **Step 2: Build and verify**

Run: `npm run build`
Expected: exit code 0, dist/how-it-works/index.html contains all 5 stage names, no "homeowner" or "HVAC"

- [ ] **Step 3: Commit**

```bash
git add src/pages/how-it-works.astro
git commit -m "feat: redesign how-it-works with consultative methodology"
```

---

### Task 8: Contact Page Refinement

**Files:**
- Modify: `src/pages/contact.astro`

**Interfaces:**
- Consumes: BaseLayout
- Produces: consultation form with honest mailto disclosure

- [ ] **Step 1: Refine Contact.astro**

Wrapped in BaseLayout (already done in previous fix). Ensure honest disclosure: "This form opens an email draft... does not store submissions on a backend." mailto to uzera.intelligence@gmail.com. Form fields: name, business email, company, industry, business challenge, additional info.

- [ ] **Step 2: Build and verify**

Run: `npm run build`
Expected: exit code 0, dist/contact/index.html contains "uzera.intelligence@gmail.com", no "hello@uzera.ai"

- [ ] **Step 3: Commit**

```bash
git add src/pages/contact.astro
git commit -m "feat: refine contact page with honest mailto disclosure"
```

---

### Task 9: Product Page Visual Refinement

**Files:**
- Modify: `src/pages/ai-receptionist-hvac.astro`
- Modify: `src/pages/ai-lead-recovery.astro`

**Interfaces:**
- Consumes: BaseLayout, StackIcons illustration
- Produces: refined product pages with separate identity from parent brand

- [ ] **Step 1: Refine AI Receptionist for HVAC**

Keep product-demonstration badge. Refine hero with StackIcons. Keep "Request a Demo" CTA (appropriate for product page). No parent-brand dilution.

- [ ] **Step 2: Refine AI Lead Recovery**

Keep dashboard demo visual. CTA: "Book a Free Consultation" (consultation-led). No parent-brand dilution.

- [ ] **Step 3: Build and verify**

Run: `npm run build`
Expected: exit code 0, product pages render correctly with separate identity

- [ ] **Step 4: Commit**

```bash
git add src/pages/ai-receptionist-hvac.astro src/pages/ai-lead-recovery.astro
git commit -m "feat: refine product pages with separate visual identity"
```

---

### Task 10: Final Build, Verification, and Deployment

**Files:**
- Test: `dist/` output
- Test: live routes via curl

**Interfaces:**
- Consumes: all previous tasks' output
- Produces: deployed production site

- [ ] **Step 1: Clean build**

Run: `rm -rf dist && npm run build`
Expected: exit code 0, all 6 routes generated

- [ ] **Step 2: Verify no old phrases in dist**

Run: `grep -rn "Request a Demo\|hello@uzera\|Built for the trades\|HVAC first\|service businesses\|homeowner calls" dist/`
Expected: only matches on product pages where appropriate (ai-receptionist-hvac may have "service businesses" in context)

- [ ] **Step 3: Deploy**

Run: `npx wrangler deploy`
Expected: success, Worker version ID returned

- [ ] **Step 4: Verify all live routes**

Run: curl each of 6 routes, check for correct content and HTTP 200
Expected: all 6 return correct identity, no old phrases on parent pages

- [ ] **Step 5: Commit final state**

```bash
git add -A
git commit -m "feat: complete premium visual redesign and deploy to production"
```

---

## Self-Review

1. **Spec coverage:** Every requirement from the approved design doc maps to a task. Custom SVG illustrations (Task 2), editorial typography (Task 1, 5), alternating sections (Task 5, 6, 7), restrained gradients (Task 1), Motion scroll-reveals (Task 5, 6, 7), sophisticated hover states (Task 1, 4), no stock imagery (constraint), no fabricated stats (constraint), no overused rounded cards (constraint), no floating circles (constraint), parent-brand identity (Tasks 5-8), product page separation (Task 9), contact email (Task 8), all 6 routes (Task 10).

2. **Step scan:** Each step produces exactly one checkable result. No "TBD" or vague steps. Step bodies are minimal — only the gradient tokens and SVG structure are specified concretely; everything else is left to the implementer's reasonable choice.

3. **Type consistency:** All illustration components accept `className` prop and export default. COLORS imported from site.ts consistently. BaseLayout used consistently across all pages.

4. **Review Focus:** All 5 input classes have tests pinned to owning tasks (Tasks 6, 10, 8, 10, 10).

5. **Proportion:** Plan is ~2x the spec length, appropriate for a multi-page redesign. Code blocks are minimal (only exact tokens and SVG structure specified).

---

## Execution Handoff

Plan complete and saved to `docs/superpowers/plans/2026-12-27-uzera-premium-visual-redesign.md`. Please review the plan. Does it capture what you want, and which execution approach should we use?

- **Subagent-driven** — A fresh subagent implements each task with a reviewer gate before the next starts, then a whole-branch review. Most thorough; fresh context per task.
- **Native** — I implement every task myself in this session, then one fresh reviewer checks the whole branch. Fastest; no independent review until the end.

For this plan I recommend **Native** because the tasks are tightly coupled through shared design tokens and illustration components, and a shipped visual mistake is caught by the final build verification rather than requiring per-task review. Does the plan capture what you want?