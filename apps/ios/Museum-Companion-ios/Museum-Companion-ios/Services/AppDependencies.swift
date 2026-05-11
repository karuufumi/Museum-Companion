import Foundation

final class AppDependencies {
    static let shared = AppDependencies()
    private static let useRemoteMuseumAPI = true

    let apiClient: BackendAPIClient
    let tokenStore: AuthTokenStore
    let authTokenProvider: AuthTokenProvider
    let qrCodeScanStore: QRCodeScanStore

    let museumAPI: MuseumAPIService
    let assistantAPI: AssistantAPIService
    let userAPI: UserAPIService

    private init() {
        if FirebaseConfigurator.isConfigured {
            authTokenProvider = FirebaseAuthTokenProvider()
        } else {
            authTokenProvider = FirebaseRESTAuthTokenProvider()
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

        assistantAPI = RemoteAssistantAPIService(
            client: apiClient,
            fallbackRoutePrefix: "assistant/public"
        )
        userAPI = RemoteUserAPIService(client: apiClient)
    }
}
