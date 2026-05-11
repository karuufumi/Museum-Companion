import FirebaseCore
import Foundation

final class AppDependencies {
    static let shared = AppDependencies()
    private static let useRemoteMuseumAPI = true
    private static var useRemoteAuthenticatedAPI: Bool {
        FirebaseApp.app() != nil
    }

    let apiClient: BackendAPIClient
    let tokenStore: AuthTokenStore
    let authTokenProvider: AuthTokenProvider
    let qrCodeScanStore: QRCodeScanStore

    let museumAPI: MuseumAPIService
    let assistantAPI: AssistantAPIService
    let userAPI: UserAPIService

    private init() {
        if Self.useRemoteAuthenticatedAPI {
            authTokenProvider = FirebaseAuthTokenProvider()
        } else {
            authTokenProvider = MissingFirebaseAuthTokenProvider()
        }

        let configuration = BackendAPIConfiguration(
            baseURL: URL(string: "https://museum-companion-production.up.railway.app")!
        )

        apiClient = BackendAPIClient(
            configuration: configuration,
            authTokenProvider: authTokenProvider
        )
        tokenStore = KeychainAuthTokenStore()
        qrCodeScanStore = UserDefaultsQRCodeScanStore()

        if Self.useRemoteMuseumAPI {
            museumAPI = RemoteMuseumAPIService(client: apiClient)
        } else {
            museumAPI = MockMuseumAPIService()
        }

        if Self.useRemoteAuthenticatedAPI {
            assistantAPI = RemoteAssistantAPIService(client: apiClient)
            userAPI = RemoteUserAPIService(client: apiClient)
        } else {
            assistantAPI = RemoteAssistantAPIService(
                client: apiClient,
                routePrefix: "assistant/public",
                authMode: .none
            )
            userAPI = MockUserAPIService()
        }
    }
}
