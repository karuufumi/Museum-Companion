import Foundation
import Observation

enum OnboardingStep {
    case login
    case arrivalChoice
    case directions
    case ticket
    case completed
}

@Observable
@MainActor
final class OnboardingViewModel {
    var step: OnboardingStep = .login
    var identifier = ""
    var password = ""
    var ticketId = ""

    private(set) var user: User?
    private(set) var isLoading = false
    private(set) var errorMessage: String?

    private let authRepository: AuthRepository

    init(
        authRepository: AuthRepository = AuthRepository(
            userAPI: AppDependencies.shared.userAPI
        )
    ) {
        self.authRepository = authRepository
    }

    func login() async {
        await run {
            self.user = try await self.authRepository.login(
                identifier: self.identifier,
                password: self.password
            )
            self.step = .arrivalChoice
        }
    }

    func loginAsGuest() async {
        await run {
            self.user = try await self.authRepository.loginAsGuest()
            self.step = .arrivalChoice
        }
    }

    func createAccount() async {
        await run {
            self.user = try await self.authRepository.createAccount(
                identifier: self.identifier,
                password: self.password
            )
            self.step = .arrivalChoice
        }
    }

    func chooseOnMyWay() {
        errorMessage = nil
        step = .directions
    }

    func chooseAtMuseum() {
        errorMessage = nil
        step = .ticket
    }

    func continueFromDirections() {
        errorMessage = nil
        step = .ticket
    }

    func submitTicket() async {
        await run {
            let isValid = try await self.authRepository.validateTicketId(self.ticketId)

            if isValid {
                self.step = .completed
            } else {
                self.errorMessage = "Id is not available"
            }
        }
    }

    func skipTicket() {
        errorMessage = nil
        step = .completed
    }

    private func run(_ action: @escaping () async throws -> Void) async {
        isLoading = true
        errorMessage = nil
        defer { isLoading = false }

        do {
            try await action()
        } catch {
            errorMessage = error.localizedDescription
        }
    }
}
