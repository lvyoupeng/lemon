# Lemon Product Upgrade Plan for AI Executors

Status: draft for discussion
Owner: Jax / Codex
Target product: Lemon, an AI short-drama production workspace
Reference benchmark: Lidas public website at https://www.lidas.cn/#home
Rule: learn from Lidas' product maturity and interaction structure, do not copy its assets, layout verbatim, copywriting, or brand identity.

## 1. Objective

Turn the current Lemon app from a renamed ArcReel workbench into a commercially presentable product experience that can compete above Lidas in perceived quality.

The finished product should feel better than Lidas in these dimensions:

- Clearer positioning: from story/novel to AI short-drama script, storyboard, assets, and video production.
- Stronger first impression: a public home experience before login, not only a login gate.
- Better product proof: visible workflow output, not only abstract cinematic decoration.
- Better interaction continuity: public home -> login -> project lobby -> story input -> workbench should feel like one designed journey.
- Better creator-specific value: designed for AI short-drama creators, studios, IP teams, and AIGC operators, not generic AI SaaS.
- Safer engineering: every independently explainable change must be verified and committed separately.

## 2. Current State

### Completed Items

| Status | Item | Evidence / Notes |
|---|---|---|
| Done | Rollback-safe customization rules added | Commit `b9c5858 docs(workflow): add rollback-safe customization rules` |
| Done | Initial cinematic entry transitions | Commit `9687726 feat(ui): add cinematic entry transitions` |
| Done | Login entry changed to user-controlled gate | Commit `fe40f72 feat(ui): make cinematic gate user-controlled` |
| Done | Cinematic gate motion refined | Commit `f840ef1 feat(ui): refine cinematic gate motion` |
| Done | Product renamed to Lemon | Commit `f95694e feat(brand): rename product to Lemon` |
| Done | Lemon logo created and wired into favicon/app icons | `frontend/public/lemon-logo.svg` and generated PNG/ICO icons |
| Done | Existing app still routes authenticated users to project lobby | `frontend/src/router.tsx`, `/app/projects` |

### Current Gaps Against Lidas

| Gap | Lidas Has | Lemon Currently Has | Required Direction |
|---|---|---|---|
| Public home | Full commercial homepage with hero, navigation, product sections | Root redirects directly to `/app/projects` | Add `/` as public Lemon home |
| Brand system | Cohesive light theme, lime signal color, typography, spacing, button system | Dark ArcReel workbench style with purple accent | Create Lemon brand system while preserving workbench dark mode where useful |
| Product clarity | User instantly understands AI ecommerce image generation | User sees cinematic gate/login but not what Lemon does | State one-liner and show outputs immediately |
| Product proof | Feature sections, canvas/product image workflow, account/payment affordances | Project lobby and workbench hidden behind login | Add public demo flow and preview cards |
| Motion | Boot animation, sticky nav, hero mask/video, scroll storytelling | Manual intro overlay and route transitions | Add purposeful product narrative motion |
| Conversion | Clear CTA and marketing funnel | Login-first experience | Public CTA -> login/register -> create project |

## 3. Positioning

Recommended primary positioning:

> Lemon is an AI short-drama production workspace that turns stories and novels into scripts, storyboards, visual assets, and video-generation tasks.

Chinese public-facing version:

> Lemon 是一个 AI 短剧制片工作台，把故事和小说变成剧本、分镜、角色场景资产和视频生成任务。

Do not position Lemon as only:

- A generic AI video generator.
- A cloned ArcReel skin.
- A pure landing page without actual workflow.
- A Lidas-like ecommerce image tool.

## 4. Non-Negotiable Product Principles

1. Public home first, login second.
2. The first viewport must tell users what Lemon does without reading documentation.
3. Motion must explain the workflow, not just decorate the screen.
4. Every visible section must answer one question: What can I make with Lemon?
5. Use Lemon's own visual language: lemon signal color, black/white contrast, cinematic production details, story cards, timeline, storyboard frames.
6. Keep existing backend/API stable unless a specific task requires backend changes.
7. Do not mix unrelated changes in one commit.
8. Preserve accessibility: keyboard navigation, reduced motion, readable contrast, responsive layout.
9. Verify after each independent change with targeted tests plus `pnpm check` or `pnpm build` as appropriate.

## 5. Proposed Product Structure

### Public Route Structure

| Route | Purpose | Auth |
|---|---|---|
| `/` | Public Lemon homepage | No auth |
| `/login` | Login page with optional cinematic gate | No auth |
| `/app/projects` | Authenticated project lobby | Auth required |
| `/app/projects/:projectName` | Production workbench | Auth required |
| `/app/assets` | Asset library | Auth required |
| `/app/settings` | System settings | Auth required |

Required router change:

- Replace root redirect in `frontend/src/router.tsx` with `PublicHomePage`.
- Keep `/app` and `/app/projects` redirects unchanged for authenticated app users.
- CTA on public home should link to `/login?from=/app/projects` or directly to `/app/projects` and let `AuthGuard` redirect.

## 6. Visual System Direction

