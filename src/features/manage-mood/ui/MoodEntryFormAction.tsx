import { useState } from "react";
import { EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Modal } from "antd";

import type { MoodEntry } from "@/entities/mood-entry";

import { MoodEntryForm } from "./MoodEntryForm";

export const MoodEntryFormAction = ({ entry }: { entry?: MoodEntry }) => {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      {entry ? (
        <Button
          type="text"
          icon={<EditOutlined />}
          aria-label="Редактировать запись"
          title="Редактировать запись"
          onClick={() => setOpen(true)}
        />
      ) : (
        <Button
          type="primary"
          size="large"
          icon={<PlusOutlined />}
          onClick={() => setOpen(true)}
        >
          Новая запись
        </Button>
      )}

      <Modal
        title={entry ? "Редактировать запись" : "Новая запись"}
        open={open}
        onCancel={close}
        footer={null}
        destroyOnHidden
        centered
      >
        <MoodEntryForm entry={entry} onClose={close} />
      </Modal>
    </>
  );
};
