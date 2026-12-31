package com.comalo.app.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Shapes
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.comalo.app.model.AppearanceMode
import com.comalo.app.model.BrandConfig

@Composable
fun ComaloTheme(
    brand: BrandConfig,
    appearance: AppearanceMode,
    content: @Composable () -> Unit
) {
    val darkTheme = when (appearance) {
        AppearanceMode.System -> isSystemInDarkTheme()
        AppearanceMode.Light -> false
        AppearanceMode.Dark -> true
    }

    val primary = Color(brand.primaryHex)
    val secondary = Color(brand.secondaryHex)
    val tint = Color(brand.tintHex)

    val colorScheme = if (darkTheme) {
        darkColorScheme(
            primary = Color(0xFF69C2BC),
            onPrimary = Color(0xFF072828),
            primaryContainer = primary,
            onPrimaryContainer = Color.White,
            secondary = secondary,
            onSecondary = Color.White,
            background = Color(0xFF0F1615),
            onBackground = Color(0xFFF3F6F4),
            surface = Color(0xFF182322),
            onSurface = Color(0xFFF3F6F4),
            surfaceVariant = Color(0xFF202D2B),
            onSurfaceVariant = Color(0xFFB0BBB6),
            outline = Color(0x33FFFFFF)
        )
    } else {
        lightColorScheme(
            primary = primary,
            onPrimary = Color.White,
            primaryContainer = primary.copy(alpha = 0.11f),
            onPrimaryContainer = primary,
            secondary = secondary,
            onSecondary = Color.White,
            background = Color(0xFFFBF7F2),
            onBackground = Color(0xFF1B2220),
            surface = Color.White,
            onSurface = Color(0xFF1B2220),
            surfaceVariant = tint.copy(alpha = 0.10f),
            onSurfaceVariant = Color(0xFF5D6460),
            outline = tint.copy(alpha = 0.28f)
        )
    }

    val baseRadius = brand.roundnessDp.coerceIn(4, 28)
    val shapes = Shapes(
        small = RoundedCornerShape((baseRadius * 0.5f).dp),
        medium = RoundedCornerShape((baseRadius * 0.75f).dp),
        large = RoundedCornerShape(baseRadius.dp),
        extraLarge = RoundedCornerShape((baseRadius * 1.25f).dp)
    )

    val typography = Typography(
        displaySmall = TextStyle(fontWeight = FontWeight.Black, fontSize = 30.sp, lineHeight = 32.sp, letterSpacing = (-0.5).sp),
        headlineMedium = TextStyle(fontWeight = FontWeight.ExtraBold, fontSize = 24.sp, lineHeight = 28.sp),
        titleLarge = TextStyle(fontWeight = FontWeight.Bold, fontSize = 20.sp, lineHeight = 24.sp),
        titleMedium = TextStyle(fontWeight = FontWeight.Bold, fontSize = 16.sp, lineHeight = 20.sp),
        bodyMedium = TextStyle(fontWeight = FontWeight.Normal, fontSize = 14.sp, lineHeight = 20.sp),
        bodySmall = TextStyle(fontWeight = FontWeight.Normal, fontSize = 12.sp, lineHeight = 16.sp),
        labelLarge = TextStyle(fontWeight = FontWeight.Bold, fontSize = 14.sp, lineHeight = 18.sp),
        labelSmall = TextStyle(fontWeight = FontWeight.SemiBold, fontSize = 11.sp, lineHeight = 14.sp)
    )

    MaterialTheme(
        colorScheme = colorScheme,
        shapes = shapes,
        typography = typography,
        content = content
    )
}
