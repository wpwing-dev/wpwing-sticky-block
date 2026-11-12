# Update Plan - Biweekly Releases: Sept 2026 - Jun 2027 (Q4 2026 - Q2 2027)

**Target plugin:** Sticky Block for Gutenberg (`wpwing-sticky-block`)
**Current baseline:** v2.11.0 shipped Thursday 2026-09-10 (sticky-state min/max width)
**Cadence:** biweekly, every second Thursday, first release 2026-09-24. 21 planned releases
across a 9-month runway, 2026-09-24 to 2027-07-08, with one holiday release (2027-01-07) kept
deliberately small.
**Plan revision:** extended through Q2 2027 on 2026-09-12, after a second research pass changed
what we believe about directory ranking (section 1) and added a fixed WP 7.2 compatibility date.
**Core objective:** free tier only. Spend this cycle buying distribution - the listing has run
four years in the lowest install bracket while the feature set became the deepest in its niche.

**No Pro launch is committed in this cycle.** The Pro decision is taken at R13 (2027-03-18)
against the install and review gate in [MARKETING-PLAN.md](MARKETING-PLAN.md) section 6, not
against a calendar date. Research context for every claim below is in [COMPETITORS.md](COMPETITORS.md).

Cadence history, for honesty about what this plan is worth: the previous plan claimed weekly
releases and shipped 2.9.0, 2.10.0 and 2.11.0 across three different weekdays in a fortnight.
Biweekly Thursday is a cadence we can hold while also doing the listing work below, which is
what actually moves installs.

---

## 1. Strategic principles

- **Features are no longer the constraint; distribution is.** We already beat `sticky-block`
  (8,000+ installs) on every behavior and styling axis and it has changed nothing. Half of every
  release goes to listing, demo, translation and review work.
- **Do not scope a release from a rival's feature list without verifying it.** v2.11.0 was scoped
  to close a min/max width gap that did not exist - their control disables stickiness by screen
  width, which "disable on mobile/desktop" already covered.
- **The one structural gap worth building is reach outside post content.** Every 90,000-install
  rival sticks a theme header through a CSS selector. A block cannot reach a template part or a
  theme header, and that - not features - is the difference between our niche and theirs.
- **Zero dependencies stays.** Plain JS, no jQuery, frontend script under 4 KB minified. Any
  feature that cannot hold that line does not ship.
- **Every release touches the listing.** Changelog, "Tested up to", one readme keyword, and a
  screenshot when the UI changed. Freshness is a ranking input.
- **Rank is bought with installs and freshness, not with reviews.** The directory scores a text
  relevance match multiplied by recency of update, current-version compatibility, active install
  count (a logarithm with no ceiling and by far the heaviest factor), support resolution rate, and
  rating value. Review *count* is not a factor at all: two reviews and two thousand score the
  same, and the whole 2.5-to-5.0 rating range is worth a fraction of what installs are worth.
  That reorders this plan: reviews are a conversion lever on the listing page, not a ranking
  lever, and the three inputs we fully control at 10 installs are text relevance, freshness, and
  a perfect support resolution rate.

---

## 2. Repository layout (as of 2026-09-12)

The repo was restructured to match the WPWing house layout:

- `src/` is exactly what ships - plugin file, `readme.txt`, `docs/`, `languages/`,
  `assets/public/` (compiled), `assets/src/` (block source), `assets/blueprints/`
- `make dist` stages `src/` through `.distignore`; block sources and the blueprint are excluded
- `make version V=x.y.z` bumps the plugin header, stable tag, `package.json`,
  `assets/src/block.json` and the lockfile; `make check` verifies they agree
- Release steps below reference these commands, not the retired `scripts/version-bump.js`

---

## 3. Shipped

- v2.7.0 - dismiss button styling controls, editor sticky-style preview toolbar
- v2.8.0 - container-confined sticky mode
- v2.9.0 - flexible reveal triggers (immediate / scroll / delay, percentage scroll trigger)
- v2.10.0 - four presets as block variations, es_ES / fr_FR / de_DE translations
- v2.11.0 - sticky-state min/max width (scoped against a gap that turned out not to exist)

---

## 4. Release schedule

Each release has one theme, a **Must ship** list, a **Before release** list, and a release gate.
A release ships when the gate passes, not when the date arrives; a missed gate moves the scope to
the next slot rather than delaying the slot.

### R1 - 2026-09-24 - v2.12.0 - Playground demo + listing rewrite

Theme: make the listing convertible. No new block features.

Must ship:
- Publish `src/assets/blueprints/blueprint.json` as a working WordPress Playground demo covering
  all four presets, and link it from the top of `readme.txt` and from the plugin action links
- Rewrite the readme tags to `sticky, sticky header, sticky block, floating, cookie bar` and the
  short description to lead with use cases (MARKETING-PLAN.md 1a)
- Re-capture screenshots with a frontend result as screenshot 1, via `make screenshots`

Before release: changelog entry, `make check`, bump "Tested up to" if WP shipped a point release.

Gate: the Playground link boots a site with the block installed and all four variations
insertable, from a cold browser profile.

