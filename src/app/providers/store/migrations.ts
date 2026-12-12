import { createMigrate, type PersistedState } from "redux-persist";

import {
  createInsightEvent,
  initialActivityState,
  type ActivityState,
} from "@/entities/activity";
import type { Insight } from "@/entities/insight";

type LegacyState = PersistedState & {
  insight?: { items: Insight[] };
  activity?: ActivityState;
};

const backfillInsightActivity = (
  persistedState: PersistedState,
): PersistedState => {
  const state = persistedState as LegacyState | undefined;
  if (!state || state.activity) return state;

  const events = new Map<string, ReturnType<typeof createInsightEvent>>();

  for (const insight of state.insight?.items ?? []) {
    if (Number.isFinite(Date.parse(insight.createdAt))) {
      const event = createInsightEvent(insight);
      events.set(event.id, event);
    }
  }

  const migrated: LegacyState = {
    ...state,
    activity: { ...initialActivityState, items: [...events.values()] },
  };
  return migrated;
};

export const persistVersion = 1;
export const migrate = createMigrate({ 1: backfillInsightActivity });
