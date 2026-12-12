import { ArrowLeftOutlined, DeleteOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Checkbox,
  Empty,
  Popconfirm,
  Space,
  Typography,
} from "antd";
import { Link, useNavigate, useParams } from "react-router";

import { useAppDispatch, useAppSelector } from "@/app/providers/store";
import {
  deleteGoalTask,
  getGoalById,
  GoalProgress,
  setGoalTaskCompleted,
} from "@/entities/goal";
import { DeleteGoalAction, GoalFormAction } from "@/features/manage-goal";
import { GoalTaskFormAction } from "@/features/manage-goal-task";

import styles from "./GoalsPage.module.scss";

const { Title, Paragraph } = Typography;

export const GoalDetailsPage = () => {
  const { goalId } = useParams();
  const goal = useAppSelector(getGoalById(goalId));
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  return (
    <section className={styles.page}>
      <Link to="/goals" className={styles.backLink}>
        <ArrowLeftOutlined aria-hidden="true" />
        Мои цели
      </Link>

      {goal ? (
        <>
          <Card className={styles.card}>
            <div className={styles.detailHeader}>
              <Title level={2} className={styles.title}>
                {goal.title}
              </Title>
              <Space size={4}>
                <GoalFormAction key={goal.id} goal={goal} />
                <DeleteGoalAction
                  goalId={goal.id}
                  onDelete={() => navigate("/goals", { replace: true })}
                />
              </Space>
            </div>
            {goal.description && (
              <Paragraph className={styles.description}>
                {goal.description}
              </Paragraph>
            )}
            <GoalProgress goal={goal} />
          </Card>

          <Card className={styles.card}>
            <div className={styles.taskHeader}>
              <Title level={4} className={styles.title}>
                Подзадачи
              </Title>
              <GoalTaskFormAction key={goal.id} goalId={goal.id} />
            </div>

            {goal.tasks.length === 0 ? (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description="Добавь первый шаг к своей цели"
              />
            ) : (
              <ul className={styles.tasks}>
                {goal.tasks.map((task) => (
                  <li key={task.id} className={styles.task}>
                    <Checkbox
                      className={styles.taskCheckbox}
                      checked={task.completed}
                      onChange={(event) =>
                        dispatch(
                          setGoalTaskCompleted({
                            goalId: goal.id,
                            taskId: task.id,
                            completed: event.target.checked,
                          }),
                        )
                      }
                    >
                      <span
                        className={
                          task.completed ? styles.taskCompleted : undefined
                        }
                      >
                        {task.title}
                      </span>
                    </Checkbox>
                    <Space size={4}>
                      <GoalTaskFormAction goalId={goal.id} task={task} />
                      <Popconfirm
                        title="Удалить подзадачу?"
                        onConfirm={() =>
                          dispatch(
                            deleteGoalTask({
                              goalId: goal.id,
                              taskId: task.id,
                            }),
                          )
                        }
                        okText="Удалить"
                        cancelText="Отмена"
                        okButtonProps={{ danger: true }}
                      >
                        <Button
                          danger
                          type="text"
                          icon={<DeleteOutlined />}
                          aria-label={`Удалить подзадачу «${task.title}»`}
                          title="Удалить подзадачу"
                        />
                      </Popconfirm>
                    </Space>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </>
      ) : (
        <div className={styles.empty}>
          <Empty description="Цель не найдена" />
        </div>
      )}
    </section>
  );
};
