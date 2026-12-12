import { createReducer } from "@reduxjs/toolkit";

import { addGoal } from "@/entities/goal";
import { addInsight, type Insight } from "@/entities/insight";
import { addMoodEntry, getMoodRating } from "@/entities/mood-entry";

import type { ActivityState, InsightCreatedEvent } from "./types";

export const initialActivityState: ActivityState = {
  items: [],
  activeGoalCompletions: {},
};

export const createInsightEvent = (insight: Insight): InsightCreatedEvent => ({
  id: `insight-created:${insight.id}`,
  source: "insight",
  type: "insight-created",
  entityId: insight.id,
  occurredAt: insight.createdAt,
  title: insight.title,
  content: insight.content,
});

export const activityReducer = createReducer(
  initialActivityState,
  (builder) => {
    builder
      .addCase(addInsight, (state, { payload }) => {
        const event = createInsightEvent(payload);
        if (!state.items.some((item) => item.id === event.id)) {
          state.items.push(event);
        }
      })
      .addCase(addGoal, (state, { payload, meta }) => {
        const id = `goal-created:${payload.id}`;
        if (!state.items.some((item) => item.id === id)) {
          state.items.push({
            id,
            source: "goal",
            type: "goal-created",
            entityId: payload.id,
            occurredAt: meta.occurredAt,
            title: payload.title,
          });
        }
      })
      .addCase(addMoodEntry, (state, { payload }) => {
        const id = `mood-created:${payload.id}`;
        if (!state.items.some((item) => item.id === id)) {
          state.items.push({
            id,
            source: "mood",
            type: "mood-created",
            entityId: payload.id,
            occurredAt: payload.createdAt,
            title: getMoodRating(payload.rating).label,
            rating: payload.rating,
          });
        }
      });
  },
);
