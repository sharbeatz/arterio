import type { ReactNode } from "react";
import { Card, Tag, Typography } from "antd";

import { emotionOptions, factorOptions, getMoodRating } from "../model/options";
import type { MoodEntry } from "../model/types";
import styles from "./MoodEntryCard.module.scss";

const { Paragraph, Text } = Typography;

const dateFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export const MoodEntryCard = ({
  entry,
  actions,
}: {
  entry: MoodEntry;
  actions?: ReactNode;
}) => {
  const { emoji, label } = getMoodRating(entry.rating);
  const emotions = emotionOptions.filter(({ value }) =>
    entry.emotions.includes(value),
  );
  const factors = factorOptions.filter(({ value }) =>
    entry.factors.includes(value),
  );

  return (
    <Card className={styles.card}>
      <div className={styles.header}>
        <div className={styles.summary}>
          <span className={styles.emoji} aria-hidden="true">
            {emoji}
          </span>
          <div className={styles.details}>
            <Text strong>
              {label} · {entry.rating} из 5
            </Text>
            <Text type="secondary">
              <time dateTime={entry.createdAt}>
                {dateFormat.format(new Date(entry.createdAt))}
              </time>
            </Text>
          </div>
        </div>
        {actions}
      </div>

      {emotions.length > 0 && (
        <div className={styles.tags}>
          <Text type="secondary">Эмоции</Text>
          {emotions.map(({ value, label }) => (
            <Tag key={value}>{label}</Tag>
          ))}
        </div>
      )}

      {factors.length > 0 && (
        <div className={styles.tags}>
          <Text type="secondary">Что повлияло</Text>
          {factors.map(({ value, label }) => (
            <Tag key={value}>{label}</Tag>
          ))}
        </div>
      )}

      {entry.note && (
        <Paragraph
          className={styles.note}
          ellipsis={{
            rows: 3,
            expandable: "collapsible",
            symbol: (expanded) => (expanded ? "Свернуть" : "Читать целиком"),
          }}
        >
          {entry.note}
        </Paragraph>
      )}
    </Card>
  );
};
