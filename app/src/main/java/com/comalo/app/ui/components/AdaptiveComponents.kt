package com.comalo.app.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.*
import androidx.compose.material.icons.outlined.FavoriteBorder
import androidx.compose.material3.*
import androidx.compose.material3.windowsizeclass.WindowWidthSizeClass
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.comalo.app.model.ComaloRoute
import com.comalo.app.model.MenuItem

data class NavDestination(val route: ComaloRoute, val label: String, val icon: ImageVector)

val PrimaryNavDestinations = listOf(
    NavDestination(ComaloRoute.Home, "Home", Icons.Default.Home),
    NavDestination(ComaloRoute.Menu, "Menu", Icons.Default.GridView),
    NavDestination(ComaloRoute.Orders, "Orders", Icons.Default.ShoppingBag),
    NavDestination(ComaloRoute.Offers, "Offers", Icons.Default.LocalOffer),
    NavDestination(ComaloRoute.Profile, "Profile", Icons.Default.Person)
)

/**
 * Adaptive navigation chrome:
 * - Compact (< 600dp): Bottom NavigationBar
 * - Medium (600dp - 839dp / foldables): NavigationRail
 * - Expanded (840dp+ / tablets): PermanentNavigationDrawer
 */
@Composable
fun AdaptiveAppShell(
    widthSizeClass: WindowWidthSizeClass,
    currentRoute: ComaloRoute,
    showPrimaryChrome: Boolean,
    bagCount: Int,
    activeOrdersCount: Int,
    onNavigate: (ComaloRoute) -> Unit,
    content: @Composable (Modifier) -> Unit
) {
    if (!showPrimaryChrome) {
        content(Modifier.fillMaxSize().windowInsetsPadding(WindowInsets.safeDrawing))
        return
    }

    when (widthSizeClass) {
        WindowWidthSizeClass.Expanded -> {
            PermanentNavigationDrawer(
                drawerContent = {
                    PermanentDrawerSheet(modifier = Modifier.width(248.dp)) {
                        Column(
                            modifier = Modifier
                                .fillMaxHeight()
                                .windowInsetsPadding(WindowInsets.safeDrawing)
                                .padding(14.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Text(
                                "COMALO",
                                style = MaterialTheme.typography.titleLarge,
                                fontWeight = FontWeight.Black,
                                color = MaterialTheme.colorScheme.primary,
                                modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
                            )
                            Text(
                                "Hot off the comal.",
                                style = MaterialTheme.typography.bodySmall,
                                color = MaterialTheme.colorScheme.onSurfaceVariant,
                                modifier = Modifier.padding(start = 12.dp, bottom = 12.dp)
                            )
                            PrimaryNavDestinations.forEach { dest ->
                                NavigationDrawerItem(
                                    label = { Text(dest.label) },
                                    selected = currentRoute == dest.route,
                                    onClick = { onNavigate(dest.route) },
                                    icon = { Icon(dest.icon, contentDescription = dest.label) },
                                    badge = {
                                        if (dest.route == ComaloRoute.Orders && activeOrdersCount > 0) {
                                            Badge { Text("$activeOrdersCount") }
                                        }
                                    }
                                )
                            }
                            Spacer(Modifier.weight(1f))
                            NavigationDrawerItem(
                                label = { Text("Your bag") },
                                selected = currentRoute == ComaloRoute.Bag,
                                onClick = { onNavigate(ComaloRoute.Bag) },
                                icon = { Icon(Icons.Default.ShoppingCart, contentDescription = "Bag") },
                                badge = { if (bagCount > 0) Badge { Text("$bagCount") } }
                            )
                            NavigationDrawerItem(
                                label = { Text("Brand settings") },
                                selected = currentRoute == ComaloRoute.BrandSettings,
                                onClick = { onNavigate(ComaloRoute.BrandSettings) },
                                icon = { Icon(Icons.Default.Palette, contentDescription = "Brand") }
                            )
                        }
                    }
                }
            ) {
                content(Modifier.fillMaxSize().windowInsetsPadding(WindowInsets.safeDrawing))
            }
        }
        WindowWidthSizeClass.Medium -> {
            Row(modifier = Modifier.fillMaxSize().windowInsetsPadding(WindowInsets.safeDrawing)) {
                NavigationRail(
                    header = {
                        Surface(
                            color = MaterialTheme.colorScheme.primary,
                            shape = RoundedCornerShape(14.dp),
                            modifier = Modifier.size(44.dp).clickable { onNavigate(ComaloRoute.Home) }
                        ) {
                            Box(contentAlignment = Alignment.Center) {
                                Text("C", color = Color.White, fontWeight = FontWeight.Black, fontSize = 18.sp)
                            }
                        }
                    }
                ) {
                    Spacer(Modifier.height(12.dp))
                    PrimaryNavDestinations.forEach { dest ->
                        NavigationRailItem(
                            selected = currentRoute == dest.route,
                            onClick = { onNavigate(dest.route) },
                            icon = { Icon(dest.icon, contentDescription = dest.label) },
                            label = { Text(dest.label, maxLines = 1, overflow = TextOverflow.Ellipsis) }
                        )
                    }
                    Spacer(Modifier.weight(1f))
                    NavigationRailItem(
                        selected = currentRoute == ComaloRoute.Bag,
                        onClick = { onNavigate(ComaloRoute.Bag) },
                        icon = { Icon(Icons.Default.ShoppingCart, contentDescription = "Bag") },
                        label = { Text(if (bagCount > 0) "Bag($bagCount)" else "Bag") }
                    )
                }
                Box(modifier = Modifier.weight(1f).fillMaxHeight()) {
                    content(Modifier.fillMaxSize())
                }
            }
        }
        else -> {
            Scaffold(
                contentWindowInsets = WindowInsets.safeDrawing,
                bottomBar = {
                    NavigationBar(containerColor = MaterialTheme.colorScheme.surface) {
                        PrimaryNavDestinations.forEach { dest ->
                            NavigationBarItem(
                                selected = currentRoute == dest.route,
                                onClick = { onNavigate(dest.route) },
                                icon = {
                                    BadgedBox(badge = {
                                        if (dest.route == ComaloRoute.Orders && activeOrdersCount > 0) {
                                            Badge { Text("$activeOrdersCount") }
                                        }
                                    }) {
                                        Icon(dest.icon, contentDescription = dest.label)
                                    }
                                },
                                label = { Text(dest.label, maxLines = 1, overflow = TextOverflow.Ellipsis) }
                            )
                        }
                    }
                }
            ) { innerPadding ->
                content(Modifier.fillMaxSize().padding(innerPadding))
            }
        }
    }
}

@Composable
fun SubScreenHeader(
    title: String,
    onBack: () -> Unit,
    trailing: @Composable RowScope.() -> Unit = {}
) {
    Row(
        modifier = Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Surface(
            shape = CircleShape,
            color = MaterialTheme.colorScheme.surface,
            border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
            modifier = Modifier.size(42.dp).clickable(onClick = onBack)
        ) {
            Box(contentAlignment = Alignment.Center) {
                Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Back")
            }
        }
        Text(
            title,
            style = MaterialTheme.typography.titleLarge,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
            modifier = Modifier.weight(1f).padding(horizontal = 12.dp)
        )
        Row(content = trailing)
    }
}

@Composable
fun ProductCard(
    item: MenuItem,
    isFavourite: Boolean,
    onClick: () -> Unit,
    onToggleFavourite: () -> Unit,
    onQuickAdd: () -> Unit,
    modifier: Modifier = Modifier
) {
    Surface(
        modifier = modifier.fillMaxWidth().clickable(onClick = onClick),
        shape = MaterialTheme.shapes.large,
        color = MaterialTheme.colorScheme.surface,
        border = BorderStroke(1.dp, MaterialTheme.colorScheme.outline),
        shadowElevation = 2.dp
    ) {
        Column(modifier = Modifier.padding(12.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                if (item.badge.isNotEmpty()) {
                    Surface(
                        color = MaterialTheme.colorScheme.primaryContainer,
                        shape = RoundedCornerShape(999.dp)
                    ) {
                        Text(
                            item.badge,
                            style = MaterialTheme.typography.labelSmall,
                            color = MaterialTheme.colorScheme.onPrimaryContainer,
                            modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                        )
                    }
                } else Spacer(Modifier.width(1.dp))

                IconButton(onClick = onToggleFavourite, modifier = Modifier.size(30.dp)) {
                    Icon(
                        if (isFavourite) Icons.Default.Favorite else Icons.Outlined.FavoriteBorder,
                        contentDescription = "Favourite",
                        tint = if (isFavourite) MaterialTheme.colorScheme.secondary else MaterialTheme.colorScheme.onSurfaceVariant,
                        modifier = Modifier.size(18.dp)
                    )
                }
            }

            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(92.dp)
                    .clip(MaterialTheme.shapes.medium)
                    .background(MaterialTheme.colorScheme.surfaceVariant),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    Icons.Default.Restaurant,
                    contentDescription = item.name,
                    tint = MaterialTheme.colorScheme.primary,
                    modifier = Modifier.size(34.dp)
                )
            }

            Text(item.name, style = MaterialTheme.typography.titleMedium, maxLines = 2, overflow = TextOverflow.Ellipsis)
            Text(
                item.description,
                style = MaterialTheme.typography.bodySmall,
                color = MaterialTheme.colorScheme.onSurfaceVariant,
                maxLines = 2,
                overflow = TextOverflow.Ellipsis
            )
            Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                Icon(Icons.Default.Star, contentDescription = null, tint = MaterialTheme.colorScheme.secondary, modifier = Modifier.size(14.dp))
                Text("${item.rating} (${item.reviews})", style = MaterialTheme.typography.bodySmall)
            }
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("$${"%.2f".format(item.price)}", style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.ExtraBold)
                Surface(
                    shape = CircleShape,
                    color = MaterialTheme.colorScheme.secondary,
                    modifier = Modifier.size(34.dp).clickable(onClick = onQuickAdd)
                ) {
                    Box(contentAlignment = Alignment.Center) {
                        Icon(Icons.Default.Add, contentDescription = "Add", tint = Color.White, modifier = Modifier.size(18.dp))
                    }
                }
            }
        }
    }
}

@Composable
fun SegmentedToggle(options: List<String>, selected: String, onSelect: (String) -> Unit) {
    Surface(
        shape = RoundedCornerShape(999.dp),
        color = MaterialTheme.colorScheme.surfaceVariant,
        modifier = Modifier.fillMaxWidth()
    ) {
        Row(modifier = Modifier.padding(4.dp), horizontalArrangement = Arrangement.spacedBy(4.dp)) {
            options.forEach { opt ->
                val isSelected = opt == selected
                Surface(
                    shape = RoundedCornerShape(999.dp),
                    color = if (isSelected) MaterialTheme.colorScheme.surface else Color.Transparent,
                    shadowElevation = if (isSelected) 2.dp else 0.dp,
                    modifier = Modifier.weight(1f).clickable { onSelect(opt) }
                ) {
                    Box(
                        modifier = Modifier.padding(vertical = 10.dp, horizontal = 6.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        Text(
                            opt,
                            style = MaterialTheme.typography.labelLarge,
                            color = if (isSelected) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant,
                            maxLines = 1,
                            overflow = TextOverflow.Ellipsis
                        )
                    }
                }
            }
        }
    }
}
