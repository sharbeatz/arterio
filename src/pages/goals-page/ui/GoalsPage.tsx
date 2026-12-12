import { ArrowRightOutlined } from "@ant-design/icons";
import { Card, Empty, Typography } from "antd";
import { Link, useNavigate } from "react-router";

import { useAppSelector } from "@/app/providers/store";
import { getGoals, GoalProgress } from "@/entities/goal";
import { GoalFormAction } from "@/features/manage-goal";

import styles from "./GoalsPage.module.scss";

const { Title, Text, Paragraph } = Typography;

export const GoalsPage = () => {
  const goals = useAppSelector(getGoals);
  const navigate = useNavigate();

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <div className={styles.heading}>
          <Title level={2}>Мои цели</Title>
          <Text type="secondary">
            Разбивай большие цели на маленькие шаги и отмечай свой прогресс.
          </Text>
        </div>
        <GoalFormAction onCreate={(id) => navigate(`/goals/${id}`)} />
      </header>

      {goals.length === 0 ? (
        <div className={styles.empty}>
          <Empty description="У тебя пока нет целей" />
        </div>
      ) : (
        <div className={styles.grid}>
          {goals.map((goal) => (
            <Card key={goal.id} className={styles.card}>
              <div className={styles.cardHeading}>
                <Title level={4} className={styles.title}>
                  <Link to={`/goals/${goal.id}`} className={styles.goalLink}>
                    <span>{goal.title}</span>
                    <ArrowRightOutlined aria-hidden="true" />
                  </Link>
                </Title>
                {goal.description && (
                  <Paragraph
                    type="secondary"
                    ellipsis={{ rows: 2 }}
                    className={styles.description}
                  >
                    {goal.description}
                  </Paragraph>
                )}
              </div>
              <GoalProgress goal={goal} />
            </Card>
          ))}
        </div>
      )}
    </section>
  );
};
