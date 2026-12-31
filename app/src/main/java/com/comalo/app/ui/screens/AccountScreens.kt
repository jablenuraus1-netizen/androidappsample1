package com.comalo.app.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import com.comalo.app.model.*
import com.comalo.app.state.ComaloUiState
import com.comalo.app.state.ComaloViewModel
import com.comalo.app.ui.components.SegmentedToggle
import com.comalo.app.ui.components.SubScreenHeader

@Composable
fun ProfileScreen(state: ComaloUiState, vm: ComaloViewModel) {
    LazyColumn(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        item { Text("Profile", style = MaterialTheme.typography.headlineMedium) }
        item {
            Surface(shape = MaterialTheme.shapes.large, color = MaterialTheme.colorScheme.surface, border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)) {
                Row(modifier = Modifier.fillMaxWidth().padding(16.dp), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    Surface(shape = CircleShape, color = MaterialTheme.colorScheme.primary, modifier = Modifier.size(50.dp)) {
                        Box(contentAlignment = Alignment.Center) { Text(state.userInitials, color = Color.White, fontWeight = FontWeight.Black) }
                    }
                    Column(Modifier.weight(1f)) {
                        Text(state.userName, fontWeight = FontWeight.Bold)
                        Text(state.userEmail, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    }
                }
            }
        }
        val links = listOf(
            Triple("Rewards", "${state.points} pts", ComaloRoute.Rewards),
            Triple("Favourites", "${state.favourites.size}", ComaloRoute.Favourites),
            Triple("Notifications", if (state.unreadCount > 0) "${state.unreadCount} new" else "", ComaloRoute.Notifications),
            Triple("Restaurants", state.selectedStore.name, ComaloRoute.Stores),
            Triple("Addresses", "", ComaloRoute.Addresses),
            Triple("Payment", "", ComaloRoute.Payments),
            Triple("Settings", "", ComaloRoute.Settings),
            Triple("Brand settings", state.brand.presetName, ComaloRoute.BrandSettings),
            Triple("Help", "", ComaloRoute.Help)
        )
        items(links) { (label, badge, route) ->
            ListItem(
                headlineContent = { Text(label, fontWeight = FontWeight.SemiBold) },
                trailingContent = {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        if (badge.isNotEmpty()) Text(badge, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.primary)
                        Icon(Icons.Default.ChevronRight, contentDescription = null)
                    }
                },
                modifier = Modifier.clickable { vm.navigate(route) }
            )
        }
        item {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                OutlinedButton(onClick = { vm.resetDemoData() }, modifier = Modifier.weight(1f)) { Text("Reset demo") }
                Button(
                    onClick = { vm.navigate(ComaloRoute.SignIn) },
                    colors = ButtonDefaults.buttonColors(containerColor = MaterialTheme.colorScheme.error),
                    modifier = Modifier.weight(1f)
                ) { Text("Sign out") }
            }
        }
    }
}

@Composable
fun MoreScreen(state: ComaloUiState, vm: ComaloViewModel) {
    Column(modifier = Modifier.fillMaxSize()) {
        SubScreenHeader("COMALO", onBack = { vm.goBack() })
        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            Text("Appearance", style = MaterialTheme.typography.labelLarge)
            SegmentedToggle(AppearanceMode.entries.map { it.name }, state.appearance.name) { mode ->
                vm.setAppearance(AppearanceMode.valueOf(mode))
            }
            ProfileScreen(state, vm)
        }
    }
}

