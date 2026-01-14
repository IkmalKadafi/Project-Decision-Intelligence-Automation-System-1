# Desain Dashboard Decision Intelligence

## Pendahuluan

Dashboard dalam sistem Decision Intelligence dirancang dengan filosofi **"Decision-First"** — setiap elemen visual harus mendukung pengambilan keputusan, bukan sekadar menampilkan data. Dokumen ini menjelaskan desain layout untuk dua dashboard utama: Executive Dashboard dan Manager Dashboard.

---

## Prinsip Desain

### 1. Decision-Oriented, Bukan Exploratory

❌ **Hindari**: Dashboard yang penuh dengan chart exploratory tanpa actionable insight  
✅ **Fokus**: Alert, rekomendasi, dan status tindakan

### 2. Role-Specific Information

Setiap dashboard disesuaikan dengan kebutuhan informasi role:
- **Executive**: Strategic overview, high-level trends, critical alerts
- **Manager**: Tactical details, action tracking, operational metrics

### 3. Visual Hierarchy

- **Paling Penting**: Alert dan action items (top of page)
- **Pendukung**: Trend dan context (middle)
- **Detail**: Drill-down dan historical data (bottom atau separate tab)

### 4. Actionability

Setiap insight harus memiliki:
- Clear recommendation
- Assigned owner
- Next action button

---

## Executive Dashboard (Director)

### Layout Overview

```
┌─────────────────────────────────────────────────────────────────┐
│ DECISION INTELLIGENCE DASHBOARD - EXECUTIVE VIEW               │
│ Last Updated: 2024-01-14 14:00 | [Refresh]                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ [SECTION 1: CRITICAL ALERTS]                                    │
│                                                                 │
│ [SECTION 2: PERFORMANCE OVERVIEW]                               │
│                                                                 │
│ [SECTION 3: DECISION OUTCOMES]                                  │
│                                                                 │
│ [SECTION 4: TREND ANALYSIS]                                     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Section 1: Critical Alerts (Top Priority)

**Tujuan**: Immediate visibility untuk alerts yang memerlukan keputusan strategis

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ 🔴 CRITICAL ALERTS (2 Active)                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 🔴 Revenue Drop - Week 52                                   │ │
│ │ Age: 6 hours | Status: OPEN                                 │ │
│ │                                                             │ │
│ │ Revenue dropped 18.5% WoW                                   │ │
│ │ From: $125,000 → To: $102,000 (-$23,000)                    │ │
│ │                                                             │ │
│ │ 📊 Trend: ▆▇▆▅▄▃▂ (declining 3 weeks)                       │ │
│ │                                                             │ │
│ │ Recommendation:                                             │ │
│ │ Urgent investigation of market conditions and competitor    │ │
│ │ activity required. Consider emergency marketing campaign.   │ │
│ │                                                             │ │
│ │ [Acknowledge] [View Details] [Assign to Team]              │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ ┌─────────────────────────────────────────────────────────────┐ │
│ │ 🔴 Revenue Drop - Week 51                                   │ │
│ │ Age: 3 days | Status: IN_PROGRESS                           │ │
│ │                                                             │ │
│ │ Action: Counter-promo campaign launched                     │ │
│ │ Owner: Marketing Team | Target: +50% recovery by Jan 29     │ │
│ │ Progress: Day 3/14 | Current lift: +8% vs baseline ✓        │ │
│ │                                                             │ │
│ │ [View Progress] [Update Status]                            │ │
│ └─────────────────────────────────────────────────────────────┘ │
│                                                                 │
│ [View All Alerts →]                                             │
└─────────────────────────────────────────────────────────────────┘
```

**Elemen Kunci**:
- Visual indicator (🔴) untuk severity
- Age untuk urgency awareness
- Trend sparkline untuk quick context
- Clear recommendation
- Action buttons

---

### Section 2: Performance Overview

**Tujuan**: High-level view kinerja bisnis dengan focus pada anomalies

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ PERFORMANCE OVERVIEW - Last 4 Weeks                             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │ Week 52      │  │ Week 51      │  │ Week 50      │          │
│  │              │  │              │  │              │          │
│  │ $102K        │  │ $118K        │  │ $125K        │          │
│  │ ▼ -18.5%     │  │ ▼ -5.6%      │  │ ▲ +3.2%      │          │
│  │              │  │              │  │              │          │
│  │ 🔴 HIGH RISK │  │ 🟡 WATCH     │  │ ✓ NORMAL     │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
│                                                                 │
│  Trend Direction: DOWN ▼ (3 consecutive weeks)                 │
│  Action Required: Strategic intervention                        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Elemen Kunci**:
- Card-based layout untuk quick scan
- Color coding untuk status (🔴🟡✓)
- Trend direction dengan visual indicator
- Action requirement statement

---

### Section 3: Decision Outcomes

