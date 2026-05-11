import Foundation

enum BackendAPIError: Error, LocalizedError {
    case invalidURL
    case invalidResponse
    case httpStatus(Int, Data)

    var errorDescription: String? {
        switch self {
        case .invalidURL:
            return "The backend URL is invalid."
        case .invalidResponse:
            return "The backend returned an invalid response."
        case .httpStatus(let statusCode, _):
            return "The backend returned HTTP \(statusCode)."
        }
    }
}

struct BackendAPIConfiguration {
    let baseURL: URL
    var defaultHeaders: [String: String] = [:]
}

final class BackendAPIClient {
    private let configuration: BackendAPIConfiguration
    private let session: URLSession
    private let authTokenProvider: AuthTokenProvider?
    private let decoder: JSONDecoder
    private let encoder: JSONEncoder

    init(
        configuration: BackendAPIConfiguration,
        session: URLSession = .shared,
        authTokenProvider: AuthTokenProvider? = nil
    ) {
        self.configuration = configuration
        self.session = session
        self.authTokenProvider = authTokenProvider

        let decoder = JSONDecoder()
        decoder.dateDecodingStrategy = .iso8601
        self.decoder = decoder

        let encoder = JSONEncoder()
        encoder.dateEncodingStrategy = .iso8601
        self.encoder = encoder
    }

    func get<Response: Decodable>(
        _ path: String,
        queryItems: [URLQueryItem] = [],
        authMode: RequestAuthMode = .none
    ) async throws -> Response {
        try await send(
            path,
            method: "GET",
            queryItems: queryItems,
            authMode: authMode,
            body: Optional<EmptyRequestBody>.none
        )
    }

    func post<Request: Encodable, Response: Decodable>(
        _ path: String,
        body: Request,
        authMode: RequestAuthMode = .none
    ) async throws -> Response {
        try await send(
            path,
            method: "POST",
            authMode: authMode,
            body: body
        )
    }

    func patch<Request: Encodable, Response: Decodable>(
        _ path: String,
        body: Request,
        authMode: RequestAuthMode = .none
    ) async throws -> Response {
        try await send(
            path,
            method: "PATCH",
            authMode: authMode,
            body: body
        )
    }

    func post<Request: Encodable>(
        _ path: String,
        body: Request,
        authMode: RequestAuthMode = .none
    ) async throws {
        try await sendNoContent(
            path,
            method: "POST",
            authMode: authMode,
            body: body
        )
    }

    func delete(
        _ path: String,
        authMode: RequestAuthMode = .none
    ) async throws {
        try await sendNoContent(
            path,
            method: "DELETE",
            authMode: authMode,
            body: Optional<EmptyRequestBody>.none
        )
    }

    private func send<Request: Encodable, Response: Decodable>(
        _ path: String,
        method: String,
        queryItems: [URLQueryItem] = [],
        authMode: RequestAuthMode,
        body: Request?
    ) async throws -> Response {
        let authToken = try await token(for: authMode)
        let request = try makeRequest(
            path,
            method: method,
            queryItems: queryItems,
            authToken: authToken,
            body: body
        )

        let (data, response) = try await session.data(for: request)

        guard let httpResponse = response as? HTTPURLResponse else {
            throw BackendAPIError.invalidResponse
        }

        guard 200..<300 ~= httpResponse.statusCode else {
            throw BackendAPIError.httpStatus(httpResponse.statusCode, data)
        }

        return try decoder.decode(Response.self, from: data)
    }

    private func sendNoContent<Request: Encodable>(
        _ path: String,
        method: String,
        queryItems: [URLQueryItem] = [],
        authMode: RequestAuthMode,
        body: Request?
    ) async throws {
        let authToken = try await token(for: authMode)
        let request = try makeRequest(
            path,
            method: method,
            queryItems: queryItems,
            authToken: authToken,
            body: body
        )

        let (data, response) = try await session.data(for: request)

        guard let httpResponse = response as? HTTPURLResponse else {
            throw BackendAPIError.invalidResponse
        }

        guard 200..<300 ~= httpResponse.statusCode else {
            throw BackendAPIError.httpStatus(httpResponse.statusCode, data)
        }
    }

    private func makeRequest<Request: Encodable>(
        _ path: String,
        method: String,
        queryItems: [URLQueryItem],
        authToken: String?,
        body: Request?
    ) throws -> URLRequest {
        guard var components = URLComponents(
            url: configuration.baseURL.appendingPathComponent(path),
            resolvingAgainstBaseURL: false
        ) else {
            throw BackendAPIError.invalidURL
        }

        if !queryItems.isEmpty {
            components.queryItems = queryItems
        }

        guard let url = components.url else {
            throw BackendAPIError.invalidURL
        }

        var request = URLRequest(url: url)
        request.httpMethod = method
        request.setValue("application/json", forHTTPHeaderField: "Accept")

        configuration.defaultHeaders.forEach { key, value in
            request.setValue(value, forHTTPHeaderField: key)
        }

        if let authToken {
            request.setValue("Bearer \(authToken)", forHTTPHeaderField: "Authorization")
        }

        if let body {
            request.setValue("application/json", forHTTPHeaderField: "Content-Type")
            request.httpBody = try encoder.encode(body)
        }

        return request
    }

    private func token(for authMode: RequestAuthMode) async throws -> String? {
        switch authMode {
        case .none:
            return nil
        case .firebase:
            guard let authTokenProvider else {
                throw AuthTokenProviderError.missingFirebaseAuth
            }

            return try await authTokenProvider.getAuthToken()
        }
    }
}

private struct EmptyRequestBody: Encodable {}
