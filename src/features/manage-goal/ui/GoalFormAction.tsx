import { useState } from "react";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Form, Input, Modal, Space } from "antd";

import { useAppDispatch } from "@/app/providers/store";
import {
  addGoal,
  updateGoal,
  type Goal,
  type GoalDetails,
} from "@/entities/goal";

interface GoalFormActionProps {
  goal?: Goal;
  onCreate?: (id: string) => void;
}

export const GoalFormAction = ({ goal, onCreate }: GoalFormActionProps) => {
  const [open, setOpen] = useState(false);
  const dispatch = useAppDispatch();

  const close = () => setOpen(false);

  const handleSubmit = (values: GoalDetails) => {
    const details = {
      title: values.title.trim(),
      description: values.description?.trim() || undefined,
    };

    if (goal) {
      dispatch(updateGoal({ id: goal.id, ...details }));
      close();
      return;
    }

    const action = addGoal(details);
    dispatch(action);
    close();
    onCreate?.(action.payload.id);
  };

  return (
    <>
      {goal ? (
        <Button
          type="text"
          icon={<EditOutlined />}
          aria-label="Редактировать цель"
          title="Редактировать цель"
          onClick={() => setOpen(true)}
        />
      ) : (
        <Button
          type="primary"
          size="large"
          icon={<PlusOutlined />}
          onClick={() => setOpen(true)}
        >
          Новая цель
        </Button>
      )}

      <Modal
        title={goal ? "Редактировать цель" : "Новая цель"}
        open={open}
        onCancel={close}
        footer={null}
        destroyOnHidden
        centered
      >
        <Form<GoalDetails>
          name="goal"
          layout="vertical"
          initialValues={
            goal && { title: goal.title, description: goal.description }
          }
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Название"
            name="title"
            rules={[
              {
                required: true,
                whitespace: true,
                message: "Введи название цели",
              },
              { max: 100, message: "Максимум 100 символов" },
            ]}
          >
            <Input
              placeholder="Чего ты хочешь достичь?"
              size="large"
              maxLength={100}
            />
          </Form.Item>

          <Form.Item
            label="Описание (необязательно)"
            name="description"
            rules={[{ max: 5000, message: "Максимум 5000 символов" }]}
          >
            <Input.TextArea rows={4} maxLength={5000} showCount />
          </Form.Item>

          <Space>
            <Button onClick={close}>Отмена</Button>
            <Button type="primary" htmlType="submit">
              {goal ? "Сохранить" : "Создать цель"}
            </Button>
          </Space>
        </Form>
      </Modal>
    </>
  );
};
