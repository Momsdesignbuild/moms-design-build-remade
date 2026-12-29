---
title: "Website Change Log"
type: log
---

# Change Log

Every site change, dated, newest first. What changed, why, and the result
when it's known. This is how a conversation three weeks from now knows what
already happened.

## 2026-11-18

- 2026-11-18 Summer: portfolio page shows two tiles per row on phones (tablets and computers unchanged); tile names use 20px with tighter spacing, and drop to 16px on very narrow screens (350px and under) so "Mediterranean" fits. NOTE for Josh: 16px is below the 20px text floor, narrow screens only, at Summer's request, portfolio.
- 2026-11-18 Summer: added the NARI Remodeler of the Year 2026 Gold badge (Minnesota, Residential Landscape Design/Outdoor Living, $100,000 to $250,000) to the award badges on Enchanted Entry, /portfolio/enchanted-entry/, portfolio.
- 2026-11-18 Summer: added the NARI Remodeler of the Year 2026 Silver badge (Minnesota, Residential Addition, $250,000 to $500,000) to the award badges on The Canopy Porch, /portfolio/the-canopy-porch/, portfolio.
- 2026-11-18 Summer: added the NARI Remodeler of the Year 2026 Silver badge (Minnesota, Residential Landscape Design/Outdoor Living, Over $250,000) to the award badges on Shoreline Terrace, /portfolio/shoreline-terrace/, portfolio.

## 2026-11-13

- 2026-11-13 Summer: new blog post "Bi-Folding Doors: Seamlessly Blending Indoor and Outdoor Living in Minnesota Ft. Heather Sweeney" (Landscape Design) at /bi-folding-doors-indoor-outdoor-living-minnesota/, from Summer's PDF and photos, with one photo row, blog.

## 2026-11-05

- 2026-11-05 Summer: blog posts can now have a row of 2-3 photos side by side (new "Photo row" in the post editor; only used on the new winter post), and bold text in blog posts now shows as truly bold (affects all posts), blog.
- 2026-11-05 Summer: new blog post "Winter Containers & Holiday Decorating in the Twin Cities" (Fine Gardening) at /winter-containers-and-holiday-decorating-in-the-twin-cities/, from Summer's PDF, with three photo rows, blog.
- 2026-11-05 Summer: winter post cities list fixed from "Deephaven. Orono," to "Deephaven, Orono," (FAQ "What areas does Mom's Fine Gardening service?"), blog.

## 2026-10-28

- 2026-10-28 Josh: new portfolio project Enchanted Entry (Deephaven, MN) at /portfolio/enchanted-entry/; portfolio projects get two optional switches ("of Mom's Design Build" after the designer credit, and a same-height row of three before/rendering photos), both on for Enchanted Entry only, portfolio.

## 2026-10-21

