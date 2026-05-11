import SwiftUI

struct TourSessionView: View {
    @Environment(\.dismiss) private var dismiss
    @State private var speechService = SpeechService.shared
    @State private var currentStopIndex: Int

    let tour: Tour

    init(tour: Tour) {
        self.tour = tour
        _currentStopIndex = State(initialValue: Self.savedStopIndex(for: tour))
    }

    private var artworks: [Artwork] {
        tour.artworks
    }

    private var currentArtwork: Artwork? {
        guard artworks.indices.contains(currentStopIndex) else {
            return nil
        }

        return artworks[currentStopIndex]
    }

    private var isFirstStop: Bool {
        currentStopIndex <= 0
    }

    private var isLastStop: Bool {
        currentStopIndex >= artworks.count - 1
    }

    private var progressText: String {
        guard !artworks.isEmpty else {
            return "No stops"
        }

        return "Stop \(currentStopIndex + 1) of \(artworks.count)"
    }

    var body: some View {
        ZStack {
            AppColors.background
                .ignoresSafeArea()

            ScrollView(showsIndicators: false) {
                VStack(alignment: .leading, spacing: 16) {
                    header

                    if let artwork = currentArtwork {
                        stopCard(artwork)
                        sessionControls(for: artwork)
                        stopList
                    } else {
                        emptyState
                    }

                    Spacer(minLength: speechService.hasActivePlayback ? 190 : 120)
                }
                .padding(.horizontal, 24)
                .padding(.top, 22)
            }
        }
        .toolbar(.hidden, for: .navigationBar)
        .onChange(of: currentStopIndex) { _, newValue in
            Self.saveStopIndex(newValue, for: tour)
        }
    }

    private var header: some View {
        VStack(alignment: .leading, spacing: 14) {
            BackButtonView {
                dismiss()
            }

            VStack(alignment: .leading, spacing: 4) {
                Text("Tour in Progress")
                    .font(AppFonts.body(13))
                    .foregroundStyle(AppColors.mutedText)

                Text(tour.title)
                    .font(AppFonts.heading(24))
                    .foregroundStyle(AppColors.title)
                    .lineLimit(2)
                    .minimumScaleFactor(0.82)

                Text(progressText)
                    .font(AppFonts.semibold(13))
                    .foregroundStyle(AppColors.accent)
            }
        }
    }

    private func stopCard(_ artwork: Artwork) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            AppRemoteImage(
                urlString: artwork.displayImageUrl,
                height: 220,
                cornerRadius: 16,
                fallbackAssetName: artwork.fallbackImageAssetName
            )

            VStack(alignment: .leading, spacing: 6) {
                Text(artwork.title)
                    .font(AppFonts.heading(24))
                    .foregroundStyle(AppColors.title)
                    .lineLimit(3)
                    .minimumScaleFactor(0.82)

                Text(artwork.artist?.name ?? "Unknown Artist")
                    .font(AppFonts.medium(15))
                    .foregroundStyle(.black.opacity(0.82))

                Label(artwork.location, systemImage: "mappin.and.ellipse")
                    .font(AppFonts.body(13))
                    .foregroundStyle(AppColors.mutedText)
            }

