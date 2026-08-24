# PRD: Garedine OS

**Owner:** Garedine
**Created:** 24 Aug 2026
**Status:** Stage 1 (UI Design) — ✅ **COMPLETE**. Design is locked.
**Next up:** Stage 2 (Foundation), then **Stage 3 (Capture) — the priority feature.**
Per the workflow rule, start a **new conversation** for each.

> **Why Foundation still comes first:** Stage 3 needs somewhere to receive messages
> (a deployed server) and somewhere to put them (a database). Stage 2 is the
> shortest path to those two things — it's not decoration, it's the plug socket.
> Stage 3 does *not* depend on Stages 4–9, which is why it jumped ahead of them.
**Live design mockup:** https://claude.ai/code/artifact/6edafa3e-f692-4c1a-a905-df12d5c0c754

---

## 1. What is this?

One website that runs my day and my businesses. Instead of checking five different
apps and a spreadsheet, I open one page and see everything: what I'm doing today,
my habits, my three businesses, my content pipeline, my money, and my weekly review.

It's a personal "operating system" — built for me, not sold to anyone.

## 2. The problem

- My work and life data is scattered — Shopee, spreadsheets, notes apps, my head.
- There's no single "start here" screen in the morning.
- I lose track of what's stuck and who owes me what.
- Content production has no system, so pieces stall silently.
- Existing tools are either ugly, expensive, or built for someone else's workflow.

## 3. Who is it for?

Just me. One user. No sign-ups, no sharing, no multi-user anything.
(Same approach as `trade-journal-prd.md`.)

## 4. How we build it

- **One stage per conversation.** Start a fresh thread for each stage.
- **This file is the source of truth** — what's built, what's next, why decisions were made.
- **Design was locked first** (Stage 1) so we're not re-deciding colors mid-build.
- Update this file at the end of every stage.

---

## 5. Tech stack

**Decision: hosted, so it works on my phone.**
Habits and meals get logged away from the desk — a desktop-only app would go unused.

| Piece | Choice | Cost |
|---|---|---|
| Framework | Next.js (App Router) | Free |
| Database | Supabase (Postgres) | Free tier |
| Hosting | Vercel | Free tier |
| Login | Single password + signed cookie | Free |
| Phone | iPhone — PWA installed to home screen | Free |
| Voice input | **iPhone keyboard mic** (transcribes on-device) | **Free** |
| Sorting | **One-tap category buttons** | **Free** |
| *(Stage 10)* Claude app connector / Telegram / Discord | explore later | **Free** |
| *(Stage 11)* Voice notes → Whisper → Claude API | probably never | ~$1.40/mo |

**Total: $0/month** — including talking to my phone. Stage 11 is the only paid
piece and is likely unnecessary (see Stage 10).

### Cost detail — checked 24 Aug 2026

The source guide quoted "~$30/month." **That figure is wrong for this build** and was
almost certainly the author paying $25/mo for Supabase Pro. We're on the free tier.

**Then we found we don't need to pay anything at all.**

### The key insight: voice *notes* cost money, talking to your phone doesn't

These feel identical but are completely different:

| What gets sent | What happens | Cost |
|---|---|---|
| **Voice note** (hold mic, record audio) | An audio file → needs Whisper to transcribe | ~$0.90/mo |
| **Text** (tap keyboard mic, speak, it types, send) | Plain text → nothing to transcribe | **$0** |

Both are "talking to my phone." But with the keyboard mic, **the phone transcribes
on-device before anything is sent.** Telegram then carries plain text — and the
Telegram Bot API is free, unlimited.

So the free setup gets everything the paid one does:
- **Transcription** → phone keyboard mic, free
- **Capture from anywhere** → Telegram text, free
- **Sorting** → prefix shortcuts + tap, free *and* never misfiled

**If Stage 10 (voice notes + AI) ever gets built**, here's the math. Assuming ~10
voice notes/day (300/month), ~800 tokens in and ~150 out per note:

| Model | Per note | Per month |
|---|---|---|
| **Haiku 4.5** (recommended) | $0.0016 | **~$0.50** |
| Sonnet 5 | $0.0047 | ~$1.40 |
| Opus 5 | $0.0078 | ~$2.30 |

