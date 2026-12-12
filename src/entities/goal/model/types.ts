export interface GoalDetails {
  title: string;
  description?: string;
}

export interface GoalTask {
  id: string;
  title: string;
  completed: boolean;
}

export interface Goal extends GoalDetails {
  id: string;
  tasks: GoalTask[];
}
