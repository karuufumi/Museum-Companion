// src/assistant/dto/journey-preferences.dto.ts
export class JourneyPreferencesDto {
  availableMinutes?: number | null;
  preferredThemes: string[];
  accessibilityNeeds: string[];
  startingRoomId?: string | null;
}
