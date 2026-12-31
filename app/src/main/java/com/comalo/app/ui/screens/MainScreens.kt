package com.comalo.app.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.*
import androidx.compose.material3.windowsizeclass.WindowWidthSizeClass
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import com.comalo.app.model.*
import com.comalo.app.state.ComaloUiState
import com.comalo.app.state.ComaloViewModel
import com.comalo.app.ui.components.ProductCard
import com.comalo.app.ui.components.SegmentedToggle
import com.comalo.app.ui.components.SubScreenHeader

@Composable
fun OnboardingScreen(state: ComaloUiState, vm: ComaloViewModel) {
    val slides = listOf(
        Triple("Hot off the comal", "TORTILLAS, MADE TO ORDER.", "Pressed and toasted when you tap, never before."),
        Triple("Built your way", "EVERY LAYER IS YOUR CALL.", "More heat, extra guac, no onion. Every dish bends to you."),
        Triple("Ready when you are", "SKIP THE LINE, GRAB THE BAG.", "Collect in ten minutes or have it brought to your door.")
    )
    val (eyebrow, title, body) = slides[state.onboardingSlide]
    Column(
        modifier = Modifier
            .fillMaxSize()
            .background(Color(state.brand.primaryHex))
            .windowInsetsPadding(WindowInsets.safeDrawing)
            .padding(20.dp),
        verticalArrangement = Arrangement.SpaceBetween
    ) {
        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Row(modifier = Modifier.weight(1f), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                repeat(3) { idx ->
                    Box(
                        modifier = Modifier
                            .weight(1f)
                            .height(4.dp)
                            .background(
                                if (idx <= state.onboardingSlide) Color(state.brand.secondaryHex) else Color.White.copy(alpha = 0.25f),
                                RoundedCornerShape(999.dp)
                            )
                    )
                }
            }
            TextButton(onClick = { vm.navigate(ComaloRoute.SignIn) }) {
                Text("Skip", color = Color.White)
            }
        }

        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
            Text(eyebrow, color = Color(state.brand.secondaryHex), style = MaterialTheme.typography.titleMedium)
            Text(title, color = Color.White, style = MaterialTheme.typography.displaySmall)
            Text(body, color = Color.White.copy(alpha = 0.85f), style = MaterialTheme.typography.bodyMedium)
            Spacer(Modifier.height(12.dp))
            Button(
                onClick = {
                    if (state.onboardingSlide < 2) vm.setOnboardingSlide(state.onboardingSlide + 1)
                    else vm.navigate(ComaloRoute.SignIn)
                },
                colors = ButtonDefaults.buttonColors(containerColor = Color(state.brand.secondaryHex)),
                modifier = Modifier.fillMaxWidth().height(52.dp)
            ) {
                Text(if (state.onboardingSlide < 2) "Next" else "Get started", color = Color.White)
            }
        }
    }
}

