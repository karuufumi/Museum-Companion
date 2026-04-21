import Foundation

struct TranscriptSegment: Identifiable, Hashable {
    let id = UUID()
    let text: String
    let startTime: Double
    let endTime: Double
}
