import type { MoodEmotion, MoodFactor, MoodRating } from "./options";

export interface MoodEntryDetails {
  rating: MoodRating;
  emotions: MoodEmotion[];
  factors: MoodFactor[];
  note?: string;
}

export interface MoodEntry extends MoodEntryDetails {
  id: string;
  createdAt: string;
}
