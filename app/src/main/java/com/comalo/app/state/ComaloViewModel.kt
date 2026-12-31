package com.comalo.app.state

import androidx.lifecycle.ViewModel
import com.comalo.app.model.*
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlin.math.max
import kotlin.math.roundToInt

data class BagTotals(
    val subtotal: Double,
    val discount: Double,
    val deliveryFee: Double,
    val tax: Double,
    val total: Double,
    val earnedPoints: Int
)

data class ComaloUiState(
    val route: ComaloRoute = ComaloRoute.Onboarding,
    val prevRoute: ComaloRoute = ComaloRoute.Home,
    val onboardingSlide: Int = 0,
    val userName: String = "Maya Torres",
    val userEmail: String = "maya@comalo.app",
    val selectedCategory: String = "All",
    val searchQuery: String = "",
    val activeItemId: String = "comal-crunch",
    val bag: List<BagLineItem> = listOf(
        BagLineItem("b1", "crunchy-taco", "Crunchy Taco", 2.29, 1),
        BagLineItem("b2", "agave-cooler", "Agave Lime Cooler", 2.79, 1, heat = "Mild")
    ),
    val fulfillment: String = "Pickup",
    val appliedPromo: String = "",
    val points: Int = 640,
    val favourites: Set<String> = setOf("comal-crunch", "birria-tacos"),
    val ordersTab: String = "Past",
    val ordersNow: List<OrderRecord> = emptyList(),
    val ordersPast: List<OrderRecord> = listOf(
        OrderRecord("CM-2041", "Dec 28, 2026", "Harbor Street", "Pickup", 12.78, listOf(
            BagLineItem("p1", "comal-crunch", "Comal Crunch", 5.49, 1),
            BagLineItem("p2", "birria-tacos", "Birria Tacos", 6.99, 1)
        )),
        OrderRecord("CM-2029", "Dec 22, 2026", "Harbor Street", "Delivery", 15.99, listOf(
            BagLineItem("p3", "share-box", "Share Box for Two", 15.99, 1)
        ), rating = 5),
        OrderRecord("CM-1998", "Dec 10, 2026", "Mission Yard", "Pickup", 9.48, listOf(
            BagLineItem("p4", "five-layer-burrito", "Five-Layer Burrito", 5.99, 1),
            BagLineItem("p5", "churros", "Cinnamon Churros", 3.49, 1)
        ), rating = 4)
    ),
    val notifications: List<AppNotification> = listOf(
        AppNotification("n1", "Birria is here", "Slow-braised beef folded with melted cheese & consommé.", "12m ago", false),
        AppNotification("n2", "20% off your bag", "Use code TACO20 on orders of $10 or more today.", "2h ago", false),
        AppNotification("n3", "How was your Comal Crunch?", "Tap to rate your Dec 28 order from Harbor Street.", "Yesterday", false),
        AppNotification("n4", "You earned 180 points", "Keep going — 260 more unlocks free Birria Tacos.", "Dec 22", true)
    ),
    val selectedStoreId: String = "harbor",
    val addresses: List<SavedAddress> = listOf(
        SavedAddress("a1", "Home", "248 Valencia St, Apt 4B", "San Francisco, CA 94103", true),
        SavedAddress("a2", "Work", "550 Market St, Floor 9", "San Francisco, CA 94104", false)
    ),
    val payments: List<SavedPayment> = listOf(
        SavedPayment("p1", "Visa ···· 4242", "Expires 08/29", true, true),
        SavedPayment("p2", "Pay in person", "Cash or tap at counter", false, false)
    ),
    val appearance: AppearanceMode = AppearanceMode.System,
    val orderUpdates: Boolean = true,
    val offersNews: Boolean = true,
    val emailReceipts: Boolean = false,
    val biometrics: Boolean = true,
    val brand: BrandConfig = BrandConfig(),
    val expandedFaq: Int = 0,
    val snackbarMessage: String? = null
) {
    val bagCount: Int get() = bag.sumOf { it.qty }
    val unreadCount: Int get() = notifications.count { !it.read }
    val userInitials: String
        get() = userName.split(" ").filter { it.isNotBlank() }.take(2).joinToString("") { it.first().uppercase() }.ifEmpty { "MT" }

    val selectedStore: StoreLocation
        get() = ComaloSeed.stores.find { it.id == selectedStoreId } ?: ComaloSeed.stores.first()

    val totals: BagTotals
        get() {
            val subtotal = bag.sumOf { it.unitPrice * it.qty }
            val promo = ComaloSeed.promoCodes.find { it.code == appliedPromo }
            var discount = 0.0
            var delivery = if (fulfillment == "Delivery" && bag.isNotEmpty()) 2.99 else 0.0
            if (promo != null && subtotal >= promo.minSpend) {
                when (promo.type) {
                    "percent" -> discount = subtotal * (promo.value / 100.0)
                    "fixed" -> discount = minOf(subtotal, promo.value)
                    "delivery" -> delivery = 0.0
                }
            }
            val taxable = max(0.0, subtotal - discount)
            val tax = taxable * 0.08
            return BagTotals(subtotal, discount, delivery, tax, taxable + tax + delivery, (taxable * 10.0).roundToInt())
        }
}

