# Comalo — Native Android (Kotlin + Jetpack Compose)

A native Android project reconstructing all **19 verified Comalo screens** using **Kotlin**, **Jetpack Compose**, **Material 3**, and **`WindowWidthSizeClass`** universal responsiveness.

## What's Inside
- **All 19 screens:** Onboarding, Sign In, Home, Menu (24 items), Item Detail (two-pane on foldables/tablets), Orders (`Now` + `Past`), Offers (combos + promo codes), Your Bag (Pickup/Delivery + checkout), Profile, More, Rewards, Favourites, Notifications, Restaurants, Addresses, Payment, Settings, Brand Settings (live `Agave` / `Chili` / `Cilantro` / `Cobalt` / `Cocoa` theme switcher), and Help (form + FAQ accordion).
- **Universal Android Responsiveness:**
  - `Compact` (`< 600dp`): Bottom `NavigationBar`
  - `Medium` (`600dp–839dp`, foldables & small tablets): Left `NavigationRail`
  - `Expanded` (`840dp+`, tablets & desktop): `PermanentNavigationDrawer`
  - `GridCells.Adaptive(minSize = 158.dp)` for automatic column scaling
  - `enableEdgeToEdge()`, `WindowInsets.safeDrawing`, `imePadding()`, `adjustResize`
  - Dynamic Material 3 Light/Dark/System theme (`isSystemInDarkTheme()`)

## Open & Build APK in Android Studio
1. Unzip `comalo-android.zip`.
2. Open the folder in **Android Studio (Koala / Ladybug or newer)**.
3. Allow Gradle to sync (requires JDK 17 & Android SDK 35).
4. Click **Run** or **Build → Build Bundle(s) / APK(s) → Build APK(s)**.

## Note
This project was scaffolded in a sandbox without the Android SDK installed, so no compiled `.apk` binary is bundled and Gradle compilation was not executed here. Add your generated food photos into `app/src/main/res/drawable/` and bind them with `Image(painterResource(...))` inside `ProductCard` / `HomeScreen` / `ItemDetailScreen`.
