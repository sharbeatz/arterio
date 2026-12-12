import { useId } from "react";
import { App, Button, Checkbox, Form, Input, Radio, Space } from "antd";

import { useAppDispatch } from "@/app/providers/store";
import {
  addMoodEntry,
  emotionOptions,
  factorOptions,
  moodRatings,
  updateMoodEntry,
  type MoodEmotion,
  type MoodEntry,
  type MoodEntryDetails,
  type MoodFactor,
} from "@/entities/mood-entry";

import styles from "./MoodEntryForm.module.scss";

interface MoodEntryFormProps {
  entry?: MoodEntry;
  onClose: () => void;
}

const ratingOptions = moodRatings.map(({ value, emoji, label }) => ({
  value,
  label: (
    <>
      <span className={styles.emoji} aria-hidden="true">
        {emoji}
      </span>
      <span>{label}</span>
    </>
  ),
}));

const emotions = [...emotionOptions];
const factors = [...factorOptions];
const noteLimit = 2000;

const chipClassNames = {
  root: styles.chipGroup,
  item: styles.chip,
  itemIcon: styles.hiddenControl,
  itemLabel: styles.chipLabel,
};

export const MoodEntryForm = ({ entry, onClose }: MoodEntryFormProps) => {
  const id = useId();
  const dispatch = useAppDispatch();
  const { message } = App.useApp();

  const handleSubmit = (values: MoodEntryDetails) => {
    const details: MoodEntryDetails = {
      rating: values.rating,
      emotions: values.emotions ?? [],
      factors: values.factors ?? [],
      note: values.note?.trim() || undefined,
    };

    if (entry) {
      dispatch(updateMoodEntry({ ...details, id: entry.id }));
    } else {
      dispatch(addMoodEntry(details));
    }

    message.success(entry ? "Изменения сохранены" : "Настроение записано");
    onClose();
  };

  return (
    <Form<MoodEntryDetails>
      name={`mood-${id}`}
      className={styles.form}
      layout="vertical"
      initialValues={entry}
      requiredMark={false}
      onFinish={handleSubmit}
    >
      <Form.Item
        label={<span id={`${id}-rating`}>Как ты себя чувствуешь?</span>}
        name="rating"
        rules={[{ required: true, message: "Выбери настроение" }]}
      >
        <Radio.Group
          aria-labelledby={`${id}-rating`}
          aria-required="true"
          options={ratingOptions}
          classNames={{
            root: styles.ratingGroup,
            item: styles.ratingOption,
            itemIcon: styles.hiddenControl,
            itemLabel: styles.ratingLabel,
          }}
        />
      </Form.Item>

      <Form.Item
        label={<span id={`${id}-emotions`}>Эмоции (необязательно)</span>}
        name="emotions"
      >
        <Checkbox.Group<MoodEmotion>
          aria-labelledby={`${id}-emotions`}
          options={emotions}
          classNames={chipClassNames}
        />
      </Form.Item>

      <Form.Item
        label={<span id={`${id}-factors`}>Что повлияло (необязательно)</span>}
        name="factors"
      >
        <Checkbox.Group<MoodFactor>
          aria-labelledby={`${id}-factors`}
          options={factors}
          classNames={chipClassNames}
        />
      </Form.Item>

      <Form.Item label="Личная заметка (необязательно)" name="note">
        <Input.TextArea
          placeholder="Что повлияло на твоё настроение?"
          autoSize={{ minRows: 2, maxRows: 6 }}
          maxLength={noteLimit}
          showCount
        />
      </Form.Item>

      <Space wrap>
        <Button onClick={onClose}>Отмена</Button>
        <Button type="primary" htmlType="submit">
          {entry ? "Сохранить изменения" : "Сохранить настроение"}
        </Button>
      </Space>
    </Form>
  );
};
