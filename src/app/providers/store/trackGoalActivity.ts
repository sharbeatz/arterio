import type { UnknownAction } from "@reduxjs/toolkit";

import type { ActivityEvent, ActivityState } from "@/entities/activity";
import {
  addGoalTask,
  deleteGoal,
  deleteGoalTask,
  getGoalProgress,
  setGoalTaskCompleted,
  type Goal,
} from "@/entities/goal";

export const trackGoalActivity = (
  activity: ActivityState,
  previousGoals: Goal[],
  goals: Goal[],
  action: UnknownAction,
): ActivityState => {
  if (previousGoals === goals) return activity;

  if (setGoalTaskCompleted.match(action)) {
    const { goalId, taskId } = action.payload;
    const goal = goals.find((item) => item.id === goalId);
    const task = goal?.tasks.find((item) => item.id === taskId);
    const previousGoal = previousGoals.find((item) => item.id === goalId);
    const previousTask = previousGoal?.tasks.find((item) => item.id === taskId);

    if (
      !goal ||
      !task ||
      !previousTask ||
      task.completed === previousTask.completed
    ) {
      return activity;
    }

    if (!task.completed) {
      const { [goalId]: completionId, ...otherCompletions } =
        activity.activeGoalCompletions;

      return {
        items: activity.items.filter(
          (event) =>
            event.id !== completionId &&
            !(
              event.type === "task-completed" &&
              event.goalId === goalId &&
              event.entityId === taskId
            ),
        ),
        activeGoalCompletions: completionId
          ? otherCompletions
          : activity.activeGoalCompletions,
      };
    }

    const { eventId, occurredAt } = action.meta;
    const items: ActivityEvent[] = [
      ...activity.items,
      {
        id: `task-completed:${eventId}`,
        type: "task-completed",
        source: "goal",
        entityId: taskId,
        goalId,
        goalTitle: goal.title,
        title: task.title,
        occurredAt,
      },
    ];

    if (!getGoalProgress(goal).isComplete) return { ...activity, items };

    const completionId = `goal-completed:${eventId}`;
    items.push({
      id: completionId,
      type: "goal-completed",
      source: "goal",
      entityId: goalId,
      title: goal.title,
      occurredAt,
    });

    return {
      items,
      activeGoalCompletions: {
        ...activity.activeGoalCompletions,
        [goalId]: completionId,
      },
    };
  }

  let goalId: string;
  if (deleteGoal.match(action)) {
    goalId = action.payload;
  } else if (addGoalTask.match(action) || deleteGoalTask.match(action)) {
    goalId = action.payload.goalId;
  } else {
    return activity;
  }

  const { [goalId]: completionId, ...otherCompletions } =
    activity.activeGoalCompletions;
  if (!completionId) return activity;

  const goal = goals.find((item) => item.id === goalId);
  if (goal && getGoalProgress(goal).isComplete) return activity;

  // Keep the historical achievement when editing the task list or deleting a goal.
  return { ...activity, activeGoalCompletions: otherCompletions };
};