Haiku is the right pick — sorting a sentence into a category is a simple, well-defined
job. No need to pay for a bigger model. Easy to switch later if accuracy disappoints.

**Free tier limits to watch:**
- Supabase: 500MB database. This dashboard stores text and numbers — years of daily
  data won't get close.
- Supabase free projects pause after ~7 days of *inactivity*. Daily use means this
  never triggers.

> ⚠️ Prices verified 24 Aug 2026. Re-check before the Stage 9 build.

---

## 6. The design system (LOCKED — Stage 1)

Don't re-litigate these. They took many rounds to settle.

### Fonts — only two, split by job
- **Montserrat** — all titles (uppercase, letter-spaced) and **all numbers**.
- **Raleway** — names, notes, buttons, labels, body text. Base weight 400.
- **Georgia italic** — one single exception: the "Good afternoon, Garedine." greeting.

### Type scale — 7 sizes, no one-offs
`12px · 13px · 14.5px · 17px · 20px · 27px · 32px`
Every piece of text uses one of these. No custom sizes.

### Color — two independent controls
1. **Base tone** (sets background + light/dark together): White · Stone · Black · Plum
2. **Accent palette** (sets all card icon colors as a coordinated set):
   Meadow · Rosé · Pastel · Jewel
3. **Profile color** (optional override): controls the Operator badge, the sidebar
   logo, and the active nav highlight — all three together.

### Layout rules
- Fixed left sidebar, collapsible (64px icons → 212px with labels).
- Cards use a hairline border, **no resting shadow**. Shadow is only for popovers.
- Card icon badges are a soft color tint + colored icon — never a loud solid tile.
- Every tab opens with the same badge + title header. One visual language throughout.

---

## 7. The screens

### 7.1 Home — the daily driver
Three columns of cards. **Cards can be dragged anywhere and hidden** (eye icon on each
card, or the checklist in Settings).

| Card | Shows | Data needed |
|---|---|---|
| **Operator** | Name, role, today's focus, day streak | Focus text, streak count |
| **Net Worth** | Total, 30-day change, daily/monthly change | Finance snapshots |
| **Key Blockers** | What's stuck, owner, days stuck, heat level | Tasks flagged as blocked |
| **Session** | Greeting, live clock, "What needs to be done?" box | Task capture input |
| **Habits** | Daily checklist + score (e.g. 2/6), resets midnight | Habits + today's log |
| **Calendar** | This week, time blocks color-coded by type | Calendar events |
| **Nutrition** | Calories vs target, macros, meal log, eating cutoff | Meals + targets |

### 7.2 Businesses
One card per business — currently three:
1. **The Living Mode** (Shopee brand) — revenue/mo, open tasks, orders/mo, current focus
2. **Web Automation** (client work) — revenue/mo, open tasks, active clients, current focus
3. **Content Creation** (personal brand) — in production, published/mo, avg turnaround

### 7.3 Content Creation — the production pipeline
The most structured screen. Built to run a team, even before there is one.

- **Top stats:** in production · scheduled this week · published this month · avg turnaround
- **Team strip:** who covers each role — Planner, Scriptwriter, Editor, Video Editor,
  Scheduler. **Unfilled roles show as visible gaps**, not hidden. This is deliberate:
  it shows exactly where to hire first.
- **Kanban board, 5 stages:**
  `Planning → Scripting → Editing → Scheduled → Published`
  Each card shows: title, which business, platform, assignee, status.

### 7.4 Finance
- Four top stats: net worth · runway · income/mo · save rate
- Three breakdowns: liquid cash · invested · liabilities (each with % of net)
- Monthly snapshot history table

### 7.5 Review — weekly
Six boxes: wins · what slipped · open loops · people to follow up · content shipped ·
next week's top 3. Plus a "Seal week" button to lock it and start fresh.

---

## 8. What the database needs to hold

Plain-English version — a coding agent can turn this into real tables.

