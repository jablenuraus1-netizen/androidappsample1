package com.comalo.app.model

enum class ComaloRoute {
    Onboarding,
    SignIn,
    Home,
    Menu,
    ItemDetail,
    Orders,
    Offers,
    Bag,
    Profile,
    More,
    Rewards,
    Favourites,
    Notifications,
    Stores,
    Addresses,
    Payments,
    Settings,
    BrandSettings,
    Help
}

enum class AppearanceMode { System, Light, Dark }

data class BrandConfig(
    val presetName: String = "Agave",
    val primaryHex: Long = 0xFF0C4A4A,
    val secondaryHex: Long = 0xFFF0932B,
    val tintHex: Long = 0xFFA08468,
    val glowPercent: Int = 20,
    val roundnessDp: Int = 20,
    val headingFont: String = "Outfit"
)

data class MenuItem(
    val id: String,
    val name: String,
    val category: String,
    val price: Double,
    val originalPrice: Double? = null,
    val rating: Double,
    val reviews: String,
    val kcal: Int,
    val badge: String = "",
    val description: String,
    val isPopular: Boolean = false
)

data class ExtraOption(val id: String, val name: String, val price: Double)

data class BagLineItem(
    val uid: String,
    val itemId: String,
    val name: String,
    val unitPrice: Double,
    val qty: Int,
    val heat: String = "Medium",
    val extras: List<String> = emptyList(),
    val leaveOut: List<String> = emptyList(),
    val note: String = ""
)

data class PromoCode(
    val code: String,
    val label: String,
    val minSpend: Double,
    val type: String, // "percent" | "fixed" | "delivery"
    val value: Double,
    val description: String
)

data class RewardItem(val id: String, val itemId: String, val name: String, val pointsCost: Int)

data class StoreLocation(
    val id: String,
    val name: String,
    val address: String,
    val distance: String,
    val hours: String
)

data class SavedAddress(
    val id: String,
    val label: String,
    val street: String,
    val city: String,
    val selected: Boolean = false
)

data class SavedPayment(
    val id: String,
    val label: String,
    val sub: String,
    val isCard: Boolean = true,
    val selected: Boolean = false
)

data class AppNotification(
    val id: String,
    val title: String,
    val body: String,
    val time: String,
    val read: Boolean = false
)

data class OrderRecord(
    val id: String,
    val date: String,
    val store: String,
    val fulfillment: String,
    val total: Double,
    val items: List<BagLineItem>,
    val rating: Int? = null,
    val isActive: Boolean = false
)

data class FaqItem(val question: String, val answer: String)

object ComaloSeed {
    val brandPresets: Map<String, BrandConfig> = mapOf(
        "Agave" to BrandConfig("Agave", 0xFF0C4A4A, 0xFFF0932B, 0xFFA08468, 20, 20, "Outfit"),
        "Chili" to BrandConfig("Chili", 0xFF7A1C1C, 0xFFF4A261, 0xFFA68272, 24, 18, "Outfit"),
        "Cilantro" to BrandConfig("Cilantro", 0xFF1B5E3C, 0xFFE89D2C, 0xFF8E8D6F, 18, 22, "Barlow"),
        "Cobalt" to BrandConfig("Cobalt", 0xFF153C6B, 0xFFF08A24, 0xFF7B8FA1, 22, 16, "Barlow"),
        "Cocoa" to BrandConfig("Cocoa", 0xFF4A2E22, 0xFFE59A38, 0xFF9E8570, 16, 24, "Fraunces")
    )

    val categories = listOf("All", "Tacos", "Burritos", "Specialties", "Nachos", "Drinks", "Desserts", "Combos")

