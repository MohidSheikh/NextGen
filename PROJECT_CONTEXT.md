# NexGen Elevators — Project Context

Welcome to the architectural specification dossier for **NexGen Elevators**. This document houses the functional overview, feature maps, modular layout structure, and system integrations that drive the platform. It serves as the single source of truth for the codebase configuration and engineering modules.

---

## 1. Executive Summary

**NexGen Elevators** is a high-performance web application designed for a premium vertical mobility manufacturer. It delivers an immersive, Swiss-Modernist web experience showcasing passenger elevators, heavy escalators, high-speed modernization surveys, and structural maintenance contracts for landmark architectural properties across the Middle East (Dubai, Abu Dhabi, Doha). 

The platform merges high-accuracy engineering styling cues with interactive web modules, including an **Interactive Liftway Physics & Telemetry Simulator** that simulates shaft hoistway mechanical movements, rated velocities, and dynamic brake feedback.

---

## 2. Technical Stack Ecosystem

The platform is engineered using modern web primitives configured for speed, absolute stability under high-demand rendering, and a zero-HMR static delivery model.

### Pre-Installed Core Dependencies
*   **React 19 & React DOM 19**: Powered by React’s modern functional components, standard hooks structure, and declarative UI hooks.
*   **Vite 6**: Used as the blazing fast bundler and developmental runner (configured to route strictly on `0.0.0.0:3000`).
*   **Tailwind CSS v4**: Utility-first CSS styling leveraging an optimized post-processing pipeline directly coupled into Vite.
*   **React Router DOM 7**: Decoupled multi-page history and routing wrapper supporting custom path routes and scroll restoration hooks.
*   **Motion (formerly Framer Motion) v12**: Dynamic spring-physics micro-behaviors, transition cycles, and entrance triggers (imported natively from `motion/react`).
*   **Lucide React 0.546**: Premium uniform vector iconography. No raw SVG inclusions allowed.

---

## 3. Directory & File Structure

The project has been architected into a strict separation of concerns, avoiding bloated file groupings by extracting visual modules into standalone React files.

```
/ (Project Root)
├── package.json                   # Dependency definitions, build pipelines and dev ports
├── vite.config.ts                 # Hardcoded port-address forwarding & Tailwind bundling
├── tsconfig.json                  # Type lint configurations
├── metadata.json                  # Application identification parameters 
├── .env.example                   # Empty placeholder schema for non-exposed variables
├── index.html                     # Root mounting point
├── PROJECT_CONTEXT.md             # This file (Project Overview & Functional context)
└── DESIGN_SYSTEM.md               # Precise typographic, color, spacing, and styling tokens
│
└── src/                           # Primary application source code
    ├── main.tsx                   # Mounting entry point
    ├── App.tsx                    # Routes list and high-level layout wrappers
    ├── index.css                  # Global styles, typography imports, and custom utility classes
    │
    ├── components/                # Specialized and interactive components
    │   ├── LiftDoorIntro.jsx      # Heavy brushed metal door entrance animation
    │   ├── Header.jsx             # Two-tiered corporate navigation header and spacer
    │   ├── HeroSection.jsx        # Slide-based media display with pause options
    │   ├── StatsSection.jsx       # Mechanical rating benchmarks & technical metrics
    │   ├── FeaturedProjects.jsx   # Grid cards leading to specified modal triggers
    │   ├── ProductServiceCards.jsx# Section showcase of standard products
    │   ├── ProjectSpecsModal.jsx  # Interactive Liftway telemetry & simulation dashboard
    │   ├── ContactCTA.jsx         # Bottom contact conversion element
    │   └── Footer.jsx             # Slate-gray corporate technical directories footer
    │
    └── pages/                     # Full-viewport page level components
        ├── Home.jsx               # Corporate index aggregating key metrics & interactive links
        ├── ProductsServices.jsx   # Filterable system database segmented by specs
        ├── Modernization.jsx      # Survey module with customized safety assessment parameters
        ├── ServiceMaintenance.jsx # Regulatory contract rates and scheduled service specs
        ├── Projects.jsx           # Full project database integrating modal actions
        ├── OurCompany.jsx         # Corporate history & manufacturing values
        └── Contact.jsx            # Dynamic CRM submission form and physical regional branches
```

