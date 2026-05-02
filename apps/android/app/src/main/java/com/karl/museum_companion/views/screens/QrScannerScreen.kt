package com.karl.museum_companion.views.screens

import android.Manifest
import android.util.Log
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageAnalysis
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Grid3x3
import androidx.compose.material.icons.filled.Image
import androidx.compose.material.icons.filled.QrCode
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.CompositingStrategy
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalInspectionMode
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.content.ContextCompat
import androidx.compose.ui.tooling.preview.Preview
import android.content.pm.PackageManager

import androidx.lifecycle.compose.LocalLifecycleOwner
import com.karl.museum_companion.ui.theme.MuseumPrimary
import com.karl.museum_companion.ui.theme.MuseumSurface
import com.karl.museum_companion.ui.theme.MuseumOnSurface
import com.karl.museum_companion.services.ZxingQrCodeAnalyzer

@Composable
fun QrScannerScreen(
    onBackClick: () -> Unit,
    onQrScanned: (String) -> Unit,
    onManualInputClick: () -> Unit
) {
    val context = LocalContext.current
    var hasCameraPermission by remember {
        mutableStateOf(
            ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.CAMERA
            ) == PackageManager.PERMISSION_GRANTED
        )
    }

    // Track if the camera is actively scanning
    var isCameraActive by remember { mutableStateOf(false) }

    val launcher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestPermission(),
        onResult = { granted ->
            hasCameraPermission = granted
            if (granted) {
                isCameraActive = true
            }
        }
    )

    Box(modifier = Modifier.fillMaxSize().background(MuseumSurface)) {
        if (hasCameraPermission && isCameraActive) {
            // 1. The Camera Preview (Background) - Fills the whole screen
            CameraPreviewBackground(onQrScanned = onQrScanned)
        }

        // 2. The Overlay with the "Punched Hole"
        ScannerOverlay(isScanning = isCameraActive)

        // 3. Clickable area for the "camera area" to start scanning
        if (!isCameraActive) {
            BoxWithConstraints(modifier = Modifier.fillMaxSize()) {
                val boxSize = maxWidth * 0.8f
                val topOffset = (maxHeight - boxSize) / 2.5f

                Box(
                    modifier = Modifier
                        .size(boxSize)
                        .offset(y = topOffset)
                        .align(Alignment.TopCenter)
                        .clickable(
                            onClick = {
                                if (hasCameraPermission) {
                                    isCameraActive = true
                                } else {
                                    launcher.launch(Manifest.permission.CAMERA)
                                }
                            },
                            indication = null,
                            interactionSource = remember { MutableInteractionSource() }
                        ),
                    contentAlignment = Alignment.Center
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Icon(
                            Icons.Default.QrCode,
                            contentDescription = null,
                            tint = MuseumPrimary,
                            modifier = Modifier.size(80.dp)
                        )
                        Spacer(modifier = Modifier.height(16.dp))
                        Text(
                            text = "Tap to scan",
                            color = MuseumPrimary,
                            fontSize = 20.sp,
                            fontWeight = FontWeight.Bold
                        )
                    }
                }
            }
        }

        // Back Button
        IconButton(
            onClick = onBackClick,
            modifier = Modifier
                .padding(top = 54.dp, start = 16.dp)
                .align(Alignment.TopStart)
        ) {
            Icon(
                Icons.AutoMirrored.Filled.ArrowBack,
                contentDescription = "Back",
                tint = MuseumPrimary
            )
        }

        // 3. Top Title
        Text(
            text = "Scan QR Code",
            color = MuseumPrimary,
            fontSize = 32.sp,
            fontWeight = FontWeight.Bold,
            fontFamily = FontFamily.Serif,
            modifier = Modifier
                .padding(top = 60.dp, start = 72.dp)
                .align(Alignment.TopStart)
        )

        // 4. Bottom Buttons Container
        Column(
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth()
                .padding(bottom = 60.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(16.dp)
        ) {
            // "Tải từ máy" Button
            Button(
                onClick = { /* Handle Gallery Pick */ },
                colors = ButtonDefaults.buttonColors(containerColor = MuseumPrimary),
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier
                    .fillMaxWidth(0.8f)
                    .height(56.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.Center
                ) {
                    Icon(Icons.Default.Image, contentDescription = null, tint = Color.White)
                    Spacer(modifier = Modifier.width(12.dp))
                    Text(
                        "Upload from gallery",
                        color = Color.White,
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
            }

            // "Tự nhập mã" Button
            Button(
                onClick = onManualInputClick,
                colors = ButtonDefaults.buttonColors(containerColor = Color.Transparent),
                elevation = null,
                modifier = Modifier
                    .fillMaxWidth(0.8f)
                    .height(48.dp)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.Center
                ) {
                    Icon(Icons.Default.Grid3x3, contentDescription = null, tint = MuseumOnSurface)
                    Spacer(modifier = Modifier.width(12.dp))
                    Text(
                        "Enter code manually",
                        color = MuseumOnSurface,
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Bold
                    )
                }
            }


        }
    }
}

