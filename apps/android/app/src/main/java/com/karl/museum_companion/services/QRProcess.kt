package com.karl.museum_companion.services

import android.graphics.ImageFormat
import androidx.annotation.OptIn
import androidx.camera.core.ExperimentalGetImage
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.ImageProxy
import com.google.zxing.BinaryBitmap
import com.google.zxing.MultiFormatReader
import com.google.zxing.NotFoundException
import com.google.zxing.PlanarYUVLuminanceSource
import com.google.zxing.Result
import com.google.zxing.common.HybridBinarizer

class ZxingQrCodeAnalyzer(
    private val onQrCodesDetected: (qrCode: Result) -> Unit
) : ImageAnalysis.Analyzer {

    companion object {
        val reader = MultiFormatReader()
    }

    @OptIn(ExperimentalGetImage::class)
    override fun analyze(imageProxy: ImageProxy) {
        // In modern CameraX, rotation degrees are pulled directly from the imageInfo
        val rotationDegrees = imageProxy.imageInfo.rotationDegrees

        try {
            imageProxy.image?.let { image ->
                if ((image.format == ImageFormat.YUV_420_888
                            || image.format == ImageFormat.YUV_422_888
                            || image.format == ImageFormat.YUV_444_888)
                    && image.planes.size == 3
                ) {
                    val buffer = image.planes[0].buffer
                    val bytes = ByteArray(buffer.capacity())
                    buffer.get(bytes)

                    val rotatedImage = RotatedImage(bytes, imageProxy.width, imageProxy.height)

                    // Apply the manual rotation math
                    rotateImageArray(rotatedImage, rotationDegrees)

                    val source = PlanarYUVLuminanceSource(
                        rotatedImage.byteArray,
                        rotatedImage.width,
                        rotatedImage.height,
                        0,
                        0,
                        rotatedImage.width,
                        rotatedImage.height,
                        false
                    )

                    val binarizer = HybridBinarizer(source)
                    val binaryBitmap = BinaryBitmap(binarizer)

                    try {
                        val result = reader.decode(binaryBitmap)
                        onQrCodesDetected(result)
                    } catch (e: NotFoundException) {
                        // Safe to ignore, no QR found in this frame
                    }
                }
            }
        } catch (ise: IllegalStateException) {
            ise.printStackTrace()
        } finally {
            imageProxy.close()
        }
    }

    private fun rotateImageArray(imageToRotate: RotatedImage, rotationDegrees: Int) {
        if (rotationDegrees == 0) return
        if (rotationDegrees % 90 != 0) return

        val width = imageToRotate.width
        val height = imageToRotate.height

        val rotatedData = ByteArray(imageToRotate.byteArray.size)
        for (y in 0 until height) {
            for (x in 0 until width) {
                when (rotationDegrees) {
                    90 -> rotatedData[x * height + height - y - 1] =
                        imageToRotate.byteArray[x + y * width]
                    180 -> rotatedData[width * (height - y - 1) + width - x - 1] =
                        imageToRotate.byteArray[x + y * width]
                    270 -> rotatedData[y + x * height] =
                        imageToRotate.byteArray[y * width + width - x - 1]
                }
            }
        }

        imageToRotate.byteArray = rotatedData

        if (rotationDegrees != 180) {
            imageToRotate.height = width
            imageToRotate.width = height
        }
    }
}

private data class RotatedImage(var byteArray: ByteArray, var width: Int, var height: Int)