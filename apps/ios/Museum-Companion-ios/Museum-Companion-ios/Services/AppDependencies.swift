import Foundation

final class AppDependencies {
    static let shared = AppDependencies()
    private static let useRemoteAPI = false

    let apiClient: BackendAPIClient
    let tokenStore: AuthTokenStore
    let authTokenProvider: AuthTokenProvider
    let qrCodeScanStore: QRCodeScanStore

    let museumAPI: MuseumAPIService
    let assistantAPI: AssistantAPIService
    let userAPI: UserAPIService

    private init() {
        let configuration = BackendAPIConfiguration(
            baseURL: URL(string: "https://example.com/api")!
        )

        apiClient = BackendAPIClient(configuration: configuration)
        tokenStore = KeychainAuthTokenStore()
        authTokenProvider = MissingFirebaseAuthTokenProvider()
        qrCodeScanStore = UserDefaultsQRCodeScanStore()

        if Self.useRemoteAPI {
            museumAPI = RemoteMuseumAPIService(client: apiClient)
            assistantAPI = RemoteAssistantAPIService(client: apiClient)
            userAPI = RemoteUserAPIService(
                client: apiClient,
                authTokenProvider: authTokenProvider
            )
        } else {
            museumAPI = MockMuseumAPIService()
            assistantAPI = MockAssistantAPIService()
            userAPI = MockUserAPIService()
        }
    }
}