            Text(artwork.artworkDescription)
                .font(AppFonts.body(14))
                .foregroundStyle(AppColors.mutedText)
                .lineSpacing(3)
                .lineLimit(4)
        }
        .padding(14)
        .background(Color.white.opacity(0.7))
        .clipShape(RoundedRectangle(cornerRadius: 18))
    }

    private func sessionControls(for artwork: Artwork) -> some View {
        VStack(spacing: 12) {
            HStack(spacing: 12) {
                Button {
                    moveToPreviousStop()
                } label: {
                    Label("Previous", systemImage: "chevron.left")
                        .font(AppFonts.semibold(14))
                        .foregroundStyle(isFirstStop ? AppColors.mutedText : AppColors.title)
                        .frame(maxWidth: .infinity)
                        .frame(height: 46)
                        .background(Color.white.opacity(isFirstStop ? 0.45 : 0.75))
                        .clipShape(RoundedRectangle(cornerRadius: 10))
                }
                .buttonStyle(.plain)
                .disabled(isFirstStop)

                Button {
                    moveToNextStop()
                } label: {
                    Label(isLastStop ? "Finish" : "Next", systemImage: isLastStop ? "checkmark" : "chevron.right")
                        .font(AppFonts.semibold(14))
                        .foregroundStyle(.white)
                        .frame(maxWidth: .infinity)
                        .frame(height: 46)
                        .background(AppColors.title)
                        .clipShape(RoundedRectangle(cornerRadius: 10))
                }
                .buttonStyle(.plain)
            }

            HStack(spacing: 12) {
                Button {
                    playAudioGuide(for: artwork)
                } label: {
                    Label(
                        speechService.artworkId == artwork.id && speechService.isPlaying ? "Playing" : "Play Audio",
                        systemImage: "speaker.wave.2.fill"
                    )
                    .font(AppFonts.semibold(14))
                    .foregroundStyle(.white)
                    .frame(maxWidth: .infinity)
                    .frame(height: 46)
                    .background(AppColors.title)
                    .clipShape(RoundedRectangle(cornerRadius: 10))
                }
                .buttonStyle(.plain)

                NavigationLink {
                    ArtworkDetailView(artwork: artwork)
                } label: {
                    Label("Artwork", systemImage: "paintpalette")
                        .font(AppFonts.semibold(14))
                        .foregroundStyle(AppColors.title)
                        .frame(maxWidth: .infinity)
                        .frame(height: 46)
                        .background(Color.white.opacity(0.75))
                        .clipShape(RoundedRectangle(cornerRadius: 10))
                }
                .buttonStyle(.plain)
            }
        }
    }

    private var stopList: some View {
        VStack(alignment: .leading, spacing: 12) {
            Text("Tour Stops")
                .font(AppFonts.semibold(17))
                .foregroundStyle(.black.opacity(0.9))

            ForEach(Array(artworks.enumerated()), id: \.element.id) { index, artwork in
                Button {
                    currentStopIndex = index
                } label: {
                    HStack(spacing: 10) {
                        Text("\(index + 1)")
                            .font(AppFonts.semibold(13))
                            .foregroundStyle(index == currentStopIndex ? .white : AppColors.title)
                            .frame(width: 28, height: 28)
                            .background(index == currentStopIndex ? AppColors.title : Color.white.opacity(0.75))
                            .clipShape(Circle())

                        VStack(alignment: .leading, spacing: 3) {
                            Text(artwork.title)
                                .font(AppFonts.semibold(14))
                                .foregroundStyle(.black.opacity(0.9))
                                .lineLimit(1)

                            Text(artwork.location)
                                .font(AppFonts.body(12))
                                .foregroundStyle(AppColors.mutedText)
                                .lineLimit(1)
                        }

                        Spacer()
                    }
                    .padding(10)
                    .background(index == currentStopIndex ? Color.white.opacity(0.9) : Color.white.opacity(0.55))
                    .clipShape(RoundedRectangle(cornerRadius: 12))
                }
                .buttonStyle(.plain)
            }
        }
        .padding(.top, 4)
    }

    private var emptyState: some View {
        Text("This tour does not have stops yet.")
            .font(AppFonts.body(14))
            .foregroundStyle(AppColors.mutedText)
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.vertical, 24)
    }

    private func moveToPreviousStop() {
        guard !isFirstStop else { return }
        speechService.stop()
        currentStopIndex -= 1
    }

    private func moveToNextStop() {
        guard !artworks.isEmpty else { return }

        if isLastStop {
            speechService.stop()
            Self.clearSavedStopIndex(for: tour)
            dismiss()
            return
        }

        speechService.stop()
        currentStopIndex += 1
    }

    private func playAudioGuide(for artwork: Artwork) {
        if speechService.artworkId == artwork.id,
           speechService.hasActivePlayback {
            speechService.replay()
        } else {
            speechService.speakArtwork(
                artwork,
                text: artwork.artworkDescription
            )
        }
    }

    private static func savedStopIndex(for tour: Tour) -> Int {
        max(UserDefaults.standard.integer(forKey: progressKey(for: tour)), 0)
    }

    private static func saveStopIndex(_ index: Int, for tour: Tour) {
        UserDefaults.standard.set(index, forKey: progressKey(for: tour))
    }

    private static func clearSavedStopIndex(for tour: Tour) {
        UserDefaults.standard.removeObject(forKey: progressKey(for: tour))
    }

    private static func progressKey(for tour: Tour) -> String {
        "tour-progress-\(tour.id)"
    }
}

#Preview {
    TourSessionView(tour: MuseumMockData.tours[0])
}