@Composable
fun SignInScreen(state: ComaloUiState, vm: ComaloViewModel) {
    var email by remember { mutableStateOf(state.userEmail) }
    var pass by remember { mutableStateOf("comalo-demo-2026") }
    var showPass by remember { mutableStateOf(false) }

    Box(
        modifier = Modifier
            .fillMaxSize()
            .windowInsetsPadding(WindowInsets.safeDrawing)
            .imePadding()
            .padding(20.dp),
        contentAlignment = Alignment.Center
    ) {
        Surface(
            modifier = Modifier.widthIn(max = 440.dp).fillMaxWidth(),
            shape = MaterialTheme.shapes.extraLarge,
            color = MaterialTheme.colorScheme.surface,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
        ) {
            Column(
                modifier = Modifier.verticalScroll(rememberScrollState()).padding(24.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Text("COMALO", fontWeight = FontWeight.Black, style = MaterialTheme.typography.titleLarge, color = MaterialTheme.colorScheme.primary)
                Text("Welcome back", style = MaterialTheme.typography.headlineMedium)
                Text("Sign in and your usual is two taps away.", color = MaterialTheme.colorScheme.onSurfaceVariant)
                OutlinedTextField(
                    value = email,
                    onValueChange = { email = it },
                    label = { Text("Email") },
                    modifier = Modifier.fillMaxWidth(),
                    singleLine = true
                )
                OutlinedTextField(
                    value = pass,
                    onValueChange = { pass = it },
                    label = { Text("Password") },
                    visualTransformation = if (showPass) VisualTransformation.None else PasswordVisualTransformation(),
                    trailingIcon = {
                        IconButton(onClick = { showPass = !showPass }) {
                            Icon(if (showPass) Icons.Default.VisibilityOff else Icons.Default.Visibility, contentDescription = "Toggle password")
                        }
                    },
                    modifier = Modifier.fillMaxWidth(),
                    singleLine = true
                )
                Button(
                    onClick = { vm.navigate(ComaloRoute.Home) },
                    modifier = Modifier.fillMaxWidth().height(50.dp)
                ) {
                    Text("Sign in")
                }
            }
        }
    }
}

@Composable
fun HomeScreen(state: ComaloUiState, vm: ComaloViewModel, widthSizeClass: WindowWidthSizeClass) {
    val popular = remember { ComaloSeed.menuItems.filter { it.isPopular } }
    LazyColumn(
        modifier = Modifier.fillMaxSize().padding(horizontal = 16.dp),
        verticalArrangement = Arrangement.spacedBy(14.dp),
        contentPadding = PaddingValues(vertical = 12.dp)
    ) {
        item {
            Row(modifier = Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.SpaceBetween) {
                Column {
                    Text("Hey, ${state.userName.split(" ").first()}!", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Text("COMALO", style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Black, color = MaterialTheme.colorScheme.primary)
                }
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    IconButton(onClick = { vm.navigate(ComaloRoute.Notifications) }) {
                        BadgedBox(badge = { if (state.unreadCount > 0) Badge { Text("${state.unreadCount}") } }) {
                            Icon(Icons.Default.Notifications, contentDescription = "Notifications")
                        }
                    }
                    IconButton(onClick = { vm.navigate(ComaloRoute.Bag) }) {
                        BadgedBox(badge = { if (state.bagCount > 0) Badge { Text("${state.bagCount}") } }) {
                            Icon(Icons.Default.ShoppingBag, contentDescription = "Bag")
                        }
                    }
                }
            }
        }
        item {
            OutlinedTextField(
                value = state.searchQuery,
                onValueChange = { vm.setSearchQuery(it) },
                placeholder = { Text("Search your favorite tacos…") },
                leadingIcon = { Icon(Icons.Default.Search, contentDescription = null) },
                modifier = Modifier.fillMaxWidth(),
                singleLine = true,
                shape = MaterialTheme.shapes.medium
            )
        }
        item {
            Surface(
                shape = MaterialTheme.shapes.extraLarge,
                color = Color(state.brand.primaryHex),
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(modifier = Modifier.padding(22.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Text("Hot off the comal", color = Color(state.brand.secondaryHex), style = MaterialTheme.typography.titleMedium)
                    Text("CRAVINGS, PRESSED FRESH", color = Color.White, style = MaterialTheme.typography.headlineMedium)
                    Text("Crispy tortillas, bold spice, ready in 10 minutes.", color = Color.White.copy(alpha = 0.85f))
                    Spacer(Modifier.height(4.dp))
                    Button(
                        onClick = { vm.navigate(ComaloRoute.Menu) },
                        colors = ButtonDefaults.buttonColors(containerColor = Color(state.brand.secondaryHex))
                    ) {
                        Text("Order now", color = Color.White)
                    }
                }
            }
        }
        item {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(ComaloSeed.categories) { cat ->
                    FilterChip(
                        selected = state.selectedCategory == cat,
                        onClick = { vm.navigate(ComaloRoute.Menu, category = cat) },
                        label = { Text(cat) }
                    )
                }
            }
        }
        item {
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                Text("Popular picks", style = MaterialTheme.typography.titleLarge)
                TextButton(onClick = { vm.navigate(ComaloRoute.Menu) }) { Text("View all") }
            }
        }
        item {
            val cols = if (widthSizeClass == WindowWidthSizeClass.Expanded) 3 else 2
            popular.chunked(cols).forEach { rowItems ->
                Row(modifier = Modifier.fillMaxWidth().padding(bottom = 12.dp), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    rowItems.forEach { item ->
                        ProductCard(
                            item = item,
                            isFavourite = state.favourites.contains(item.id),
                            onClick = { vm.navigate(ComaloRoute.ItemDetail, itemId = item.id) },
                            onToggleFavourite = { vm.toggleFavourite(item.id) },
                            onQuickAdd = { vm.addToBag(item) },
                            modifier = Modifier.weight(1f)
                        )
                    }
                    repeat(cols - rowItems.size) { Spacer(Modifier.weight(1f)) }
                }
            }
        }
        item {
            Surface(
                shape = MaterialTheme.shapes.large,
                color = MaterialTheme.colorScheme.primaryContainer,
                modifier = Modifier.fillMaxWidth().clickable { vm.navigate(ComaloRoute.Offers) }
            ) {
                Row(
                    modifier = Modifier.padding(18.dp),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(Modifier.weight(1f)) {
                        Text("Exclusive offer", style = MaterialTheme.typography.labelSmall, color = MaterialTheme.colorScheme.primary)
                        Text("Up to 25% off", style = MaterialTheme.typography.titleLarge)
                        Text("On selected combos & share boxes", style = MaterialTheme.typography.bodySmall)
                    }
                    Surface(shape = CircleShape, color = MaterialTheme.colorScheme.primary, modifier = Modifier.size(64.dp)) {
                        Box(contentAlignment = Alignment.Center) {
                            Text("25%\nOFF", color = Color.White, fontWeight = FontWeight.Black, style = MaterialTheme.typography.labelSmall)
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun MenuScreen(state: ComaloUiState, vm: ComaloViewModel) {
    val filtered = remember(state.selectedCategory, state.searchQuery) {
        ComaloSeed.menuItems.filter { item ->
            val matchCat = state.selectedCategory == "All" || item.category == state.selectedCategory
            val matchQ = state.searchQuery.isBlank() || item.name.contains(state.searchQuery, true) || item.description.contains(state.searchQuery, true)
            matchCat && matchQ
        }
    }
    Column(modifier = Modifier.fillMaxSize().padding(horizontal = 16.dp)) {
        Text("Menu", style = MaterialTheme.typography.headlineMedium, modifier = Modifier.padding(vertical = 12.dp))
        LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(bottom = 12.dp)) {
            items(ComaloSeed.categories) { cat ->
                FilterChip(selected = state.selectedCategory == cat, onClick = { vm.setCategory(cat) }, label = { Text(cat) })
            }
        }
        LazyVerticalGrid(
            columns = GridCells.Adaptive(minSize = 158.dp),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
            contentPadding = PaddingValues(bottom = 20.dp),
            modifier = Modifier.fillMaxSize()
        ) {
            items(filtered, key = { it.id }) { item ->
                ProductCard(
                    item = item,
                    isFavourite = state.favourites.contains(item.id),
                    onClick = { vm.navigate(ComaloRoute.ItemDetail, itemId = item.id) },
                    onToggleFavourite = { vm.toggleFavourite(item.id) },
                    onQuickAdd = { vm.addToBag(item) }
                )
            }
        }
    }
}

@Composable
fun ItemDetailScreen(state: ComaloUiState, vm: ComaloViewModel, widthSizeClass: WindowWidthSizeClass) {
    val item = ComaloSeed.menuItems.find { it.id == state.activeItemId } ?: ComaloSeed.menuItems.first()
    var heat by remember(item.id) { mutableStateOf("Medium") }
    val selectedExtras = remember(item.id) { mutableStateListOf<String>() }
    val selectedLeaveOut = remember(item.id) { mutableStateListOf<String>() }
    var note by remember(item.id) { mutableStateOf("") }
    var qty by remember(item.id) { mutableIntStateOf(1) }

    val extrasCost = selectedExtras.sumOf { id -> ComaloSeed.extras.find { it.id == id }?.price ?: 0.0 }
    val total = (item.price + extrasCost) * qty

    val detailsContent: @Composable () -> Unit = {
        Column(
            modifier = Modifier.verticalScroll(rememberScrollState()).padding(18.dp),
            verticalArrangement = Arrangement.spacedBy(14.dp)
        ) {
            Text(item.name, style = MaterialTheme.typography.headlineMedium)
            Text(item.description, color = MaterialTheme.colorScheme.onSurfaceVariant)
            Text("$${"%.2f".format(item.price)}  ·  ★ ${item.rating} (${item.reviews})  ·  ${item.kcal} kcal", fontWeight = FontWeight.Bold)
            Text("Heat", style = MaterialTheme.typography.titleMedium)
            SegmentedToggle(listOf("Mild", "Medium", "Hot"), heat) { heat = it }
            Text("Add extras", style = MaterialTheme.typography.titleMedium)
            ComaloSeed.extras.forEach { ex ->
                val checked = selectedExtras.contains(ex.id)
                Row(
                    modifier = Modifier.fillMaxWidth().clickable {
                        if (checked) selectedExtras.remove(ex.id) else selectedExtras.add(ex.id)
                    }.padding(vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Checkbox(checked = checked, onCheckedChange = { if (checked) selectedExtras.remove(ex.id) else selectedExtras.add(ex.id) })
                    Text(ex.name, modifier = Modifier.weight(1f))
                    Text("+$${"%.2f".format(ex.price)}", fontWeight = FontWeight.Bold)
                }
            }
            Text("Leave out", style = MaterialTheme.typography.titleMedium)
            ComaloSeed.leaveOutOptions.forEach { opt ->
                val checked = selectedLeaveOut.contains(opt)
                Row(
                    modifier = Modifier.fillMaxWidth().clickable {
                        if (checked) selectedLeaveOut.remove(opt) else selectedLeaveOut.add(opt)
                    }.padding(vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Checkbox(checked = checked, onCheckedChange = { if (checked) selectedLeaveOut.remove(opt) else selectedLeaveOut.add(opt) })
                    Text("No ${opt.lowercase()}")
                }
            }
            OutlinedTextField(value = note, onValueChange = { note = it }, label = { Text("Note for the kitchen") }, modifier = Modifier.fillMaxWidth())
            Row(modifier = Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.CenterVertically) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    IconButton(onClick = { if (qty > 1) qty-- }) { Icon(Icons.Default.Remove, contentDescription = "Less") }
                    Text("$qty", fontWeight = FontWeight.Bold)
                    IconButton(onClick = { qty++ }) { Icon(Icons.Default.Add, contentDescription = "More") }
                }
                Button(
                    onClick = {
                        vm.addToBag(item, qty, heat, selectedExtras.toList(), selectedLeaveOut.toList(), note)
                        vm.navigate(ComaloRoute.Bag)
                    },
                    modifier = Modifier.weight(1f).height(50.dp)
                ) {
                    Text("Add · $${"%.2f".format(total)}")
                }
            }
        }
    }

    Column(modifier = Modifier.fillMaxSize().imePadding()) {
        SubScreenHeader(item.name, onBack = { vm.goBack() })
        if (widthSizeClass != WindowWidthSizeClass.Compact) {
            Row(modifier = Modifier.fillMaxSize()) {
                Box(
                    modifier = Modifier.weight(0.45f).fillMaxHeight().background(Color(state.brand.primaryHex)),
                    contentAlignment = Alignment.Center
                ) {
                    Surface(shape = CircleShape, color = Color.White, modifier = Modifier.size(200.dp)) {
                        Box(contentAlignment = Alignment.Center) {
                            Icon(Icons.Default.Restaurant, contentDescription = item.name, tint = Color(state.brand.primaryHex), modifier = Modifier.size(84.dp))
                        }
                    }
                }
                Box(modifier = Modifier.weight(0.55f).fillMaxHeight()) { detailsContent() }
            }
        } else {
            detailsContent()
        }
    }
}

@Composable
fun OrdersScreen(state: ComaloUiState, vm: ComaloViewModel) {
    Column(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        Text("Orders", style = MaterialTheme.typography.headlineMedium)
        SegmentedToggle(listOf("Now", "Past"), state.ordersTab) { vm.setOrdersTab(it) }
        val list = if (state.ordersTab == "Now") state.ordersNow else state.ordersPast
        if (list.isEmpty()) {
            Box(modifier = Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Icon(Icons.Default.ReceiptLong, contentDescription = null, modifier = Modifier.size(56.dp), tint = MaterialTheme.colorScheme.primary)
                    Text("Nothing on the comal", style = MaterialTheme.typography.titleLarge)
                    Text("Place an order and you can follow it here.", color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Button(onClick = { vm.navigate(ComaloRoute.Menu) }) { Text("Start an order") }
                }
            }
        } else {
            LazyColumn(verticalArrangement = Arrangement.spacedBy(12.dp)) {
                items(list, key = { it.id }) { ord ->
                    Surface(
                        shape = MaterialTheme.shapes.large,
                        color = MaterialTheme.colorScheme.surface,
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                                Text(ord.date, fontWeight = FontWeight.Bold)
                                Text(if (ord.isActive) "Preparing" else (ord.rating?.let { "★ $it" } ?: "Not rated"), color = MaterialTheme.colorScheme.primary)
                            }
                            Text("${ord.store} · ${ord.items.sumOf { it.qty }} items · ${ord.fulfillment}", style = MaterialTheme.typography.bodySmall)
                            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                                Text("$${"%.2f".format(ord.total)}", fontWeight = FontWeight.ExtraBold)
                                if (!ord.isActive) {
                                    TextButton(onClick = { vm.reorder(ord) }) { Text("Order again") }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

@Composable
fun OffersScreen(state: ComaloUiState, vm: ComaloViewModel) {
    val combos = remember { ComaloSeed.menuItems.filter { it.category == "Combos" } }
    LazyColumn(modifier = Modifier.fillMaxSize().padding(16.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
        item { Text("Offers", style = MaterialTheme.typography.headlineMedium) }
        item {
            Surface(shape = MaterialTheme.shapes.extraLarge, color = Color(state.brand.primaryHex), modifier = Modifier.fillMaxWidth()) {
                Row(modifier = Modifier.padding(20.dp), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                    Column {
                        Text("Your points", color = Color.White.copy(alpha = 0.8f))
                        Text("${state.points}", style = MaterialTheme.typography.displaySmall, color = Color.White)
                    }
                    Button(
                        onClick = { vm.navigate(ComaloRoute.Rewards) },
                        colors = ButtonDefaults.buttonColors(containerColor = Color(state.brand.secondaryHex))
                    ) { Text("Rewards", color = Color.White) }
                }
            }
        }
        item { Text("Combos, up to 25% off", style = MaterialTheme.typography.titleLarge) }
        items(combos, key = { it.id }) { combo ->
            ProductCard(
                item = combo,
                isFavourite = state.favourites.contains(combo.id),
                onClick = { vm.navigate(ComaloRoute.ItemDetail, itemId = combo.id) },
                onToggleFavourite = { vm.toggleFavourite(combo.id) },
                onQuickAdd = { vm.addToBag(combo) }
            )
        }
        item { Text("Codes for you", style = MaterialTheme.typography.titleLarge) }
        items(ComaloSeed.promoCodes) { promo ->
            ListItem(
                headlineContent = { Text("${promo.code} — ${promo.label}", fontWeight = FontWeight.Bold) },
                supportingContent = { Text(promo.description) },
                trailingContent = {
                    Button(onClick = { vm.applyPromo(promo.code); vm.navigate(ComaloRoute.Bag) }) { Text("Use") }
                }
            )
        }
    }
}

@Composable
fun BagScreen(state: ComaloUiState, vm: ComaloViewModel) {
    var promoDraft by remember { mutableStateOf(state.appliedPromo) }
    val totals = state.totals

    Column(modifier = Modifier.fillMaxSize().imePadding()) {
        SubScreenHeader("Your bag", onBack = { vm.goBack() })
        if (state.bag.isEmpty()) {
            Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
                Column(horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(10.dp)) {
                    Text("Your bag is empty", style = MaterialTheme.typography.titleLarge)
                    Button(onClick = { vm.navigate(ComaloRoute.Menu) }) { Text("Browse menu") }
                }
            }
        } else {
            LazyColumn(
                modifier = Modifier.weight(1f).padding(horizontal = 16.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                item { SegmentedToggle(listOf("Pickup", "Delivery"), state.fulfillment) { vm.setFulfillment(it) } }
                items(state.bag, key = { it.uid }) { line ->
                    Surface(
                        shape = MaterialTheme.shapes.large,
                        color = MaterialTheme.colorScheme.surface,
                        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)
                    ) {
                        Row(modifier = Modifier.fillMaxWidth().padding(12.dp), verticalAlignment = Alignment.CenterVertically) {
                            Column(modifier = Modifier.weight(1f)) {
                                Text(line.name, fontWeight = FontWeight.Bold)
                                Text("$${"%.2f".format(line.unitPrice * line.qty)} · ${line.heat}", style = MaterialTheme.typography.bodySmall)
                            }
                            IconButton(onClick = { vm.updateBagQty(line.uid, -1) }) { Icon(Icons.Default.Remove, contentDescription = "Decrease") }
                            Text("${line.qty}", fontWeight = FontWeight.Bold)
                            IconButton(onClick = { vm.updateBagQty(line.uid, 1) }) { Icon(Icons.Default.Add, contentDescription = "Increase") }
                            IconButton(onClick = { vm.removeBagItem(line.uid) }) { Icon(Icons.Default.Delete, contentDescription = "Delete", tint = MaterialTheme.colorScheme.error) }
                        }
                    }
                }
                item {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically) {
                        OutlinedTextField(
                            value = promoDraft,
                            onValueChange = { promoDraft = it.uppercase() },
                            label = { Text("Offer code") },
                            modifier = Modifier.weight(1f),
                            singleLine = true
                        )
                        Button(onClick = { vm.applyPromo(promoDraft) }) { Text("Apply") }
                    }
                }
                item {
                    Surface(shape = MaterialTheme.shapes.large, color = MaterialTheme.colorScheme.surface, border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline)) {
                        Column(modifier = Modifier.padding(16.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) { Text("Subtotal"); Text("$${"%.2f".format(totals.subtotal)}") }
                            if (totals.discount > 0) Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) { Text("Discount"); Text("-$${"%.2f".format(totals.discount)}") }
                            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) { Text("Tax"); Text("$${"%.2f".format(totals.tax)}") }
                            HorizontalDivider()
                            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) { Text("Total", fontWeight = FontWeight.Black); Text("$${"%.2f".format(totals.total)}", fontWeight = FontWeight.Black) }
                            Text("You’ll earn ${totals.earnedPoints} points.", style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.primary)
                        }
                    }
                }
            }
            Surface(shadowElevation = 8.dp, color = MaterialTheme.colorScheme.surface) {
                Button(
                    onClick = { vm.checkout() },
                    modifier = Modifier.fillMaxWidth().padding(16.dp).height(52.dp)
                ) {
                    Text("Checkout · $${"%.2f".format(totals.total)}")
                }
            }
        }
    }
}
