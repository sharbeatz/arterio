import { DeleteOutlined } from "@ant-design/icons";
import { Button, Popconfirm, Space } from "antd";

import { useAppDispatch } from "@/app/providers/store";
import { deleteMoodEntry, type MoodEntry } from "@/entities/mood-entry";

import { MoodEntryFormAction } from "./MoodEntryFormAction";

export const MoodEntryActions = ({ entry }: { entry: MoodEntry }) => {
  const dispatch = useAppDispatch();

  return (
    <Space size={4}>
      <MoodEntryFormAction entry={entry} />
      <Popconfirm
        title="Удалить запись о настроении?"
        onConfirm={() => dispatch(deleteMoodEntry(entry.id))}
        okText="Удалить"
        cancelText="Отмена"
        okButtonProps={{ danger: true }}
      >
        <Button
          danger
          type="text"
          icon={<DeleteOutlined />}
          aria-label="Удалить запись"
          title="Удалить запись"
        />
      </Popconfirm>
    </Space>
  );
};
