import Foundation
import Observation

@Observable
final class TranscriptPlaybackViewModel {
    var currentTime: Double = 0
    var isPlaying = false
    
    let segments: [TranscriptSegment]
    
    init(segments: [TranscriptSegment]) {
        self.segments = segments
    }
    
    var activeSegmentIndex: Int? {
        segments.firstIndex { segment in
            currentTime >= segment.startTime && currentTime < segment.endTime
        }
    }
    
    func updateCurrentTime(_ time: Double) {
        currentTime = time
    }
}
