# Competitor Research - Sticky Plugins

Last researched: 2026-09-12 (wordpress.org plugin API), with a second pass the same day covering
directory ranking mechanics, new entrants, and the WP release calendar. Previous pass: 2026-07-11.
Refresh alongside [MARKETING-PLAN.md](MARKETING-PLAN.md) at the start of every quarter, and
re-check any row before it is used to justify release scope in [UPDATE-PLAN.md](UPDATE-PLAN.md).

## Our baseline

**Sticky Block for Gutenberg** (slug: `wpwing-sticky-block`)

- Active installs: fewer than 10 (the directory reports the bracket as 0)
- Rating: none - 0 reviews
- Version: 2.11.0, released 2026-09-10
- Listed since: 2022-06-30
- Tested up to: 7.1 (current). Requires WP 5.8, PHP 7.4
- Positioning: Gutenberg-native container block, `position: fixed` with scroll detection, no jQuery, frontend script under 4 KB

**The uncomfortable fact this pass corrects.** The 2026-07-11 notes described us as "recently
listed". We are not. The listing is four years old and has never converted a single install
bracket. The problem is not feature depth - by feature count we lead the block niche outright -
it is that nothing points at the listing. Treat every install-side conclusion below as a
distribution problem, not a product problem.

## Competitor overview

| Plugin | Slug | Installs | Rating (reviews) | Version | Last updated | Block-based? |
|---|---|---|---|---|---|---|
| My Sticky Bar | `mystickymenu` | 100,000+ | 4.9 (1,196) | 2.9.1 | 2026-09-02, active | No (selector + bar builder) |
| Sticky Menu & Sticky Header | `sticky-menu-or-anything-on-scroll` | 90,000+ | 4.7 (761) | 2.36 | 2026-08-16, maintenance only | No (CSS selector) |
| WP Sticky Sidebar | `mystickysidebar` | 10,000+ | 4.9 (152) | 1.4.1 | 2026-08-13, maintenance only | No (selector) |
| Sticky Buttons | `sticky-buttons` | 10,000+ | 3.7 (6) | 4.3.6 | 2026-08-25, active | No (button builder) |
| Sticky Block for Gutenberg Editor | `sticky-block` | 8,000+ | 4.6 (11) | 1.11.1 | 2026-08-25, compat only | Yes, pure block |
| Advanced Floating Content Lite | `advanced-floating-content-lite` | 7,000+ | 4.1 (30) | 1.2.9 | 2026-07-14, active | No (floating content boxes) |
| All-in-One Sticky Anything | `all-in-one-wp-sticky-anything` | 1,000+ | 4.9 (15) | 1.1.8 | 2026-09-11, very active | No (selector) |
| Sticky Content (bPlugins) | `sticky-menu-block` | 400+ | 3.0 (1) | 2.0.1 | 2026-09-10, active | Yes, block + shortcode |
| **Sticky Block for Gutenberg (ours)** | `wpwing-sticky-block` | <10 | - (0) | 2.11.0 | 2026-09-10, weekly | Yes, pure block |

Block suites that bundle a sticky option as one feature among dozens - Kadence Blocks (600,000+),
Essential Blocks (200,000+), Nexter Blocks (10,000+) - are not in the table. They do not compete
for the search term, but they do absorb the user who has already installed a suite.

## What changed since 2026-07-11

Three findings invalidate assumptions in the previous pass.

1. **`sticky-block` is not stale - it is feature-frozen but compatibility-current.** The last
   pass recorded "tested up to 6.9.4, coasting". It shipped 1.11.1 on 2026-08-25 and now tests
   against 7.1, same as us. Its changelog for that release reads "Adjusted some code to better
   adhere to plugin standards" - no features since 1.11 (WP 6.0 era). So the opening is real but
   narrower than assumed: we cannot win on "abandoned", only on "has not added a feature in four
   years". Do not write "abandoned" in any marketing copy about it.
2. **The feature parity item we shipped for was already ours.** v2.11.0 added sticky-state
   min/max width to close a gap against `sticky-block`'s min/max screen width. Those are
   different features: theirs disables stickiness outside a screen-width range (which our
   "disable on mobile/desktop" already covered), ours clamps the stuck element's own width.
   The gap was closed before 2.11.0 shipped. Verify a claimed gap against the rival's own readme
   before scoping a release for it.
