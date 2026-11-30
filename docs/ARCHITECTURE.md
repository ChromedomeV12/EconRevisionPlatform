# Architecture Reference

## Swipe Controls

In compact/portrait feeds, `feed-controls.js` mounts the previous/actions/next rail; `feed-controls.css` defines the portrait reading surface and acrylic action menu. Both are explicit public preview assets. The swipe view hides workspace headers, navigation strips, feed heading/filters and desktop queue; other views retain them. Card actions, feed selection and appearance remain reachable through the action menu. Navigation between views is not part of the rail: the compact bar's drawer owns it.

A tap opens card actions; a second tap, Escape, another card, a route change or a geometry change closes them. There is no hold gesture, radial view dial or haptic feedback, so no pointer capture, long-press timer, drag threshold or Vibration API call exists. Keyboard users open the menu with Enter or Space and move with arrows/Home/End. Event listeners are disposed on rerender. The component owns no persisted learning state: actions use existing app handlers, and bookmark/manual revisit never create FSRS reviews.

## Repositories and Working Copies

Use two repositories with three active working directories:

| Directory | Owns | Branch |
| --- | --- | --- |
| `EconRevisionPlatform` | Browser UI, shared card/graph contracts, public demo content, private local authoring tools | `main`; feature branches through PRs |
| `EconRevisionPlatform-m1` | Backend-integrated frontend for cross-repository testing; linked worktree of the frontend repository | `m1` |
| `EconRevisionPlatform-backend` | Node/SQLite API, stored content revisions, server migrations and future authenticated workflows | Its own `main`; feature branches through PRs |

Frontend `main` serves the public demo and owns user-facing UI/style development. Keep it usable without the backend. Maintain `m1` as the long-lived frontend integration branch: merge frontend `main` into it to bring over UI fixes while preserving backend adapters. Test `m1` against the backend before pushing. Promote reviewed integration changes to `main` when deployment needs them; do not delete `m1` as a routine merged-feature cleanup. Retiring this integration lane requires an owner decision.

Use `EconRevisionPlatform-m1` as the integration worktree. The earlier `-m1-publish` directory was a clean publishing copy; its commits belong to `m1`, so a fourth active folder adds no role. Preserve archived copies and private files until their owner chooses to remove them.

Create worktrees on each machine with Git. Keep the integration directory out of folder sync; its `.git` file points to machine-local metadata. On a fresh frontend clone, run:

```sh
git fetch origin
git worktree add --track -b m1 ../EconRevisionPlatform-m1 origin/m1
```

