package com.comalo.app

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.windowsizeclass.WindowSizeClass
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.lifecycle.viewmodel.compose.viewModel
import com.comalo.app.model.ComaloRoute
import com.comalo.app.state.ComaloViewModel
import com.comalo.app.ui.components.AdaptiveAppShell
import com.comalo.app.ui.screens.*
import com.comalo.app.ui.theme.ComaloTheme

@Composable
fun ComaloApp(
    windowSizeClass: WindowSizeClass,
    vm: ComaloViewModel = viewModel()
) {
    val state by vm.uiState.collectAsState()
    val snackbarHostState = remember { SnackbarHostState() }

    LaunchedEffect(state.snackbarMessage) {
        state.snackbarMessage?.let {
            snackbarHostState.showSnackbar(it)
            vm.clearSnackbar()
        }
    }

    val showPrimaryChrome = state.route !in setOf(ComaloRoute.Onboarding, ComaloRoute.SignIn)

    ComaloTheme(brand = state.brand, appearance = state.appearance) {
        Scaffold(snackbarHost = { SnackbarHost(snackbarHostState) }) { outerPad ->
            AdaptiveAppShell(
                widthSizeClass = windowSizeClass.widthSizeClass,
                currentRoute = state.route,
                showPrimaryChrome = showPrimaryChrome,
                bagCount = state.bagCount,
                activeOrdersCount = state.ordersNow.size,
                onNavigate = { vm.navigate(it) }
            ) { shellModifier ->
                Box(modifier = shellModifier.padding(outerPad)) {
                    when (state.route) {
                        ComaloRoute.Onboarding -> OnboardingScreen(state, vm)
                        ComaloRoute.SignIn -> SignInScreen(state, vm)
                        ComaloRoute.Home -> HomeScreen(state, vm, windowSizeClass.widthSizeClass)
                        ComaloRoute.Menu -> MenuScreen(state, vm)
                        ComaloRoute.ItemDetail -> ItemDetailScreen(state, vm, windowSizeClass.widthSizeClass)
                        ComaloRoute.Orders -> OrdersScreen(state, vm)
                        ComaloRoute.Offers -> OffersScreen(state, vm)
                        ComaloRoute.Bag -> BagScreen(state, vm)
                        ComaloRoute.Profile -> ProfileScreen(state, vm)
                        ComaloRoute.More -> MoreScreen(state, vm)
                        ComaloRoute.Rewards -> RewardsScreen(state, vm)
                        ComaloRoute.Favourites -> FavouritesScreen(state, vm)
                        ComaloRoute.Notifications -> NotificationsScreen(state, vm)
                        ComaloRoute.Stores -> StoresScreen(state, vm)
                        ComaloRoute.Addresses -> AddressesScreen(state, vm)
                        ComaloRoute.Payments -> PaymentsScreen(state, vm)
                        ComaloRoute.Settings -> SettingsScreen(state, vm)
                        ComaloRoute.BrandSettings -> BrandSettingsScreen(state, vm)
                        ComaloRoute.Help -> HelpScreen(state, vm)
                    }
                }
            }
        }
    }
}
