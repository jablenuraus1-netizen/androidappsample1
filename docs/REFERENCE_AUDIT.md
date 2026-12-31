# Comalo — Reference Forensic Audit

- **Reference URL:** `https://demo.codeandchill.store/comalo/`
- **Document Title:** `Comalo`
- **Brand Name:** `COMALO`
- **Tagline:** `"Hot off the comal."`
- **Version (observed on Settings screen):** `Comalo 1.0.0 · Hot off the comal`
- **Demo Account:** Maya Torres (`maya@comalo.app`, initials `MT`, 640 points, store `Harbor Street`)
- **Audit Method:** Live browser-based DOM and interactive flow inspection via autonomous web browser session.

## 1. Architecture & Rendering Observations
- Entry at `/comalo/` redirects unauthenticated sessions to `/comalo/onboarding`.
- Served as an Expo / React Native Web single-page application with hashed `.webp` assets under `/comalo/assets/assets/images/food/`.
- Includes a built-in **Brand settings** screen (`/comalo/brand`) that exposes official design tokens directly in the UI.
- Standard stylesheet `:root` custom properties were not exposed directly in the unstyled semantic DOM tree, so design tokens were extracted from the verified Brand settings UI and visual inspection.

## 2. Verified Design System (`Agave` Default Preset)
- **Primary:** `#0c4a4a` (wordmark, badges, active tabs/pills, primary CTAs, dark hero headers, center raised bag/orders button)
- **Secondary:** `#f0932b` (`Order now` hero CTA, circular `+` add buttons, rating stars, unread notification dots, favorited hearts, onboarding eyebrows/progress)
- **Tint:** `#a08468` (warm cream/parchment background warmth, card surfaces, hairline borders)
- **Glow:** `20%` (colored ambient drop-shadow glow on primary buttons)
- **Roundness:** `20pt` (global corner radius scale across cards, buttons, and media containers)
- **Heading Font:** `Outfit` (alternate options: `Barlow`, `Fraunces`)
- **Alternate Presets:** `Agave` (default), `Chili`, `Cilantro`, `Cobalt`, `Cocoa`

## 3. Navigation & Chrome
- **Primary Bottom Navigation (5 slots, floating rounded pill, shown on primary tabs only):**
  1. Home (`/comalo/`) — House icon
  2. Menu (`/comalo/menu`) — 4-square grid icon
  3. Orders (`/comalo/orders`) — Center raised circular `#0c4a4a` button with white bag icon and halo ring
  4. Offers (`/comalo/offers`) — Price tag icon
  5. Profile (`/comalo/profile`) — Person icon
- **Home Top Header:** Circular hamburger (`→ /comalo/more`), greeting (`Hey, Maya!`), `COMALO` wordmark, `"Hot off the comal."` tagline, right circular Bell icon (badge `3`) and Bag icon (badge `2`).
- **Sub-screen Top Header:** Centered bold title, top-left circular white back `<` button, optional top-right action controls. Bottom navigation hidden on sub-screens.

## 4. Known Inspection Limitations & Missing Evidence
- Browser DevTools console log output could not be directly exported by the inspection session.
- Deep-linking directly to `https://demo.codeandchill.store/comalo/help` returned `PERMISSION_DENIED`; navigating in-app via **Profile → Help** loaded `/comalo/help` normally.
- Destructive or state-mutating submissions (placing a live checkout order, deleting saved addresses/cards, submitting a Help message, triggering `Reset demo data` or `Sign out`) were not executed on the live demo server to avoid mutating remote demo state.
- Original Expo `.webp` binary files are not downloaded into the sandbox; cohesive generated high-resolution food photography matching each slot's subject, lighting, and aspect ratio is used instead.

## 5. Android Packaging Note
Google AI Studio Build mode and this HTML/React/Vite output generate **web applications** (PWA-capable). They do **not** natively output a compiled Android `.apk` or `.aab` binary. To package as an Android APK:
1. Run `npm run build` in the included Vite/React/TypeScript project (`dist/`).
2. Wrap with **Capacitor** (`@capacitor/core`, `@capacitor/cli`, `@capacitor/android`) or **TWA (Trusted Web Activity / Bubblewrap)**.
3. Configure `android/app/src/main/res` safe-area/edge-to-edge flags, adaptive launcher icons, splash screen, and signing keystore in Android Studio.
