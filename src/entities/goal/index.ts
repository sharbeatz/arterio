export {
  goalSlice,
  addGoal,
  updateGoal,
  deleteGoal,
  addGoalTask,
  updateGoalTask,
  deleteGoalTask,
  setGoalTaskCompleted,
} from "./model/slice";

export { getGoals, getGoalById, getGoalProgress } from "./model/selectors";
export type { Goal, GoalDetails, GoalTask } from "./model/types";
export { GoalProgress } from "./ui/goal-progress/GoalProgress";
