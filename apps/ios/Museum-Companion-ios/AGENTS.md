# Museum Companion iOS Backend Handoff

This document is the backend implementation contract for the current iOS app in `apps/ios/Museum-Companion-ios`. It explains the client data model, DTOs, relationships, API surfaces, current mock/remote split, and features that need backend support.

## Current Architecture

The iOS app is a SwiftUI app with SwiftData for local persistence and URLSession-based remote APIs.

High-level layers:

- `Models/`: SwiftData domain models used by views and view models.
- `Models/DTOs/`: Codable transport structs expected from the backend.
- `Models/Mappers/`: DTO-to-domain mapping.
- `Services/APIs/`: Protocols defining backend capabilities.
- `Services/Networking/`: Concrete remote API clients.
- `Services/Mocks/`: Mock API services used while `AppDependencies.useRemoteAPI == false`.
- `Services/Repositories/`: App-facing repositories that join DTOs and map them into domain models.
- `ViewModels/`: Observable state for screens.
- `Views/`: SwiftUI screens.

Remote API toggle:

```swift
// Services/AppDependencies.swift
private static let useRemoteMuseumAPI = true
```

The iOS app points at the deployed Railway backend:

```swift
baseURL: URL(string: "https://museum-companion-production.up.railway.app")!
```

Authenticated user/assistant APIs switch to remote when Firebase is configured in the iOS target.

## JSON Conventions

The app uses:

```swift
JSONDecoder.dateDecodingStrategy = .iso8601
JSONEncoder.dateEncodingStrategy = .iso8601
```

Backend dates should be ISO-8601 strings, for example:

```json
"createdAt": "2026-05-10T10:30:00Z"
```

All IDs are `String`. Do not return UUID objects or numeric IDs unless encoded as strings.

Authenticated requests use:

```http
Authorization: Bearer <token>
Accept: application/json
Content-Type: application/json
```

## Domain Models

These are the app's SwiftData models. Backend does not need to match the internal model exactly, but DTOs must map cleanly into them.

### Artist

```swift
id: String
name: String
birthYear: Int?
deathYear: Int?
nationality: String?
biography: String
imageUrl: String?
```

Relationships:

- `Artwork.artist` references one `Artist`.

### Artwork

```swift
id: String
title: String
year: String?
period: String?
material: String?
medium: String?
artworkDescription: String
imageUrl: String?
audioUrl: String?
location: String
tags: [String]
artist: Artist?
```

Relationships:

- Belongs to zero or one artist.
- Can be included in many rooms, collections, tours, and saved lists conceptually. Current SwiftData relationships are stored from the owning objects.

Current mapper builds `location` from `roomId` as `"Room \(roomId)"`. A future improvement could fetch room details and use `room.title` or `roomNumber`.

### MuseumRoom

```swift
id: String
roomNumber: String
title: String
building: String
floor: Int
roomDescription: String
mapX: Double
mapY: Double
mapWidth: Double
mapHeight: Double
artworks: [Artwork]
```

Map fields are normalized/layout coordinates used by the iOS map screen. Keep them stable and within the coordinate system expected by the app.

### MuseumCollection

```swift
id: String
title: String
collectionDescription: String
coverImageUrl: String?
artworks: [Artwork]
```

### Tour

```swift
id: String
title: String
subtitle: String
tourDescription: String
durationMinutes: Int
theme: String
coverImageUrl: String?
artworks: [Artwork]
```

Current `TourDTO.difficulty` maps to both `subtitle` and `theme`.

### User

```swift
id: String
authProviderId: String
displayName: String
email: String?
avatarUrl: String?
level: Int
score: Int
savedArtworks: [Artwork]
savedTours: [Tour]
createdAt: Date
updatedAt: Date
```

Saved items are currently persisted locally with SwiftData. Backend should eventually expose saved artwork and saved tour endpoints so local state can sync across devices.

### AssistantConversation

```swift
id: String
title: String
createdAt: Date
updatedAt: Date
messages: [AssistantMessage]
```

Relationship:

- `messages` uses cascade delete locally.

### AssistantMessage

```swift
id: String
role: String // "user" or "assistant"
content: String
createdAt: Date
```

### TranscriptSegment

```swift
id: UUID // local only
text: String
startTime: Double
endTime: Double
```

Transcript segments are currently hardcoded in `TranscriptView`. Backend support for transcripts is recommended but not yet part of the DTO/API protocol.

## DTO Contract

These structs are what the remote services decode.

### ArtistDTO

```swift
struct ArtistDTO: Codable, Identifiable {
    let id: String
    let name: String
    let birthYear: Int?
    let deathYear: Int?
    let nationality: String?
    let biography: String?
    let portraitImageUrl: String?
}
```

