import SwiftUI

struct TranscriptView: View {
    @Environment(\.dismiss) private var dismiss
    
    let artwork: Artwork
    
    @State private var timer: Timer?
    @State private var hasStarted = false
    @State private var viewModel: TranscriptPlaybackViewModel
    
    init(artwork: Artwork) {
        self.artwork = artwork
        
        let segments = [
            TranscriptSegment(
                text: "Thiếu nữ bên hoa huệ is one of the most celebrated works in Vietnamese modern art.",
                startTime: 0,
                endTime: 3.2
            ),
            TranscriptSegment(
                text: "Painted by Tô Ngọc Vân, the artwork is widely admired for its refined composition and calm emotional atmosphere.",
                startTime: 3.2,
                endTime: 7.0
            ),
            TranscriptSegment(
                text: "The figure is rendered with softness and restraint, creating a sense of elegance that feels both intimate and timeless.",
                startTime: 7.0,
                endTime: 11.2
            ),
            TranscriptSegment(
                text: "Its delicate tones, graceful posture, and quiet presence make the painting especially memorable for viewers.",
                startTime: 11.2,
                endTime: 14.8
            ),
            TranscriptSegment(
                text: "Today, the work remains an important symbol of beauty, sensitivity, and the development of modern Vietnamese painting.",
                startTime: 14.8,
                endTime: 19.2
            )
        ]
        
        _viewModel = State(
            initialValue: TranscriptPlaybackViewModel(segments: segments)
        )
    }
    
    var body: some View {
        ZStack {
            AppColors.background
                .ignoresSafeArea()
            
            VStack(spacing: 0) {
                VStack(spacing: 0) {
                    HStack {
                        BackButtonView {
                            dismiss()
                        }
                        Spacer()
                    }
                    .padding(.leading, 12)
                    .padding(.trailing, 24)
                    .padding(.top, 22)
                    .padding(.bottom, 12)
                    
                    VStack(alignment: .leading, spacing: 6) {
                        Text(artwork.title)
                            .font(AppFonts.heading(26))
                            .foregroundStyle(AppColors.title)
                        
                        Text(artwork.artist!.name)
                            .font(AppFonts.medium(15))
                            .foregroundStyle(AppColors.mutedText)
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .padding(.horizontal, 24)
                    .padding(.bottom, 8)
                }
                
                HighlightedTranscriptView(
                    segments: viewModel.segments,
                    activeIndex: viewModel.activeSegmentIndex
                )
            }
        }
        .toolbar(.hidden, for: .navigationBar)
        .onAppear {
            guard !hasStarted else { return }
            hasStarted = true
            
            DispatchQueue.main.asyncAfter(deadline: .now() + 0.5) {
                startDemo()
            }
        }
        .onDisappear {
            stopDemo()
        }
    }
    
    private func startDemo() {
        stopDemo()
        viewModel.currentTime = 0
        viewModel.isPlaying = true
        
        let totalDuration = viewModel.segments.last?.endTime ?? 0
        
        timer = Timer.scheduledTimer(withTimeInterval: 0.12, repeats: true) { _ in
            viewModel.currentTime += 0.12
            
            if viewModel.currentTime >= totalDuration {
                stopDemo()
            }
        }
    }
    
    private func stopDemo() {
        timer?.invalidate()
        timer = nil
        viewModel.isPlaying = false
    }
}
