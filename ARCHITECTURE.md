# Plug Marketplace Architecture

## Tech Stack

| Layer     | Technology                    |
|-----------|-------------------------------|
| Framework | React 19.2                    |
| Bundler   | Vite 7.3                      |
| Fonts     | Google Fonts (Syne, Instrument Serif) |
| Styling   | Inline styles + global CSS classes (injected via `<style>` in root component) |

No routing, state management libraries, or CSS frameworks are used. All data is hardcoded.

## Project Structure

```
plug-marketplace/
  index.html
  package.json
  vite.config.js
  src/
    main.jsx              # ReactDOM entry point (StrictMode)
    App.jsx               # Wraps PlugDashboard
    PlugMarketplace.jsx   # Root dashboard component, data constants, global styles
    index.css             # Base CSS reset
    components/
      Sidebar.jsx         # Logo, NavItem, BrandProfile, Sidebar (default)
      Header.jsx          # Header (default)
      StatCard.jsx        # StatCard (default)
      CampaignsTable.jsx  # CampaignRow, CampaignsTable (default)
      CreatorRoster.jsx   # CreatorCard, CreatorRoster (default)
      SpendBreakdown.jsx  # SpendItem, SpendBreakdown (default)
```

## Component Hierarchy

```
main.jsx
  App
    PlugDashboard                    (src/PlugMarketplace.jsx)
      Sidebar                        nav, activeNav, onNavChange
        Logo                         (no props)
        NavItem x6                   icon, label, active, onClick
        BrandProfile                 initials, name, plan
      Header                         title, subtitle
      StatCard x4                    label, value, delta, up
      CampaignsTable                 campaigns
        CampaignRow x5               campaign
      CreatorRoster                  creators
        CreatorCard x4               creator, index
      SpendBreakdown                 total, budgetLeft
        SpendItem x4                 label, pct, amount, color
```

## Component Architecture Diagram

```mermaid
flowchart LR
    subgraph Entry["Entry Points"]
        main["main.jsx"]
        App["App"]
    end

    subgraph Dashboard["PlugDashboard"]
        PD["PlugDashboard\n(state: activeNav)\n(data: NAV, STATS,\nCAMPAIGNS, CREATORS)"]
    end

    subgraph SidebarSection["Sidebar Area"]
        direction TB
        SB["Sidebar"]
        Logo["Logo"]
        NI["NavItem x6"]
        BP["BrandProfile"]
    end

    subgraph ContentSection["Main Content"]
        direction TB
        HD["Header"]
        SC["StatCard x4"]
        CT["CampaignsTable"]
        CR["CampaignRow x5"]
        CRo["CreatorRoster"]
        CC["CreatorCard x4"]
        SBr["SpendBreakdown"]
        SI["SpendItem x4"]
    end

    main -->|"renders"| App
    App -->|"renders"| PD

    PD -->|"nav, activeNav,\nonNavChange"| SB
    SB --> Logo
    SB -->|"icon, label,\nactive, onClick"| NI
    SB -->|"initials, name, plan"| BP

    PD -->|"title, subtitle"| HD
    PD -->|"label, value,\ndelta, up"| SC
    PD -->|"campaigns"| CT
    CT -->|"campaign"| CR
    PD -->|"creators"| CRo
    CRo -->|"creator, index"| CC
    PD -->|"total, budgetLeft"| SBr
    SBr -->|"label, pct,\namount, color"| SI

    style main fill:#f0f4ff,stroke:#2D4DB5
    style App fill:#f0f4ff,stroke:#2D4DB5
    style PD fill:#E8FF47,stroke:#0A0A0B,color:#0A0A0B
    style SB fill:#fff,stroke:#EAE7E1
    style Logo fill:#fff,stroke:#EAE7E1
    style NI fill:#fff,stroke:#EAE7E1
    style BP fill:#fff,stroke:#EAE7E1
    style HD fill:#FAF9F7,stroke:#EAE7E1
    style SC fill:#FAF9F7,stroke:#EAE7E1
    style CT fill:#FAF9F7,stroke:#EAE7E1
    style CR fill:#FAF9F7,stroke:#EAE7E1
    style CRo fill:#FAF9F7,stroke:#EAE7E1
    style CC fill:#FAF9F7,stroke:#EAE7E1
    style SBr fill:#0A0A0B,stroke:#333,color:#fff
    style SI fill:#0A0A0B,stroke:#333,color:#fff
```