Example:

```json
{
  "id": "artist-to-ngoc-van",
  "name": "To Ngoc Van",
  "birthYear": 1906,
  "deathYear": 1954,
  "nationality": "Vietnamese",
  "biography": "Vietnamese painter...",
  "portraitImageUrl": "https://cdn.example.com/artists/to-ngoc-van.jpg"
}
```

### ArtworkDTO

```swift
struct ArtworkDTO: Codable, Identifiable {
    let id: String
    let title: String
    let imageUrl: String?
    let artistId: String?
    let roomId: String?
    let collectionId: String?
    let year: String?
    let medium: String?
    let dimensions: String?
    let description: String?
    let audioUrl: String?
    let qrCode: String?
}
```

Example:

```json
{
  "id": "artwork-thieu-nu-ao-dai",
  "title": "Thieu nu ao dai",
  "imageUrl": "https://cdn.example.com/artworks/thieu-nu-ao-dai.jpg",
  "artistId": "artist-nguyen-gia-tri",
  "roomId": "room-4",
  "collectionId": "collection-modern-vietnam",
  "year": "1939",
  "medium": "Lacquer on wood",
  "dimensions": "100 x 80 cm",
  "description": "Artwork description...",
  "audioUrl": "https://cdn.example.com/audio/thieu-nu-ao-dai.mp3",
  "qrCode": "ART-THIEU-NU-AO-DAI"
}
```

### MuseumRoomDTO

```swift
struct MuseumRoomDTO: Codable, Identifiable {
    let id: String
    let roomNumber: String
    let title: String
    let building: String
    let floor: String
    let description: String?
    let mapX: Double
    let mapY: Double
    let mapWidth: Double
    let mapHeight: Double
    let artworkIds: [String]
}
```

`floor` is currently decoded as `String` and mapped to `Int(floor) ?? 1`.

### MuseumCollectionDTO

```swift
struct MuseumCollectionDTO: Codable, Identifiable {
    let id: String
    let title: String
    let description: String?
    let coverImageUrl: String?
    let artworkIds: [String]
}
```

### TourDTO

```swift
struct TourDTO: Codable, Identifiable {
    let id: String
    let title: String
    let description: String?
    let coverImageUrl: String?
    let durationMinutes: Int?
    let difficulty: String?
    let artworkIds: [String]
}
```

### UserDTO

```swift
struct UserDTO: Codable, Identifiable {
    let id: String
    let authProviderId: String
    let displayName: String
    let email: String?
    let avatarUrl: String?
    let level: Int
    let score: Int
    let createdAt: Date?
    let updatedAt: Date?
}
```

### AssistantMessageDTO

```swift
struct AssistantMessageDTO: Codable, Identifiable {
    let id: String
    let conversationId: String
    let role: String
    let content: String
    let createdAt: Date?
}
```

`role` should be `"user"` or `"assistant"`.

### AssistantConversationDTO

```swift
struct AssistantConversationDTO: Codable, Identifiable {
    let id: String
    let userId: String?
    let title: String?
    let messages: [AssistantMessageDTO]
    let createdAt: Date?
    let updatedAt: Date?
}
```

### AssistantResponseDTO

```swift
struct AssistantResponseDTO: Codable {
    let conversationId: String
    let message: AssistantMessageDTO
    let recommendedArtworkIds: [String]?
    let suggestedRoomIds: [String]?
    let suggestedTourId: String?
}
```

### JourneyPreferencesDTO

```swift
struct JourneyPreferencesDTO: Codable {
    let availableMinutes: Int?
    let preferredThemes: [String]
    let accessibilityNeeds: [String]
    let startingRoomId: String?
}
```

### SmartJourneyPlanDTO

```swift
struct SmartJourneyPlanDTO: Codable, Identifiable {
    let id: String
    let title: String
    let description: String?
    let estimatedDurationMinutes: Int
    let roomIds: [String]
    let artworkIds: [String]
}
```

## DTO Mapping

Current mapping rules:

- `ArtistDTO.id -> Artist.id`
- `ArtistDTO.biography ?? "" -> Artist.biography`
- `ArtistDTO.portraitImageUrl -> Artist.imageUrl`
- `ArtworkDTO.id -> Artwork.id`
- `ArtworkDTO.description ?? "" -> Artwork.artworkDescription`
- `ArtworkDTO.roomId -> Artwork.location` as `"Room \(roomId)"`
- `ArtworkDTO.audioUrl -> Artwork.audioUrl`
- `MuseumRoomDTO.floor` string is converted to `Int`, fallback `1`
- `MuseumCollectionDTO.artworkIds` are resolved by repositories into `[Artwork]`
- `TourDTO.artworkIds` are resolved by repositories into `[Artwork]`
- `TourDTO.difficulty ?? "" -> Tour.subtitle`
- `TourDTO.difficulty ?? "General" -> Tour.theme`
- `AssistantConversationDTO.title ?? "Museum Assistant" -> AssistantConversation.title`
- All nullable DTO dates default to `.now` in models.

