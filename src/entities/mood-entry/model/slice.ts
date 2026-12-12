import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

import type { MoodEntry, MoodEntryDetails } from "./types";

interface MoodState {
  items: MoodEntry[];
}

const initialState: MoodState = { items: [] };

export const moodSlice = createSlice({
  name: "mood",
  initialState,
  reducers: {
    addMoodEntry: {
      reducer: (state, { payload }: PayloadAction<MoodEntry>) => {
        if (!state.items.some((entry) => entry.id === payload.id)) {
          state.items.push(payload);
        }
      },
      prepare: (details: MoodEntryDetails): { payload: MoodEntry } => ({
        payload: {
          ...details,
          id: nanoid(),
          createdAt: new Date().toISOString(),
        },
      }),
    },
    updateMoodEntry: (
      state,
      { payload }: PayloadAction<MoodEntryDetails & { id: string }>,
    ) => {
      const index = state.items.findIndex((entry) => entry.id === payload.id);
      if (index !== -1) {
        state.items[index] = {
          ...payload,
          createdAt: state.items[index].createdAt,
        };
      }
    },
    deleteMoodEntry: (state, { payload }: PayloadAction<string>) => {
      state.items = state.items.filter((entry) => entry.id !== payload);
    },
  },
});

export const { addMoodEntry, updateMoodEntry, deleteMoodEntry } =
  moodSlice.actions;
