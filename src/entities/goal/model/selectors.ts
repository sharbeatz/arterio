import type { RootState } from "@/app/providers/store";

import type { Goal } from "./types";

export const getGoals = (state: RootState) => state.goal.items;

export const getGoalById = (id: string | undefined) => (state: RootState) =>
  getGoals(state).find((goal) => goal.id === id);

export const getGoalProgress = ({ tasks }: Goal) => {
  const total = tasks.length;
  const completed = tasks.filter((task) => task.completed).length;

  return {
    total,
    completed,
    percent: total > 0 ? Math.floor((completed / total) * 100) : 0,
    isComplete: total > 0 && completed === total,
  };
};
