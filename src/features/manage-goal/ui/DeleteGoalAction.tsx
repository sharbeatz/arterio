import { DeleteOutlined } from "@ant-design/icons";
import { Button, Popconfirm } from "antd";

import { useAppDispatch } from "@/app/providers/store";
import { deleteGoal } from "@/entities/goal";

interface DeleteGoalActionProps {
  goalId: string;
  onDelete: () => void;
}

export const DeleteGoalAction = ({
  goalId,
  onDelete,
}: DeleteGoalActionProps) => {
  const dispatch = useAppDispatch();

  return (
    <Popconfirm
      title="Удалить цель?"
      description="Все её подзадачи тоже будут удалены."
      onConfirm={() => {
        dispatch(deleteGoal(goalId));
        onDelete();
      }}
      okText="Удалить"
      cancelText="Отмена"
      okButtonProps={{ danger: true }}
    >
      <Button
        danger
        type="text"
        icon={<DeleteOutlined />}
        aria-label="Удалить цель"
        title="Удалить цель"
      />
    </Popconfirm>
  );
};
