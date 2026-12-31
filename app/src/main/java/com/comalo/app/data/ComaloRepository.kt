package com.comalo.app.data

import android.content.Context
import com.comalo.app.model.*
import com.comalo.app.state.ComaloUiState
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

/**
 * Local JSON database repository.
 * - Reads catalog/seed data from `assets/comalo_db.json` (offline-ready).
 * - Persists user state (bag, orders, points, favourites, settings, brand theme)
 *   to `filesDir/comalo_state.json` on-device using built-in `org.json`.
 */
class ComaloRepository(private val context: Context) {

    private val stateFile = File(context.filesDir, "comalo_state.json")

    fun loadSeedCatalog(): List<MenuItem> {
        return try {
            val raw = context.assets.open("comalo_db.json").bufferedReader().use { it.readText() }
            val root = JSONObject(raw)
            val arr = root.getJSONArray("menuItems")
            List(arr.length()) { i ->
                val o = arr.getJSONObject(i)
                MenuItem(
                    id = o.getString("id"),
                    name = o.getString("name"),
                    category = o.getString("category"),
                    price = o.getDouble("price"),
                    originalPrice = if (o.has("originalPrice")) o.getDouble("originalPrice") else null,
                    rating = o.getDouble("rating"),
                    reviews = o.getString("reviews"),
                    kcal = o.getInt("kcal"),
                    badge = o.optString("badge", ""),
                    description = o.getString("description"),
                    isPopular = o.optBoolean("isPopular", false)
                )
            }
        } catch (_: Exception) {
            ComaloSeed.menuItems
        }
    }

    fun loadPersistedState(): ComaloUiState? {
        if (!stateFile.exists()) return null
        return try {
            val o = JSONObject(stateFile.readText())
            val favs = o.optJSONArray("favourites")?.let { arr ->
                (0 until arr.length()).map { arr.getString(it) }.toSet()
            } ?: setOf("comal-crunch", "birria-tacos")

            val brandObj = o.optJSONObject("brand")
            val brand = if (brandObj != null) {
                BrandConfig(
                    presetName = brandObj.optString("presetName", "Agave"),
                    primaryHex = brandObj.optLong("primaryHex", 0xFF0C4A4A),
                    secondaryHex = brandObj.optLong("secondaryHex", 0xFFF0932B),
                    tintHex = brandObj.optLong("tintHex", 0xFFA08468),
                    glowPercent = brandObj.optInt("glowPercent", 20),
                    roundnessDp = brandObj.optInt("roundnessDp", 20),
                    headingFont = brandObj.optString("headingFont", "Outfit")
                )
            } else BrandConfig()

            ComaloUiState(
                route = ComaloRoute.Home,
                points = o.optInt("points", 640),
                favourites = favs,
                selectedStoreId = o.optString("selectedStoreId", "harbor"),
                fulfillment = o.optString("fulfillment", "Pickup"),
                appliedPromo = o.optString("appliedPromo", ""),
                appearance = runCatching { AppearanceMode.valueOf(o.optString("appearance", "System")) }.getOrDefault(AppearanceMode.System),
                brand = brand
            )
        } catch (_: Exception) {
            null
        }
    }

    fun saveState(state: ComaloUiState) {
        try {
            val o = JSONObject().apply {
                put("points", state.points)
                put("selectedStoreId", state.selectedStoreId)
                put("fulfillment", state.fulfillment)
                put("appliedPromo", state.appliedPromo)
                put("appearance", state.appearance.name)
                put("favourites", JSONArray(state.favourites.toList()))
                put("brand", JSONObject().apply {
                    put("presetName", state.brand.presetName)
                    put("primaryHex", state.brand.primaryHex)
                    put("secondaryHex", state.brand.secondaryHex)
                    put("tintHex", state.brand.tintHex)
                    put("glowPercent", state.brand.glowPercent)
                    put("roundnessDp", state.brand.roundnessDp)
                    put("headingFont", state.brand.headingFont)
                })
            }
            stateFile.writeText(o.toString(2))
        } catch (_: Exception) {
            // Keep UI responsive even if disk write fails
        }
    }

    fun clearPersistedState() {
        if (stateFile.exists()) stateFile.delete()
    }
}