@Composable
fun ScannerOverlay(isScanning: Boolean = true) {
    // Animation for the scanning line
    val infiniteTransition = rememberInfiniteTransition(label = "scan")
    val scanLineYPosition by if (isScanning) {
        infiniteTransition.animateFloat(
            initialValue = 0.1f,
            targetValue = 0.9f,
            animationSpec = infiniteRepeatable(
                animation = tween(2000, easing = FastOutSlowInEasing),
                repeatMode = RepeatMode.Reverse
            ), label = "scan_line"
        )
    } else {
        remember { mutableStateOf(0.1f) }
    }

    Box(
        modifier = Modifier
            .fillMaxSize()
            // graphicsLayer with Offscreen strategy is REQUIRED for BlendMode.Clear to work
            .graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen }
    ) {
        Canvas(modifier = Modifier.fillMaxSize()) {
            val canvasWidth = size.width
            val canvasHeight = size.height
            
            val boxSize = canvasWidth * 0.8f
            val left = (canvasWidth - boxSize) / 2
            val top = (canvasHeight - boxSize) / 2.5f // Shifted up slightly like in image
            val right = left + boxSize
            val bottom = top + boxSize

            // 1. Draw the light background overlay over EVERYTHING
            drawRect(
                color = MuseumSurface,
                topLeft = Offset(0f, 0f),
                size = Size(canvasWidth, canvasHeight)
            )

            // 2. Punch the transparent hole in the middle
            drawRoundRect(
                color = Color.Transparent,
                topLeft = Offset(left, top),
                size = Size(boxSize, boxSize),
                cornerRadius = CornerRadius(60f, 60f),
                blendMode = BlendMode.Clear // This is the magic!
            )

            // 3. Draw the 4 corner brackets
            val cornerLength = 80f
            val cornerStroke = Stroke(width = 16f)
            val bracketColor = MuseumPrimary

            // Top Left
            drawPath(Path().apply {
                moveTo(left - 10f, top + cornerLength)
                lineTo(left - 10f, top - 10f)
                lineTo(left + cornerLength, top - 10f)
            }, color = bracketColor, style = cornerStroke)

            // Top Right
            drawPath(Path().apply {
                moveTo(right + 10f - cornerLength, top - 10f)
                lineTo(right + 10f, top - 10f)
                lineTo(right + 10f, top + cornerLength)
            }, color = bracketColor, style = cornerStroke)

            // Bottom Left
            drawPath(Path().apply {
                moveTo(left - 10f, bottom - cornerLength)
                lineTo(left - 10f, bottom + 10f)
                lineTo(left + cornerLength, bottom + 10f)
            }, color = bracketColor, style = cornerStroke)

            // Bottom Right
            drawPath(Path().apply {
                moveTo(right + 10f, bottom - cornerLength)
                lineTo(right + 10f, bottom + 10f)
                lineTo(right + 10f - cornerLength, bottom + 10f)
            }, color = bracketColor, style = cornerStroke)

            // 4. Draw the animated scanning line
            if (isScanning) {
                val currentLineY = top + (boxSize * scanLineYPosition)
                drawLine(
                    color = MuseumPrimary.copy(alpha = 0.8f),
                    start = Offset(left + 20f, currentLineY),
                    end = Offset(right - 20f, currentLineY),
                    strokeWidth = 4f
                )
            }
            
            // 5. Draw the static center QR icon (optional, matching image)
            // Note: Drawing a complex icon on canvas is hard, usually we'd use a separate Box
        }
    }
}

@Composable
fun CameraPreviewBackground(onQrScanned: (String) -> Unit) {
    if (LocalInspectionMode.current) {
        // CameraX cannot be initialized in Preview mode. 
        // We display a placeholder instead to avoid IllegalStateException.
        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(Color.Black),
            contentAlignment = Alignment.Center
        ) {
            Text(
                "Camera Preview Placeholder", 
                color = Color.White,
                modifier = Modifier.padding(bottom = 120.dp) // Align with the shifted hole
            )
        }
        return
    }

    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    val cameraProviderFuture = remember { ProcessCameraProvider.getInstance(context) }
    
    // 🔥 Prevent multiple scans triggering simultaneously
    var isScanned by remember { mutableStateOf(false) }

    AndroidView(
        modifier = Modifier.fillMaxSize(),
        factory = { ctx ->
            val previewView = PreviewView(ctx)
            val executor = ContextCompat.getMainExecutor(ctx)

            cameraProviderFuture.addListener({
                val cameraProvider = cameraProviderFuture.get()

                // 1. The Camera Preview setup
                val preview = androidx.camera.core.Preview.Builder().build().also {
                    it.setSurfaceProvider(previewView.surfaceProvider)
                }

                // 2. The Image Analyzer setup utilizing your new ZXing logic
                val imageAnalysis = ImageAnalysis.Builder()
                    .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
                    .build()

                imageAnalysis.setAnalyzer(
                    executor,
                    ZxingQrCodeAnalyzer { result ->
                        // Only trigger if a QR code is actually found and we haven't scanned yet
                        if (!isScanned && result.text.isNotEmpty()) {
                            isScanned = true
                            onQrScanned(result.text)
                        }
                    }
                )

                try {
                    cameraProvider.unbindAll()

                    // 3. Bind BOTH the preview and the analyzer to the lifecycle
                    cameraProvider.bindToLifecycle(
                        lifecycleOwner,
                        CameraSelector.DEFAULT_BACK_CAMERA,
                        preview,
                        imageAnalysis
                    )
                } catch (e: Exception) {
                    Log.e("QrScanner", "Camera binding failed", e)
                }
            }, executor)

            previewView
        }
    )
}

@Preview(showBackground = true, showSystemUi = true)
@Composable
fun QrScannerScreenPreview() {
    QrScannerScreen(
        onBackClick = {},
        onQrScanned = {},
        onManualInputClick = {}
    )
}

@Preview(showBackground = true)
@Composable
fun ScannerOverlayPreview() {
    Box(modifier = Modifier.fillMaxSize().background(Color.Gray)) {
        ScannerOverlay(isScanning = true)
    }
}