import SwiftUI

struct HighlightedTranscriptView: View {
    let segments: [TranscriptSegment]
    let activeIndex: Int?
    
    var body: some View {
        ScrollViewReader { proxy in
            ScrollView(showsIndicators: false) {
                VStack(alignment: .leading, spacing: 26) {
                    ForEach(Array(segments.enumerated()), id: \.element.id) { index, segment in
                        Text(segment.text)
                            .font(AppFonts.body(21))
                            .fontWeight(index == activeIndex ? .semibold : .regular)
                            .foregroundStyle(index == activeIndex ? AppColors.title : .gray.opacity(0.42))
                            .opacity(index == activeIndex ? 1.0 : 0.72)
                            .lineSpacing(6)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .scaleEffect(index == activeIndex ? 1.02 : 1.0, anchor: .leading)
                            .id(index)
                            .animation(.easeInOut(duration: 0.28), value: activeIndex)
                    }
                }
                .padding(.horizontal, 24)
                .padding(.top, 18)
                .padding(.bottom, 140)
            }
            .onChange(of: activeIndex) { _, newValue in
                guard let newValue else { return }
                withAnimation(.easeInOut(duration: 0.35)) {
                    proxy.scrollTo(newValue, anchor: .center)
                }
            }
        }
    }
}
