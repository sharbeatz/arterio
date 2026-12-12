interface ActivityEventBase {
  id: string;
  entityId: string;
  occurredAt: string;
  title: string;
}

export type InsightCreatedEvent = ActivityEventBase & {
  source: "insight";
  type: "insight-created";
  content: string;
};

export type ActivityEvent =
  | InsightCreatedEvent
  | (ActivityEventBase & {
      source: "goal";
      type: "goal-created" | "goal-completed";
    })
  | (ActivityEventBase & {
      source: "goal";
      type: "task-completed";
      goalId: string;
      goalTitle: string;
    });

export interface ActivityState {
  items: ActivityEvent[];
  activeGoalCompletions: Partial<Record<string, string>>;
}