- 2026-10-21 Jarvis: Google title and description of the homepage, About, Process, Contact, Services, Careers, Portfolio, Blog and Team pages are now editable in the Studio (collapsed "Google search" section) and from the Codespace with --allow-seo, only on a clear ask and with the old text logged. Same text as before; slugs, canonicals and schema stay locked.
- 2026-10-21 Jarvis: the Codespace chat now checks Sanity for unpublished drafts at the start of every conversation and answers "what does this page say" from Sanity (scripts/get-doc.mjs: live text plus any draft), not from the code; fixed the drafts list, which could not see drafts before. No site change.
- 2026-10-21 Jarvis: Codespace instructions now list the Page text documents (copy-about, copy-process, ...) and how to edit them as drafts, no site change.
- 2026-10-21 Jarvis: newsletter sign-ups now also go to the Brevo list "Website newsletter" (and still save in Sanity); new scripts/newsletter.mjs lets the Codespace count, list, add and remove sign-ups (never sends), blog and every page with the sign-up box.
- 2026-10-21 Jarvis: homepage hero line (Est. 1993 | Shakopee, Minnesota), the Explore link on the Services tiles and the Giving Back button are now editable in the Studio (Homepage), homepage. Same words as before.
- 2026-10-21 Jarvis: the words and photos on About, Process, Contact, Services, Careers, Portfolio, Blog and Team intro, plus the menus, footer and contact details, now live in Sanity (Studio: Page text). Seeded with today's text, so the site looks the same. In a paragraph, put *stars* around words to highlight them.
- 2026-10-21 Jazper: the Codespace assistant is now named Jason (CLAUDE.md), no site change
- 2026-10-21 Jazper: About page team job titles and photo descriptions now read from Sanity (Jazper's title is Marketing Coordinator, not Social Media Specialist), about

## 2026-10-07

- **LIVE.** momsdesignbuild.com now serves this site (DNS moved from Flywheel to Vercel ~12:45 PM). Preview links open on the real domain from now on.
- 2026-10-07 Summer: homepage hero gets an "Est. 1993 | Shakopee, Minnesota" line between two thin white rules under the buttons (from the editorial concept); award badges all in one row on every screen, smaller on phones, homepage. (Homepage look is normally Josh's call; Summer was reminded and asked to publish.)
- 2026-10-07 Summer: header dropdown menus (Process, Services, etc.) stay open while moving the mouse down into them, with a short delay before closing, every page
- **Josh:** homepage header no longer vanishes when scrolling back up, and no blank white bar when bouncing past the top.
- 2026-10-07 Josh: homepage header no longer goes blank white after scrolling down and back up, or pulling the page past the top (hero frame follows scroll exactly; no bounce past the top), homepage
- **Slack web bot retired.** `#mdb-web-bot`, its instructions
  (`knowledge/mdb-web-bot.md`), the `/website` command and the Web Bot Flow
  note are gone. The shared Codespace is the only assistant for this site;
  its rules live in `knowledge/codespace.md`.

## 2026-10-06

- **Every WordPress redirect loaded** — Josh exported the Redirection plugin
  list (251 rules); 233 added in `wp-redirects.json`, 19 of them re-pointed
  because their targets were dead on the old site too. All 384 addresses in
  the old site's sitemap load on the new one (crawl 10/7).
- **Job application form rebuilt** to ask every question the WordPress form
  asked (address, licenses, education, three references, resume upload,
  skills). Applications land in Studio under Job Application.
- **Garden Management page:** Summer's new Seasonal Container Design photo
  and copy copied over from the live site.

## 2026-10-05

- **Shared Codespace** for Josh, Summer and Jazper: one workspace, plain
  English requests, preview, "publish". `main` now needs a pull request.
- **Basements page fixed** (was a 404) and 16 old-address redirects found by
  crawling the live site.

## 2026-10-01

- **Service pages mirror the live site** (all 37): same layout, top videos
  and photos, bigger text.

## 2026-09-29 / 30

- Homepage words and photos moved into Sanity. Blog cards back to 4:5 with a
  filter panel. Site search: pages, team by name, and a 2,249-photo catalog;
  descriptions written for 1,793 photos that had none. Summer's live-site
  additions since 8/19 ported (two portfolio projects, two posts, warranty
  PDF, three team members). SEO parity fixes from the live-vs-rebuild audit.

## 2026-08-19

- **Post-Launch Checklist written** ([[../_notes/Post-Launch Checklist]]) —
  the old Go-Live Checklist only had a single bullet for everything after
  the DNS flip. While building it, found the Sanity→Vercel revalidation
  webhook's code and secret were already in place (23 days old, never
  wired up) — tried to finish the job by registering the webhook itself,
  but our Sanity API token isn't an Administrator, which webhook creation
  requires. Left the exact dashboard values in the checklist for whoever
  has admin access to click through — it's a 5-minute manual step now
  instead of a rediscovery later.
- **Vault remodeled.** The old per-page content mirror (`vault/blog/`,
  `portfolio/`, etc.) was a migration-verification tool — useful while moving
  WordPress content into Sanity, dead weight now that the migration is done
  and it had gone stale (last regenerated 7/13, a month behind the live
  site). Archived to [[../_archive/Migration-Hub|_archive/]]. Replaced with
  this change-log + [[../decisions|decisions/]] + [[../campaigns|campaigns/]]
  structure — memory that's written as things happen instead of regenerated
  periodically, so it can't go stale the same way. See
  [[../decisions/2026-08-19-vault-remodel|the decision note]].
- **Header transparency bug fixed** (homepage hero). Scrolling back up to the
  top after scrolling down could leave the header stuck solid white instead
  of going transparent over the hero video — a race between the header's
  scroll measurement and Framer Motion's own scroll-driven animation.
  Fixed in `components/Header.tsx` + `components/remastered/FramedHero.tsx`
  by computing the threshold from the hero's static (non-animated) container
  instead of an animated child. Verified with a scripted scroll test —
  no more flicker.
- Local dev environment stood up on Summer's Mac: GitHub CLI, Vercel CLI,
  repo cloned, `.env.local` wired to Sanity + Vercel, `/website` slash
  command added so Summer can talk to Claude without touching git/Sanity
  directly (see [[../../knowledge/mdb-web-bot|the bot's own instructions]]).
- 2026-12-14 Joshua Montanez: publish pipeline test, no visible change
- 2026-12-18 Summer Ostendorf: Portfolio slider: per-side designer credits, horizontal mobile hero, soft photo reveal (replaces #55
- 2026-12-29 Summer Ostendorf: Team grouped into centered divisions, About page
- 2026-12-29 Summer Ostendorf: Division titles show once per group in previews, About page
- 2026-12-29 Summer Ostendorf: Bold division titles, About page
