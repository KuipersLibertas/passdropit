# Passdropit — Live Metrics

*Updated weekly by Analytics Agent. Last agent run: 2026-11-16 (Monday scheduled run, full-week W46). Full weekly KPI: see reports/kpi-2026-W46.md.*

## Latest Weekly Snapshot
*Updated by Analytics Agent — 2026-W46 (Mon Nov 9 – Sun Nov 15, full week). Compared vs W45 full week (Nov 2–8). All GA4 figures pulled with explicit date ranges. See reports/kpi-2026-W46.md.*

| Metric | Value | Week |
|--------|-------|------|
| Active Users (7d) | 1,469 (W45: 1,550, −5%) | 2026-W46 |
| New Users (7d) | 1,397 (W45: 1,466, −5%) | 2026-W46 |
| Sessions (7d) | 1,736 (W45: 1,834, −5%) | 2026-W46 |
| Page Views (7d) | 3,327 (W45: 3,442, −3%) | 2026-W46 |
| Engagement rate | 62.9% (W45: 64.3%) | 2026-W46 |
| Form starts (7d) | 1,077 / 578 users (W45: 1,086 / 612) | 2026-W46 |
| Download events (GA4, 7d) | 23 ⚠️ (tracking gap; use DB downloads) | 2026-W46 |
| Organic Search sessions (7d) | 4 (0.23%) 🔴 6th week near zero | 2026-W46 |
| Top channel | Organic Video 1,053 sessions (60.7%); Direct 591 (34.0%); Referral 36 (−38%); Unassigned 30 ⚠️ | 2026-W46 |
| Organic Video source | youtube.com/referral | 2026-W46 |
| Top country | Indonesia 450 (+13%) → US 226 (−20%) → India 163 → Philippines 149 (−27%) → Thailand 62 | 2026-W46 |
| Top page | /invalid-link 909 views (27.3%) | 2026-W46 |
| Stripe MRR | **€8.16 ($9/mo, 1 sub)** 🔴 — HUSTLE's 2 past-due $5 subs cancelled 2026-11-15 | 2026-W46 |
| Active subscriptions | 1; 0 new / 2 cancelled | 2026-W46 |
| Ad revenue (7d) | €0.47 full week (W45 €0.51, −8%); eCPM €0.24 (W45 €0.27); 1,961 paid imps | 2026-W46 |
| Registered users (DB) | 38,142; 4 new sign-ups this week (W45: 1) | 2026-W46 |
| DB downloads (7d) | 978 (W45: 947, +3%); last 30 days 3,993 🔴 vs 10–12K old baseline | 2026-W46 |
| Links created (7d, DB) | 0 🔴 — none since 2026-10-26 despite 1,077 form starts (create flow likely broken) | 2026-W46 |

## Data Source Access
- **Supabase (read-only):** `PASSDROPIT_ANALYTICS_DB_URL` in `.env.local` → `supabase db query --db-url "$URL" "select * from analytics.totals"`. Views: analytics.totals, downloads_daily, signups_daily, links_created_daily. Role cannot read base tables or write.
- **Setupad dashboard:** https://client.setupad.com/home (logged in via Chrome). Reporting → Daily → Last 30 days. Per-day rows can be read from `AmCharts.charts[0].dataProvider`. Currency: EUR. (`dashboard.setupad.io` is dead and returns 404.)
- **Stripe:** https://dashboard.stripe.com/acct_1M5Q13E4EcK5n9Ja/billing (logged in via Chrome, as of 2026-11-06)

## Baseline Metrics (Aug–Oct 2026)
- MAU: ~10,100
- DAU: ~330
- Registered users: 37,936
- Protected links created: 111,410
- Total download events (DB): 1,953,124
- Current MRR: ~$9 as of 2026-11-15 (was ~$19 until HUSTLE churned; Stripe $19 + Setupad ~$0.25/wk confirmed Oct 2026; peak was $200/mo in 2023)

## Traffic Channels (last 28 days, from Apr 2026 GA4)
| Channel | New Users | % |
|---------|-----------|---|
| Organic Video (YouTube) | 4,240 | 42% |
| Organic Search | est. 3,000 | ~30% |
| Direct | est. 1,500 | ~15% |
| Other | est. 1,360 | ~13% |

## Top Countries (Apr 2026 GA4)
| Country | Users |
|---------|-------|
| Indonesia | 2,881 |
| United States | 1,174 |
| India | 918 |
| Philippines | 667 |
| Brazil | 220 |

## Revenue History
| Period | Source | Revenue |
|--------|--------|---------|
| 2021 (full year) | AdSense | $8,625 |
| Jan–Oct 2022 | AdSense | $6,504 |
| Nov 2022–Mar 2023 | AdSense | ~$1,500 (est) |
| Apr 2023–Aug 2026 | Setupad | $2,610 |
| Nov 2022–Aug 2026 | Stripe | $1,107 |
| **Total verified** | | **$18,846** |

## Download Volume History
| Period | Downloads |
|--------|-----------|
| 2023 (Mar–Dec) | 1,586,703 |
| 2024 | 559,171 |
| 2025 | 291,170 |
| 2026 (Jan–Apr) | 48,613 |
| Current rate | ~10–12K/month |

## GA4 Property
G-6ZR1JRBKNW
