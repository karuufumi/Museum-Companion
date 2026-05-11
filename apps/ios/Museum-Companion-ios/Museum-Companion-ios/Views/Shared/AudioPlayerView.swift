import SwiftUI

struct AudioPlayerView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var speechService = SpeechService.shared

    var body: some View {
        NavigationStack {
            ZStack {
                AppColors.background
                    .ignoresSafeArea()

                GeometryReader { proxy in
                    let contentWidth = max(proxy.size.width - 48, 0)

                    ScrollView(showsIndicators: false) {
                        VStack(alignment: .leading, spacing: 20) {
                            HStack {
                                Button {
                                    dismiss()
                                } label: {
                                    Image(systemName: "chevron.down")
                                        .font(.system(size: 20, weight: .semibold))
                                        .foregroundStyle(.black.opacity(0.82))
                                        .frame(width: 42, height: 42)
                                }
                                .buttonStyle(.plain)

                                Spacer()
                            }

                            playerImage(width: contentWidth)

                            VStack(alignment: .leading, spacing: 6) {
                                Text("Artwork")
                                    .font(AppFonts.body(12))
                                    .foregroundStyle(AppColors.mutedText)

                                Text(speechService.title ?? "Audio guide")
                                    .font(AppFonts.heading(24))
                                    .foregroundStyle(.black.opacity(0.92))
                                    .lineLimit(3)
                                    .fixedSize(horizontal: false, vertical: true)

                                Text(speechService.subtitle ?? "Museum Companion")
                                    .font(AppFonts.body(14))
                                    .foregroundStyle(AppColors.mutedText)
                                    .lineLimit(2)
                            }
                            .frame(width: contentWidth, alignment: .leading)

                            progressSection
                                .frame(width: contentWidth)

                            controls
                                .frame(width: contentWidth)

                            HStack(spacing: 24) {
                                playerAction(icon: "photo", title: "Pictures")

                                if let artwork = speechService.artwork {
                                    NavigationLink {
                                        TranscriptView(artwork: artwork)
                                    } label: {
                                        playerAction(icon: "doc.text", title: "Transcript")
                                    }
                                    .buttonStyle(.plain)
                                } else {
                                    playerAction(icon: "doc.text", title: "Transcript")
                                        .opacity(0.45)
                                }

                                playerAction(icon: "qrcode", title: "QR")
                            }
                            .frame(width: contentWidth)
                            .padding(.top, 8)

                            Spacer(minLength: 40)
                        }
                        .frame(width: contentWidth, alignment: .leading)
                        .padding(.horizontal, 24)
                        .padding(.top, 34)
                        .padding(.bottom, 28)
                    }
                }
            }
            .toolbar(.hidden, for: .navigationBar)
        }
    }

    private func playerImage(width: CGFloat) -> some View {
        AsyncImage(url: speechService.imageUrl.flatMap(URL.init(string:))) { phase in
            switch phase {
            case .success(let image):
                image
                    .resizable()
                    .scaledToFill()
            default:
                ZStack {
                    Rectangle()
                        .fill(Color.gray.opacity(0.18))

                    Image(systemName: "photo")
                        .font(.system(size: 42))
                        .foregroundStyle(.gray)
                }
            }
        }
        .frame(width: width, height: 250)
        .clipped()
        .clipShape(RoundedRectangle(cornerRadius: 0))
    }

    private var progressSection: some View {
        VStack(spacing: 8) {
            GeometryReader { proxy in
                ZStack(alignment: .leading) {
                    Capsule()
                        .fill(Color.black.opacity(0.18))
                        .frame(height: 4)

                    Capsule()
                        .fill(.black.opacity(0.78))
                        .frame(width: proxy.size.width * progressRatio, height: 4)
                }
            }
            .frame(height: 4)

            HStack {
                Text(timeText(speechService.currentTime))
                Spacer()
                Text("-\(timeText(max(speechService.totalDuration - speechService.currentTime, 0)))")
            }
            .font(AppFonts.body(11))
            .foregroundStyle(.black.opacity(0.78))
        }
    }

    private var controls: some View {
        HStack(spacing: 24) {
            Button {
                speechService.replay()
            } label: {
                Image(systemName: "backward.end.fill")
                    .font(.system(size: 18, weight: .semibold))
            }

            Button {
                speechService.skipBackward()
            } label: {
                Image(systemName: "gobackward.5")
                    .font(.system(size: 22, weight: .semibold))
            }

            Button {
                speechService.togglePlayPause()
            } label: {
                Image(systemName: speechService.isPlaying ? "pause.fill" : "play.fill")
                    .font(.system(size: 24, weight: .bold))
                    .foregroundStyle(.white)
                    .frame(width: 54, height: 54)
                    .background(.black.opacity(0.86))
                    .clipShape(Circle())
            }

            Button {
                speechService.skipForward()
            } label: {
                Image(systemName: "goforward.5")
                    .font(.system(size: 22, weight: .semibold))
            }

            Button {
                speechService.skipForward(seconds: max(speechService.totalDuration, 1))
            } label: {
                Image(systemName: "forward.end.fill")
                    .font(.system(size: 18, weight: .semibold))
            }
        }
        .foregroundStyle(.black.opacity(0.86))
    }

    private func playerAction(icon: String, title: String) -> some View {
        VStack(spacing: 6) {
            Image(systemName: icon)
                .font(.system(size: 20, weight: .semibold))

            Text(title)
                .font(AppFonts.body(11))
        }
        .foregroundStyle(.black.opacity(0.82))
        .frame(maxWidth: .infinity)
        .lineLimit(1)
        .minimumScaleFactor(0.82)
    }

    private var progressRatio: Double {
        guard speechService.totalDuration > 0 else {
            return 0
        }

        return min(max(speechService.currentTime / speechService.totalDuration, 0), 1)
    }

    private func timeText(_ seconds: Double) -> String {
        let totalSeconds = max(Int(seconds), 0)
        return "\(totalSeconds / 60):\(String(format: "%02d", totalSeconds % 60))"
    }
}