Backend should preserve referential integrity:

- Every `ArtworkDTO.artistId` should reference an existing artist if non-null.
- Every `ArtworkDTO.roomId` should reference an existing room if non-null.
- Every `ArtworkDTO.collectionId` should reference an existing collection if non-null.
- Every collection/tour/room `artworkIds` entry should reference an existing artwork.

## Remote API Endpoints Currently Expected

Base URL comes from `BackendAPIConfiguration.baseURL`. Paths below are appended to that base.

### Museum API

Implemented by `RemoteMuseumAPIService`.

```http
GET /artworks
GET /artworks/{id}
GET /artists
GET /artists/{id}
GET /rooms
GET /rooms/{id}
GET /collections
GET /collections/{id}
GET /tours
GET /tours/{id}
GET /artworks/search?query={query}&category={categoryId}
GET /artworks/recommendations?limit={limit}
GET /artworks/code/{code}
```

Expected responses:

- `/artworks`: `[ArtworkDTO]`
- `/artworks/{id}`: `ArtworkDTO`
- `/artists`: `[ArtistDTO]`
- `/artists/{id}`: `ArtistDTO`
- `/rooms`: `[MuseumRoomDTO]`
- `/rooms/{id}`: `MuseumRoomDTO`
- `/collections`: `[MuseumCollectionDTO]`
- `/collections/{id}`: `MuseumCollectionDTO`
- `/tours`: `[TourDTO]`
- `/tours/{id}`: `TourDTO`
- `/artworks/search`: `[ArtworkDTO]`
- `/artworks/recommendations`: `[ArtworkDTO]`
- `/artworks/code/{code}`: `ArtworkDTO`

QR code flow:

- The scanner reads a raw code string.
- The app stores the scanned code locally in `QRCodeScanStore`.
- The app calls `GET /artworks/code/{code}`.
- If an artwork is returned, the app navigates to `ArtworkDetailView`.
- If not found, return a non-2xx status such as `404`; app shows not-found/error state.

Search:

- `category` is optional.
- `SearchCategory.id` is sent as query parameter.
- Current frontend categories are local/static; backend can treat unknown categories as broad search or return empty results.

Recommendations:

- Home recommendations call `GET /artworks/recommendations?limit=5`.
- Response should be an ordered `[ArtworkDTO]`.
- This endpoint is the future integration point for the backend recommender system.
- The recommender can use authenticated user context if a bearer token is later added to this call, but the current iOS method does not pass a token.
- Good fallback behavior: return museum highlights or popular artworks when no personalized signal exists.

### Assistant API

Implemented by `RemoteAssistantAPIService`.

```http
POST /assistant/messages
POST /assistant/journeys
GET /assistant/conversations/{id}
```

#### POST /assistant/messages

Request:

```json
{
  "text": "Where should I go next?",
  "conversationId": "conversation-123"
}
```

`conversationId` can be `null` for a new conversation.

Response: `AssistantResponseDTO`

```json
{
  "conversationId": "conversation-123",
  "message": {
    "id": "message-456",
    "conversationId": "conversation-123",
    "role": "assistant",
    "content": "You may enjoy Room 4...",
    "createdAt": "2026-05-10T10:30:00Z"
  },
  "recommendedArtworkIds": ["artwork-1", "artwork-2"],
  "suggestedRoomIds": ["room-4"],
  "suggestedTourId": "tour-modern-vietnam"
}
```

#### POST /assistant/journeys

Request: `JourneyPreferencesDTO`

Response: `SmartJourneyPlanDTO`

#### GET /assistant/conversations/{id}

Response: `AssistantConversationDTO`

Auth token is optional in the current API signature but backend should support Bearer token when provided.

### User API

Implemented by `RemoteUserAPIService`.

```http
GET /users/me
PATCH /users/me
POST /users/me/score
```

All require `Authorization: Bearer <token>`.

#### GET /users/me

Response: `UserDTO`

#### PATCH /users/me

Request:

```json
{
  "displayName": "Nguyen Van A",
  "avatarUrl": "https://cdn.example.com/users/user-1.jpg"
}
```

Fields can be `null`.