### R2 - 2026-10-15 - v2.13.0 - Name and positioning decision

Theme: stop colliding with `sticky-block` in search.

Must ship:
- Decide and apply the plugin display name (the slug cannot change). The name must carry a second
  search term; "Sticky Block for Gutenberg" competes with an 8,000-install listing for the same
  words
- Rewrite the readme Description opening to answer "why not core `position: sticky`" in the first
  two paragraphs
- Add a comparison section to `src/docs/index.html`: core sticky vs this block vs selector plugins

Gate: no wordpress.org guideline violation in the new name (no competitor trademarks, no keyword
stuffing beyond the permitted descriptor).

### R3 - 2026-10-29 - v2.14.0 - Translations on translate.wordpress.org

Theme: convert bundled translations into a directory-visible signal.

Must ship:
- Import the existing es_ES / fr_FR / de_DE strings into translate.wordpress.org and get the
  first locale to 100% so a language pack is generated
- Verify JS-side strings are covered (`make make-pot`, `make make-mo`; `wp i18n make-json` is
  what the editor UI actually loads)
- Remove bundled `.po`/`.mo` for any locale that reaches 100% upstream, to avoid two sources

Gate: a directory-generated language pack exists for at least one locale.

### R4 - 2026-11-12 - v2.15.0 - Review prompt and support surface

Theme: the first review, and the support resolution rate that does affect rank.

Reframed after the ranking findings in section 1: the review prompt stays, because a 0-review
listing converts badly, but it is no longer justified as a ranking play. The support surface in
the same release is the ranking play.

Must ship:
- One-time, permanently dismissible review prompt in the editor sidebar, after 30 days of use,
  stored per site. Never in the canvas, never on the frontend, never on unrelated admin screens
- A support entry point in the plugin (docs link plus forum link in the action links), so threads
  land on our listing instead of nowhere - an unanswered thread elsewhere cannot be resolved, and
  resolution rate is a ranking factor
- Support-thread follow-up habit written into the release checklist: answer within 48 hours, mark
  resolved, then ask for the review once

Gate: the prompt appears once, dismisses permanently, and leaves no trace on the frontend or in
the saved block markup.

### R5 - 2026-11-26 - v2.16.0 - Reach outside post content, part 1: template parts

Theme: the structural gap (COMPETITORS.md, conclusions).

Must ship:
- Confirm and document the block working inside a block-theme template part (header, footer),
  including the admin-bar offset and full-width behavior in that context
- Fix whatever breaks; template parts render outside the post content wrapper and the
  full-width-when-sticky path assumes content-width parents

Gate: a sticky header built from a template part behaves identically to one built in post content,
verified in the harness and in the Docker site.

### R6 - 2026-12-10 - v2.17.0 - Reach outside post content, part 2: selector mode

Theme: the only feature that moves us into the 90,000-install category.

Must ship:
- A "stick an existing element" mode: the block takes a CSS selector and applies sticky behavior
  to the matched element instead of its own children, reusing the existing frontend engine
- Editor UI that makes the failure case obvious (selector matched nothing) - 39 of
  `sticky-menu-or-anything-on-scroll`'s 761 reviews are one-star selector complaints

Gate: matched element sticks with the full style and trigger set; unmatched selector degrades to
no behavior with a clear editor warning and no console error.

### R7 - 2026-12-24 - v2.18.0 - WP 7.2 compatibility + locale expansion + accessibility pass

WP 7.2 is planned for December 2026, so this slot and R8 straddle it. Compatibility work takes
priority over everything else in both slots: "tested up to the current version" is a direct
ranking factor and the cheapest one we own.

Must ship:
- Test against WP 7.2 (beta or final, whichever exists on the day) and bump "Tested up to"
- Two further locales through translate.wordpress.org
- Accessibility audit of the dismiss button and sticky wrapper: focus order when a block becomes
  fixed, `aria-label` defaults, reduced-motion behavior for entry/exit transitions
- Keyboard-only test of the dismiss flow

Gate: no axe violations on the four presets; dismiss reachable and operable by keyboard alone.

### R8 - 2027-01-07 - v2.18.1 - Holiday slot

Deliberately small: confirm WP 7.2 compatibility against the shipped release (not the beta),
dependency updates, changelog, screenshots refresh if any UI shifted. No new behavior.

Gate: "Tested up to" matches the current WP version on the day this ships. If 7.2 slipped past
December, this becomes the slot where we verify against the release candidate and re-verify in R9.

### R9 - 2027-01-21 - v2.19.0 - Scroll progress bar

First backlog feature of the cycle, chosen because it is the most requested pattern we can build
inside the zero-dependency budget and it gives the Sticky Nav Bar preset a visible differentiator.

Gate: adds no measurable scroll-handler cost (rAF-throttled, same path as the existing update).

### R10 - 2027-02-04 - v2.20.0 - Scheduling and per-device offsets

Must ship: date-range visibility for a sticky block (campaign bars), and per-breakpoint offset
values. Both are backlog items that competitors sell behind Pro.

