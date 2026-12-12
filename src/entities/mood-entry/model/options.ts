export const moodRatings = [
  { value: 1, label: "Очень плохое", emoji: "😞" },
  { value: 2, label: "Плохое", emoji: "🙁" },
  { value: 3, label: "Нейтральное", emoji: "😐" },
  { value: 4, label: "Хорошее", emoji: "🙂" },
  { value: 5, label: "Отличное", emoji: "😄" },
] as const;

export type MoodRating = (typeof moodRatings)[number]["value"];

export const getMoodRating = (rating: MoodRating) => moodRatings[rating - 1];

export const emotionOptions = [
  { value: "joy", label: "Радость" },
  { value: "calm", label: "Спокойствие" },
  { value: "confidence", label: "Уверенность" },
  { value: "inspiration", label: "Вдохновение" },
  { value: "gratitude", label: "Благодарность" },
  { value: "interest", label: "Интерес" },
  { value: "sadness", label: "Грусть" },
  { value: "anxiety", label: "Тревога" },
  { value: "fear", label: "Страх" },
  { value: "anger", label: "Злость" },
  { value: "irritation", label: "Раздражение" },
  { value: "loneliness", label: "Одиночество" },
  { value: "shame", label: "Стыд" },
  { value: "guilt", label: "Вина" },
  { value: "fatigue", label: "Усталость" },
  { value: "apathy", label: "Апатия" },
  { value: "disappointment", label: "Разочарование" },
  { value: "confusion", label: "Растерянность" },
] as const;

export const factorOptions = [
  { value: "work", label: "Работа" },
  { value: "studies", label: "Учёба" },
  { value: "relationships", label: "Отношения" },
  { value: "socializing", label: "Общение" },
  { value: "family", label: "Семья" },
  { value: "health", label: "Здоровье" },
  { value: "sleep", label: "Сон" },
  { value: "finances", label: "Финансы" },
  { value: "physical-activity", label: "Физическая активность" },
  { value: "rest", label: "Отдых" },
  { value: "achievements", label: "Личные достижения" },
  { value: "future", label: "Мысли о будущем" },
  { value: "other", label: "Другое" },
] as const;

export type MoodEmotion = (typeof emotionOptions)[number]["value"];
export type MoodFactor = (typeof factorOptions)[number]["value"];