3. **bPlugins re-released `sticky-menu-block` on 2026-09-10** with a dashboard change only
   (changelog still ends at 2.0.1, dated 2026-07-08). It sits at 400+ installs and 3.0 from one
   review after two and a half years. The freemium wedge is not working for them, which weakens
   "free where they charge" as a growth thesis: the audience for a paid block-level sticky
   plugin is small, so the free audience below it is small too.

## Direct competitors (Gutenberg block based)

### Sticky Block for Gutenberg Editor (`sticky-block`)

8,000+ installs, 4.6 (11 reviews: ten 5-star, one 1-star), v1.11.1, free, by the author of
Sticky Menu (Or Anything).

- Features: wrapper block, nestable inside Columns/Table, top offset, min/max screen size,
  z-index, admin-bar aware, "push up" element, `.block-is-sticky` / `.block-is-not-sticky` classes
- No: bottom sticky, dismissal, transitions, sticky-state styling, reveal triggers,
  container-confined mode, presets, editor preview of the stuck state
- Our take: the rival we share a name and a search term with. We beat it on every behavior and
  styling axis. It beats us 8,000 to 10 on installs and 11 to 0 on reviews, and it carries a
  "Block of the Week" feature badge from 2021. Its listing ranks because it is old, installed,
  and reviewed - not because it is better.

### Sticky Content (`sticky-menu-block`, bPlugins)

400+ installs, 3.0 (1 review), v2.0.1, freemium, requires WP 6.5.

- Free: block (in the Widgets category) + shortcode, top-sticky mode, top offset, sticky-state
  background, sticky-state padding
- Pro: sticky modes (Always / After Scroll / While in View), start and end triggers by ID,
  selector or pixel, % offsets, separate static vs sticky styling, border/radius/shadow, z-index,
  stick-within-container, scroll trigger in px, fade/slide/scale/zoom transitions with duration,
  delay and easing, opacity and transform control
- Our take: everything in that Pro list except horizontal % positioning and scale/zoom easing
  curves is in our free tier today. This is the one listing where a direct feature comparison
  favours us loudly enough to publish. Their shortcode support is a real gap on our side: it is
  the only way their users reach non-content areas.

## Indirect competitors (selector based, outside the content area)

These are the plugins that actually own the search term "sticky", and none of them is a block.

### Sticky Menu & Sticky Header (`sticky-menu-or-anything-on-scroll`, WebFactory)

90,000+ installs, 4.7 (761), v2.36. Changelog since 2021 is "minor code fixes" and security
patches - the product is finished. Takes a CSS selector and sticks whatever it matches, so it
covers theme headers and menus that no block plugin can reach. 39 one-star reviews out of 761 is
the highest 1-star share in the category, mostly people whose selector never matched.

### My Sticky Bar (`mystickymenu`, Premio)

100,000+ installs, 4.9 (1,196), v2.9.1, actively developed, freemium. The category leader on
reviews by an order of magnitude. It is a notification-bar builder first and a sticky-header tool
second. Premio's review volume is the benchmark for what an in-plugin review prompt achieves at
scale - not a feature benchmark.

### All-in-One Sticky Anything (`all-in-one-wp-sticky-anything`)

1,000+ installs, 4.9 (15), v1.1.8, shipping every one to two weeks (2026-09-11, 2026-08-31,
2026-08-14). The closest thing in the category to our own cadence, from a similar standing start.
Worth watching as a pace comparison: they are converting cadence into installs faster than we
are, with a selector-based product and a Pro tier.

### WP Sticky Sidebar (`mystickysidebar`), Sticky Buttons (`sticky-buttons`), Advanced Floating Content Lite (`advanced-floating-content-lite`)

10,000+ / 10,000+ / 7,000+ installs. Each solves one use case we cover as a preset: sticky
sidebar (our container-confined mode), floating button (Floating CTA preset), floating
announcement (Cookie Notice Bar preset). Their combined install base is the size of the audience
that wants one of our presets and does not know a block can do it.

## Directory mechanics (second pass, 2026-09-12)

How the directory ranks matters more to us than any rival's feature list, and two of its
properties are counter-intuitive:

- Search scores a text relevance match, then multiplies it by update recency, current-version
  compatibility, active install count (logarithmic, no ceiling, the heaviest factor by a wide
  margin), support resolution rate, and rating value.
- **Review count is not a factor.** Two reviews and two thousand score the same. The full
  2.5-to-5.0 rating range is worth a fraction of what installs are worth. This is why
  `sticky-block` at 8,000 installs and 11 reviews outranks a better plugin at 10 installs, and it
  would still outrank us at 100 reviews.
- Multi-word queries are split into component terms, so the listing has to rank for the
  individual words - "sticky", "header", "floating", "cookie" - not for a phrase.

Practical reading: the levers we own at 10 installs are text relevance, freshness, "Tested up to",
and support resolution rate. Everything else is downstream of install count, which compounds -
10 to 100 is worth as much as 100 to 1,000.

## New entrants

A sweep of the directory for sticky, floating and sticky-block search terms returns 67 distinct
plugins, of which exactly one was listed after 2025-01-01: `sticky-elementor` (500+ installs,
Elementor-only, 2025-06-19). The block-level niche has had no new competitor in over 18 months.
Nobody is racing us; the category is simply not being entered. That removes urgency from feature
work and leaves distribution as the only clock that matters.

## WordPress release calendar

WP 7.2 is planned for December 2026, landing between the 2026-12-24 and 2027-01-07 release slots.
"Tested up to the current version" is a direct ranking multiplier, so both slots are treated as
compatibility slots in [UPDATE-PLAN.md](UPDATE-PLAN.md).

## Structural competition (not plugins)

- **WordPress core.** Since WP 6.2 (Gutenberg 15.0) a top-level Group block can be set to
  "Sticky" position in the editor. It is free, built in, and the first thing a user finds. It only works on top-level
  groups in themes that support it, has no offset, no styling, no triggers, and no dismissal -
  but every piece of marketing copy we write has to answer "why not just use core sticky?".
  Sticky on nested blocks remains an open Gutenberg follow-up rather than a shipped feature; if
  core closes it, the simplest reason to install anything in this category disappears and our
  positioning has to move to triggers, dismissal and styling that same week.
- **Block suites.** A site already running Kadence or Essential Blocks has a sticky toggle
  somewhere in it. We cannot win that user; we can win the user who does not want a 70-block
  suite for one behavior.

## Feature position

Where we lead the block niche outright: bottom sticky, dismissible with expiry, reveal triggers
(immediate / pixel / percentage / delay), container-confined mode, entry and exit transitions,
full sticky-state styling (background, text, shadow, border, radius, opacity, padding, min/max
width), scroll-direction mode, stop-before selector, per-breakpoint disable both ways, presets as
block variations, editor preview of the stuck state, block transforms, bundled es_ES / fr_FR /
de_DE, `is-sticky` state classes, JS events.

Where we are behind, in order of how much it costs us:

1. **Distribution.** 10 installs, 0 reviews, 0 language packs on translate.wordpress.org.
2. **Reach outside post content.** Every 90,000-install rival sticks a theme header via a CSS
   selector. A block cannot. No shortcode, no widget, no template-part path.
3. **No Pro tier**, so no revenue to fund promotion - a deliberate choice, but it means growth
   has to come from directory rank alone.
4. Smaller gaps: scheduling / date-range visibility, scroll progress bar, per-device offset
   values, horizontal % positioning.

## Conclusions for planning

- Feature work against `sticky-block` has reached diminishing returns. We already win that
  comparison on paper and it changes nothing, because nobody reads the comparison.
- The next structural feature worth building is reach outside post content (template parts,
  or a selector-based mode), because it is the only gap that separates us from a 90,000-install
  category rather than from an 8,000-install one.
- Every other release should buy visibility, not features: readme keywords, a Playground demo,
  translate.wordpress.org locales, screenshots, and support resolution. See
  [MARKETING-PLAN.md](MARKETING-PLAN.md).
- Reviews are a conversion lever, not a ranking lever. Ask for them, but never scope a release
  around them.
- Nothing new has entered the block-level niche since 2025, so the cost of a slower feature
  cadence is low. The cost of another quarter at 10 installs is not.