@Composable
fun RewardsScreen(state: ComaloUiState, vm: ComaloViewModel) {
    Column(modifier = Modifier.fillMaxSize()) {
        SubScreenHeader("Rewards", onBack = { vm.goBack() })
        LazyColumn(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            item {
                Surface(shape = MaterialTheme.shapes.extraLarge, color = Color(state.brand.primaryHex), modifier = Modifier.fillMaxWidth()) {
                    Column(modifier = Modifier.padding(20.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                        Text("${state.points} pts", style = MaterialTheme.typography.displaySmall, color = Color.White)
                        LinearProgressIndicator(progress = { (state.points / 900f).coerceIn(0f, 1f) }, modifier = Modifier.fillMaxWidth(), color = Color(state.brand.secondaryHex))
                        val rem = (900 - state.points).coerceAtLeast(0)
                        Text(if (rem > 0) "$rem more for a free Birria Tacos" else "Free Birria Tacos unlocked!", color = Color.White)
                    }
                }
            }
            items(ComaloSeed.rewards) { r ->
                ListItem(
                    headlineContent = { Text(r.name, fontWeight = FontWeight.Bold) },
                    supportingContent = { Text("${r.pointsCost} pts") },
                    trailingContent = {
                        Button(onClick = { vm.redeemReward(r) }, enabled = state.points >= r.pointsCost) { Text("Redeem") }
                    }
                )
            }
        }
    }
}

@Composable
fun FavouritesScreen(state: ComaloUiState, vm: ComaloViewModel) {
    val favItems = ComaloSeed.menuItems.filter { state.favourites.contains(it.id) }
    Column(modifier = Modifier.fillMaxSize()) {
        SubScreenHeader("Favourites", onBack = { vm.goBack() })
        LazyColumn(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            items(favItems, key = { it.id }) { item ->
                ListItem(
                    headlineContent = { Text(item.name, fontWeight = FontWeight.Bold) },
                    supportingContent = { Text("$${"%.2f".format(item.price)}") },
                    trailingContent = {
                        Row {
                            IconButton(onClick = { vm.toggleFavourite(item.id) }) { Icon(Icons.Default.Favorite, contentDescription = "Unfavourite", tint = MaterialTheme.colorScheme.secondary) }
                            IconButton(onClick = { vm.addToBag(item) }) { Icon(Icons.Default.AddCircle, contentDescription = "Add", tint = MaterialTheme.colorScheme.primary) }
                        }
                    },
                    modifier = Modifier.clickable { vm.navigate(ComaloRoute.ItemDetail, itemId = item.id) }
                )
            }
        }
    }
}

@Composable
fun NotificationsScreen(state: ComaloUiState, vm: ComaloViewModel) {
    Column(modifier = Modifier.fillMaxSize()) {
        SubScreenHeader("Notifications", onBack = { vm.goBack() }) {
            TextButton(onClick = { vm.readAllNotifications() }) { Text("Read all") }
        }
        LazyColumn(modifier = Modifier.padding(16.dp)) {
            items(state.notifications, key = { it.id }) { n ->
                ListItem(
                    headlineContent = { Text(n.title, fontWeight = if (n.read) FontWeight.Normal else FontWeight.Bold) },
                    supportingContent = { Text("${n.body} · ${n.time}") },
                    trailingContent = {
                        if (!n.read) Surface(shape = CircleShape, color = MaterialTheme.colorScheme.secondary, modifier = Modifier.size(10.dp)) {}
                    }
                )
            }
        }
    }
}

@Composable
fun StoresScreen(state: ComaloUiState, vm: ComaloViewModel) {
    Column(modifier = Modifier.fillMaxSize()) {
        SubScreenHeader("Restaurants", onBack = { vm.goBack() })
        LazyColumn(modifier = Modifier.padding(16.dp)) {
            items(ComaloSeed.stores, key = { it.id }) { store ->
                ListItem(
                    leadingContent = { RadioButton(selected = state.selectedStoreId == store.id, onClick = { vm.selectStore(store.id) }) },
                    headlineContent = { Text(store.name, fontWeight = FontWeight.Bold) },
                    supportingContent = { Text("${store.address} · ${store.hours}") },
                    trailingContent = { Text(store.distance, color = MaterialTheme.colorScheme.primary) },
                    modifier = Modifier.clickable { vm.selectStore(store.id) }
                )
            }
        }
    }
}

@Composable
fun AddressesScreen(state: ComaloUiState, vm: ComaloViewModel) {
    Column(modifier = Modifier.fillMaxSize()) {
        SubScreenHeader("Addresses", onBack = { vm.goBack() })
        LazyColumn(modifier = Modifier.weight(1f).padding(16.dp)) {
            items(state.addresses, key = { it.id }) { addr ->
                ListItem(
                    leadingContent = { RadioButton(selected = addr.selected, onClick = { vm.selectAddress(addr.id) }) },
                    headlineContent = { Text(addr.label, fontWeight = FontWeight.Bold) },
                    supportingContent = { Text("${addr.street}, ${addr.city}") },
                    trailingContent = {
                        IconButton(onClick = { vm.deleteAddress(addr.id) }) { Icon(Icons.Default.Delete, contentDescription = "Delete", tint = MaterialTheme.colorScheme.error) }
                    }
                )
            }
        }
        Button(
            onClick = { vm.addAddress("Saved", "123 Guerrero St", "San Francisco, CA 94110") },
            modifier = Modifier.fillMaxWidth().padding(16.dp)
        ) { Text("Add an address") }
    }
}

@Composable
fun PaymentsScreen(state: ComaloUiState, vm: ComaloViewModel) {
    Column(modifier = Modifier.fillMaxSize()) {
        SubScreenHeader("Payment", onBack = { vm.goBack() })
        LazyColumn(modifier = Modifier.weight(1f).padding(16.dp)) {
            items(state.payments, key = { it.id }) { p ->
                ListItem(
                    leadingContent = { RadioButton(selected = p.selected, onClick = { vm.selectPayment(p.id) }) },
                    headlineContent = { Text(p.label, fontWeight = FontWeight.Bold) },
                    supportingContent = { Text(p.sub) },
                    trailingContent = {
                        if (p.isCard) IconButton(onClick = { vm.deletePayment(p.id) }) { Icon(Icons.Default.Delete, contentDescription = "Delete", tint = MaterialTheme.colorScheme.error) }
                    }
                )
            }
        }
        Button(
            onClick = { vm.addCard("8812", "11/28") },
            modifier = Modifier.fillMaxWidth().padding(16.dp)
        ) { Text("Add a card") }
    }
}

@Composable
fun SettingsScreen(state: ComaloUiState, vm: ComaloViewModel) {
    Column(modifier = Modifier.fillMaxSize()) {
        SubScreenHeader("Settings", onBack = { vm.goBack() })
        LazyColumn(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            item {
                Text("Appearance", style = MaterialTheme.typography.labelLarge)
                Spacer(Modifier.height(6.dp))
                SegmentedToggle(AppearanceMode.entries.map { it.name }, state.appearance.name) {
                    vm.setAppearance(AppearanceMode.valueOf(it))
                }
            }
            item {
                ListItem(
                    headlineContent = { Text("Brand settings", fontWeight = FontWeight.Bold) },
                    supportingContent = { Text("${state.brand.presetName} · ${state.brand.headingFont}") },
                    trailingContent = { Icon(Icons.Default.ChevronRight, contentDescription = null) },
                    modifier = Modifier.clickable { vm.navigate(ComaloRoute.BrandSettings) }
                )
            }
            item {
                ListItem(headlineContent = { Text("Order updates") }, trailingContent = { Switch(checked = state.orderUpdates, onCheckedChange = { vm.toggleOrderUpdates() }) })
                ListItem(headlineContent = { Text("Offers and new dishes") }, trailingContent = { Switch(checked = state.offersNews, onCheckedChange = { vm.toggleOffersNews() }) })
                ListItem(headlineContent = { Text("Email receipts") }, trailingContent = { Switch(checked = state.emailReceipts, onCheckedChange = { vm.toggleEmailReceipts() }) })
                ListItem(headlineContent = { Text("Face ID / fingerprint sign-in") }, trailingContent = { Switch(checked = state.biometrics, onCheckedChange = { vm.toggleBiometrics() }) })
            }
            item {
                Text("Comalo 1.0.0 · Hot off the comal", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
    }
}

@Composable
fun BrandSettingsScreen(state: ComaloUiState, vm: ComaloViewModel) {
    Column(modifier = Modifier.fillMaxSize()) {
        SubScreenHeader("Brand settings", onBack = { vm.goBack() }) {
            TextButton(onClick = { vm.resetBrand() }) { Text("Reset") }
        }
        LazyColumn(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
            item {
                Surface(shape = MaterialTheme.shapes.extraLarge, color = Color(state.brand.primaryHex), modifier = Modifier.fillMaxWidth()) {
                    Column(modifier = Modifier.padding(20.dp)) {
                        Text("Live preview", color = Color(state.brand.secondaryHex))
                        Text("COMALO · ${state.brand.presetName}", style = MaterialTheme.typography.headlineMedium, color = Color.White)
                    }
                }
            }
            item {
                Text("Presets", style = MaterialTheme.typography.labelLarge)
                Spacer(Modifier.height(6.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    ComaloSeed.brandPresets.forEach { (name, cfg) ->
                        FilterChip(
                            selected = state.brand.presetName == name,
                            onClick = { vm.updateBrand(cfg) },
                            label = { Text(name) }
                        )
                    }
                }
            }
            item {
                Text("Glow: ${state.brand.glowPercent}%")
                Slider(value = state.brand.glowPercent.toFloat(), onValueChange = { vm.updateBrand(state.brand.copy(glowPercent = it.toInt())) }, valueRange = 0f..60f)
                Text("Roundness: ${state.brand.roundnessDp}dp")
                Slider(value = state.brand.roundnessDp.toFloat(), onValueChange = { vm.updateBrand(state.brand.copy(roundnessDp = it.toInt())) }, valueRange = 4f..28f)
            }
            item {
                Text("Heading font", style = MaterialTheme.typography.labelLarge)
                Spacer(Modifier.height(6.dp))
                SegmentedToggle(listOf("Outfit", "Barlow", "Fraunces"), state.brand.headingFont) {
                    vm.updateBrand(state.brand.copy(headingFont = it))
                }
            }
        }
    }
}

@Composable
fun HelpScreen(state: ComaloUiState, vm: ComaloViewModel) {
    var msg by remember { mutableStateOf("") }
    Column(modifier = Modifier.fillMaxSize().imePadding()) {
        SubScreenHeader("Help", onBack = { vm.goBack() })
        LazyColumn(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
            item {
                Text("Write to us", style = MaterialTheme.typography.titleMedium)
                Spacer(Modifier.height(6.dp))
                OutlinedTextField(value = msg, onValueChange = { msg = it }, placeholder = { Text("How can we help?") }, modifier = Modifier.fillMaxWidth().height(110.dp))
                Spacer(Modifier.height(8.dp))
                Button(
                    onClick = { msg = ""; vm.showMessage("Message sent! We’ll reply shortly.") },
                    enabled = msg.isNotBlank(),
                    modifier = Modifier.fillMaxWidth()
                ) { Text("Send") }
            }
            item { Text("Common questions", style = MaterialTheme.typography.titleMedium) }
            items(ComaloSeed.faqs.size) { idx ->
                val faq = ComaloSeed.faqs[idx]
                val open = state.expandedFaq == idx
                Surface(shape = MaterialTheme.shapes.medium, color = MaterialTheme.colorScheme.surface, border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline), modifier = Modifier.fillMaxWidth().clickable { vm.setFaqExpanded(idx) }) {
                    Column(modifier = Modifier.padding(14.dp)) {
                        Text(faq.question, fontWeight = FontWeight.Bold)
                        if (open) {
                            Spacer(Modifier.height(6.dp))
                            Text(faq.answer, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                    }
                }
            }
        }
    }
}
