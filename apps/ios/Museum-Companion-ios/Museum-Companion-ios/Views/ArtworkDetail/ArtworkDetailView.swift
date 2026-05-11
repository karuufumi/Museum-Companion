import SwiftData
import SwiftUI

struct ArtworkDetailView: View {
    @Environment(\.dismiss) private var dismiss
    @Environment(\.modelContext) private var modelContext
    
    @State private var viewModel: ArtworkDetailViewModel
    @State private var journeyViewModel = JourneyViewModel()
    @State private var isSaved = false
    @State private var speechService = SpeechService.shared
    
    @State private var showTranscript = false
    @State private var showImageViewer = false
    @State private var showQRSheet = false
    
    private let allArtworks = MuseumMockData.artworks

    private var isCurrentArtworkPlaying: Bool {
        speechService.isPlaying && speechService.artworkId == viewModel.artwork.id
    }
    
    init(artwork: Artwork) {
        _viewModel = State(initialValue: ArtworkDetailViewModel(artwork: artwork))
    }
    
    var body: some View {
        ZStack {
            AppColors.background
                .ignoresSafeArea()
            
            GeometryReader { proxy in
                ScrollView(showsIndicators: false) {
                    VStack(alignment: .leading, spacing: 22) {
                        BackButtonView {
                            dismiss()
                        }

                        ArtworkHeroHeader(artwork: viewModel.artwork)
                            .onTapGesture {
                                showImageViewer = true
                            }

                        VStack(alignment: .leading, spacing: 10) {
                            Text("Overview")
                                .font(AppFonts.semibold(18))
                                .foregroundStyle(.black.opacity(0.9))

                            Text(viewModel.summaryText)
                                .font(AppFonts.body(15))
                                .foregroundStyle(AppColors.mutedText)
                                .lineSpacing(4)
                                .lineLimit(5)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)

                        ArtworkPrimaryActions(
                            isSpeaking: isCurrentArtworkPlaying,
                            isSaved: isSaved,
                            onPlayTap: {
                                if speechService.artworkId == viewModel.artwork.id,
                                   speechService.hasActivePlayback {
                                    speechService.replay()
                                } else {
                                    speechService.speakArtwork(
                                        viewModel.artwork,
                                        text: viewModel.summaryText
                                    )
                                }
                            },
                            onSaveTap: {
                                toggleSavedArtwork()
                            },
                            onTranscriptTap: {
                                showTranscript = true
                            },
                            onQRTap: {
                                showQRSheet = true
                            }
                        )

                        RecommendedArtworkSection(
                            recommendations: viewModel.recommendations
                        ) { selectedArtwork in
                            speechService.stop()
                            viewModel.updateArtwork(selectedArtwork)
                            viewModel.loadRecommendations(
                                journeyViewModel: journeyViewModel,
                                allArtworks: allArtworks
                            )
                            refreshSavedState()
                        }

                        Spacer(minLength: speechService.hasActivePlayback ? 190 : 120)
                    }
                    .frame(width: max(proxy.size.width - 48, 0), alignment: .leading)
                    .padding(.horizontal, 24)
                    .padding(.top, 22)
                }
            }
        }
        .toolbar(.hidden, for: .navigationBar)
        .onAppear {
            viewModel.loadRecommendations(
                journeyViewModel: journeyViewModel,
                allArtworks: allArtworks
            )
            refreshSavedState()
        }
        .navigationDestination(isPresented: $showTranscript) {
            TranscriptView(artwork: viewModel.artwork)
        }
        .navigationDestination(isPresented: $showImageViewer) {
            ArtworkImageViewer(artwork: viewModel.artwork)
        }
        .sheet(isPresented: $showQRSheet) {
            ArtworkQRSheetView(artwork: viewModel.artwork)
                .presentationDetents([.fraction(0.55), .medium])
                .presentationDragIndicator(.visible)
                .presentationCornerRadius(24)
        }
    }

    private func refreshSavedState() {
        do {
            let repository = SavedItemsRepository(modelContext: modelContext)
            isSaved = try repository.isArtworkSaved(viewModel.artwork)
        } catch {
            isSaved = false
        }
    }

    private func toggleSavedArtwork() {
        do {
            let repository = SavedItemsRepository(modelContext: modelContext)
            isSaved = try repository.toggleArtwork(viewModel.artwork)
        } catch {
            isSaved = false
        }
    }
}

#Preview {
    ArtworkDetailView(artwork: MuseumMockData.artworks[0])
}
