import Foundation

actor FirebaseRESTAuthSession {
    static let shared = FirebaseRESTAuthSession()

    private let apiKey = "AIzaSyA85K1Iopf6COzULNOJaMY3ot4OGqsC2VA"
    private let session: URLSession
    private let decoder = JSONDecoder()
    private let encoder = JSONEncoder()

    private var idToken: String?
    private var refreshToken: String?
    private var expiresAt: Date?

    init(session: URLSession = .shared) {
        self.session = session
    }

    func signIn(email: String, password: String) async throws {
        let response: AuthResponse = try await post(
            path: "accounts:signInWithPassword",
            body: EmailPasswordAuthRequest(
                email: email,
                password: password,
                returnSecureToken: true
            )
        )

        store(response)
    }

    func createAccount(email: String, password: String) async throws {
        let response: AuthResponse = try await post(
            path: "accounts:signUp",
            body: EmailPasswordAuthRequest(
                email: email,
                password: password,
                returnSecureToken: true
            )
        )

        store(response)
    }

    func signInAnonymously() async throws {
        let response: AuthResponse = try await post(
            path: "accounts:signUp",
            body: AnonymousAuthRequest(returnSecureToken: true)
        )

        store(response)
    }

    func getIDToken() async throws -> String {
        if
            let idToken,
            let expiresAt,
            expiresAt.timeIntervalSinceNow > 60
        {
            return idToken
        }

        guard let refreshToken else {
            throw AuthTokenProviderError.notSignedIn
        }

        let response: RefreshResponse = try await postRefreshToken(refreshToken)
        idToken = response.idToken
        self.refreshToken = response.refreshToken
        expiresAt = Date().addingTimeInterval(response.expiresInSeconds)

        return response.idToken
    }

    func signOut() {
        idToken = nil
        refreshToken = nil
        expiresAt = nil
    }

    private func store(_ response: AuthResponse) {
        idToken = response.idToken
        refreshToken = response.refreshToken
        expiresAt = Date().addingTimeInterval(response.expiresInSeconds)
    }

    private func post<Request: Encodable, Response: Decodable>(
        path: String,
        body: Request
    ) async throws -> Response {
        var components = URLComponents(
            string: "https://identitytoolkit.googleapis.com/v1/\(path)"
        )
        components?.queryItems = [
            URLQueryItem(name: "key", value: apiKey)
        ]

        guard let url = components?.url else {
            throw BackendAPIError.invalidURL
        }

        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue("application/json", forHTTPHeaderField: "Content-Type")
        request.httpBody = try encoder.encode(body)

        let (data, response) = try await session.data(for: request)

        guard let httpResponse = response as? HTTPURLResponse else {
            throw BackendAPIError.invalidResponse
        }

        guard 200..<300 ~= httpResponse.statusCode else {
            throw mapFirebaseAuthError(data)
        }

        return try decoder.decode(Response.self, from: data)
    }

    private func postRefreshToken(_ refreshToken: String) async throws -> RefreshResponse {
        var components = URLComponents(
            string: "https://securetoken.googleapis.com/v1/token"
        )
        components?.queryItems = [
            URLQueryItem(name: "key", value: apiKey)
        ]

        guard let url = components?.url else {
            throw BackendAPIError.invalidURL
        }

        var request = URLRequest(url: url)
        request.httpMethod = "POST"
        request.setValue(
            "application/x-www-form-urlencoded",
            forHTTPHeaderField: "Content-Type"
        )
        request.httpBody = [
            "grant_type=refresh_token",
            "refresh_token=\(urlFormEncoded(refreshToken))"
        ]
            .joined(separator: "&")
            .data(using: .utf8)

        let (data, response) = try await session.data(for: request)

        guard let httpResponse = response as? HTTPURLResponse else {
            throw BackendAPIError.invalidResponse
        }

        guard 200..<300 ~= httpResponse.statusCode else {
            throw mapFirebaseAuthError(data)
        }

        return try decoder.decode(RefreshResponse.self, from: data)
    }

    private func mapFirebaseAuthError(_ data: Data) -> Error {
        let response = try? decoder.decode(FirebaseErrorResponse.self, from: data)

        switch response?.error.message {
        case "EMAIL_NOT_FOUND", "INVALID_PASSWORD", "INVALID_LOGIN_CREDENTIALS":
            return FirebaseRESTAuthError.invalidCredentials
        case "EMAIL_EXISTS":
            return FirebaseRESTAuthError.emailAlreadyInUse
        case "WEAK_PASSWORD : Password should be at least 6 characters":
            return FirebaseRESTAuthError.weakPassword
        default:
            return FirebaseRESTAuthError.requestFailed
        }
    }

    private func urlFormEncoded(_ value: String) -> String {
        value.addingPercentEncoding(withAllowedCharacters: .urlQueryAllowed) ?? value
    }
}

struct FirebaseRESTAuthTokenProvider: AuthTokenProvider {
    func getAuthToken() async throws -> String {
        try await FirebaseRESTAuthSession.shared.getIDToken()
    }
}

enum FirebaseRESTAuthError: LocalizedError {
    case invalidCredentials
    case emailAlreadyInUse
    case weakPassword
    case requestFailed

    var errorDescription: String? {
        switch self {
        case .invalidCredentials:
            return "Invalid email or password."
        case .emailAlreadyInUse:
            return "An account already exists for this email."
        case .weakPassword:
            return "Password should be at least 6 characters."
        case .requestFailed:
            return "Unable to sign in right now. Please try again."
        }
    }
}

private struct EmailPasswordAuthRequest: Encodable {
    let email: String
    let password: String
    let returnSecureToken: Bool
}

private struct AnonymousAuthRequest: Encodable {
    let returnSecureToken: Bool
}

private struct AuthResponse: Decodable {
    let idToken: String
    let refreshToken: String
    let expiresIn: String

    var expiresInSeconds: TimeInterval {
        TimeInterval(expiresIn) ?? 3600
    }
}

private struct RefreshResponse: Decodable {
    let idToken: String
    let refreshToken: String
    let expiresIn: String

    enum CodingKeys: String, CodingKey {
        case idToken = "id_token"
        case refreshToken = "refresh_token"
        case expiresIn = "expires_in"
    }

    var expiresInSeconds: TimeInterval {
        TimeInterval(expiresIn) ?? 3600
    }
}

private struct FirebaseErrorResponse: Decodable {
    let error: FirebaseError
}

private struct FirebaseError: Decodable {
    let message: String
}
