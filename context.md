# CampusNest Project Context & Changes Log

This document serves as a guide for AI models and developers to understand the changes made to the CampusNest codebase. It lists every modification, layout fix, and visual redesign implemented to improve responsive compatibility and user experience.

---

## 1. Responsive & Viewport Compatibility (Home Page Hero)

### Problem
On smaller laptop displays (e.g., 13" and 15" screens with high system scaling/zoom), the Hero section content (H1, search input, quick search chips) was pushed down, wrapping awkwardly and clipping at the bottom fold.

### Solution
* **Full-Height Section**: Changed the height constraint of the Hero section in `src/app/page.tsx` from custom height scales (`min-h-[82vh]` etc.) to a solid `min-h-screen` container that scales dynamically.
* **Vertical Flex Centering**: Switched the layout from top-aligned (`items-start` with a large fixed padding-top) to a vertically centered flex layout (`flex flex-col items-center justify-center`). This centers all hero children vertically inside the viewport, ensuring equal spacing above and below.
* **Safe Padding Clearances**: Applied relative paddings (`pt-24 pb-16 md:pt-28 md:pb-20`) to safely clear the absolute-positioned floating header navbar at the top, while protecting components from hitting the bottom fold.
* **Affected Files**:
  * [`src/app/page.tsx`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/app/page.tsx) (Updated layout class parameters on the hero `<section>` element).

---

## 2. Header Navbar & Navigation Highlighting

### Design Goals
Make the top navbar look premium, floating, and dynamic. Give clear feedback on which tab is active, and ensure logo legibility on scrolled/unscrolled states.

### Changes
* **Floating Morphing Container**: Turned the header bar into a rounded floating capsule (`rounded-full`). Added responsive viewport transitions (`ease-out duration-500`) that shrink the height, width, and vertical paddings of the navbar container dynamically as the user scrolls.
* **Active State Highlights**: Integrated route-matching logic using `usePathname()`.
  * Scrolled State: Active menu links are wrapped in high-contrast solid pills (`bg-midnight text-pearl`), while inactive links fade gracefully.
  * Unscrolled State: Active menu links are highlighted in semi-transparent light pills (`bg-white/20 text-pearl`).
  * Mobile Drawer: Active navigation paths render with visual contrast solid background blocks.
* **Dynamic Logo Inversion**:
  * Unscrolled (Hero banner backdrop): The logo is white (`brightness-0 invert`).
  * Scrolled (Cream/white navbar background): The logo automatically flips to dark black (`brightness-0`) to maintain full visibility.
  * Sizing: Rescaled the navbar logo from `w-12`/`w-10` to `w-14`/`w-12` (desktop/mobile) and matched the footer brand size for consistency.
* **Affected Files**:
  * [`src/components/Navbar.tsx`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/components/Navbar.tsx) (Complete redesign of navigation layout, state management, and logo inversion logic).
  * [`src/app/layout.tsx`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/app/layout.tsx) (Scaled footer logo to `w-11 h-11`).

---

## 3. Page Fade-In Transitions

### Goal
Provide smooth transitions when navigating between different client-side routing paths instead of harsh instant page jumps.

### Implementation
* **Server Component Wrapper**: Added a root layout template component `src/app/template.tsx` that wraps all routing endpoints.
* **CSS Keyframe Animation**: Created a CSS translation transition that animates incoming routes from `translateY(12px)` and opacity `0` to default positions over `0.4s` using an `easeOutCubic` curve.
* **Affected Files**:
  * [NEW] [`src/app/template.tsx`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/app/template.tsx) (Declares the wrapper template to run transitions).
  * [`src/app/globals.css`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/app/globals.css) (Appended the `@keyframes pageFadeIn` and `.animate-page-fade` helper class definitions).

---

## 4. Theme Color Palette Expansion

### Theme Context
The brand theme is warm, natural, and editorial (evoking trust and comfort). We expanded the color palette by introducing custom theme accents that mesh with the base warm sand-cream values (`pearl`, `ivory`, `cream`, `beige`) and corporate navy (`midnight`).

