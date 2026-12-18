<div align="center">

<img src="images/logo/stayhunt-logo.png" alt="StayHunt Logo" width="300" />

### Find Your Home Away From Home

*A zero-brokerage student PG, hostel, and co-living discovery platform crafted for India's premier university corridors.*

<br />

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5.3-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=111827)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![LocalStorage DB](https://img.shields.io/badge/LocalStorage_DB-0EA5E9?style=for-the-badge&logo=databricks&logoColor=white)](#-data-persistence--architecture)
[![Zero Brokerage](https://img.shields.io/badge/0%25_Brokerage-16A34A?style=for-the-badge&logo=checkmarx&logoColor=white)](#-overview)

[![Cities](https://img.shields.io/badge/University_Hubs-6_Cities-0284C7?style=flat-square)](#-supported-student-hubs)
[![Verified Listings](https://img.shields.io/badge/Verified_PGs-16_Listings-EA580C?style=flat-square)](#-key-features)
[![Amenities](https://img.shields.io/badge/Standardized_Amenities-10_Tags-6366F1?style=flat-square)](#-standardized-amenities--policies)
[![Theme](https://img.shields.io/badge/UI_Theme-Midnight_Slate-0B1220?style=flat-square)](#-design-system)

<br />

[Overview](#-overview) · [Key Features](#-key-features) · [How It Works](#-how-stayhunt-works) · [Student Hubs](#-supported-student-hubs) · [Design System](#-design-system) · [Pages & Routes](#-pages--routes) · [Architecture](#-data-persistence--architecture) · [Quick Start](#-quick-start)

<br />

<img src="images/hero/hero.png" alt="StayHunt Hero Banner" width="90%" />

</div>

---

## ✨ Overview

**StayHunt** is a client-side student accommodation discovery and moderation platform built to help university students, coaching aspirants, and tech interns find safe, furnished, and affordable Paying Guest (PG) stays, hostels, and co-living spaces across **6 Indian education hubs**—with **0% brokerage** and transparent monthly per-bed pricing.

Every workflow—from multi-criteria search, photo gallery inspection, and personal shortlisting to host property submissions and administrator verification—runs seamlessly inside the browser with **zero backend installation required**.

> **Highlights at a Glance**
> - **0% Brokerage:** Direct student-to-host discovery with transparent per-bed monthly rent.
> - **16 Curated Stays:** Verified student PGs across Girls, Boys, and Unisex/Co-Living categories.
> - **Multi-View Room Galleries:** Inspect real building facades, bedrooms, study lounges, and dining areas.
> - **Moderation Pipeline:** New host submissions enter a `Pending` queue and go live only after admin approval.

---

## 🚀 Key Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🎓 Student Discovery Experience</h3>
      <ul>
        <li><strong>Glassmorphic Hero Search</strong> — Filter immediately from the landing banner by city and PG policy, or jump straight in using popular quick chips (<code>Lucknow</code>, <code>Delhi</code>, <code>Bangalore</code>, <code>Girls PG</code>, <code>Budget &lt; ₹8k</code>).</li>
        <li><strong>Multi-Criteria Filtering</strong> — Narrow results in <code>properties.html</code> by city, budget ceiling (<code>₹7,000</code>–<code>₹15,000</code>), and accommodation type with an active filter summary bar and one-click reset.</li>
        <li><strong>Interactive Photo Gallery</strong> — Switch seamlessly between exterior, bedroom, lounge, and dining views on <code>property-details.html</code>.</li>
        <li><strong>Persistent Shortlist</strong> — Save or remove favorite stays from any card or detail page into <code>interested.html</code>, synced globally via custom DOM events (<code>stayhunt:shortlistChanged</code>).</li>
        <li><strong>Toast Feedback System</strong> — Non-intrusive Bootstrap 5 toast notifications (<code>StayHuntUI.showToast</code>) for auth, shortlist, and form events.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🛡️ Host &amp; Admin Governance</h3>
      <ul>
        <li><strong>Guided Listing Submission</strong> — Authenticated users can submit new PG accommodations with location, monthly rent, gender policy, and amenity tags via <code>add-property.html</code>.</li>
        <li><strong>Verification Workflow</strong> — Newly submitted listings are tagged <code>pending</code> and hidden from public search until reviewed, while remaining previewable by their owner and admins.</li>
        <li><strong>My Properties Tracker</strong> — Hosts can monitor submission statuses (<code>Pending</code>, <code>Approved</code>, <code>Rejected</code>) in <code>my-properties.html</code>.</li>
        <li><strong>Admin Moderation Console</strong> — Role-protected suite (<code>admin/index.html</code>, <code>properties.html</code>, <code>users.html</code>) with live KPIs, one-click approve/reject controls, and cascade user deletion safeguards.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🧭 How StayHunt Works

<div align="center">
<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <img src="images/steps/step-1-explore.jpg" alt="Step 01 Explore" width="100%" />
      <br /><br />
      <strong>Step 01 · Explore</strong>
      <br />
      <sub>Search verified PGs and hostels across university corridors, filtered by city and monthly budget.</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/steps/step-2-compare.jpg" alt="Step 02 Compare" width="100%" />
      <br /><br />
      <strong>Step 02 · Compare</strong>
      <br />
      <sub>Inspect multi-room galleries, amenity badges, verified student ratings, and locality landmarks.</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/steps/step-3-choose.jpg" alt="Step 03 Choose" width="100%" />
      <br /><br />
      <strong>Step 03 · Choose</strong>
      <br />
      <sub>Shortlist top picks into your interested list and finalize your ideal student stay with 0% brokerage.</sub>
    </td>
  </tr>
</table>
</div>

---

## 🏙️ Supported Student Hubs

StayHunt covers **6 major Indian education and internship hubs**, each backed by localized corridor metadata and live stay counts:

<div align="center">
<table>
  <tr>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/lucknow.jpg" alt="Lucknow" width="100%" />
      <br /><strong>Lucknow</strong><br />
      <sub>Gomti Nagar · Hazratganj · Aliganj</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/delhi.jpg" alt="Delhi" width="100%" />
      <br /><strong>Delhi</strong><br />
      <sub>North Campus · South Campus · DU</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/noida.jpg" alt="Noida" width="100%" />
      <br /><strong>Noida</strong><br />
      <sub>Sector 62 · Knowledge Park · Sector 18</sub>
    </td>
  </tr>
  <tr>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/bangalore.jpg" alt="Bangalore" width="100%" />
      <br /><strong>Bangalore</strong><br />
      <sub>Koramangala · HSR Layout · E-City</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/pune.jpg" alt="Pune" width="100%" />
      <br /><strong>Pune</strong><br />
      <sub>Kothrud · Viman Nagar · Symbiosis</sub>
    </td>
    <td width="33%" align="center" valign="top">
      <img src="images/cities/hyderabad.jpg" alt="Hyderabad" width="100%" />
      <br /><strong>Hyderabad</strong><br />
      <sub>Gachibowli · Madhapur · HITEC City</sub>
    </td>
  </tr>
</table>
</div>

---

## 🛏️ Standardized Amenities & Policies

Every accommodation is tagged against **10 standardized student amenities** and **3 residency categories**:

| Category | Options / Included Items |
| :--- | :--- |
| **Connectivity & Study** | High-Speed Wi-Fi · Study Desk & Chair · Power Backup |
| **Food & Housekeeping** | Nutritious Meals (3 Times) · Daily Housekeeping · Laundry Service |
| **Comfort & Security** | Air Conditioning (AC) · Geyser / Hot Water · 24/7 CCTV Security · Two-Wheeler Parking |
| **Residency Policies** | `Female` (Girls PG) · `Male` (Boys PG) · `Unisex` (Co-Living) |
| **Moderation States** | `approved` (Public) · `pending` (In Review) · `rejected` (Hidden from Public) |

---

## 🎨 Design System

StayHunt pairs a **midnight-slate dark aesthetic** with sky-blue and warm-amber accents, layered glassmorphism, and crisp Bootstrap 5.3 layout primitives.

| Token | Value | Usage |
| :--- | :--- | :--- |
| `--bg-primary` | `#0B1220` | Primary dark canvas |
| `--bg-secondary` | `#111827` | Alternating section surface |
| `--bg-tertiary` | `#172033` | Subtle elevated bands |
| `--card-bg` | `#151F2E` | Property cards, filters & forms |
| `--primary` | `#0EA5E9` | Primary CTAs, links & active highlights |
| `--accent` | `#F97316` | Accent highlights & warm callouts |
| `--text-primary` | `#F8FAFC` | High-contrast headings & body text |
| **Typography** | `Plus Jakarta Sans` + `Caveat` | Primary UI copy + handwritten hero tagline |
| **Iconography** | Bootstrap Icons `1.11.3` | Consistent UI, amenity & status glyphs |

---

## 🗺️ Pages & Routes

### Public & Student Portal

| Route | Purpose |
| :--- | :--- |
| [`index.html`](index.html) | Hero quick-search, top-rated featured stays, 3-step guide, city cards & student testimonials |
| [`properties.html`](properties.html) | Multi-criteria PG directory (city, budget ceiling, gender policy, active filter bar) |
| [`property-details.html`](property-details.html) | Full listing view with clickable multi-image gallery, amenities & shortlist toggle |
| [`login.html`](login.html) | User authentication portal |
| [`signup.html`](signup.html) | Student account registration persisted to browser storage |
| [`profile.html`](profile.html) | Student profile details & account summary |
| [`interested.html`](interested.html) | Personal shortlisted accommodations |
| [`add-property.html`](add-property.html) | Host PG submission form entering the moderation queue |
| [`my-properties.html`](my-properties.html) | Personal submissions tracker with live verification badges |
| [`404.html`](404.html) | Custom fallback error page |

### Role-Protected Admin Console (`admin/`)

| Route | Purpose |
| :--- | :--- |
| [`admin/index.html`](admin/index.html) | Platform KPIs & Pending Verification Queue with one-click Approve / Reject actions |
| [`admin/properties.html`](admin/properties.html) | Full accommodations moderation table across all statuses |
| [`admin/users.html`](admin/users.html) | Searchable user directory with role badges, listing counts & cascade delete |

---

## 🧠 Data Persistence & Architecture

StayHunt runs as a self-contained browser application powered by `js/data.js` (seed dataset) and `js/store.js` (CRUD & auth engine):

```mermaid
flowchart LR
    A["js/data.js<br/>STAYHUNT_SEED_DATA"] -->|Versioned Boot & Migration| B["js/store.js<br/>StayHuntStore"]
    B <-->|Primary| C[("localStorage<br/>stayhunt_db_v1")]
    B <-->|Session| D[("localStorage<br/>stayhunt_session_v1")]
    B <-->|Fallback| E[("window.name +<br/>In-Memory Cache")]
    B --> F["js/app.js<br/>StayHuntUI"]
    F --> G["Student Portal &<br/>Admin Console"]
```

- **Zero-Backend Portability:** Works identically over `http://localhost` and direct `file://` browser launches, falling back seamlessly to `window.name` and in-memory state if `localStorage` is restricted.
- **Versioned Seed Hydration:** Managed via `SEED_VERSION` so dataset updates synchronize cleanly without discarding newly added user listings.

---

## ⚡ Quick Start

No build pipeline, package manager, or database setup is required.

### Option 1 — Open Directly
Open [`index.html`](index.html) directly in Chrome, Edge, or Firefox.

### Option 2 — Serve Locally (Recommended)

```bash
# Python 3
python -m http.server 8080

# Or Node.js
npx serve .
```

Then open **`http://localhost:8080`** in your browser.

> **Creating Accounts & Resetting State:** Register a new student account directly from [`signup.html`](signup.html). To restore the initial catalog state at any time, clear `localStorage` for the site in Browser DevTools and refresh.

---

## 📁 Project Structure

```text
StayNest-Report/
├── admin/
│   ├── index.html                  # Admin KPI dashboard & pending queue
│   ├── properties.html             # Full accommodation moderation table
│   └── users.html                  # Users directory & management
├── css/
│   └── style.css                   # Midnight-slate theme, cards, hero & responsive layout
├── images/
│   ├── cities/                     # 6 university city banners
│   ├── hero/                       # Full-bleed hero artwork
│   ├── logo/                       # StayHunt SVG & PNG brand marks
│   ├── properties/                 # 16 property photo galleries (main, bedroom, lounge, dining)
│   ├── steps/                      # 3-step onboarding visuals
│   └── users/                      # Student & admin avatars
├── js/
│   ├── data.js                     # Seeded properties, 10 amenities & 6 cities metadata
│   ├── store.js                    # Client-side DB, auth, shortlist & moderation store
│   └── app.js                      # Shared navbar, footer, property card & toast UI engine
├── index.html                      # Landing page
├── properties.html                 # Search & filter directory
├── property-details.html           # Property view & multi-image gallery
├── add-property.html               # Host listing submission form
├── my-properties.html              # Host submissions & status tracker
├── interested.html                 # Student shortlist
├── profile.html                    # User profile page
├── login.html                      # Sign in page
├── signup.html                     # Registration page
├── 404.html                        # Not found page
└── StayHunt-Project-Report.*       # Academic project report & practical documentation
```

---

<div align="center">

**Built by Harsh Maurya** · [karsh tech](https://tech.aadirishi.in/)

*Find a place that feels like home.*

</div>