If local `m1` already exists and has no attached worktree, use `git worktree add ../EconRevisionPlatform-m1 m1`. Stop if the destination contains files or the branch is checked out elsewhere; inspect rather than replacing either. Restore private authoring files only in the normal frontend checkout through [OCR operations](OCR_OPERATIONS.md). See [Git workflow](GIT_WORKFLOW.md#integration-branch) for synchronization and promotion.

Use the backend's `docs/BACKEND_ROADMAP.md` for API milestones and its `docs/DEPLOYMENT_PLAN.md` for backend operations. The frontend hosting comparison records earlier alternatives; maintainers have not selected a production host.

## Runtime

This repository contains the static browser application. It has no application package manifest, build pipeline, server runtime or database. `index.html` loads relative assets so the same files work at the GitHub Pages project path. `TikTok Econ.html` preserves legacy links through a redirect.

`theme.js` and `adaptive-layout.js` run synchronously in the head before styles to initialize appearance/menu preference and viewport presentation respectively. Styles load in order: `styles.css`, `acrylic.css`, `theme.css`, `graph.css`, `feed-controls.css`. Later layers override earlier ones; changing base CSS alone may not change the final component.

Deferred scripts run in document order: vendored Lucide, FSRS and D3, then `graph.js`, legacy `content.js`, `card-model.js`, selected `content/*.js` packs, `content-bootstrap.js`, `learning.js`, `refresh.js`, `decisions.js` and `app.js`. Keep that dependency order. These browser scripts expose globals rather than using a bundler. Several logic modules also export CommonJS interfaces for Node tests.

## Visual System

IB Econ Swipe uses an editorial study-instrument composition: a quiet navy/blue palette, serif reading type, ruled diagram plates and small drafting details. The welcome cover has one engraved globe motif; inner-page headings are chapter dividers, and navigation uses ruler ticks rather than another set of floating cards. The earlier Revision Village-derived blush bands, red icon tiles and pill-heavy actions were replaced because the composition felt templated and weakened reading hierarchy. Marketing statistics, testimonials and outcome claims remain excluded (D15).

`theme.css` is the single authority for colour, type and component skin. Its token layer defines the brand palette, maps the legacy `--ctp-*` names onto it so `styles.css` follows, and restates light values on `:root:not([data-theme="dark"])` because the older sheet targets that selector with higher specificity. `acrylic.css` still owns real layout - queue rows, the workspace grid and some control structure - so it is structural, not decorative, and deleting it drops layout rather than styling.

The action blue is #0073c0 rather than the earlier reference's brighter #0081d6: white text on the brighter blue reaches only 4.11:1 and fails AA for normal text. Muted ink is #526687 for the same reason. Diagram roles keep light paper in both themes through `--diagram-mat` and `--diagram-mat-edge`; their 16px grid is texture, not an additional data encoding. Decorative engravings carry no learning information and are hidden from assistive technology. Type has two voices: knowledge headlines, library/topic titles, display headings and dialog titles use `--reading-serif` (Georgia stack, weight 500, zero tracking), while navigation, controls and labels use Manrope or DM Sans. Body text is DM Sans with kerning enabled and bounded reading measures; counters use system monospace with tabular numerals. Buttons are 8px rectangles; pills are reserved for badges and filter chips. Solid-colour library cards remain, with white text on hues checked for AA contrast. There are no remote font requests.

Depth follows one directional light model. Diagram plates use a shallow raised-paper contact shadow; coloured library cards use darker hue-specific undersides and a folded corner; primary controls compress through their contact edge when pressed. The welcome figures alone use a static perspective fan above a lit surface. Do not tilt reading text or graph geometry, autoplay decorative motion, or put a uniform grey glow on every surface. Larger gaps provide the negative space needed for those contact shadows to register. Hover lifts and presses are transform-only, do not change layout, and are disabled with reduced motion.

Motion answers an action rather than decorating initial load. Opening notes or the compact action menu uses a short unfold, selected index entries move an inset rule, bookmarks fill on selection, and feed progress eases to its new value. Explicit next/previous and index jumps use `scrollFeedTo()` for smooth scrolling; initial render and geometry restoration remain instant. `prefers-reduced-motion: reduce` disables these transitions and makes every jump instant. The compact ruler uses limited backdrop blur only when reduced transparency is not requested; reading surfaces stay opaque.

## Routes and Workspace Navigation

Empty and unrecognized hashes enter `#feed`; existing compatibility aliases still work. `#welcome` is an optional introduction, not a gate before studying. The brand and the menu's **About this study space** link open it explicitly. `#progress` opens the dashboard: actual browsing statistics precede the continuation entry and topic catalog. A continuation uses the last opened point, not a predicted recall schedule. `#units`, `#saved` and `#studio` retain their existing routes.

The shared header sits outside `.workspace-layout`. There is one `#workspaceMenu`, not cloned desktop/mobile navigation: `theme.js` moves it into the native `#mobileMenu` dialog at widths up to 1023px and on the introduction at every width. Other wide views use the collapsible sidebar. The saved desktop collapse preference is applied in the head before styles load; drawer-open state is temporary and never overwrites it.

Escape, the close button and backdrop dismissal return focus to the menu toggle. The open drawer locks background page scrolling and contains its own overflow. Selecting a route closes the drawer and focuses the new main content; Study settings closes the drawer before opening the settings dialog. Open dialogs suppress the feed's global arrow/Page Up/Page Down shortcuts. The skip link focuses the current main content without changing the hash or route.


## Ownership and Data Flow

`card-model.js` defines versioned knowledge-card packs shared by the frontend and private authoring CLI. `content/*.js` contains selected public projections; `content-bootstrap.js` loads them through `EconCardRepository` and preserves legacy cards outside current coverage. A future backend provider can replace these files using `listPacks()` and `EconCatalog.refresh(provider)` without changing card rendering. Private drafts/reviews remain separate; see [Content pipeline](CONTENT_PIPELINE.md). The prototype does not yet have an authenticated backend.

```text
content.js ----------------------------> app.js -> feed/library/dialog DOM
localStorage -> learning.js ------------> app.js -> local personal library
localStorage -> refresh.js -------------> app.js -> exposure/preferences
decisions.js ---------------------------> app.js -> local submission checks
reviewed built-in graphSpec -> graph.js + D3 ----> bounded SVG
theme.js -> data-theme -> theme.css / graph.css -> appearance
```

`app.js` handles routing, DOM rendering, feed observation, dialogs, search and personal submission review. It combines built-in cards with locally approved personal submissions. An opened point requires at least 65% intersection with the feed viewport; this is an exposure signal, not evidence of comprehension.

`decisions.js` provides local screening and a future provider boundary. No live AI request is enabled. FSRS is retained for legacy state and a possible separate recall mode; the current refresh feed does not collect recall ratings.

## Surface and Proportion Ownership

Workspace wrappers (`.workspace-layout`, `.shell`, `main`) are unframed layouts, not cards. All workspace shells, including Refresh, and the inline sidebar are transparent; only the sidebar's separator remains. Shared surface defaults use `:where()` so a grouped `.feed-mode .shell` selector cannot accidentally raise the specificity of every card/wrapper default. Component rules own actual card surfaces, borders and insets. Keep app-only graph controls in `theme.css`, not the renderer stylesheet, so adjusting a zoom button does not invalidate private graph renderer evidence.

The inline sidebar aligns to the start of its grid row and sizes to its content on every workspace route. Refresh's viewport-locked frame must not stretch the sidebar and push Study settings below its position on other pages. Narrow layouts retain the shared menu drawer.

The desktop workspace reserves a 240px navigation column and a 40px gutter within the 1200px header/content alignment. Narrower breakpoints use the existing drawer/column behavior. Library grids size from available content width (300px minimum, bounded by the container), not a fixed desktop column count. Card actions remain in one row; studio form/help columns have independent readable widths. Compact-height desktop feeds reduce diagram height and vertical spacing while preserving reachable actions and text. `tests/layout.cjs` guards these boundaries in all six views and both themes at six widths; inspect screenshots as well as metrics.

Desktop Refresh uses the same `--workspace-top-gap` as the other workspace pages: 40px normally and 24px below 768px. Its `.refresh-stage` owns the common 24px horizontal inset; the heading, reading canvas, queue and controls do not add competing edge padding. The capped reading column remains centered inside the canvas. Stage/header/action spacing preserves the available reading height without reducing text or diagram sizes. Swipe mode keeps its edge-to-edge, full-viewport reading stage with no workspace top gap; its compact bar is the only chrome and it occupies real height above the stage.

Diagrams are primary reading content, not thumbnails that require zoom. Desktop figures use a responsive height of 180–250px; swipe figures use 180–280px and gain the full reading width from the bottom-bar control placement. `tests/layout.cjs` checks these size floors. Reclaim decorative vertical space before shrinking reading type. Long editorial cards retain their existing body scroll when the complete explanation and figure cannot fit; zoom remains an enlargement fallback, not the default reading path.

## Adaptive Presentation

`adaptive-layout.js` sets `html[data-layout]` before styles and first paint using the layout viewport's CSS-pixel width and height. It uses no user-agent detection, device list or stored layout preference. The initial body is the feed shell; deferred `app.js` resolves the route as usual.

| Geometry | Presentation | Rationale |
| --- | --- | --- |
| Width < 600px | Swipe | Reading and conventional workspace controls compete for space even in a short window. |
| Width 600–999px, width/height < 1.2 | Swipe | Portrait tablets and tall narrow windows get the focused reader. Square windows are included. |
| Width 600–999px, height ≤ 500px | Swipe | Landscape phones keep the touch rail and can scroll long card bodies. |
| All other sizes | Desktop | A 1000px viewport always has room for the conventional workspace; medium landscape tablets/windows use it at ratios ≥ 1.2. |

Thus 768×1024 and 844×390 use swipe; 1024×768, 1000×1400 and 900×600 use desktop. Exactly 600px enters the ratio test, exactly 1.2 selects desktop unless the short-screen rule applies, and exactly 1000px selects desktop. These are presentation choices for windows as well as devices: a sufficiently narrow desktop window deliberately gets swipe. The desktop queue collapses below 1280px in the redesigned frame; navigation, title bar, filters and conventional actions remain available.

On coarse-pointer devices, height-only resize events retain the chosen layout until width or orientation changes, so browser chrome and software keyboards cannot change it. Height-only changes while an editable control is focused also retain it on fine-pointer devices. Explicit `screen.orientation` changes reevaluate geometry. Desktop height resizing otherwise reevaluates the ratio. No `visualViewport` resize listener is used; keyboard/zoom changes to the visual viewport alone do not change presentation. Viewport height can still change the reading surface and scroll area.

`feed-controls.css` scopes the PR #9 distraction-free presentation to swipe. Desktop presentation/controls were recovered from `0397980`, the parent of merge `1dd2a55`; current content, graph gates, scheduling and action logic remain in place. Both presentations use one card DOM, catalog, session, `feedFilter`, learning/browsing state and delegated actions. After bookmark/revisit/confusing actions, `syncCardPreferences` updates every matching card control: desktop buttons use `aria-pressed`, menu checkboxes use `aria-checked`. CSS `display: none` removes the unused controls from keyboard and accessibility navigation; IDs are not duplicated.

The swipe presentation is self-explanatory, not gesture-only. It shows a compact bar above the reading stage and keeps the card's own action row visible, so navigation, search-free routing, Closer look, bookmark, revisit and flag are all reachable without discovering a hidden gesture. The bar holds the header's own menu and theme buttons: `theme.js` relocates those nodes into it for the swipe feed and returns them to `.header-tools` on every other presentation, so there is still exactly one control and one state per action, and no duplicated `id` or `data-action`. The rail keeps two navigation chevrons and a tap menu; there is no hold-drag dial. These three controls ride the reading canvas as a vertical stack of circular pucks against its right edge, with the accent-filled middle button opening a menu to the left. The canvas reserves a right gutter so text, figures and zoom controls never run under the rail.

Geometry notifications pause feed intersection observation, dismiss the action menu, and re-anchor the existing active card on the next frame before observation resumes. A `ResizeObserver` covers workspace width changes such as menu collapse. The feed is not rendered again to switch layout. Reattaching observation to that same card during geometry changes does not rewrite its opened timestamp. Each newly rendered feed has a pending first exposure, so initial load, filter rendering and returning from another view still record the first card that reaches 65% visibility even if the initial size-observer callback runs first. Pending geometry from the replaced feed is cancelled. Focus moves to the feed if the previously focused control becomes hidden; an open dialog retains focus and returns to the feed on close if its opener became hidden. Layout changes do not write persistent preferences or recall history.

## Persistent State

| Key | Owner | Meaning |
| --- | --- | --- |
| `econ-workspace-v2` | `learning.js`, saved by `app.js` | Legacy reviews/scheduling, saved cards and personal submissions. |
| `econ-refresh-v1` | `refresh.js`, saved by `app.js` | Opened timestamps and explicit revisit/confusing preferences. |
| `econ-theme-v1` | `theme.js` | Explicit light/dark choice; otherwise follow the OS. |
| `econ-menu-hidden-v1` | `theme.js` | Desktop sidebar collapse preference; temporary drawer state is not persisted. |

Storage is browser-profile and origin local, not an authenticated shared record. `file:`, localhost (including different ports) and GitHub Pages are different storage contexts; do not expect progress to move between them. Storage failures fall back to in-memory behavior; changes may then last only for the visit.

Study settings export `{ learning, browsing }` as JSON. Theme and menu preferences are not included. There is no app import/restore interface; do not describe export as a complete one-click backup. Reset reviews is narrower than clearing browser storage and keeps saved cards/submissions; do not use it to reset browsing preferences.

## Visual Paths

The app supports three diagram paths:

1. Selected permitted textbook PNGs in `assets/diagrams/`, with accessible descriptions, light paper, contain fitting and enlargement.
2. Existing illustrative canvas diagrams drawn by `app.js`; their theme-dependent colors are redrawn when appearance changes.
3. Declarative native SVG through `graph.js` and pinned D3 scales. Activation requires a built-in card, `review.status: "reviewed"`, a nonempty reviewer, and valid geometry. Private drafts and local submissions do not self-activate.

Graph specifications contain bounded data, not executable equations, scripts or arbitrary styles. CSS semantic graph roles determine colors, including separate consumer/producer surplus fills. Optional plot aspect ratios preserve source proportions; detached arrows occupy bounded annotation margins without invented curve anchors. Schematic coordinates describe layout, not measurements. See [Graph workflow](GRAPH_WORKFLOW.md) for the specification and human review process.

## Publication and Private Processing

GitHub Pages publishes the configured `main` branch root. The local preview's allowlist is a separate protection, not a Pages deployment filter. Any committed file in the publication source must be treated as potentially public. Git ignore rules prevent accidental staging; they do not authorize reuse or restrict HTTP access.

Private OCR tooling prepares page images/text and lets the existing Pi model inspect and transcribe bounded batches. Accepted transcripts queue final referenced diagram crops for reconstruction in the same session. OCR checkpoints and graph checkpoints are independent; graph failure must not rewind accepted transcription. Outputs remain under private source directories and require human review. A public clone does not include the Pi configuration or corpus. See [OCR operations](OCR_OPERATIONS.md).

Future accounts, shared moderation and Jev require server authority. The contracts in [Jev integration](JEV_INTEGRATION.md) and [deployment plan](DEPLOYMENT_PLAN.md) are plans, not implemented services. Never place credentials in client scripts to simulate that architecture.