**Daily stuff**
- `habits` — name, category, sort order, active?
- `habit_logs` — which habit, what date, done or not
- `meals` — date, time, what I ate, calories, protein, carbs, fat
- `nutrition_targets` — daily calorie + macro goals, eating cutoff time

**Work stuff**
- `businesses` — name, type, notes
- `business_metrics` — per business per month: revenue, orders, active clients
- `tasks` — title, which business, status, urgency, is it blocked, stuck since when
- `content_items` — title, business, platform, pipeline stage, assignee role,
  scheduled date, published date
- `team_roles` — role name, who's assigned (or empty = a gap)

**Money stuff**
- `finance_snapshots` — per month: net worth, liquid, invested, liabilities
- `finance_accounts` — the individual lines inside each snapshot

**Reflection**
- `weekly_reviews` — week number, the six text boxes, sealed or not

**App stuff**
- `settings` — base tone, accent palette, profile color, card order, hidden cards
- `captures` — the Inbox. Anything sent in without a category sits here until
  sorted. Fields: raw text, where it came from (Telegram or dashboard), detected
  prefix if any, sorted yet?, what it became

---

## 9. Build stages

### ✅ Stage 1 — UI Design — COMPLETE (24 Aug 2026)
Full clickable mockup, all 5 tabs, light/dark, 4 palettes, drag-and-drop cards.
Design locked. See §6 and the Appendix.

### Stage 2 — Foundation — NOT STARTED
Get a real app running with nothing in it yet.
- [ ] Next.js project + Tailwind, using the locked design tokens from §6
- [ ] Supabase project + the tables from §8
- [ ] Single-password login gate
- [ ] Port the mockup into real components (one per card)
- [ ] Settings actually save (base tone, palette, profile color, card order, hidden cards)
- [ ] Deploy to Vercel — reachable on my phone

### Stage 3 — Capture (FREE) — NOT STARTED ⭐ PRIORITY
**Moved up from Stage 9 (24 Aug 2026).** This is the feature I actually need, and
everything else reads from what it writes — so it should exist before the cards
that display it. The source guide gave the same advice: *"Build this BEFORE the
dashboard cards — every other feature reads from what this pipeline writes."*

**Scope decision:** dashboard capture only for now. Outside-the-app front doors
(Claude app / Telegram / Discord) are Stage 10 — explore later.

**A. The capture API — the actual work**
- [ ] One endpoint that accepts `{ text, category, source }` and files it
- [ ] Deliberately **front-door agnostic** — the dashboard, a Claude connector, a
      Telegram bot, or an iOS Shortcut can all POST to this same endpoint later
      with no rework. This is why the API matters more than the front door.
- [ ] Categories: Task · Meal · Habit · Idea. No category = lands in Inbox.

**B. Dashboard capture**
- [ ] Capture box (already designed on the Session card) wired to the API
- [ ] Category buttons: Task · Meal · Habit · Idea
- [ ] Speak by tapping the iPhone keyboard's mic key — free, on-device
- [ ] **Inbox view** — a simple list of everything captured, tap to categorise.
      Makes Stage 3 useful on its own, before any other card is wired up.

**C. Phone install (iPhone)**
- [ ] PWA setup so it installs to the home screen: Safari → Share → *Add to
      Home Screen*. Opens like a real app, no browser chrome.
- [ ] Check whether web push works for a nightly "log your habits" nudge —
      iOS supports it for home-screen PWAs, worth confirming at build time

**Nice side effect:** by the time Habits and Nutrition get built, they'll open with
weeks of real data already in them instead of an empty state.

### Stage 4 — Home part 1: the daily loop — NOT STARTED
The bit I'd use every morning. Reads what Stage 3 captured.
- [ ] Habits: tap to check off, score updates, resets at midnight
- [ ] Key Blockers: tasks auto-appear here when stuck, with day counter
- [ ] Operator card: today's focus + streak counting for real

### Stage 5 — Home part 2: body + time — NOT STARTED
- [ ] Nutrition: log meals, macros calculate, cutoff countdown works
- [ ] Calendar: manually add time blocks for the week

