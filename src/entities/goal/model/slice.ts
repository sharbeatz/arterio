import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit";

import type { Goal, GoalDetails, GoalTask } from "./types";

interface GoalState {
  items: Goal[];
}

interface GoalTaskRef {
  goalId: string;
  taskId: string;
}

interface SetGoalTaskCompleted extends GoalTaskRef {
  completed: boolean;
}

const initialState: GoalState = { items: [] };

export const goalSlice = createSlice({
  name: "goal",
  initialState,
  reducers: {
    addGoal: {
      reducer: (state, { payload }: PayloadAction<Goal>) => {
        if (!state.items.some((goal) => goal.id === payload.id)) {
          state.items.push(payload);
        }
      },
      prepare: (details: GoalDetails) => ({
        payload: { ...details, id: nanoid(), tasks: [] },
        meta: { occurredAt: new Date().toISOString() },
      }),
    },
    updateGoal: (
      state,
      { payload }: PayloadAction<GoalDetails & { id: string }>,
    ) => {
      const goal = state.items.find((item) => item.id === payload.id);

      if (goal) {
        goal.title = payload.title;
        goal.description = payload.description;
      }
    },
    deleteGoal: (state, { payload: id }: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== id);
    },
    addGoalTask: {
      reducer: (
        state,
        { payload }: PayloadAction<{ goalId: string; task: GoalTask }>,
      ) => {
        const goal = state.items.find((item) => item.id === payload.goalId);
        goal?.tasks.push(payload.task);
      },
      prepare: (goalId: string, title: string) => ({
        payload: {
          goalId,
          task: { id: nanoid(), title, completed: false },
        },
      }),
    },
    updateGoalTask: (
      state,
      { payload }: PayloadAction<GoalTaskRef & { title: string }>,
    ) => {
      const goal = state.items.find((item) => item.id === payload.goalId);
      const task = goal?.tasks.find((item) => item.id === payload.taskId);

      if (task) task.title = payload.title;
    },
    deleteGoalTask: (state, { payload }: PayloadAction<GoalTaskRef>) => {
      const goal = state.items.find((item) => item.id === payload.goalId);

      if (goal) {
        goal.tasks = goal.tasks.filter((item) => item.id !== payload.taskId);
      }
    },
    setGoalTaskCompleted: {
      reducer: (state, { payload }: PayloadAction<SetGoalTaskCompleted>) => {
        const goal = state.items.find((item) => item.id === payload.goalId);
        const task = goal?.tasks.find((item) => item.id === payload.taskId);

        if (task) task.completed = payload.completed;
      },
      prepare: (payload: SetGoalTaskCompleted) => ({
        payload,
        meta: { eventId: nanoid(), occurredAt: new Date().toISOString() },
      }),
    },
  },
});

export const {
  addGoal,
  updateGoal,
  deleteGoal,
  addGoalTask,
  updateGoalTask,
  deleteGoalTask,
  setGoalTaskCompleted,
} = goalSlice.actions;
