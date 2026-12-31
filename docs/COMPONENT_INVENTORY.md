# Comalo — Component Inventory

Reusable design system components and primitives reconstructed for universal Android responsiveness.

## Layout & Navigation Components
- **AdaptiveAppShell** — Automatically switches chrome by viewport width:
  - `< 600px`: Floating pill Bottom Navigation Bar (5 slots with center raised `#0c4a4a` Orders bag button).
  - `600px – 1023px`: Compact vertical Navigation Rail (`80px` wide) with Comalo emblem, icon/label links, and live badges.
  - `>= 1024px`: Expanded Navigation Drawer / Sidebar (`248px` wide) with wordmark, user summary, full navigation, store indicator, and Appearance toggle.
- **TopHeader** — Home header (menu, greeting, wordmark, notifications/bag icon buttons with numeric badges) and Sub-screen header (circular back button, centered title, optional right action).
- **SafeAreaContainer** — Applies `env(safe-area-inset-*)` and responsive max-width containment (`max-w-[1200px]`).

## Cards & Data Display
- **HeroCarouselCard** — Dark teal banner card with food photography, eyebrow/headline, amber `Order now` CTA, and dot pagination.
- **CategoryPill** — Circular image/icon category chip (`All, Tacos, Burritos, Specialties, Nachos, Drinks, Desserts, Combos`).
- **ProductCard** — White rounded card with hairline tint border, optional badge (`Bestseller`, `New`, `Save 15%`), favorite heart toggle, 1:1 studio food photo, title, description, star rating, tabular price, and circular amber `+` quick-add button.
- **ComboDealCard** — Offer bundle card with savings pill, trio photography, description, strikethrough original price, combo price, and Add button.
- **PromoCodeRow** — Peach icon badge, promo code, minimum order note, and `Use` CTA.
- **OrderCard** — Overlapping circular thumbnails, date/status badge, item count, total, star rating badge, `Rate it`, `Details`, and `Order again`.
- **RewardRowCard** — Item photo, title, points cost, and active/disabled `Redeem` button.
- **NotificationRow** — Unread orange dot, icon badge, title, message, timestamp.
- **GroupedSettingsCard** — Rounded container for Profile/More/Settings rows with chevrons, value pills, and switches.

## Interactive Controls & Overlays
- **SegmentedToggle** — Pill switcher (`Now | Past`, `Pickup | Delivery`, `System | Light | Dark`).
- **QuantityStepper** — `– qty +` pill stepper synced with bag/detail state.
- **ToggleSwitch** — Accessible animated switch for Settings preferences.
- **BrandSlider** — Range slider for Glow (`0–60%`) and Roundness (`0–28pt`).
- **AccordionItem** — Expand/collapse FAQ item with chevron rotation.
- **FilterSheetModal** — Bottom sheet on mobile / centered modal on tablet+ for sorting, max price, and dietary/tag filters.
- **FormModal** — In-page accessible modal for Profile edit, Add/Edit Address, Add Card, Forgot Password, Create Account, Rate Order, Order Details, and Reset Demo confirmation.
- **ToastNotification** — Non-blocking floating confirmation toast.
