import Foundation
import AVFoundation

final class SpeechService {
    private let synthesizer = AVSpeechSynthesizer()
    
    func speak(_ text: String) {
        let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        
        stop()
        
        let utterance = AVSpeechUtterance(string: trimmed)
        utterance.rate = 0.5
        utterance.voice = AVSpeechSynthesisVoice(language: "vi-VN")
        synthesizer.speak(utterance)
    }
    
    func stop() {
        if synthesizer.isSpeaking {
            synthesizer.stopSpeaking(at: .immediate)
        }
    }
}
