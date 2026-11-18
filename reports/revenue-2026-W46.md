# Revenue Report — 2026-W46
*Generated: 2026-11-13 (Friday) by Revenue Agent*
**Period:** Mon 2026-11-09 – Sun 2026-11-15 (run Friday; Setupad data through Thu Nov 12)
**Compared against:** W45 report (2026-11-06). W45 is now complete in Setupad, so it is restated below with full 7-day figures.

---

## Weekly Revenue

| Source | This Week (W46, Nov 9–12, 4 days) | Last Week (W45, Nov 2–8, full) | Change |
|--------|-----------|-----------|--------|
| Setupad | **€0.23** ✓ live (projects to **~€0.40** for 7 days) | **€0.51** ✓ (restated; W45 report projected €0.60) | **−21% projected** |
| AdSense (direct) | n/a (migrated to Setupad) | n/a | — |
| Stripe MRR | **€17.13** ✓ live | €16.91 | +1.3% (FX drift only) |
| **Total (monthly-equivalent)** | **~€18.90/mo** | ~€19.10/mo | ~flat |

> **Setupad (live, Chrome, `client.setupad.com/home` → Daily → Last 30 days, read 2026-11-13).** Last 30 days (Oct 14–Nov 12): **€2.10 revenue (+74% vs same dates last month)**, 5.68K impressions (+104%), eCPM €0.37 (−15%), viewability 78.5%, fill 100%, 15.84K pageviews, pvRPM €0.13. Currency is EUR.
>
> **Stripe (live, Chrome, 2026-11-13):** Billing overview MRR **€17.13**. Subscriptions are unchanged from W45 (see below).

### 🟠 Ad revenue is falling because eCPM is falling, not because inventory or traffic is

| Week (ISO) | Days | Impressions | Revenue | eCPM | Pageviews | Imp / pageview | Rev / day |
|------------|----:|------------:|--------:|-----:|----------:|---------------:|----------:|
| W43 (Oct 19–25) | 7 | 753 | €0.32 | €0.42 | 4,207 | 0.18 | €0.046 |
| W44 (Oct 26–Nov 1) | 7 | 1,516 | €0.85 | €0.56 | 3,647 | 0.42 | €0.121 |
| W45 (Nov 2–8) | 7 | 1,903 | €0.51 | €0.27 | 3,442 | 0.55 | €0.073 |
| W46 to date (Nov 9–12) | 4 | 996 | €0.23 | €0.23 | 1,847 | 0.54 | €0.058 |

- **Inventory is stable.** Impressions per pageview held at about 0.55, and daily impressions held at 224–292. The GPT units are still filling (fill 100%), and viewability is steady at 70–83% per day.
- **Traffic has stabilised at the lower level.** Pageviews were 423–506 a day Nov 5–12, and visits 228–273, so the dip flagged in W45 is holding but not deepening. W46 is on pace for about 3,230 pageviews (−6% vs W45).
- **eCPM has roughly halved since launch week.** Daily eCPM was €0.29–0.62 through Oct 27–Nov 4 (excluding the Nov 1 €1.09 outlier) but only **€0.14–0.29** from Nov 6 to Nov 12. Five of the last seven days were at or below €0.20.
- **Likely cause (not verified):** W44 traffic included a US bot spike (Boardman, OR; see `kpi-2026-W45.md`). US impressions bid far higher than ID/PH ones, so W44's eCPM was probably inflated by that traffic. Now that it has gone, the audience is mostly Indonesia and the Philippines, which have low CPMs. Setupad's GEO tab could confirm this, but it was not checked this run.
- **Revised run rate:** about **€0.40–0.50/week (~€1.90/month)**, down from the €0.55–0.65 estimated in W45. That is still about 1.5× the pre-GPT baseline of ~€0.30/week.

### 🔴 Stripe: the past-due subscriptions have not recovered (day 7+)

| Status | Count | Notes |
|--------|------:|-------|
| Active (Actief) | **1** | Pro ($9) monthly, since Jan 2023. The only sub actually paying. |
| **Past due (Achterstallig)** | **2** | Both belong to customer "HUSTLE": 2 × Pro ($5) monthly, created 2026-03-28. **Unchanged from W45.** |
| Canceled (Opgezegd) | 12 | No new cancellations. The most recent is the owner's own test sub (2026-04-25). |
| Expired (Verlopen) | 5 | Trials that never converted, all old. |

- MRR still counts the two past-due subs. **Revenue actually collecting is $9/month (~€7.75).** If HUSTLE churns, MRR falls to about **€7.75**, a loss of roughly €9.40/month. That is about 5× the current monthly ad revenue.
- HUSTLE created two identical $5 subs a minute apart (22:47 and 22:48). That looks like an accidental double-subscribe, so they may only want one. This is an owner action. One way to save the account is to offer to cancel the duplicate and fix the card on the other.

