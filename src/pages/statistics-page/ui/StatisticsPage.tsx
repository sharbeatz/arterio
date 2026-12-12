import { useState } from "react";
import {
  BulbOutlined,
  CheckOutlined,
  FlagOutlined,
  HeartOutlined,
  TrophyOutlined,
} from "@ant-design/icons";
import { Card, Empty, Segmented, Timeline, Typography } from "antd";

import { useAppSelector } from "@/app/providers/store";
import type { ActivityEvent } from "@/entities/activity";

import { groupActivityByDay } from "../model/groupActivityByDay";
import styles from "./StatisticsPage.module.scss";

type ActivityFilter = "all" | ActivityEvent["source"];

const filters: { value: ActivityFilter; label: string }[] = [
  { value: "all", label: "Все события" },
  { value: "goal", label: "Цели" },
  { value: "insight", label: "Инсайты" },
  { value: "mood", label: "Настроение" },
];

const eventDetails = {
  "insight-created": { label: "Записан инсайт", Icon: BulbOutlined },
  "goal-created": { label: "Создана цель", Icon: FlagOutlined },
  "task-completed": { label: "Выполнена подзадача", Icon: CheckOutlined },
  "goal-completed": { label: "Выполнена цель", Icon: TrophyOutlined },
  "mood-created": { label: "Записано настроение", Icon: HeartOutlined },
};

const timeFormat = new Intl.DateTimeFormat("ru-RU", {
  hour: "2-digit",
  minute: "2-digit",
});

const { Title, Text, Paragraph } = Typography;

const ActivityItem = ({ event }: { event: ActivityEvent }) => (
  <div className={styles.event}>
    <Text type="secondary" className={styles.meta}>
      <time dateTime={event.occurredAt}>
        {timeFormat.format(new Date(event.occurredAt))}
      </time>
      <span>{eventDetails[event.type].label}</span>
    </Text>
    <Text strong>
      {event.title}
      {event.type === "mood-created" && ` · ${event.rating} из 5`}
    </Text>
    {event.type === "task-completed" && (
      <Text type="secondary">Цель «{event.goalTitle}»</Text>
    )}
    {event.type === "insight-created" && (
      <Paragraph
        className={styles.insight}
        ellipsis={{
          rows: 3,
          expandable: "collapsible",
          symbol: (expanded) => (expanded ? "Свернуть" : "Читать целиком"),
        }}
      >
        {event.content}
      </Paragraph>
    )}
  </div>
);

export const StatisticsPage = () => {
  const events = useAppSelector((state) => state.activity.items);
  const [filter, setFilter] = useState<ActivityFilter>("all");
  const days = groupActivityByDay(
    filter === "all"
      ? events
      : events.filter((event) => event.source === filter),
  );

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <Title level={2} className={styles.title}>
          Статистика
        </Title>
        <Segmented<ActivityFilter>
          aria-label="Источник событий"
          className={styles.filters}
          classNames={{ label: styles.filterLabel }}
          options={filters}
          value={filter}
          onChange={setFilter}
        />
      </header>

      {days.length === 0 ? (
        <Card className={styles.empty}>
          <Empty
            description={
              events.length === 0
                ? "Здесь появится твоя история активности"
                : "Нет событий по этому фильтру"
            }
          />
        </Card>
      ) : (
        days.map((day) => (
          <Card key={day.key} className={styles.day}>
            <Title level={4} className={styles.dayTitle}>
              {day.title}
            </Title>
            <Timeline
              items={day.events.map((event) => {
                const { Icon } = eventDetails[event.type];
                return {
                  key: event.id,
                  icon: (
                    <span className={`${styles.icon} ${styles[event.type]}`}>
                      <Icon aria-hidden="true" />
                    </span>
                  ),
                  content: <ActivityItem event={event} />,
                };
              })}
            />
          </Card>
        ))
      )}
    </section>
  );
};
