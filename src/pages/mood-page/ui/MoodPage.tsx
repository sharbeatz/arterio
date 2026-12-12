import { Card, Empty, Typography } from "antd";

import { useAppSelector } from "@/app/providers/store";
import { getMoodEntries, MoodEntryCard } from "@/entities/mood-entry";
import { MoodEntryActions, MoodEntryFormAction } from "@/features/manage-mood";

import styles from "./MoodPage.module.scss";

const { Title } = Typography;

export const MoodPage = () => {
  const entries = useAppSelector(getMoodEntries);

  return (
    <section className={styles.page}>
      <header className={styles.header}>
        <Title level={2} className={styles.title}>
          Дневник настроения
        </Title>
        <MoodEntryFormAction />
      </header>

      <section className={styles.history} aria-labelledby="mood-history">
        <Title level={4} id="mood-history" className={styles.title}>
          История настроения
        </Title>

        {entries.length === 0 ? (
          <Card className={styles.empty}>
            <Empty description="У тебя пока нет записей о настроении" />
          </Card>
        ) : (
          entries.map((entry) => (
            <MoodEntryCard
              key={entry.id}
              entry={entry}
              actions={<MoodEntryActions entry={entry} />}
            />
          ))
        )}
      </section>
    </section>
  );
};
