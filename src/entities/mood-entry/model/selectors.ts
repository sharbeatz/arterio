import { createSelector } from "@reduxjs/toolkit";

import type { RootState } from "@/app/providers/store";

export const getMoodEntries = createSelector(
  [(state: RootState) => state.mood.items],
  (items) =>
    [...items]
      .reverse()
      .sort(
        (first, second) =>
          Date.parse(second.createdAt) - Date.parse(first.createdAt),
      ),
);
