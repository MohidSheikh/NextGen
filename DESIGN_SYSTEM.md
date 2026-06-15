# NexGen Elevators — Design System & Engineering Style Ledger

This ledger codifies the visual rules, layout guidelines, color balances, typographic hierarchies, and interactive behaviors of **NexGen Elevators**. Developers and AI systems modifying the codebase must adhere strictly to these visual patterns to maintain a clean, high-contrast Swiss-Modernist design.

---

## 1. Visual Style & Mood

Our visual core is **Swiss Engineering (Swiss-Modernist)**. It prioritizes structure, high contrast, crisp lines, and logical flow.
*   **No "AI Slop" Details**: Absolutely no meaningless decorative visual borders, random tech telemetry displays on margins, unrequested simulated terminal charts, or fake background connectivity statuses. Keep elements clean, polished, and human.
*   **No Rounded Edges**: Every container, button, form input, and modal uses `rounded-none` (absolute `0px` border-radius). Sharp, mechanical edges capture the feeling of steel beams, heavy concrete shafts, and high-performance glass.
*   **Structural Borders over Decorative Shadows**: High contrast is attained by combining deep black frames (`border-neutral-800` or `border-neutral-200`) and clear spacing, completely avoiding heavy blurred drop-shadows.

---

## 2. Color Tokens

The visual style is defined by high-contrast tones, using sharp pops of primary **Otis Red** against high-contrast slate-dark block canvases and clean off-white elements.

| Color Name | Hex Code | Tailwind Representation | Applied To |
| :--- | :--- | :--- | :--- |
| **Otis Red** | `#E31837` | `bg-otis-red` / `text-otis-red` | Primary brand accents, high-velocity indicators, action triggers, telemetry warning signals. |
| **Corporate Navy** | `#001F3F` | `text-corporate-navy` | Base heading branding colors on light pages. |
| **Main Dark** | `#0A0A0A` | `bg-neutral-900` / `bg-neutral-950` | Structural slideshow cards, deep background canvases, modal frames, technical tables. |
| **Text Main** | `#1A1A1A` | `text-neutral-900` / `text-neutral-950` | Primary semantic typography, body copy on bright sheets. |
| **Text Light** | `#666666` | `text-neutral-500` | Secondary copy, metadata descriptors, telemetry units (`m/s`, `%`). |
| **Light Canvas** | `#FFFFFF` | `bg-white` | Page backdrops, form entries, standard informational rows. |
| **Hard Border Light**| `#E5E5E5` | `border-neutral-200` | Grid separating lines, modular dividing markers, standard inputs. |
| **Hard Border Dark** | `#262626` | `border-neutral-800` | Dark sheet splits, modal inner dividers, hoistway borders. |

---

## 3. Typography System

### Imported Font Weights (Google Fonts)
-   **Inter**: Light (`300`), Regular (`400`), Medium (`500`), Semi-Bold (`600`), Bold (`700`)
-   **Space Grotesk**: Regular (`400`), Medium (`500`), Semi-Bold (`600`), Bold (`700`)
-   **JetBrains Mono**: Regular (`400`), Medium (`500`)

### Typographic Mapping
*   **Core Font Sans (Inter)**: Applied globally to paragraph copy, normal labels, body prose, multi-column blocks.
*   **Header Font Display (Space Grotesk)**: Applied to dominant headings, hero presentation titles, main section badges. This font features structured geometric curves reflecting heavy modern steel elements.
*   **Technical Font Mono (JetBrains Mono)**: Reserved for velocities, speeds, numbers, logs, engineering specification grids, and system statuses.

### Text Size Scale
*   **Display Large (Hero Title)**: `text-4xl md:text-5xl lg:text-6xl font-display font-medium uppercase tracking-tight`
*   **Section Header**: `text-2xl md:text-3xl font-display font-medium uppercase tracking-tight`
*   **Component Header**: `text-lg md:text-xl font-display font-semibold uppercase tracking-tight`
*   **Engineering Labels**: `text-[10px] uppercase font-mono tracking-widest font-bold`
*   **Standard Paragraph Copy**: `text-xs md:text-sm text-neutral-500 tracking-normal font-sans leading-relaxed`

---

## 4. Spacing System

To establish rhythms that look deliberate and professional, spacing is strictly mapped using Tailwind's core intervals:
*   **Section Inner Padding**: `py-16 md:py-24 py-32` (Generous negative space sets a luxurious, clean mood).
*   **Card Multi-Cell Spacing**: `p-6 md:p-8 lg:p-10` (Varies strictly by viewpoint density).
*   **Grid Column Caps**: `gap-6 lg:gap-10` (Keeps panels clean and maintains vertical alignment).
*   **Element Margin Gaps**: `mb-2` for label headers; `mb-6` or `mb-8` for primary sections.