Response: `UserDTO`

#### POST /users/me/score

Request:

```json
{
  "amount": 50
}
```

Response: `UserDTO`

## Auth and Token Storage

Protected user endpoints require a Firebase ID token:

```http
Authorization: Bearer <Firebase ID token>
```

Important:

- The backend expects a Firebase ID token.
- Do not send `mock-auth-token`.
- Do not send a Google access token.
- Public museum endpoints remain unauthenticated.

The iOS networking layer uses:

```swift
protocol AuthTokenProvider {
    func getAuthToken() async throws -> String
}
```

`RemoteUserAPIService` depends on `AuthTokenProvider` and asks for a token before calling `/users` routes. `RemoteMuseumAPIService` does not use an auth token.

FirebaseAuth is not linked in the iOS target yet. Until it is added, `MissingFirebaseAuthTokenProvider` throws `missingFirebaseAuth`.

When FirebaseAuth is added, implement:

```swift
import FirebaseAuth

struct FirebaseAuthTokenProvider: AuthTokenProvider {
    func getAuthToken() async throws -> String {
        guard let user = Auth.auth().currentUser else {
            throw AuthTokenProviderError.notSignedIn
        }

        return try await user.getIDToken()
    }
}
```

## Saved Items

Current app behavior:

- Saved artworks and saved tours are stored locally in SwiftData on `User.savedArtworks` and `User.savedTours`.
- Save buttons exist in `ArtworkDetailView` and `TourDetailView`.
- Profile has saved artwork/tour screens.

Backend sync endpoints:

```http
GET /users/me/saved-artworks
POST /users/me/saved-artworks/{artworkId}
DELETE /users/me/saved-artworks/{artworkId}

GET /users/me/saved-tours
POST /users/me/saved-tours/{tourId}
DELETE /users/me/saved-tours/{tourId}
```

Responses:

- `GET /users/me/saved-artworks`: `[ArtworkDTO]`
- `GET /users/me/saved-tours`: `[TourDTO]`
- Mutations can return `204 No Content` or updated lists.

When implementing sync, keep local SwiftData as cache/offline state.

## Media and Images

The frontend uses URL strings for:

- `ArtworkDTO.imageUrl`
- `ArtworkDTO.audioUrl`
- `ArtistDTO.portraitImageUrl`
- `MuseumCollectionDTO.coverImageUrl`
- `TourDTO.coverImageUrl`
- `UserDTO.avatarUrl`

Requirements:

- Use HTTPS URLs.
- iOS will load remote images via `AsyncImage`/`AppRemoteImage`.
- Avoid requiring cookies for image/audio assets. Prefer public signed URLs or bearer-authenticated API streams if necessary.
- For artwork images, return stable URLs and reasonable dimensions. Large originals can exist, but list/card views should have CDN resizing if possible.

Recommended image strategy:

- Store original in object storage.
- Serve through CDN.
- Provide URL variants later if needed:
  - `thumbnailUrl`
  - `imageUrl`
  - `heroImageUrl`

Current DTO has only `imageUrl`, so either use a generally suitable image or extend DTO later.

## Audio and Transcript

Current app:

- Uses `AVSpeechSynthesizer` text-to-speech from `Artwork.artworkDescription`.
- Supports background-style playback using `UIBackgroundModes: audio` and `AVAudioSession.playback`.
- Has a mini player and expanded audio player.
- `ArtworkDTO.audioUrl` exists but is not yet used for real audio playback.
- Transcript screen currently uses hardcoded segments.

Recommended backend additions:

```json
{
  "audioUrl": "https://cdn.example.com/audio/artwork-1.mp3",
  "transcript": [
    {
      "text": "Intro sentence.",
      "startTime": 0.0,
      "endTime": 3.2
    }
  ]
}
```

Recommended future DTO:

```swift
struct TranscriptSegmentDTO: Codable {
    let text: String
    let startTime: Double
    let endTime: Double
}
```

Possible endpoint:

```http
GET /artworks/{id}/transcript
```

Response:

```json
[
  { "text": "Intro sentence.", "startTime": 0.0, "endTime": 3.2 }
]
```

When real audio is implemented, replace TTS seeking with `AVPlayer` seeking.

## QR Code Flow

Current iOS files:

- `QRCodeView`
- `QRScannerView`
- `QRCodeViewModel`
- `QRCodeScanStore`

Flow:

1. User taps the central QR square.
2. App asks for camera permission.
3. App scans QR code text.
4. App stores scanned code locally.
5. App calls `MuseumAPIService.lookupArtworkByCode`.
6. App navigates to `ArtworkDetailView` if found.

Backend must support:

