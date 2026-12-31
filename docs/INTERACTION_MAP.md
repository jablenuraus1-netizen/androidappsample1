# Comalo — Interaction Map

Verified state transitions and interactive behaviors implemented across every screen.

| Control / Trigger | Origin Screen | Action / State Mutation | Feedback / Destination |
|---|---|---|---|
| `Skip` | Onboarding | Marks onboarding complete | Navigates to `/sign-in` |
| `Next` / `Get started` | Onboarding | Advances slide (`0 → 1 → 2`) or completes | Smooth slide / navigates to `/sign-in` |
| `× Clear` | Sign In | Clears pre-filled demo credentials | Hides demo banner |
| Eye icon | Sign In | Toggles password masking | Shows/hides password text |
| `Sign in` | Sign In | Shows white loading spinner (650ms) | Navigates to `/home` |
| Hamburger button | Home | Opens full-screen More menu | Navigates to `/more` |
| Bell badge | Home | Opens notification center | Navigates to `/notifications` |
| Bag badge | Home / Detail | Opens bag view | Navigates to `/bag` |
| Search input | Home / Menu | Filters catalog live by name/description | Shows matching items inline |
| Filters button | Home / Menu | Opens FilterSheetModal | Applies sort, tag, price filters |
| Category chips | Home / Menu | Sets active category filter | Updates Menu grid & highlights chip |
| Heart icon | Cards / Detail / Favourites | Toggles item ID in `favourites[]` | Solid `#f0932b` heart + toast |
| `+` button | Cards / Favourites | Adds 1 customized item to `bag[]` | Increments bag badge + toast |
| Product card tap | Home / Menu / Offers | Opens Item Detail view for item | Navigates to `/item/:id` |
| Heat / Extras / Leave out | Item Detail | Updates customization & recalculates unit price | Updates sticky `Add · $X.XX` |
| `Add · $X.XX` | Item Detail | Appends customized line item to `bag[]` | Toast + stays or opens bag |
| `Use` promo button | Offers | Sets `appliedPromo` code & checks min spend | Toast + navigates/updates bag |
| `Apply` promo input | Bag | Validates code & min subtotal | Applies discount or inline error |
| `Pickup` \| `Delivery` | Bag | Toggles fulfillment mode (adds `$2.99` delivery unless `FREERIDE`) | Recomputes tax & total |
| `Checkout · $X.XX` | Bag | Creates live order in `ordersNow[]`, awards `10 pts / $1`, clears bag | Navigates to `/orders?view=now` |
| `Rate it` | Orders (Past) | Opens star rating modal (1–5) | Updates order rating immediately |
| `Order again` | Orders (Past) | Clones past order items into `bag[]` | Toast + navigates to `/bag` |
| `Redeem` | Rewards | Deducts points (when sufficient), adds reward item to bag | Updates balance & progress bar |
| `Read all` | Notifications | Marks all notifications as read | Clears unread dots & bell badge |
| Preset / Color / Slider / Font | Brand settings | Updates CSS custom properties live across entire app | Persists to `localStorage` |
| Appearance toggle | More / Settings | Sets `System` \| `Light` \| `Dark` | Updates `data-theme` live |
| `Send` | Help | Validates message non-empty | Shows success toast & clears field |
| FAQ row | Help | Toggles expanded accordion index | Animates chevron & answer panel |
| `Reset demo data` | Profile | Opens confirmation modal | Restores seed state & clears overrides |
| Font scale tester (Toolbar) | Preview utility | Optional test toggle (`100%` / `120%` / `135%`) | Verifies Android accessibility scaling |
