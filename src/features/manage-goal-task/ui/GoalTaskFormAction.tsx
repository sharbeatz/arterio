import { useId, useState } from "react";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Space } from "antd";

import { useAppDispatch } from "@/app/providers/store";
import { addGoalTask, updateGoalTask, type GoalTask } from "@/entities/goal";

interface GoalTaskFormActionProps {
  goalId: string;
  task?: GoalTask;
}

export const GoalTaskFormAction = ({
  goalId,
  task,
}: GoalTaskFormActionProps) => {
  const [open, setOpen] = useState(false);
  const formId = useId();
  const dispatch = useAppDispatch();

  const close = () => setOpen(false);

  const handleSubmit = (values: { title: string }) => {
    const title = values.title.trim();

    if (task) {
      dispatch(updateGoalTask({ goalId, taskId: task.id, title }));
    } else {
      dispatch(addGoalTask(goalId, title));
    }

    close();
  };

  return (
    <>
      {task ? (
        <Button
          type="text"
          icon={<EditOutlined />}
          aria-label={`Редактировать подзадачу «${task.title}»`}
          title="Редактировать подзадачу"
          onClick={() => setOpen(true)}
        />
      ) : (
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setOpen(true)}
        >
          Добавить подзадачу
        </Button>
      )}

      <Modal
        title={task ? "Редактировать подзадачу" : "Новая подзадача"}
        open={open}
        onCancel={close}
        footer={null}
        destroyOnHidden
        centered
      >
        <Form<{ title: string }>
          name={formId}
          layout="vertical"
          initialValues={task && { title: task.title }}
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Название"
            name="title"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "Введи название подзадачи",
              },
              { max: 200, message: "Максимум 200 символов" },
            ]}
          >
            <Input
              placeholder="Какой шаг приблизит тебя к цели?"
              size="large"
              maxLength={200}
            />
          </Form.Item>

          <Space>
            <Button onClick={close}>Отмена</Button>
            <Button type="primary" htmlType="submit">
              {task ? "Сохранить" : "Добавить"}
            </Button>
          </Space>
        </Form>
      </Modal>
    </>
  );
};
