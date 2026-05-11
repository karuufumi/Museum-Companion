import SwiftUI

struct AudioMiniPlayerView: View {
    @State private var speechService = SpeechService.shared
    @State private var showPlayer = false

    var body: some View {
        if speechService.hasActivePlayback {
            HStack(spacing: 12) {
                Image(systemName: "waveform")
                    .font(.system(size: 18, weight: .semibold))
                    .foregroundStyle(AppColors.accent)
                    .frame(width: 34, height: 34)
                    .background(AppColors.title)
                    .clipShape(Circle())

                VStack(alignment: .leading, spacing: 4) {
                    Text(speechService.title ?? "Audio guide")
                        .font(AppFonts.semibold(13))
                        .foregroundStyle(AppColors.title)
                        .lineLimit(1)
                        .minimumScaleFactor(0.82)

                    Text(speechService.subtitle ?? "Playing")
                        .font(AppFonts.body(11))
                        .foregroundStyle(AppColors.mutedText)
                        .lineLimit(1)
                }
                .frame(maxWidth: .infinity, alignment: .leading)

                Spacer()

                Button {
                    speechService.togglePlayPause()
                } label: {
                    Image(systemName: speechService.isPlaying ? "pause.fill" : "play.fill")
                        .font(.system(size: 15, weight: .semibold))
                        .foregroundStyle(.white)
                        .frame(width: 34, height: 34)
                        .background(AppColors.title)
                        .clipShape(Circle())
                }
                .buttonStyle(.plain)

                Button {
                    speechService.stop()
                } label: {
                    Image(systemName: "xmark")
                        .font(.system(size: 13, weight: .semibold))
                        .foregroundStyle(AppColors.mutedText)
                        .frame(width: 30, height: 30)
                }
                .buttonStyle(.plain)
            }
            .contentShape(RoundedRectangle(cornerRadius: 16))
            .frame(maxWidth: .infinity)
            .onTapGesture {
                showPlayer = true
            }
            .padding(.horizontal, 14)
            .padding(.vertical, 10)
            .background(AppColors.navBackground)
            .overlay(alignment: .bottom) {
                progressBar
            }
            .overlay {
                RoundedRectangle(cornerRadius: 16)
                    .stroke(AppColors.accent.opacity(0.25), lineWidth: 1)
            }
            .clipShape(RoundedRectangle(cornerRadius: 16))
            .shadow(color: .black.opacity(0.12), radius: 12, x: 0, y: 6)
            .padding(.horizontal, 18)
            .padding(.bottom, 8)
            .transition(.move(edge: .bottom).combined(with: .opacity))
            .sheet(isPresented: $showPlayer) {
                AudioPlayerView()
                    .presentationDetents([.large])
                    .presentationDragIndicator(.visible)
            }
        }
    }

    private var progressBar: some View {
        GeometryReader { proxy in
            let ratio = progressRatio

            ZStack(alignment: .leading) {
                Rectangle()
                    .fill(AppColors.searchBackground)

                Rectangle()
                    .fill(AppColors.accent)
                    .frame(width: proxy.size.width * ratio)
            }
        }
        .frame(height: 3)
    }

    private var progressRatio: Double {
        guard speechService.totalDuration > 0 else {
            return 0
        }

        return min(max(speechService.currentTime / speechService.totalDuration, 0), 1)
    }
}