```http
GET /artworks/code/{code}
```

Return `ArtworkDTO`.

Recommended future extension:

```http
GET /codes/{code}
```

Response could route to different resource types:

```json
{
  "type": "artwork",
  "id": "artwork-1"
}
```

or:

```json
{
  "type": "tour",
  "id": "tour-1"
}
```

This would support the planned automatic transition to artwork or tour pages.

## Map and Room Data

The map screen expects rooms with:

- building
- floor
- room number
- title
- description
- map rectangle coordinates
- artwork IDs

Current DTO:

```swift
mapX: Double
mapY: Double
mapWidth: Double
mapHeight: Double
```

Backend should keep map data consistent per building/floor. The app can illuminate a selected room and display basic info.

Recommended backend shape:

```http
GET /rooms?building=1&floor=1
```

Current app only has `GET /rooms`, but query support can be added later.

## Smart Journey

The app has:

- `JourneyPreferencesDTO`
- `SmartJourneyPlanDTO`
- `AssistantAPIService.generateJourney`

Backend should generate a plan from:

- available minutes
- preferred themes
- accessibility needs
- starting room ID

Response should include ordered room IDs and artwork IDs if possible. Current DTO does not explicitly encode order metadata beyond array order, so preserve order in arrays.

## Assistant Chat

The floating assistant chat is global and backed by:

- `AssistantRepository`
- `AssistantChatViewModel`
- `AssistantAPIService`

Expected backend behavior:

- If `conversationId` is missing, create a new conversation.
- Return assistant response message.
- Optionally return recommendations:
  - artwork IDs
  - room IDs
  - tour ID
- Persist conversation and messages server-side for authenticated users.

Message roles:

- `"user"`
- `"assistant"`

## Local Persistence

SwiftData model container currently includes:

```swift
Artwork.self
Artist.self
MuseumRoom.self
MuseumCollection.self
Tour.self
User.self
AssistantConversation.self
AssistantMessage.self
```

Local persistence is used for:

- saved artworks
- saved tours
- assistant conversation models
- possible cached models later

Backend implementation should not assume all local SwiftData entities are synced yet.

## Error Handling Expectations

`BackendAPIClient` treats any non-2xx response as an error.

Recommended backend status codes:

- `200`: successful reads
- `201`: created resources
- `204`: successful mutations with no response body
- `400`: invalid request
- `401`: missing/invalid token
- `403`: authenticated but not allowed
- `404`: resource not found or QR code not found
- `409`: conflict, duplicate saved item, etc.
- `422`: validation errors
- `500`: server error

Current client does not decode structured error bodies, but backend can still return:

```json
{
  "code": "ARTWORK_NOT_FOUND",
  "message": "Artwork not found."
}
```

Future client work can decode this.

## Backend Implementation Checklist

Minimum backend needed to switch `useRemoteAPI` to `true`:

1. Implement DTO-compatible JSON for artists.
2. Implement DTO-compatible JSON for artworks.
3. Implement DTO-compatible JSON for rooms.
4. Implement DTO-compatible JSON for collections.
5. Implement DTO-compatible JSON for tours.
6. Implement `GET /artworks/code/{code}`.
7. Implement `GET /artworks/search`.
8. Implement `GET /artworks/recommendations`.
9. Implement `GET /users/me` for bearer tokens.
10. Implement assistant message endpoint or keep mock assistant until ready.
11. Host image URLs over HTTPS.
12. Return ISO-8601 dates.
13. Ensure all IDs are strings.

Recommended next backend tasks:

1. Add real login/social auth endpoints.
2. Add saved artwork/tour sync endpoints.
3. Add transcript endpoint.
4. Add real audio file support with `audioUrl`.
5. Add QR routing endpoint for both artworks and tours.
6. Add paginated list responses if the museum dataset grows.

## Notes for Future Agents

- Do not change DTO field names casually; the iOS decoder expects the exact names shown above.
- If backend uses snake_case, add `decoder.keyDecodingStrategy = .convertFromSnakeCase` in the iOS client or return camelCase JSON.
- Keep IDs stable. Saved items, QR lookup, and relationships depend on stable string IDs.
- The app currently relies on repositories to join `artworkIds` to full `Artwork` models. Endpoints can either keep returning ID lists or later add expanded resources, but changing DTOs requires iOS changes.
- `ArtworkDTO.audioUrl` exists but real audio playback is not implemented yet. Current playback is text-to-speech from artwork description.
- The profile user is still partly static in UI; backend user data is ready at repository/API level but UI can be improved later.
- `Models/DTOs/Untitled.swift` is empty and can be removed later if desired.