## Component Details

| Component       | File                    | Export    | Props                              | Responsibility                        |
|-----------------|-------------------------|-----------|-------------------------------------|---------------------------------------|
| PlugDashboard   | PlugMarketplace.jsx     | default   | (none)                              | Root layout, data constants, global styles |
| Sidebar         | components/Sidebar.jsx  | default   | nav, activeNav, onNavChange         | Left nav panel, renders Logo/NavItem/BrandProfile |
| Logo            | components/Sidebar.jsx  | named     | (none)                              | Brand logo with neon-green icon       |
| NavItem         | components/Sidebar.jsx  | named     | icon, label, active, onClick        | Single nav button                     |
| BrandProfile    | components/Sidebar.jsx  | named     | initials, name, plan                | Bottom-of-sidebar user card           |
| Header          | components/Header.jsx   | default   | title, subtitle                     | Page title + action buttons           |
| StatCard        | components/StatCard.jsx | default   | label, value, delta, up             | Single metric card with trend         |
| CampaignsTable  | components/CampaignsTable.jsx | default | campaigns                      | Table wrapper with header row         |
| CampaignRow     | components/CampaignsTable.jsx | (local) | campaign                       | Single campaign row                   |
| CreatorRoster   | components/CreatorRoster.jsx  | default | creators                       | Grid of creator cards                 |
| CreatorCard     | components/CreatorRoster.jsx  | (local) | creator, index                 | Single creator card with avatar       |
| SpendBreakdown  | components/SpendBreakdown.jsx | default | total, budgetLeft               | Dark-themed spend chart               |
| SpendItem       | components/SpendBreakdown.jsx | (local) | label, pct, amount, color       | Single spend progress bar             |

## Data Constants

All defined in `PlugMarketplace.jsx`:

| Constant    | Shape                                                             | Used by         |
|-------------|-------------------------------------------------------------------|-----------------|
| `NAV`       | `{ icon, label, active? }[]`                                      | Sidebar         |
| `STATS`     | `{ label, value, delta, up }[]`                                   | StatCard        |
| `CAMPAIGNS` | `{ name, creator, status, spend, roas, reach, end }[]`            | CampaignsTable  |
| `CREATORS`  | `{ name, handle, niche, followers, eng, rate, tier }[]`           | CreatorRoster   |
| `SPEND_ITEMS` | `{ label, pct, amount, color }[]` (defined in SpendBreakdown.jsx) | SpendBreakdown  |

## Design Tokens

### Colors

| Token           | Value               | Usage                     |
|-----------------|----------------------|---------------------------|
| Background      | `#F5F3EF`           | Page background           |
| Surface         | `#fff`              | Cards, sidebar            |
| Primary         | `#0A0A0B`           | Text, active nav, buttons |
| Accent          | `#E8FF47`           | Logo, budget highlight    |
| Positive        | `#1A7F3C`           | Upward trends, ROAS       |
| Negative        | `#C4340A`           | Downward trends           |
| Warning         | `#92660A`           | Review status             |
| Border          | `#EAE7E1`           | Card/sidebar borders      |
| Muted text      | `#999` / `#aaa`     | Subtitles, labels         |

### Typography

| Font             | Usage               |
|------------------|----------------------|
| Syne (400-800)   | UI text, labels, buttons |
| Instrument Serif | Display numbers, page title |

### CSS Classes (injected in PlugDashboard)

`nav-item`, `stat-card`, `campaign-row`, `creator-card`, `badge`, `btn-primary`, `btn-ghost`, `avatar`, `fade-up`

## Data Flow

All data flows **top-down** via props. `PlugDashboard` owns all state and data:

1. `NAV` + `activeNav` state + `setActiveNav` -> `Sidebar` -> individual `NavItem`s
2. `STATS` array -> spread as props to individual `StatCard`s
3. `CAMPAIGNS` array -> `CampaignsTable` -> individual `CampaignRow`s
4. `CREATORS` array -> `CreatorRoster` -> individual `CreatorCard`s
5. `total` and `budgetLeft` string props -> `SpendBreakdown` (uses its own local `SPEND_ITEMS`)

The only interactive state is `activeNav` (sidebar navigation highlight), managed via `useState` in `PlugDashboard`.
