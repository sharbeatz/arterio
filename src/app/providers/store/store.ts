import {
  configureStore,
  combineReducers,
  type UnknownAction,
} from "@reduxjs/toolkit";
import {
  persistReducer,
  persistStore,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

import { insightSlice } from "@/entities/insight";
import { goalSlice } from "@/entities/goal";
import { activityReducer } from "@/entities/activity";
import { moodSlice } from "@/entities/mood-entry";

import { migrate, persistVersion } from "./migrations";
import { trackGoalActivity } from "./trackGoalActivity";

const combinedReducer = combineReducers({
  insight: insightSlice.reducer,
  goal: goalSlice.reducer,
  mood: moodSlice.reducer,
  activity: activityReducer,
});

export type RootState = ReturnType<typeof combinedReducer>;

const rootReducer = (
  state: RootState | undefined,
  action: UnknownAction,
): RootState => {
  const next = combinedReducer(state, action);
  if (!state) return next;

  const activity = trackGoalActivity(
    next.activity,
    state.goal.items,
    next.goal.items,
    action,
  );
  return activity === next.activity ? next : { ...next, activity };
};

const storage = {
  getItem: async (key: string): Promise<string | null> => {
    return window.localStorage.getItem(key);
  },

  setItem: async (key: string, value: string): Promise<void> => {
    window.localStorage.setItem(key, value);
  },

  removeItem: async (key: string): Promise<void> => {
    window.localStorage.removeItem(key);
  },
};

const persistConfig = {
  key: "root",
  version: persistVersion,
  storage,
  migrate,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);

export type AppDispatch = typeof store.dispatch;