---

## Ad Placement Audit

*Codebase at `bdaa197` (main). No ad-related code has changed since W45. The two commits this week (`fefe7ac`, `bdaa197`) are SEO-only: noindex on link-gate pages, blog 404s, and CTA links. Noindex does not affect ad serving.*

### Inventory by page (unchanged from W45)

| Page | Side rails (4218 / 4219) | Sticky anchor (GPT) | In-article (GPT) | Other |
|------|:---:|:---:|:---:|------|
| `/download/[slug]` | ✓ | ✓ | — | Gateway overlay (5s), reuses **4218** |
| `/invalid-link` | ✓ | ✓ | — | — |
| `/blog` (index) | ✓ (`src/views/Blog/index.tsx:25-26`) | ✓ | — | — |
| `/blog/[id]` | ✓ (`src/views/Blog/Detail/index.tsx:28-29`) | ✓ | ✓ (lines 69, 107) | — |
| `/` and all other pages | — | ✓ | — | — |

### Main layout (`src/layouts/Main/index.tsx`)
- No ad code, only GA4. All ad scripts are in `src/app/layout.tsx` ✓

### Open issues (all carried over; none fixed this week)
1. **Sticky anchor fires for Pro users.** `src/app/layout.tsx:117` calls `display()` before the session resolves, and `StickyAnchorAd` renders its div while `status === 'loading'` (`src/components/StickyAnchorAd/index.tsx:14`). There is only one paying Pro user today, so the revenue impact is small. The UX risk to the account that pays is the bigger concern.
2. **In-article `display()` is called on every page** (`layout.tsx:118`), but the div exists only on `/blog/[id]`.
3. **Duplicate tag 4218 on `/download`** (`DownloadGateway.tsx:58` plus the `download-left` rail), open since W43.
4. **The side rails are never hidden on narrow viewports.** This was a W45 check item and is now confirmed. `src/components/AdSlot/index.tsx` only checks session and Pro level. It has no `matchMedia` or width check, so the fixed `left: 0` / `right: 0` rails render on mobile and tablet. On the download page (majority mobile, ID/PH audience), they can overlap the password form. Fixing this could also lift viewability and eCPM, because hidden or overlapped rails count as low-quality impressions.

### New observation: eCPM is the lever now, not density
Ad density is already at about 0.55 impressions per pageview. Adding more units would mostly add low-CPM SEA impressions. The better gains are:
- **Geo-aware floors.** Ask Setupad whether the Prebid floor or yield formula is suppressing bids, or whether it can be tuned for ID/PH.
- **Viewability-led fixes** (issues 1 and 4 above).

---

## Recommendations

- [ ] **Resolve HUSTLE's past-due subs (owner action)** — still past due after 7+ days. It looks like an accidental double sign-up, so offer to cancel one and update the card on the other. Impact: protects ~€9.40/month, more than all ad revenue combined.
- [ ] **Check Setupad GEO and Prices tabs for the eCPM drop** — confirm whether the fall from €0.56 to €0.23 is the end of the US bot traffic or a real demand change. Read-only check; next run can do it in the same dashboard session.
- [ ] **Hide side rails below ~1200px** (`src/components/AdSlot/index.tsx`) — prevents overlap with the download form on mobile and improves viewability. Added to backlog.
- [ ] **Gate sticky-anchor `display()` on user tier**, and **guard the in-article `display()`** — carried from W45.
- [ ] **Resolve duplicate 4218 on `/download`** — carried from W43.
- [ ] **Ask Setupad AE about floor/yield settings for SEA traffic** — owner action. The agent does not contact Setupad.

*Backlog (`.claude/context/backlog.md` → Ad Optimization): the side-rail item is updated from "verify" to "confirmed: no viewport check". New: Setupad GEO/eCPM investigation. The past-due Stripe item is updated with W46 status.*

---

## Alerts

- 🔴 **HUSTLE: 2 subs still past due** (no change since 2026-11-06). Only $9/month is actually collecting.
- 🟠 **Setupad eCPM down to €0.14–0.29/day** (from €0.3–0.6 at launch). Revenue run rate has been revised down to ~€0.40–0.50/week.
- 🟢 Traffic has stabilised at ~450–500 pageviews/day. No further decline this week.
- ✅ Setupad support: one ticket (AD-492 "New ad units"), marked **Done**. The "1" badge counts that resolved ticket; there are no open items.
- ✅ Fill 100%, viewability 78.5%. No blocked ads.
- 🟠 Ad-code bugs from W43–W45 are still unfixed (Pro leak, in-article display, duplicate 4218, rails on mobile).

---
*Data sources: Setupad client dashboard (live, Chrome, 2026-11-13, daily data Oct 14–Nov 12); Stripe billing overview and subscriptions (live, Chrome, 2026-11-13); codebase at `bdaa197`.*
