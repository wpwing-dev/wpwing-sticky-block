# Growth / Marketing Plan

Goal: move from **fewer than 10 active installs** (0 reviews, snapshot 12-09-2026) to a first
install bracket that compounds - 100+ installs and 10 reviews - and to decide at the end of
Q1 2027 whether a Pro tier is worth building.

Written alongside [COMPETITORS.md](COMPETITORS.md) and [UPDATE-PLAN.md](UPDATE-PLAN.md).
Review monthly; refresh the competitor snapshot quarterly.

## The problem, stated honestly

The listing has existed since 30-06-2022 and has never left the lowest install bracket. In the
same period the plugin grew from a basic sticky wrapper to the most feature-complete block in its
niche. Features are not the constraint. Discovery is: a directory listing with 0 reviews, 0
active installs and no external links ranks below everything, and nothing outside the directory
points at it.

Consequence for how this plan is built: **release features to have something to announce, not to
close feature gaps.** Feature parity against `sticky-block` is already won and has produced zero
installs.

## Targets

wordpress.org reports installs in brackets (10+, 20+, ... 100+, 200+). Honest targets:

| Milestone | Target date | Leading indicators |
|---|---|---|
| 10+ installs, 1 review | Nov 2026 | listing page views > 50/week, blueprint demo live |
| 50+ installs, 5 reviews | Jan 2027 | downloads/day > 5, first-page rank for "sticky block" |
| 100+ installs, 10 reviews | Mar 2027 | organic installs exceed churn two months running |
| 300+ installs | Sep 2027 | at least one external referrer sending weekly traffic |

Track weekly: active installs bracket, downloads/day (wordpress.org advanced stats), review count
and average, directory search position for "sticky block", "sticky", "sticky content",
"floating cta", support threads answered, and translate.wordpress.org locale coverage.

---

## 1. Win the wordpress.org directory

At this size, essentially every install will come from directory search. The ranking inputs we
can move are: readme keyword relevance, active install growth rate, rating count, support thread
resolution, freshness, and translation coverage.

### 1a. Listing hygiene (this week, near-zero effort)

- **Tags.** Current tags are `sticky, sticky block, gutenberg, block editor, fixed, patterns`.
  Only 5 tags count on wordpress.org and "gutenberg" / "block editor" are not what users search.
  Proposed: `sticky, sticky header, sticky block, floating, cookie bar`. This targets the terms
  the 90,000-install rivals rank for plus the two presets nobody else ships free.
- **Plugin name.** "Sticky Block for Gutenberg" collides head-on with `sticky-block`'s "Sticky
  Block for Gutenberg Editor", which outranks us on every install-weighted signal. A name that
  carries a second search term - the pattern every leader in the table uses - is the single
  highest-leverage listing change available. Decide before R2.
- **Short description.** Lead with the use cases (sticky header, cookie bar, floating CTA), not
  the mechanism.
- **Screenshots.** Eight are captured by `make screenshots`. Ensure the first one shows a
  finished result on a frontend page, not the editor sidebar - it is the only image in search
  results.

### 1b. Playground demo (R1)

`src/assets/blueprints/blueprint.json` already exists and is the most under-used asset we own. A
working Playground link means a user can try every preset in a real editor with no install and no
site. Publish it as a "Live demo" link at the top of the readme and in the plugin action links.
Nothing else in the category offers a try-before-install path.

### 1c. Translations (R3, R7)

We bundle es_ES, fr_FR and de_DE `.po`/`.mo`/`.json` files, but wordpress.org reports zero
language packs for us, because bundled files are not translate.wordpress.org translations. Import
the existing strings into translate.wordpress.org so the locale count becomes a directory-visible
signal and the plugin appears in localized directory searches. No rival in the table has any
language packs - this is a cheap, uncontested ranking input.

### 1d. Reviews (continuous, gated at every release)

Zero reviews is the hardest single number to move and the one that gates everything else.

- Ask every support-thread participant, once, after their problem is resolved.
- Add a one-time, dismissible review prompt in the editor sidebar after 30 days of use. Keep it
  to one ask, permanently dismissible, never on the frontend. Ship it in R4; it is the mechanism
  Premio used to reach 1,196 reviews.
- Never ask in the block canvas or an admin notice on unrelated screens.

---

## 2. Content that can rank

Three posts, one per quarter-page of search demand, each answering a question a competitor's
listing cannot:

1. **"How to make a sticky header in WordPress without a plugin - and when you still need one."**
   Targets the core `position: sticky` question every user hits first (see COMPETITORS.md,
   structural competition). Honest about when core is enough.
2. **"Cookie notice bar with a block, no cookie plugin."** Our dismissible-with-expiry feature is
   the only free block implementation of this. High commercial intent.
3. **"Sticky sidebar that stops at the end of the section."** Targets `mystickysidebar`'s
   10,000-install audience with the container-confined mode.

Each post links the Playground demo, not the download button.

## 3. Places the plugin should be listed

- A WordPress Playground demo link in the readme (R1)
- The plugin's own docs page (`src/docs/index.html`) published at a public URL, so there is an
  external link to the listing
- Block directory metadata check: confirm the block qualifies for the in-editor Block Directory,
  which is a second discovery surface most sticky plugins cannot enter because they are not blocks
- One answer, not a promotion, on the recurring "how do I make a block sticky" threads in the
  WordPress support forums

## 4. Cadence and announcements

Biweekly Wednesday releases (see [UPDATE-PLAN.md](UPDATE-PLAN.md)). Freshness is a ranking input
and a release is the only recurring reason to touch the listing. Every release updates: changelog,
"Tested up to", at least one readme keyword, and one screenshot when the UI changed.

## 5. What we will not do

- No paid ads. The lifetime value of a free-plugin install is zero until a Pro tier exists.
- No review incentives, review swaps, or asking friends for reviews. It violates directory
  guidelines and the 1-star that follows when it is noticed costs more than 10 five-stars gain.
- No feature releases justified only by rival parity. See COMPETITORS.md, finding 2.

## 6. The Pro decision gate (R13, 10-03-2027)

Build a Pro tier only if, at that date, **all three** hold:

1. 100+ active installs
2. 10+ reviews at 4.5 or better
3. At least one month where organic installs exceeded churn without a release that month

If any fails, the constraint is still distribution, and a Pro tier makes it worse by splitting
attention. Re-run this plan instead. bPlugins' `sticky-menu-block` - 400 installs and one 3-star
review after two and a half years of freemium - is the cautionary case.