**Tujuan**: Tracking efektivitas keputusan yang telah diambil

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ DECISION OUTCOMES - Last 30 Days                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Total Decisions: 16                                            │
│                                                                 │
│  ✓ Successful:  12 (75%)  ████████████░░░░                      │
│  ◐ Partial:      3 (19%)  ███░░░░░░░░░░░░░                      │
│  ✗ Failed:       1 (6%)   █░░░░░░░░░░░░░░░                      │
│                                                                 │
│  Revenue Impact: +$45,000 (net recovery from actions)           │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Top Successful Actions:                                 │   │
│  │                                                         │   │
│  │ 1. Counter-promo Week 48 → +$18K revenue recovery      │   │
│  │ 2. Product discontinuation → -$5K cost saving          │   │
│  │ 3. High-margin promo Week 50 → +$12K revenue lift      │   │
│  │                                                         │   │
│  │ [View Full Report →]                                    │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Elemen Kunci**:
- Success rate dengan visual progress bar
- Quantified impact (revenue/cost)
- Top actions untuk learning
- Link ke detailed report

---

### Section 4: Trend Analysis

**Tujuan**: Context untuk strategic planning

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ TREND ANALYSIS - 12 Week View                                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Weekly Revenue Trend:                                          │
│                                                                 │
│  $140K ┤                                                        │
│  $130K ┤     ╭─╮                                                │
│  $120K ┤   ╭─╯ ╰─╮ ╭─╮                                          │
│  $110K ┤ ╭─╯     ╰─╯ ╰─╮                                        │
│  $100K ┤─╯           ╰─╮                                        │
│         └─┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬──┬─                  │
│          W41 W43 W45 W47 W49 W51                                │
│                                                                 │
│  Pattern: Seasonal decline starting Week 50                     │
│  Insight: Similar pattern observed last year (historical data)  │
│  Recommendation: Prepare for Q1 recovery campaign               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Elemen Kunci**:
- Simple line chart (tidak terlalu complex)
- Pattern identification
- Insight statement
- Forward-looking recommendation

---

## Manager Dashboard

### Layout Overview

