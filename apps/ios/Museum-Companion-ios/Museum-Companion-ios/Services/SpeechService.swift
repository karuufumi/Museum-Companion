import AVFoundation
import Foundation
import Observation

@MainActor
@Observable
final class SpeechService: NSObject, AVAudioPlayerDelegate, AVSpeechSynthesizerDelegate {
    static let shared = SpeechService()

    private let synthesizer = AVSpeechSynthesizer()
    private var audioPlayer: AVAudioPlayer?
    private var progressTimer: Timer?
    private var fullText = ""
    private var suppressNextCancel = false

    private(set) var artworkId: String?
    private(set) var artwork: Artwork?
    private(set) var title: String?
    private(set) var subtitle: String?
    private(set) var imageUrl: String?
    private(set) var isPlaying = false
    private(set) var isPaused = false
    private(set) var currentTime: Double = 0
    private(set) var totalDuration: Double = 0

    var hasActivePlayback: Bool {
        title != nil
    }

    private override init() {
        super.init()
        synthesizer.delegate = self
        configureAudioSession()
    }

    func speakArtwork(_ artwork: Artwork, text: String) {
        guard let defaultAudioURL = Bundle.main.url(forResource: "AIZO", withExtension: "mp3") else {
            speakGeneratedArtworkGuide(artwork, text: text)
            return
        }

        playAudioGuide(
            url: defaultAudioURL,
            artwork: artwork,
            artworkId: artwork.id,
            title: artwork.title,
            subtitle: artwork.artist?.name ?? "Audio guide",
            imageUrl: artwork.imageUrl
        )
    }

    private func speakGeneratedArtworkGuide(_ artwork: Artwork, text: String) {
        speak(
            text,
            artwork: artwork,
            artworkId: artwork.id,
            title: artwork.title,
            subtitle: artwork.artist?.name ?? "Unknown Artist",
            imageUrl: artwork.imageUrl,
            totalDuration: estimatedDuration(for: text)
        )
    }

    func speakTranscript(
        artwork: Artwork,
        segments: [TranscriptSegment]
    ) {
        let transcriptText = segments.map(\.text).joined(separator: " ")
        let duration = segments.last?.endTime ?? estimatedDuration(for: transcriptText)

        speak(
            transcriptText,
            artwork: artwork,
            artworkId: artwork.id,
            title: artwork.title,
            subtitle: "Transcript",
            imageUrl: artwork.imageUrl,
            totalDuration: duration
        )
    }

    func togglePlayPause() {
        if isPlaying {
            pause()
        } else if isPaused {
            resume()
        } else if hasActivePlayback {
            replay()
        }
    }

    func replay() {
        guard hasActivePlayback else { return }
        seek(to: 0)
    }

    func skipBackward(seconds: Double = 5) {
        guard hasActivePlayback else { return }
        seek(to: currentTime - seconds)
    }

    func skipForward(seconds: Double = 5) {
        guard hasActivePlayback else { return }
        seek(to: currentTime + seconds)
    }

    func stop() {
        progressTimer?.invalidate()
        progressTimer = nil

        audioPlayer?.stop()
        audioPlayer = nil

        if synthesizer.isSpeaking || synthesizer.isPaused {
            synthesizer.stopSpeaking(at: .immediate)
        }

        isPlaying = false
        isPaused = false
        currentTime = 0
        totalDuration = 0
        artworkId = nil
        artwork = nil
        title = nil
        subtitle = nil
        imageUrl = nil
        fullText = ""
    }

    nonisolated func audioPlayerDidFinishPlaying(
        _ player: AVAudioPlayer,
        successfully flag: Bool
    ) {
        Task { @MainActor in
            finishPlayback()
        }
    }

    nonisolated func speechSynthesizer(
        _ synthesizer: AVSpeechSynthesizer,
        didFinish utterance: AVSpeechUtterance
    ) {
        Task { @MainActor in
            if suppressNextCancel {
                suppressNextCancel = false
                return
            }

            finishPlayback()
        }
    }

    nonisolated func speechSynthesizer(
        _ synthesizer: AVSpeechSynthesizer,
        didCancel utterance: AVSpeechUtterance
    ) {
        Task { @MainActor in
            finishPlayback()
        }
    }

    private func speak(
        _ text: String,
        artwork: Artwork,
        artworkId: String,
        title: String,
        subtitle: String,
        imageUrl: String?,
        totalDuration: Double
    ) {
        let trimmed = text.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }

        stop()
        configureAudioSession()