### Brand Palette Additions
* **`rust` (`#B85042`)**: Terracotta orange accent. Used to highlight price tags and active gallery item outlines.
* **`sage` (`#3E6953`)**: Muted sage/olive green. Used to indicate verification, checks, security, and proximity. Replaces standard harsh neon greens.
* **`gold` (`#D9A05B`)**: Warm gold. Used for review stars, ratings, and feedback states.
* **`sand-dark` (`#E6CCB2`)**: Deeper sandy border/divider shade for subtle active states.

### Component Styling Updates
* **Trust Cards** (`src/app/page.tsx`): Color-coded top borders and hover states based on card purpose:
  * Proximity Card: Top border `border-t-rust/70` and icon hover `group-hover:bg-rust`.
  * Escrow Security Card: Top border `border-t-sage/70` and icon hover `group-hover:bg-sage` (safety color).
  * Admin Q&A Card: Top border `border-t-gold/70` and icon hover `group-hover:bg-gold` (reviews color).
* **Property Grid Listing Cards** (`src/app/page.tsx` & `src/app/search/page.tsx`):
  * "Verified PG" Badge: Stylized as `bg-sage/95` or `bg-sage/10 text-sage border border-sage/20`.
  * Pricing: Text color shifted from `text-midnight` to `text-rust` to draw emphasis to pricing metrics.
  * Rating Star: Colored using `fill-gold text-gold`.
* **Details Page Badges** (`src/app/pgs/[id]/page.tsx`):
  * Gate Proximity tag: Changed to brand-aligned `text-sage bg-sage/5 border border-sage/15`.
  * Verified badge: Changed to `bg-sage/10 border-sage/20 text-sage`.
  * Star rating badges: Outlined with `bg-gold/[0.06] border-gold/25` and colored list review stars to `text-gold`.
  * Photo thumbnails: Active image wrapper outline modified to `border-rust ring-2 ring-rust/5`.
* **Affected Files**:
  * [`src/app/globals.css`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/app/globals.css) (Registered `--rust`, `--sage`, `--gold`, `--sand-dark`, `--indigo`, `--rose`, and `--teal` variables in `:root` and mapped them under `@theme inline`).
  * [`src/app/page.tsx`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/app/page.tsx) (Applied trust card highlights and dynamic context-sensitive color coding for amenity tags).
  * [`src/app/search/page.tsx`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/app/search/page.tsx) (Aligned grid card components with sage green, rust, and dynamic amenity color codes).
  * [`src/app/pgs/[id]/page.tsx`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/app/pgs/[id]/page.tsx) (Updated header detail badges, review stars, dynamic amenity color codes, and room gender preference colors).
  * [`src/app/checkout/page.tsx`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/app/checkout/page.tsx) (Styled CheckCircle2 success check in sage and highlighted UTR reference warnings in rust).
  * [`src/app/bookings/[id]/page.tsx`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/app/bookings/[id]/page.tsx) (Styled confirmed status indicators in sage, awaiting verifications in gold, and optimized progress stepper states with completion checkmarks).

---

## 5. Homepage Category Filters Update

### Goals
Upgrade the visual layout of the category search filters ("All Listings", "Outskirts", "Budget") from cheap yellow emoji tabs into a professional, modern control container.

### Changes
* **Lucide Icon Integration**: Replaced yellow system emojis (`🌟`, `⚡`, `💰`) with custom responsive SVG icons (`Sparkles`, `MapPin`, `Coins`).
* **Glassmorphic Segment Control**: Contained the filters in a unified glass control card (`bg-beige/35 backdrop-blur-xs border-beige/45 shadow-xs`) with interactive active shadows and count pills.
* **Affected Files**:
  * [`src/app/page.tsx`](file:///d:/Perosnal%20Project/campusNest-backup(outer)/campusNest-backup/src/app/page.tsx) (Refactored category selector code structure).