class ComaloViewModel : ViewModel() {
    private val _uiState = MutableStateFlow(ComaloUiState())
    val uiState: StateFlow<ComaloUiState> = _uiState.asStateFlow()

    fun navigate(route: ComaloRoute, itemId: String? = null, category: String? = null, ordersTab: String? = null) {
        _uiState.update {
            it.copy(
                prevRoute = if (route != it.route) it.route else it.prevRoute,
                route = route,
                activeItemId = itemId ?: it.activeItemId,
                selectedCategory = category ?: it.selectedCategory,
                ordersTab = ordersTab ?: it.ordersTab
            )
        }
    }

    fun goBack() {
        val current = _uiState.value.route
        when (current) {
            ComaloRoute.BrandSettings -> navigate(ComaloRoute.Settings)
            ComaloRoute.Rewards, ComaloRoute.Favourites, ComaloRoute.Notifications,
            ComaloRoute.Stores, ComaloRoute.Addresses, ComaloRoute.Payments,
            ComaloRoute.Settings, ComaloRoute.Help -> navigate(
                if (_uiState.value.prevRoute == ComaloRoute.More) ComaloRoute.More else ComaloRoute.Profile
            )
            else -> navigate(ComaloRoute.Home)
        }
    }

    fun setOnboardingSlide(slide: Int) = _uiState.update { it.copy(onboardingSlide = slide.coerceIn(0, 2)) }
    fun setSearchQuery(q: String) = _uiState.update { it.copy(searchQuery = q) }
    fun setCategory(cat: String) = _uiState.update { it.copy(selectedCategory = cat) }
    fun setOrdersTab(tab: String) = _uiState.update { it.copy(ordersTab = tab) }
    fun setFulfillment(mode: String) = _uiState.update { it.copy(fulfillment = mode) }
    fun clearSnackbar() = _uiState.update { it.copy(snackbarMessage = null) }

    fun toggleFavourite(itemId: String) {
        _uiState.update { s ->
            val next = s.favourites.toMutableSet()
            val added = if (next.contains(itemId)) { next.remove(itemId); false } else { next.add(itemId); true }
            val name = ComaloSeed.menuItems.find { it.id == itemId }?.name ?: "Item"
            s.copy(favourites = next, snackbarMessage = if (added) "Saved $name" else "Removed $name")
        }
    }

    fun addToBag(item: MenuItem, qty: Int = 1, heat: String = "Medium", extras: List<String> = emptyList(), leaveOut: List<String> = emptyList(), note: String = "") {
        val extrasCost = extras.sumOf { id -> ComaloSeed.extras.find { it.id == id }?.price ?: 0.0 }
        val line = BagLineItem(
            uid = "b_${System.nanoTime()}",
            itemId = item.id,
            name = item.name,
            unitPrice = item.price + extrasCost,
            qty = qty,
            heat = heat,
            extras = extras,
            leaveOut = leaveOut,
            note = note
        )
        _uiState.update { it.copy(bag = it.bag + line, snackbarMessage = "Added ${qty}× ${item.name} to bag") }
    }

    fun updateBagQty(uid: String, delta: Int) {
        _uiState.update { s ->
            val updated = s.bag.mapNotNull { line ->
                if (line.uid == uid) {
                    val nextQty = line.qty + delta
                    if (nextQty <= 0) null else line.copy(qty = nextQty)
                } else line
            }
            s.copy(bag = updated)
        }
    }

    fun removeBagItem(uid: String) = _uiState.update { s -> s.copy(bag = s.bag.filterNot { it.uid == uid }) }

    fun applyPromo(code: String) {
        val normalized = code.trim().uppercase()
        val promo = ComaloSeed.promoCodes.find { it.code == normalized }
        val sub = _uiState.value.bag.sumOf { it.unitPrice * it.qty }
        when {
            promo == null -> _uiState.update { it.copy(snackbarMessage = "Try TACO20, FIVEOFF, or FREERIDE") }
            sub < promo.minSpend -> _uiState.update { it.copy(snackbarMessage = "$normalized needs $${"%.2f".format(promo.minSpend)} minimum") }
            else -> _uiState.update { it.copy(appliedPromo = normalized, snackbarMessage = "$normalized applied!") }
        }
    }