    val menuItems = listOf(
        MenuItem("crunchy-taco", "Crunchy Taco", "Tacos", 2.29, rating = 4.7, reviews = "8.2k", kcal = 190, description = "Crispy corn shell with seasoned beef, lettuce, cheddar & diced tomato.", isPopular = true),
        MenuItem("birria-tacos", "Birria Tacos", "Tacos", 6.99, rating = 4.9, reviews = "14.1k", kcal = 520, badge = "New", description = "Slow-braised beef, melted Oaxaca cheese & warm red consommé for dipping.", isPopular = true),
        MenuItem("al-pastor-taco", "Al Pastor Taco", "Tacos", 3.49, rating = 4.8, reviews = "4.6k", kcal = 240, description = "Charred citrus pork with roasted pineapple, white onion & cilantro."),
        MenuItem("baja-fish-taco", "Baja Fish Taco", "Tacos", 4.29, rating = 4.6, reviews = "3.1k", kcal = 280, description = "Crisp battered white fish, cabbage slaw & tangy lime crema."),
        MenuItem("five-layer-burrito", "Five-Layer Burrito", "Burritos", 5.99, rating = 4.8, reviews = "9.4k", kcal = 610, badge = "Bestseller", description = "Seasoned beef, warm queso, black beans, rice & sour cream pressed crisp.", isPopular = true),
        MenuItem("verde-burrito", "Chicken Verde Burrito", "Burritos", 6.49, rating = 4.7, reviews = "3.8k", kcal = 560, description = "Grilled chicken bathed in roasted tomatillo salsa verde & jack cheese."),
        MenuItem("steak-burrito", "Carne Asada Burrito", "Burritos", 7.49, rating = 4.8, reviews = "5.2k", kcal = 640, description = "Char-grilled steak, cilantro-lime rice, pico de gallo & crema."),
        MenuItem("comal-crunch", "Comal Crunch", "Specialties", 5.49, rating = 4.8, reviews = "12.5k", kcal = 540, badge = "Bestseller", description = "Hex-folded toasted tortilla with crispy tostada core, beef, queso & lettuce.", isPopular = true),
        MenuItem("burrito-bowl", "Comal Power Bowl", "Specialties", 8.29, rating = 4.7, reviews = "2.9k", kcal = 510, description = "Lime rice, black beans, grilled protein, corn salsa & smashed avocado."),
        MenuItem("quesadilla", "Toasted Quesadilla", "Specialties", 5.79, rating = 4.8, reviews = "6.3k", kcal = 490, description = "Griddled flour tortilla stuffed with double melted cheese & smoky chili sauce."),
        MenuItem("elote", "Street Corn Elote", "Specialties", 3.99, rating = 4.6, reviews = "2.4k", kcal = 310, description = "Charred sweet corn tossed in lime mayo, cotija cheese & mild chili dust."),
        MenuItem("nachos-grande", "Nachos Grande", "Nachos", 6.49, rating = 4.8, reviews = "7.1k", kcal = 680, badge = "Bestseller", description = "Stone-ground tortilla chips layered with warm queso, guac & jalapeños.", isPopular = true),
        MenuItem("chips-guac", "Chips & Guacamole", "Nachos", 3.79, rating = 4.7, reviews = "4.1k", kcal = 340, description = "Warm salted corn chips paired with fresh hand-mashed avocado & lime."),
        MenuItem("queso-fries", "Loaded Queso Fries", "Nachos", 4.99, rating = 4.6, reviews = "3.5k", kcal = 520, description = "Spiced crisp potatoes drenched in nacho queso, pico & pickled chili."),
        MenuItem("agave-cooler", "Agave Lime Cooler", "Drinks", 2.79, rating = 4.9, reviews = "6.0k", kcal = 110, badge = "New", description = "Sparkling pressed lime, organic agave nectar & fresh garden mint.", isPopular = true),
        MenuItem("hibiscus-cooler", "Hibiscus Agua Fresca", "Drinks", 2.99, rating = 4.7, reviews = "2.2k", kcal = 95, description = "Chilled jamaica flower infusion with subtle orange peel & lime."),
        MenuItem("horchata", "Iced Cinnamon Horchata", "Drinks", 3.29, rating = 4.8, reviews = "3.7k", kcal = 180, description = "Silky sweet rice milk spiced with toasted cinnamon & vanilla bean."),
        MenuItem("churros", "Cinnamon Churros", "Desserts", 3.49, rating = 4.9, reviews = "5.5k", kcal = 390, description = "Crisp fluted dough rolled in cinnamon sugar with warm dark chocolate dip."),
        MenuItem("tres-leches", "Tres Leches Cup", "Desserts", 4.29, rating = 4.7, reviews = "1.8k", kcal = 360, description = "Velvety sponge soaked in three milks with whipped cream & nutmeg."),
        MenuItem("choco-taco", "Choco Crisp Taco", "Desserts", 3.79, rating = 4.6, reviews = "1.4k", kcal = 330, description = "Sweet waffle shell filled with vanilla crema & dipped in dark cacao."),
        MenuItem("fiesta-combo", "Fiesta Combo", "Combos", 6.74, originalPrice = 7.93, rating = 4.8, reviews = "4.4k", kcal = 790, badge = "Save 15%", description = "Comal Crunch, Crunchy Taco & Agave Lime Cooler together for less."),
        MenuItem("birria-night", "Birria Night", "Combos", 10.39, originalPrice = 12.99, rating = 4.9, reviews = "3.2k", kcal = 940, badge = "Save 20%", description = "Two orders of Birria Tacos with consommé, chips & hibiscus cooler."),
        MenuItem("share-box", "Share Box for Two", "Combos", 15.99, originalPrice = 21.32, rating = 4.9, reviews = "5.8k", kcal = 1620, badge = "Save 25%", description = "2 Five-Layer Burritos, Nachos Grande, 2 Tacos & Cinnamon Churros."),
        MenuItem("garden-combo", "Garden Combo", "Combos", 8.49, originalPrice = 9.99, rating = 4.7, reviews = "1.9k", kcal = 680, badge = "Save 15%", description = "Power Bowl with beans, chips & guacamole plus Agave Lime Cooler.")
    )