### Stage 6 — Businesses + Content Creation — NOT STARTED
- [ ] Businesses tab with real numbers per business
- [ ] Content kanban: create items, drag between the 5 stages
- [ ] Team roles: assign people, gaps show clearly

### Stage 7 — Finance — NOT STARTED
- [ ] Finance tab with real snapshots
- [ ] **Import from Miles Planner** so I'm not typing numbers twice
- [ ] Net Worth card on Home reads the same data

### Stage 8 — Review — NOT STARTED
- [ ] Weekly review form, saves and seals
- [ ] Auto-fill what it can (what got done, what content shipped)

### Stage 9 — Google Calendar sync — NOT STARTED
- [ ] Calendar card shows my real calendar, not manual entries

### Stage 10 — Outside-the-app capture — EXPLORE LATER
Adds capturing **without opening the dashboard**. All of these POST to the same
Stage 3 API, so picking one (or several) needs no rework. Compare when we get here:

| Front door | How it feels | Build effort | Cost |
|---|---|---|---|
| **Claude app connector** (MCP) | Talk normally — *"I had chicken rice, 560 cals"*. No prefixes. | Medium | **Free** — AI sorting is bundled in the Claude plan I already pay for, not per-token API |
| **Telegram bot** | Type/dictate with prefixes: `m: chicken rice 560` | Low | Free |
| **Discord bot** | Same as Telegram, if I live in Discord more | Low | Free |
| **iOS Shortcut** | One home-screen tap, or *"Hey Siri, log a meal"* | Low | Free |

**The Claude connector is the interesting one** — it's the only option that gives
natural language *and* free AI sorting, because it runs inside my existing
subscription instead of billing per token. It also makes Stage 11 unnecessary.

### Stage 11 — Voice notes + paid AI — PROBABLY NEVER
The only paid piece in the project (~$1.40/mo, see §5). Sending actual audio
hands-free, e.g. while driving.
- [ ] Voice note → Whisper transcribes → Claude Haiku sorts → filed automatically

**Likely obsolete:** if Stage 10 uses the Claude app connector, that already gives
natural-language capture for free. Only worth revisiting if truly hands-free
(screen-off, driving) turns out to matter.

---

## 10. Open questions

- **Nutrition long-term** — keep it, or swap that slot for something else once the
  novelty wears off?
- **Miles Planner import** — one-way (workbook → dashboard) or should the dashboard
  write back? *(Standing rule: never restructure that workbook without asking.)*
- **Content team** — when Editor/Video Editor roles get filled, do they need their own
  login, or do I stay the only user and just assign names?
- **Streak logic** — what exactly counts as keeping the streak alive? All habits done,
  or just one?

---

## Appendix — how the design got here

Stage 1 ran ~15 rounds of revision. The full blow-by-blow isn't worth keeping, but
these decisions were hard-won and shouldn't be reopened:

- **Rejected the source design's look entirely.** The reference PDF was a dark
  "trading terminal" — glassmorphism, monospace everywhere, stock ticker. Replaced
  with white/light base, colored icon badges, no monospace.
- **Palettes must feel different, not hue-shifted.** A first attempt at 4 palettes
  was really one recipe recolored 4 ways. Rebuilt as 4 distinct moods.
- **Base tones must be neutral.** Cream and Navy were tried and cut — they fought
  with the accent palettes. Neutral greys (Stone) + true darks (Black, Plum) don't.
- **Nav lives in exactly one place.** A sidebar *and* top tabs was flagged as
  repetitive. Sidebar won; top tabs deleted.
- **CRM was cut.** It was built for tracking investors and deals — the wrong shape
  for this business. Replaced by Businesses + Content Creation.
- **Fonts took 6 attempts.** Plus Jakarta Sans (too generic) → Instrument Sans (too
  similar to notice) → Fraunces → Playfair Display (spread too far, hurt legibility)
  → Montserrat. Landing point: Montserrat for titles + numbers, Raleway for reading.
- **A real CSS audit found actual bugs**, not just taste issues: the same card-title
  class rendered at two different sizes depending on tab, and numbers were silently
  rendering in three different fonts because specific rules were overriding the
  shared `.num` class. Both fixed — hence the strict 7-size scale in §6.