    fun clearPromo() = _uiState.update { it.copy(appliedPromo = "") }

    fun checkout() {
        val s = _uiState.value
        if (s.bag.isEmpty()) return
        val t = s.totals
        val newOrder = OrderRecord(
            id = "CM-${2100 + s.ordersNow.size + 1}",
            date = "Just now",
            store = s.selectedStore.name,
            fulfillment = s.fulfillment,
            total = t.total,
            items = s.bag,
            isActive = true
        )
        _uiState.update {
            it.copy(
                ordersNow = listOf(newOrder) + it.ordersNow,
                points = it.points + t.earnedPoints,
                bag = emptyList(),
                appliedPromo = "",
                ordersTab = "Now",
                route = ComaloRoute.Orders,
                snackbarMessage = "Order placed! +${t.earnedPoints} pts"
            )
        }
    }

    fun rateOrder(orderId: String, stars: Int) {
        _uiState.update { s ->
            s.copy(
                ordersPast = s.ordersPast.map { if (it.id == orderId) it.copy(rating = stars) else it },
                snackbarMessage = "Rated $stars★"
            )
        }
    }

    fun reorder(order: OrderRecord) {
        _uiState.update { s ->
            s.copy(bag = s.bag + order.items.map { it.copy(uid = "re_${System.nanoTime()}") }, route = ComaloRoute.Bag, snackbarMessage = "Items added to bag")
        }
    }

    fun redeemReward(reward: RewardItem) {
        _uiState.update { s ->
            if (s.points < reward.pointsCost) s else s.copy(
                points = s.points - reward.pointsCost,
                bag = s.bag + BagLineItem("rew_${System.nanoTime()}", reward.itemId, "${reward.name} (Reward)", 0.0, 1),
                snackbarMessage = "${reward.name} added free to bag!"
            )
        }
    }

    fun readAllNotifications() = _uiState.update { s ->
        s.copy(notifications = s.notifications.map { it.copy(read = true) }, snackbarMessage = "All marked read")
    }

    fun selectStore(storeId: String) = _uiState.update { it.copy(selectedStoreId = storeId, snackbarMessage = "Store updated") }

    fun selectAddress(id: String) = _uiState.update { s ->
        s.copy(addresses = s.addresses.map { it.copy(selected = it.id == id) })
    }

    fun addAddress(label: String, street: String, city: String) = _uiState.update { s ->
        s.copy(addresses = s.addresses.map { it.copy(selected = false) } + SavedAddress("a_${System.nanoTime()}", label, street, city, true))
    }

    fun deleteAddress(id: String) = _uiState.update { s -> s.copy(addresses = s.addresses.filterNot { it.id == id }) }

    fun selectPayment(id: String) = _uiState.update { s ->
        s.copy(payments = s.payments.map { it.copy(selected = it.id == id) })
    }

    fun addCard(last4: String, exp: String) = _uiState.update { s ->
        s.copy(payments = listOf(SavedPayment("p_${System.nanoTime()}", "Mastercard ···· $last4", "Expires $exp", true, true)) + s.payments.map { it.copy(selected = false) })
    }

    fun deletePayment(id: String) = _uiState.update { s -> s.copy(payments = s.payments.filterNot { it.id == id }) }

    fun setAppearance(mode: AppearanceMode) = _uiState.update { it.copy(appearance = mode) }
    fun toggleOrderUpdates() = _uiState.update { it.copy(orderUpdates = !it.orderUpdates) }
    fun toggleOffersNews() = _uiState.update { it.copy(offersNews = !it.offersNews) }
    fun toggleEmailReceipts() = _uiState.update { it.copy(emailReceipts = !it.emailReceipts) }
    fun toggleBiometrics() = _uiState.update { it.copy(biometrics = !it.biometrics) }
    fun setFaqExpanded(index: Int) = _uiState.update { it.copy(expandedFaq = if (it.expandedFaq == index) -1 else index) }

    fun updateBrand(brand: BrandConfig) = _uiState.update { it.copy(brand = brand) }
    fun resetBrand() = _uiState.update { it.copy(brand = BrandConfig(), snackbarMessage = "Reset to Agave") }
    fun resetDemoData() = _uiState.update { ComaloUiState(route = ComaloRoute.Home, snackbarMessage = "Demo data restored") }
    fun showMessage(msg: String) = _uiState.update { it.copy(snackbarMessage = msg) }
}