```
┌─────────────────────────────────────────────────────────────────┐
│ DECISION INTELLIGENCE DASHBOARD - MANAGER VIEW                 │
│ Last Updated: 2024-01-14 14:00 | [Refresh]                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│ [SECTION 1: MY ACTION ITEMS]                                    │
│                                                                 │
│ [SECTION 2: ACTIVE ALERTS]                                      │
│                                                                 │
│ [SECTION 3: ACTION TRACKER]                                     │
│                                                                 │
│ [SECTION 4: PRODUCT PERFORMANCE]                                │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

### Section 1: My Action Items (Top Priority)

**Tujuan**: Clear todo list untuk manager

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ 📋 MY ACTION ITEMS (5 Pending)                                  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Due Today (2):                                                 │
│  ☐ Acknowledge alert: Premium Tea Set drop (Age: 18 hours)     │
│  ☐ Update progress: Gift Box promo campaign (Day 7/14)         │
│                                                                 │
│  Due This Week (3):                                             │
│  ☐ Review low-contrib products for discontinuation             │
│  ☐ Analyze Week 52 performance breakdown                        │
│  ☐ Submit effectiveness report for Week 51 actions              │
│                                                                 │
│  [Mark Complete] [Snooze] [Delegate]                            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Elemen Kunci**:
- Checkbox untuk completion tracking
- Due date grouping (Today, This Week)
- Age indicator untuk urgency
- Action buttons (Complete, Snooze, Delegate)

---

### Section 2: Active Alerts

**Tujuan**: List semua alerts yang assigned ke manager

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ 🚨 ACTIVE ALERTS (8)                                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  [Filter: All ▼] [Sort: Date ▼] [Search...]                    │
│                                                                 │
│  🟡 MEDIUM (5) | 🟢 LOW (3)                                     │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 🟡 High-Margin Product Drop                             │   │
│  │ Product: Premium Tea Set (SKU: 22423)                   │   │
│  │ Revenue: $3,200 → $2,816 (-12%)                         │   │
│  │ Date: Week 52 | Status: OPEN | Age: 18 hours            │   │
│  │                                                         │   │
│  │ Recommendation: Consider targeted promotion or bundle   │   │
│  │                                                         │   │
│  │ [Start Action] [View Details] [Assign to Team]         │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ 🟡 High-Margin Product Drop                             │   │
│  │ Product: Gift Box Collection (SKU: 21232)               │   │
│  │ Revenue: $2,800 → $2,520 (-10%)                         │   │
│  │ Date: Week 52 | Status: IN_PROGRESS | Day 7/14          │   │
│  │                                                         │   │
│  │ Action: 15% discount promo active                       │   │
│  │ Progress: +8% lift vs baseline ✓ On Track              │   │
│  │                                                         │   │
│  │ [Update Progress] [View Details]                       │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  [Load More...] (6 more alerts)                                 │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Elemen Kunci**:
- Filter dan search untuk manageability
- Status badge (OPEN, IN_PROGRESS)
- Progress indicator untuk IN_PROGRESS items
- Context-specific action buttons

---

### Section 3: Action Tracker

**Tujuan**: Monitor progress semua actions yang sedang berjalan

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ 📊 ACTION TRACKER (3 Active)                                    │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Promo: Premium Tea Set (SKU: 22423)                     │   │
│  │                                                         │   │
│  │ Timeline: Day 5/14 ████████░░░░░░ (36%)                 │   │
│  │ Target: +20% revenue lift                               │   │
│  │ Current: +8% lift                                       │   │
│  │ Status: ✓ On Track                                      │   │
│  │                                                         │   │
│  │ Next Milestone: Day 7 - Mid-campaign review             │   │
│  │                                                         │   │
│  │ [Update] [View Details] [Add Notes]                    │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐   │
│  │ Inventory Review: Low-Contrib Products                 │   │
│  │                                                         │   │
│  │ Timeline: Day 12/14 ████████████░░ (86%)                │   │
│  │ Target: Review 15 products for discontinuation          │   │
│  │ Current: 10/15 reviewed                                 │   │
│  │ Status: ⚠ Slightly Delayed                              │   │
│  │                                                         │   │
│  │ Blocker: Awaiting supplier feedback for 3 products      │   │
│  │                                                         │   │
│  │ [Update] [Request Support] [Extend Timeline]           │   │
│  └─────────────────────────────────────────────────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Elemen Kunci**:
- Progress bar visual
- Target vs Current comparison
- Status indicator (On Track, Delayed)
- Blocker visibility
- Action buttons untuk update

---

### Section 4: Product Performance

**Tujuan**: Quick view produk yang memerlukan perhatian

**Layout**:
```
┌─────────────────────────────────────────────────────────────────┐
│ 📦 PRODUCT PERFORMANCE - Top Concerns                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  High-Margin Products at Risk (Top 5):                          │
│                                                                 │
│  ┌────────────────────────────────────────────────────────┐    │
│  │ SKU    │ Product          │ WoW Change │ Revenue │ Act │    │
│  ├────────────────────────────────────────────────────────┤    │
│  │ 22423  │ Premium Tea Set  │ ▼ -12%     │ $2.8K   │ 🟡  │    │
│  │ 21232  │ Gift Box Coll.   │ ▼ -10%     │ $2.5K   │ ✓   │    │
│  │ 23084  │ Luxury Candle    │ ▼ -15%     │ $1.9K   │ 🟡  │    │
│  │ 22720  │ Premium Mug Set  │ ▼ -8%      │ $1.7K   │ 🟢  │    │
│  │ 21754  │ Decorative Vase  │ ▼ -11%     │ $1.5K   │ 🟡  │    │
│  └────────────────────────────────────────────────────────┘    │
│                                                                 │
│  Legend: ✓ Action in progress | 🟡 Alert pending | 🟢 Monitor  │
│                                                                 │
│  [View Full Product List →]                                     │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

**Elemen Kunci**:
- Table format untuk scannability
- Visual indicators (▼ for decline)
- Action status column
- Link ke detailed view

---

## Technical Implementation Notes

### Dashboard Tool Recommendations

1. **Power BI**:
   - Pros: Enterprise-ready, good integration dengan SQL/CSV
   - Cons: Licensing cost
   - Best for: Large organizations dengan existing Microsoft stack

2. **Metabase**:
   - Pros: Open-source, user-friendly, good for CSV/SQLite
   - Cons: Limited advanced features
   - Best for: Startups, small teams, proof-of-concept

3. **Looker / Looker Studio**:
   - Pros: Cloud-based, good collaboration features
   - Cons: Requires Google Cloud setup
   - Best for: Teams already on Google Cloud

### Data Source

Semua dashboard mengambil data dari:
- `data/analytics/decision_output.csv` (alerts dan recommendations)
- `data/analytics/weekly_revenue.csv` (performance metrics)
- `data/analytics/product_contribution.csv` (product details)
- `data/analytics/weekly_product_performance.csv` (product trends)

### Refresh Frequency

- **Executive Dashboard**: Refresh setiap 1 jam (atau on-demand)
- **Manager Dashboard**: Refresh setiap 30 menit (lebih frequent untuk operational needs)

### Access Control

- **Executive Dashboard**: Director, C-level
- **Manager Dashboard**: Managers, Team Leads, Analysts

---

## Kesimpulan

Dashboard Decision Intelligence dirancang untuk **mendorong action, bukan hanya menampilkan data**. Setiap elemen visual memiliki tujuan yang jelas:

- **Alerts** → Awareness
- **Recommendations** → Guidance
- **Action Tracker** → Accountability
- **Outcomes** → Learning

Dengan desain yang role-specific dan decision-oriented, dashboard ini memastikan bahwa setiap stakeholder memiliki informasi yang tepat untuk membuat keputusan yang efektif.