        self.artworkId = artworkId
        self.artwork = artwork
        self.title = title
        self.subtitle = subtitle
        self.imageUrl = imageUrl
        self.fullText = trimmed
        self.totalDuration = max(totalDuration, 1)
        currentTime = 0
        isPlaying = true
        isPaused = false

        let utterance = AVSpeechUtterance(string: trimmed)
        utterance.rate = 0.5
        utterance.voice = AVSpeechSynthesisVoice(language: "vi-VN")
        synthesizer.speak(utterance)
        startProgressTimer()
    }

    private func playAudioGuide(
        url: URL,
        artwork: Artwork,
        artworkId: String,
        title: String,
        subtitle: String,
        imageUrl: String?
    ) {
        stop()
        configureAudioSession()

        do {
            let player = try AVAudioPlayer(contentsOf: url)
            player.delegate = self
            player.prepareToPlay()
            audioPlayer = player

            self.artworkId = artworkId
            self.artwork = artwork
            self.title = title
            self.subtitle = subtitle
            self.imageUrl = imageUrl
            self.fullText = ""
            self.totalDuration = max(player.duration, 1)
            currentTime = 0
            isPlaying = true
            isPaused = false

            player.play()
            startProgressTimer()
        } catch {
            speakGeneratedArtworkGuide(artwork, text: artwork.artworkDescription)
        }
    }

    private func seek(to time: Double) {
        let targetTime = min(max(time, 0), totalDuration)
        currentTime = targetTime

        if let audioPlayer {
            audioPlayer.currentTime = targetTime

            if targetTime >= totalDuration {
                finishPlayback()
            } else {
                audioPlayer.play()
                isPlaying = true
                isPaused = false
                startProgressTimer()
            }

            return
        }

        guard !fullText.isEmpty, targetTime < totalDuration else {
            finishPlayback()
            return
        }

        suppressNextCancel = synthesizer.isSpeaking || synthesizer.isPaused
        progressTimer?.invalidate()
        progressTimer = nil

        if synthesizer.isSpeaking || synthesizer.isPaused {
            synthesizer.stopSpeaking(at: .immediate)
        }

        let text = textStarting(at: targetTime)
        let utterance = AVSpeechUtterance(string: text)
        utterance.rate = 0.5
        utterance.voice = AVSpeechSynthesisVoice(language: "vi-VN")

        configureAudioSession()
        synthesizer.speak(utterance)
        isPlaying = true
        isPaused = false
        startProgressTimer()
    }

    private func pause() {
        if let audioPlayer, audioPlayer.isPlaying {
            audioPlayer.pause()
            isPlaying = false
            isPaused = true
            progressTimer?.invalidate()
            progressTimer = nil
            return
        }

        guard synthesizer.isSpeaking else { return }
        synthesizer.pauseSpeaking(at: .word)
        isPlaying = false
        isPaused = true
        progressTimer?.invalidate()
        progressTimer = nil
    }

    private func resume() {
        if let audioPlayer {
            audioPlayer.play()
            isPlaying = true
            isPaused = false
            startProgressTimer()
            return
        }

        guard synthesizer.isPaused else { return }
        synthesizer.continueSpeaking()
        isPlaying = true
        isPaused = false
        startProgressTimer()
    }

    private func finishPlayback() {
        progressTimer?.invalidate()
        progressTimer = nil
        isPlaying = false
        isPaused = false
        currentTime = totalDuration
    }

    private func startProgressTimer() {
        progressTimer?.invalidate()
        progressTimer = Timer.scheduledTimer(withTimeInterval: 0.2, repeats: true) { [weak self] _ in
            Task { @MainActor [weak self] in
                self?.advanceProgress()
            }
        }
    }

    private func advanceProgress() {
        if let audioPlayer {
            currentTime = min(audioPlayer.currentTime, totalDuration)
        } else {
            currentTime = min(currentTime + 0.2, totalDuration)
        }
    }

    private func configureAudioSession() {
        do {
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playback, mode: .spokenAudio, options: [.duckOthers])
            try session.setActive(true)
        } catch {
            print("Failed to configure audio session: \(error.localizedDescription)")
        }
    }

    private func estimatedDuration(for text: String) -> Double {
        let wordCount = text.split { $0.isWhitespace || $0.isNewline }.count
        return max(Double(wordCount) * 0.42, 3)
    }

    private func textStarting(at time: Double) -> String {
        let words = fullText.split(separator: " ")
        guard !words.isEmpty, totalDuration > 0 else {
            return fullText
        }

        let ratio = min(max(time / totalDuration, 0), 0.98)
        let startIndex = min(Int(Double(words.count) * ratio), words.count - 1)
        return words[startIndex...].joined(separator: " ")
    }
}