### Brand Tokens

Create or extend a Lemon-specific token layer, separate from legacy ArcReel dark workbench tokens.

Recommended tokens:

| Token | Value Direction | Purpose |
|---|---|---|
| `--lemon-bg` | warm off-white | Public homepage background |
| `--lemon-ink` | near black | Main typography |
| `--lemon-signal` | lemon yellow/green | Signature accent |
| `--lemon-signal-soft` | pale lemon tint | Soft panels and tags |
| `--lemon-line` | warm gray | Borders |
| `--lemon-shadow` | low-opacity black | Product cards |
| `--lemon-cinema` | deep black-green | Video/workbench preview zones |

Avoid making the whole product only yellow/green. Use contrast: off-white, black, pale lime, controlled warm gray, occasional cinematic dark panels.

### Visual Motifs

Use Lemon-specific motifs:

- Lemon lens / aperture as central symbol.
- Story pages turning into storyboard strips.
- Character, scene, prop asset cards.
- Timeline frames flowing into video tasks.
- Director monitor, but lighter and more product-focused than the current dark gate.
- Output proof: mock storyboard grid, prompt cards, video task queue, and export package preview.

## 7. Work Items

### A. Foundation and Routing

| ID | Status | Task | Files / Areas | Acceptance Criteria |
|---|---|---|---|---|
| A1 | Todo | Add public homepage route `/` | `frontend/src/router.tsx`, new `frontend/src/pages/PublicHomePage.tsx` | Visiting `/` shows Lemon public home without auth redirect |
| A2 | Todo | Preserve authenticated app routing | `frontend/src/router.tsx`, route tests | `/app/projects` still requires auth and redirects to `/login?from=...` |
| A3 | Todo | Add tests for public home route | `frontend/src/router.test.tsx` or new page test | Route behavior covered |
| A4 | Todo | Keep current login gate optional and not duplicated on public home | `LoginPage.tsx`, `StudioRitualOverlay.tsx` | Public home has its own hero, login remains stable |

### B. Lemon Public Homepage

| ID | Status | Task | Files / Areas | Acceptance Criteria |
|---|---|---|---|---|
| B1 | Todo | Build first viewport hero | `PublicHomePage.tsx`, `public-home.css` or `index.css` section | First screen states Lemon's purpose clearly and shows product preview |
| B2 | Todo | Add top navigation | Public page components | Nav includes Product, Workflow, Showcase, Pricing placeholder, Login/Start |
| B3 | Todo | Add product workflow section | Public page components | Shows Story -> Script -> Storyboard -> Assets -> Video |
| B4 | Todo | Add live-looking workbench preview | Public page components | Preview uses real Lemon concepts, not generic cards |
| B5 | Todo | Add creator use cases | Public page components | Covers short-drama creators, agencies, IP teams, course creators |
| B6 | Todo | Add final CTA | Public page components | CTA routes to login/app projects |
| B7 | Todo | Add responsive states | CSS | Mobile has no overflow/overlap, text fits |

### C. Motion System

| ID | Status | Task | Files / Areas | Acceptance Criteria |
|---|---|---|---|---|
| C1 | Todo | Add purposeful hero motion | CSS keyframes / React state | Motion supports product story and respects reduced motion |
| C2 | Todo | Add scroll reveal for workflow | CSS / IntersectionObserver if needed | Sections reveal smoothly without layout shift |
| C3 | Todo | Add CTA transition into login/app | Router + overlay if needed | Click feels continuous, not a hard jump |
| C4 | Todo | Review current cinematic gate after homepage exists | `StudioRitualOverlay.tsx` | Gate does not feel redundant or excessive |

### D. Product Proof and Content

| ID | Status | Task | Files / Areas | Acceptance Criteria |
|---|---|---|---|---|
| D1 | Todo | Define product copy in Chinese first | i18n or page constants | No vague AI slogans; every sentence says what user gets |
| D2 | Todo | Add example output set | Static UI mock or real project screenshot later | Users can see final script/storyboard/video-task outcome |
| D3 | Todo | Add before/after narrative | Public page | Shows input story becoming production materials |
| D4 | Todo | Add Seedance-compatible workflow messaging | Public page, later app flow | Mentions video model workflow without overclaiming auto-video if API not connected |

### E. Project Lobby Upgrade

| ID | Status | Task | Files / Areas | Acceptance Criteria |
|---|---|---|---|---|
| E1 | Todo | Align project lobby with Lemon brand | `ProjectsPage.tsx`, tokens | Lobby no longer feels like old ArcReel darkroom only |
| E2 | Todo | Add stronger empty state | `ProjectsPage.tsx` | New users know exactly what to create first |
| E3 | Todo | Improve create project entry | `CreateProjectModal.tsx` | Copy and transition match Lemon workflow |
| E4 | Todo | Add project cards with production status clarity | `ProjectsPage.tsx` | Users can scan active projects quickly |

### F. Story Input to Workbench Upgrade

