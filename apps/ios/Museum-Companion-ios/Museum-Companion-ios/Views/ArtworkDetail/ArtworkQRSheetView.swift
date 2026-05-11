import SwiftUI
import CoreImage.CIFilterBuiltins

struct ArtworkQRSheetView: View {
    let artwork: Artwork
    
    private let context = CIContext()
    private let filter = CIFilter.qrCodeGenerator()
    
    var body: some View {
        VStack(spacing: 18) {
            Capsule()
                .fill(Color.gray.opacity(0.35))
                .frame(width: 42, height: 5)
                .padding(.top, 8)
            
            VStack(alignment: .leading, spacing: 6) {
                Text("Artwork QR")
                    .font(AppFonts.body(12))
                    .foregroundStyle(AppColors.mutedText)
                
                Text(artwork.title)
                    .font(AppFonts.headingMedium(24))
                    .foregroundStyle(AppColors.title)
                
                Text(artwork.location)
                    .font(AppFonts.body(14))
                    .foregroundStyle(AppColors.mutedText)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            
            if let qrImage = generateQRCode(from: artworkLookupCode) {
                Image(uiImage: qrImage)
                    .interpolation(.none)
                    .resizable()
                    .scaledToFit()
                    .frame(width: 210, height: 210)
                    .padding(14)
                    .background(Color.white)
                    .clipShape(RoundedRectangle(cornerRadius: 14))
            }
            
            VStack(spacing: 4) {
                Text(artworkLookupCode)
                    .font(AppFonts.body(12))
                    .foregroundStyle(AppColors.mutedText)
                    .multilineTextAlignment(.center)
                
                Text(artwork.title)
                    .font(AppFonts.semibold(18))
                    .foregroundStyle(AppColors.title)
                
                Text(artwork.location)
                    .font(AppFonts.body(13))
                    .foregroundStyle(AppColors.mutedText)
            }
            
            Spacer(minLength: 0)
        }
        .padding(.horizontal, 24)
        .padding(.bottom, 24)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .background(AppColors.background)
    }

    private var artworkLookupCode: String {
        let qrCode = artwork.qrCode?.trimmingCharacters(in: .whitespacesAndNewlines)
        if let qrCode, !qrCode.isEmpty {
            return qrCode
        }

        return artwork.id
    }
    
    private func generateQRCode(from string: String) -> UIImage? {
        let data = Data(string.utf8)
        filter.setValue(data, forKey: "inputMessage")
        filter.correctionLevel = "M"
        
        guard let outputImage = filter.outputImage else { return nil }
        let scaled = outputImage.transformed(by: CGAffineTransform(scaleX: 10, y: 10))
        
        guard let cgimg = context.createCGImage(scaled, from: scaled.extent) else { return nil }
        return UIImage(cgImage: cgimg)
    }
}
