import { CheckCircleOutlined } from "@ant-design/icons";
import { Progress, Tag, Typography } from "antd";

import { getGoalProgress } from "../../model/selectors";
import type { Goal } from "../../model/types";
import styles from "./GoalProgress.module.scss";

export const GoalProgress = ({ goal }: { goal: Goal }) => {
  const { completed, total, percent, isComplete } = getGoalProgress(goal);

  return (
    <div className={styles.progress}>
      <div className={styles.summary} aria-live="polite" aria-atomic="true">
        <Typography.Text type="secondary">
          Выполнено {completed} из {total}
        </Typography.Text>
        <Typography.Text strong>{percent}%</Typography.Text>
      </div>
      <Progress percent={percent} showInfo={false} aria-label="Прогресс цели" />
      {isComplete && (
        <Tag color="success" icon={<CheckCircleOutlined />}>
          Цель выполнена
        </Tag>
      )}
    </div>
  );
};
