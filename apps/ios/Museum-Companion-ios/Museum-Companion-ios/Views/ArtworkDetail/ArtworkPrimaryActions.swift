import SwiftUI

struct ArtworkPrimaryActions: View {
    let isSpeaking: Bool
    let isSaved: Bool
    let onPlayTap: () -> Void
    let onSaveTap: () -> Void
    let onTranscriptTap: () -> Void
    let onQRTap: () -> Void
    
    var body: some View {
        VStack(spacing: 12) {
            HStack(spacing: 12) {
                Button(action: onPlayTap) {
                    Label(
                        isSpeaking ? "Replay" : "Play Description",
                        systemImage: isSpeaking ? "arrow.counterclockwise" : "speaker.wave.2.fill"
                    )
                    .font(AppFonts.semibold(14))
                    .foregroundStyle(.white)
                    .lineLimit(1)
                    .minimumScaleFactor(0.82)
                    .frame(maxWidth: .infinity)
                    .frame(height: 46)
                    .background(AppColors.title)
                    .clipShape(RoundedRectangle(cornerRadius: 10))
                }
                
                Button(action: onSaveTap) {
                    Label(
                        isSaved ? "Saved" : "Save",
                        systemImage: isSaved ? "bookmark.fill" : "bookmark"
                    )
                        .font(AppFonts.semibold(14))
                        .foregroundStyle(AppColors.title)
                        .lineLimit(1)
                        .minimumScaleFactor(0.82)
                        .frame(width: 102, height: 46)
                        .background(Color.white.opacity(0.75))
                        .clipShape(RoundedRectangle(cornerRadius: 10))
                }
            }
            
            HStack(spacing: 12) {
                secondaryButton(title: "Transcript", systemImage: "doc.text", action: onTranscriptTap)
                secondaryButton(title: "QR", systemImage: "qrcode", action: onQRTap)
            }
        }
    }
    
    private func secondaryButton(title: String, systemImage: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Label(title, systemImage: systemImage)
                .font(AppFonts.body(13))
                .foregroundStyle(.black.opacity(0.85))
                .lineLimit(1)
                .minimumScaleFactor(0.86)
                .frame(maxWidth: .infinity)
                .frame(height: 42)
                .background(Color.white.opacity(0.65))
                .clipShape(RoundedRectangle(cornerRadius: 10))
        }
    }
}