### R11 - 2027-02-18 - v2.21.0 - Content post for the cookie-bar use case

Half release, half content: the dismissible-with-expiry path is the only free block cookie bar in
the directory. Ship the docs page and the blog post together, linked from the readme.

### R12 - 2027-03-04 - v2.22.0 - Performance and size budget

Measure and publish the frontend script size and the scroll-handler cost against the two largest
rivals. If we claim "under 4 KB, no jQuery" in marketing, the number has to be reproducible.

### R13 - 2027-03-18 - v2.23.0 - Pro decision gate

Run the three-part gate in MARKETING-PLAN.md section 6 against real numbers and write the decision
down here, with the numbers, whichever way it goes.

### R14 - 2027-04-01 - v2.24.0 - Q1 close and research refresh

Re-run the competitor research pass, refresh COMPETITORS.md and MARKETING-PLAN.md against real
numbers, and confirm or rewrite the Q2 slots below. Q2 scope is deliberately thinner than Q1
scope: it is written now so the cadence never stalls, and re-decided here once the install curve
has nine months of evidence behind it.

---

## 4b. Q2 2027 (provisional, re-decided at R14)

The branch point is R13. Q2 runs one of two ways and the slots below are written for both.

**Track A - the R13 gate passed.** Q2 builds the Pro tier's free-side groundwork: nothing is
paywalled that is free today, and the free plugin keeps shipping.
**Track B - the gate failed** (the expected case on current numbers). Q2 doubles down on reach
and relevance, because that means installs are still the binding constraint.

### R15 - 2027-04-15 - v2.25.0 - Second research-driven feature

Track A: licensing and update infrastructure, free side only - settings surface, no gating.
Track B: the highest-demand item from the R14 research pass, chosen from support threads and
competitor Pro lists rather than from our own backlog.

### R16 - 2027-04-29 - v2.26.0 - Directory relevance pass 2

Re-test the search terms from R1 and R2 against actual rank. The directory splits multi-word
queries into their component terms, so a name and readme that rank for "sticky" and for "header"
separately beat one tuned to an exact phrase. Rewrite whatever underperformed. No feature work.

### R17 - 2027-05-13 - v2.27.0 - WP compatibility slot

Whatever core ships in the first half of 2027, including any change to core's own sticky position
support (nested sticky is still an open Gutenberg follow-up - if core ever ships sticky on inner
blocks, our positioning copy needs rewriting the same week).

### R18 - 2027-05-27 - v2.28.0 - Preset library expansion

Four more variations from real support requests and from what the single-purpose rivals sell:
sticky sidebar CTA, floating contact button, scroll-to-top with progress, announcement bar with a
schedule. Presets are cheap, they are keyword surface, and they are the thing screenshots sell.

### R19 - 2027-06-10 - v2.29.0 - Performance and compatibility hardening

Re-measure the size budget, test against the three most-installed block themes and the two most
common page builders, and fix whatever conflicts. Conflict reports are the most common one-star
cause in this category.

### R20 - 2027-06-24 - v2.30.0 - Accessibility and i18n audit round 2

Full audit against the preset library as it stands, plus locale coverage review.

### R21 - 2027-07-08 - v2.31.0 - Cycle close

Nine-month retrospective: installs, reviews, rank per tracked term, support resolution rate, and
which of the two tracks we actually ran. Write the next plan against that, not against this one.

---

## 5. Standing release checklist

1. `make check` - version strings agree
2. `npm run lint:js`, `npm run lint:css` - pre-existing prettier noise on `master` is not blocking,
   new failures are
3. `npm run build` and `npm run test:e2e` (frontend specs run against the built assets; backend
   specs need `make dev`)
4. Changelog entry in `src/readme.txt`, newest first
5. `make version V=x.y.z`, then `make dist` and install the zip once from the WordPress admin
6. Screenshots via `make screenshots` when the UI changed
7. Listing touch: one keyword, "Tested up to", and the demo link still working
8. Support-thread follow-up habit: check WordPress.org support forum, answer any open threads within
   48 hours, mark resolved once addressed, and ask the participant for a review once

## 6. Ongoing (not release-gated)

- Ask every resolved support-thread participant for a review, once
- Watch `sticky-block` for its first feature release in four years - that is the signal that the
  niche is contested again
- Watch `all-in-one-wp-sticky-anything`: same cadence as us, from a similar standing start, but
  converting it into installs faster. Whatever they are doing outside the directory is the thing
  we are not doing
- Watch core: sticky position support on nested blocks is an open Gutenberg follow-up. Shipping
  it would not remove our offset, trigger, dismissal or styling features, but it would remove the
  simplest reason to install anything
- Keep "Tested up to" current with WP point releases - it is a direct ranking factor, and WP 7.2
  is due December 2026
- Answer support threads within 48 hours and mark them resolved; resolution rate is a ranking
  factor and ours is currently based on zero threads
- Backlog, unscheduled: horizontal % positioning, multiple-block collision handling, shortcode or
  widget entry point (only if R6 selector mode proves insufficient)
