import SwiftUI

struct ArtworkDetailView: View {
    @Environment(\.dismiss) private var dismiss
    
    @State private var viewModel: ArtworkDetailViewModel
    @State private var journeyViewModel = JourneyViewModel()
    @State private var isSpeaking = false
    
    @State private var showTranscript = false
    @State private var showImageViewer = false
    @State private var showQRSheet = false
    
    private let speechService = SpeechService()
    private let allArtworks = MuseumMockData.artworks
    
    init(artwork: Artwork) {
        _viewModel = State(initialValue: ArtworkDetailViewModel(artwork: artwork))
    }
    
    var body: some View {
        ZStack {
            AppColors.background
                .ignoresSafeArea()
            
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
                    }
                    
                    ArtworkPrimaryActions(
                        isSpeaking: isSpeaking,
                        onPlayTap: {
                            if isSpeaking {
                                speechService.stop()
                                isSpeaking = false
                            } else {
                                speechService.speak(viewModel.summaryText)
                                isSpeaking = true
                            }
                        },
                        onSaveTap: {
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
                        isSpeaking = false
                        viewModel.updateArtwork(selectedArtwork)
                        viewModel.loadRecommendations(
                            journeyViewModel: journeyViewModel,
                            allArtworks: allArtworks
                        )
                    }
                    
                    Spacer(minLength: 120)
                }
                .padding(.horizontal, 24)
                .padding(.top, 22)
            }
        }
        .toolbar(.hidden, for: .navigationBar)
        .onAppear {
            viewModel.loadRecommendations(
                journeyViewModel: journeyViewModel,
                allArtworks: allArtworks
            )
        }
        .onDisappear {
            speechService.stop()
            isSpeaking = false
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
}

#Preview {
    ArtworkDetailView(artwork: MuseumMockData.artworks[0])
}