---

## 5. UI Components Standard

### Button Specifications
1.  **Solid Primary Action (Otis Red Theme)**:
    ```html
    <button class="bg-otis-red text-white py-3.5 px-6 rounded-none uppercase font-bold text-xs tracking-widest hover:bg-[#c11029] transition-colors duration-200 cursor-pointer">
      ACTION LABEL
    </button>
    ```
2.  **Corporate Dark Action (The Steel-Block Theme)**:
    ```html
    <button class="bg-neutral-950 text-white border border-neutral-800 py-3.5 px-6 rounded-none uppercase font-bold text-xs tracking-widest hover:bg-neutral-900 transition-colors duration-200 cursor-pointer">
      ACTION LABEL
    </button>
    ```
3.  **Outline Technical Link (Brutalist style icon button)**:
    ```html
    <button class="border border-neutral-800 hover:border-white text-neutral-300 hover:text-white py-2 px-4 rounded-none uppercase font-mono text-[10px] tracking-wider transition-all cursor-pointer">
      HOIST DIRECTION
    </button>
    ```

### Card Patterns
*   Cards use `bg-white` (on light canvases) or `bg-neutral-900` (on dark canvases).
*   **Properties**: `rounded-none border border-neutral-200 shadow-none` (Always omit shadows or rounded corners. Sharp structural borders provide elite aesthetic results).

### Dynamic Modals (E.g., `ProjectSpecsModal`)
*   **Base Backdrop**: `bg-neutral-950/98 backdrop-blur-md` (Saturates the colors below to preserve structural separation).
*   **Sizing**: Max allowable container sizing `max-w-7xl w-full h-full md:h-[90vh]`.
*   **Symmetric Padding**: `p-6 md:p-8 lg:p-10`.
*   **Interaction Limits**: Suppresses page scroll by declaring `document.body.style.overflow = "hidden"` on assembly.

---

## 6. Motion Standards (`motion/react`)

To maintain the solid feel of heavy hydraulic steel systems and clean engineering, avoid bouncy or playful springs. Use fast, heavily damped transitions that feel controlled and modern.

1.  **Standard Slide Entrance (Fast Spring)**:
    ```javascript
    const slideTransition = {
      type: "spring",
      stiffness: 180,
      damping: 25,
      mass: 1
    };
    ```
2.  **Subtle Fade-In (Page Routing Transition)**:
    ```javascript
    const pageReveal = {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.3, ease: "easeOut" }
    };
    ```
3.  **Lift Door Sliding Sequences**:
    *   Left panel slides **left** on entry: `x: "-100%"` to `x: "0%"`
    *   Right panel slides **right** on entry: `x: "100%"` to `x: "0%"`

---

## 7. Instructions for Future AI Modifications

When any AI agent accepts instructions to edit, scale, fix, or optimize the **NexGen Elevators** codebase, it **MUST** comply with the following mandatory design rules:

### A. Never Violate the Sharp Edge-Rule (`rounded-none`)
*   Every developer utility or component added must utilize the Tailwind `rounded-none` utility class.
*   **Do NOT** use `rounded`, `rounded-sm`, `rounded-md`, `rounded-lg`, or `rounded-full` (except for perfect visual elements that must be circular, such as decorative chart markers).

### B. Keep Elements Grid-Framed
*   Do not rely on drop shadows for layering.
*   Use precise hard borders (`border border-neutral-200` on light screens or `border border-neutral-800` on dark pages) to form clean UI divisions.

### C. Respect Component Layout Margins & Avoid Spans Gaps
*   Whenever editing the double-tier technical Header or the spacers beneath it, make sure the spacer heights match the Header height perfectly (`h-[106px] md:h-[114px]`) to ensure the hero section fits snuggly against the navbar with absolutely *zero pixels of gaps*.

### D. Absolute Ban on "AI Slop" Noise
*   Do not inject status lights (e.g. `● LIVE`, `● SYSTEM STEADY`), mock terminal screens, container metadata info (e.g., `PORT: 3000`), or simulated build telemetry.
*   Keep layouts elegant, professional, and readable for actual humans interface uses.

### E. Prevent Multi-Scroll Trapping Bugs
*   When spawning interactive sheets/modals, always implement state hooks that apply `document.body.style.overflow = "hidden"` and clean them up on close by restoring `document.body.style.overflow = "unset"`.

### F. Optimize Typographic Pairings
*   Always structure text panels using the three certified fonts. Never use standard system-default fallbacks out of bounds. Let's make sure headlines use **Space Grotesk** and code arrays write out in clean **JetBrains Mono**.