---

## 4. Feature & Route Architecture

### `/` — Home Page
*   **LiftDoorIntro**: A custom landing experience where dual heavy steel panels slide open along a simulated vertical track on first-time sessions, acting as a transition into the main content.
*   **Interactive Slideshow Hero**: Drives high-impact building visuals overlaid with technical specification cards.
*   **Stats Section**: Displays precise municipal engineering benchmarks (e.g., *99.98% Uptime Safety Indicators*, *Total Installed Cabin Count*).
*   **Brutalist Visual Layout**: Raw tabular designs prioritizing structural borders over generic decorative cards.

### `/products-services` — Products & Engineering Directory
*   **Specification Filter Engine**: Interactive tab-deck grouping systems into *High-Rise Commercial*, *Medium-Rise Office Residential*, and *Specialty Curvatures*.
*   **Spec-Sheet Integration**: Each mechanical card expands to represent structural guide rail designs, motor types, and energy recovery efficiency indexes.

### `/modernization` — Lift Modernization Survey
*   **Upgrade Calculator & Checklist**: Users choose existing elevator conditions (e.g., outdated controller boards, slow door operations) to instantly view customized modern mechanical alternatives.
*   **Compliance Checker**: Maps structural upgrades to EN-81 European Elevator directives.

### `/service-maintenance` — AMC Support & Safety Service
*   **Contract Level Table**: Compares Silver, Gold, and Signature Premium service tiers showing response times, spare parts catalogs, and digital regulatory log bookkeeping.
*   **Inspection Scheduler Info**: Highlights the compliance auditing services necessary for municipality operations approvals.

### `/projects` — Case Studies & Technical Specifications
*   **Durable Landmark Registry**: Displays real projects across the Middle East (such as *NexGen Tower* and *Metro Business Hub*).
*   **ProjectSpecsModal Integration**: High-fidelity full-view modal containing:
    1.  **3D Hoistway Track Visualizer**: A graphical cable-guided shaft tracking elevator cabin movement in real-time.
    2.  **Live Telemetry Panel**: Updates current velocities (m/s), floor targets, traction engine strain, and active cabin state rules (`HOLD` vs. `RIDE`).
    3.  **Mechanical Parameters Register**: Provides technical data on cabin structural alloys, machine room configurations, and AI dispatcher models.

### `/our-company` — Engineering Core Overview
*   **Quality Standard Highlights**: Features our dedication to ISO 9001 and strict mechanical engineering disciplines. Let's showcase pure human craftsmanship.

### `/contact` — Office Directory & Digital RFP Desk
*   **Central digital desk form**: Collects company profile, email, phone, and detailed structural blueprints or requested site physical survey dates.
*   **Interactive Multi-Branch Maps**: Lists active contacts and physical addresses for *Dubai Headquarters*, *Abu Dhabi Technical Center*, and *Doha Branch Office*.

---

## 5. System State Configurations

*   **Modal Focus Controls**: Interactive dialogs suppress scroll behaviors on the `body` container (`overflow: hidden`) to prevent layered viewport offset bugs.
*   **Scroll Restoration**: Every route change triggers `window.scrollTo(0,0)` before compiling standard CSS layout flows to eliminate visual jumps.
*   **Dynamic Simulation States**: Tracks current versus targeted elevations dynamically with physics damping controls to avoid layout flickers inside the telemetry visualizer.

---

## 6. Future System Scalability Guidelines

*   **Database Migration**: The platform was built with client-side state machine mocks, but has been formatted with strict TypeScript structures to easily support high-performance Cloud Firestore or PostgreSQL databases in the future.
*   **CRM Sync**: All form submissions (RFP contracts) route to React component hooks that are organized to accept modern REST endpoints or serverless functions at `/api/contact` seamlessly.
