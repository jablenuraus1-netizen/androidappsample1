package com.comalo.app.ui.components

import androidx.annotation.DrawableRes
import com.comalo.app.R

@DrawableRes
fun itemDrawableRes(itemId: String): Int = when (itemId) {
    "birria-tacos", "birria-night" -> R.drawable.img_birria
    "five-layer-burrito", "verde-burrito", "steak-burrito" -> R.drawable.img_burrito
    "comal-crunch", "quesadilla" -> R.drawable.img_crunch
    "nachos-grande", "chips-guac", "elote" -> R.drawable.img_nachos
    "burrito-bowl", "queso-fries", "garden-combo" -> R.drawable.img_nachos_banner
    "agave-cooler", "hibiscus-cooler", "horchata" -> R.drawable.img_cooler
    "churros", "tres-leches" -> R.drawable.img_churros
    "fiesta-combo" -> R.drawable.img_pickup
    "share-box" -> R.drawable.img_comal
    else -> R.drawable.img_taco
}