    val extras = listOf(
        ExtraOption("guac", "Guacamole", 1.20),
        ExtraOption("queso", "Warm queso", 0.80),
        ExtraOption("crema", "Lime crema", 0.60),
        ExtraOption("jalapenos", "Pickled jalapeños", 0.50)
    )

    val leaveOutOptions = listOf("Onion", "Cilantro", "Cheese", "Tomato")

    val promoCodes = listOf(
        PromoCode("TACO20", "20% off your bag", 10.0, "percent", 20.0, "Orders of $10 or more"),
        PromoCode("FIVEOFF", "$5 off your order", 25.0, "fixed", 5.0, "Orders of $25 or more"),
        PromoCode("FREERIDE", "Free delivery", 8.0, "delivery", 0.0, "Orders of $8 or more")
    )

    val rewards = listOf(
        RewardItem("r1", "agave-cooler", "Agave Lime Cooler", 250),
        RewardItem("r2", "churros", "Cinnamon Churros", 400),
        RewardItem("r3", "five-layer-burrito", "Five-Layer Burrito", 600),
        RewardItem("r4", "birria-tacos", "Birria Tacos", 900)
    )

    val stores = listOf(
        StoreLocation("harbor", "Harbor Street", "142 Harbor St, Downtown", "800 m", "Open until 11:00 PM"),
        StoreLocation("mission", "Mission Yard", "810 Mission Ave", "2.1 km", "Open until 10:30 PM"),
        StoreLocation("union", "Union Station", "22 Union Plaza, Hall B", "3.4 km", "Open until 10:00 PM"),
        StoreLocation("lakeside", "Lakeside", "405 Lakeview Blvd", "5.6 km", "Open until 9:30 PM")
    )

    val faqs = listOf(
        FaqItem("How long does pickup take?", "Most orders are pressed fresh and ready in 8–12 minutes."),
        FaqItem("Can I customize spice levels and ingredients?", "Tap any dish to select Mild, Medium, or Hot, add extras, and leave out toppings."),
        FaqItem("How do Comalo points work?", "Earn 10 points per $1 spent. Swap points in Rewards for free items."),
        FaqItem("Do promo codes stack?", "One promo code applies per order. Combos already include up to 25% off."),
        FaqItem("What if something is missing from my bag?", "Write to us above with your order ID and we will credit the item right away.")
    )
}
