import type { ActivityEvent } from "@/entities/activity";

type ActivityDay = {
  key: string;
  title: string;
  events: ActivityEvent[];
};

const dayFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
});

const otherYearFormat = new Intl.DateTimeFormat("ru-RU", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export const groupActivityByDay = (
  events: ActivityEvent[],
  now = new Date(),
): ActivityDay[] => {
  const today = now.toDateString();
  const yesterday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() - 1,
  ).toDateString();
  const days = new Map<string, ActivityDay>();
  const sortedEvents = [...events]
    .reverse()
    .sort(
      (first, second) =>
        Date.parse(second.occurredAt) - Date.parse(first.occurredAt),
    );

  for (const event of sortedEvents) {
    const date = new Date(event.occurredAt);
    const key = date.toDateString();
    const day = days.get(key);

    if (day) {
      day.events.push(event);
      continue;
    }

    const formatter =
      date.getFullYear() === now.getFullYear() ? dayFormat : otherYearFormat;
    const formattedDate = formatter.format(date);
    let title = formattedDate;
    if (key === today) title = `Сегодня, ${formattedDate}`;
    if (key === yesterday) title = `Вчера, ${dayFormat.format(date)}`;
    days.set(key, { key, title, events: [event] });
  }

  return [...days.values()];
};