| ID | Status | Task | Files / Areas | Acceptance Criteria |
|---|---|---|---|---|
| F1 | Todo | Redesign `WelcomeCanvas` story input | `WelcomeCanvas.tsx` | Input feels like production intake, not plain upload form |
| F2 | Todo | Show expected output before generation | `WelcomeCanvas.tsx` | User knows script/storyboard/assets/video tasks will be created |
| F3 | Todo | Improve transition into `OverviewCanvas` | `WelcomeCanvas.tsx`, `OverviewCanvas.tsx` | Natural, slower, no hard jump |
| F4 | Todo | Add table-like storyboard readability later | Storyboard components / export module | Output is easier than the previous Excel attempt |

### G. Commercial Readiness

| ID | Status | Task | Files / Areas | Acceptance Criteria |
|---|---|---|---|---|
| G1 | Todo | Add pricing/plan placeholder page or section | Public home | Does not need payment yet, but explains value packaging |
| G2 | Todo | Add trust indicators | Public home | Shows workflow reliability, model support, export formats |
| G3 | Todo | Add onboarding path | Public home + app | New user can go from homepage to first project without confusion |
| G4 | Todo | Add analytics hooks later | Future task | Track CTA clicks and activation flow when deployment is real |

### H. Technical Quality

| ID | Status | Task | Files / Areas | Acceptance Criteria |
|---|---|---|---|---|
| H1 | Todo | Add focused tests per change | Vitest | Route/page tests pass |
| H2 | Todo | Run visual checks | Browser screenshot if available | Desktop/mobile screenshots reviewed |
| H3 | Todo | Run `pnpm check` | `frontend` | All tests pass |
| H4 | Todo | Run `pnpm build` | `frontend` | Production build passes |
| H5 | Todo | Commit each independent change | Git | Each module has a rollback point |

## 8. Suggested Commit Boundaries

Each item below should be a separate commit unless the diff is too small and clearly inseparable.

1. `feat(marketing): add Lemon public home route`
2. `feat(marketing): build Lemon homepage hero`
3. `feat(marketing): add Lemon workflow sections`
4. `feat(marketing): add homepage motion system`
5. `feat(ui): align project lobby with Lemon brand`
6. `feat(ui): redesign story intake canvas`
7. `feat(ui): smooth story-to-workbench transition`
8. `docs(product): define Lemon commercialization roadmap`

Do not mix these with backend provider changes, database changes, Seedance API work, or export redesign.

## 9. Files Likely to Change

Expected frontend files:

- `frontend/src/router.tsx`
- `frontend/src/router.test.tsx`
- `frontend/src/pages/PublicHomePage.tsx` new
- `frontend/src/pages/PublicHomePage.test.tsx` new
- `frontend/src/components/marketing/*` new
- `frontend/src/index.css` or `frontend/src/css/lemon-public.css` new
- `frontend/src/branding.ts`
- `frontend/src/pages/LoginPage.tsx` only if CTA/gate coordination needs it
- `frontend/src/components/pages/ProjectsPage.tsx`
- `frontend/src/components/pages/CreateProjectModal.tsx`
- `frontend/src/components/canvas/WelcomeCanvas.tsx`
- `frontend/src/components/canvas/OverviewCanvas.tsx`
- `frontend/src/i18n/{zh,en,vi}/dashboard.ts` if user-visible copy enters i18n

Expected files not to change for homepage work:

- `server/`
- `lib/`
- `alembic/`
- `agent_runtime_profile/`
- `.env`
- generated `frontend/dist`
- logs and local project data

## 10. Verification Plan

Minimum verification for marketing homepage work:

```bash
cd frontend
pnpm test src/router.test.tsx src/pages/PublicHomePage.test.tsx
pnpm check
pnpm build
```

Manual checks:

- `/` loads without auth.
- `/login` still works.
- `/app/projects` still redirects unauthenticated users to `/login?from=...`.
- Desktop 1440px first viewport has no overlap.
- Mobile 390px first viewport has no overflow.
- `prefers-reduced-motion` disables major movement.
- CTA click path is understandable.

## 11. Decisions Needed from User

Before implementation, ask or infer these decisions:

1. Should Lemon be positioned as "AI 短剧制片工作台" or "小说转 AI 短剧平台"?
2. Should the homepage be light Lemon style while app remains dark, or should the entire app gradually move to Lemon light/dark hybrid?
3. Should homepage show real screenshots from current app, simulated polished previews, or both?
4. Should public copy target creators, agencies, ecommerce-style operators, or course students first?
5. Should Seedance be shown as a first-class workflow now, or mentioned as one supported export/generation direction until API automation is complete?

## 12. Definition of Better Than Lidas

Do not measure only by visual polish. Lemon is better than Lidas when:

- A new visitor understands the product in under 5 seconds.
- A creator can imagine their own story becoming a short-drama project.
- The page shows workflow proof, not just aesthetic motion.
- The app transition after login matches the promise made by the public homepage.
- The product has a recognizable Lemon visual identity.
- Motion is smooth but does not slow down actual work.
- The code remains testable, accessible, and easy to roll back.
