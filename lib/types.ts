export type Difficulty = "easy" | "medium" | "hard";

export type Source = {
  id: string;
  name: string;
  shortName: string;
  color: string;
};

export type QuizSet = {
  id: string;
  name: string;
  questionCount: number;
  sourceIds: string[];
  labels: Record<string, string>;
};

export type QuizItem = {
  id: string;
  sourceId: string;
  snippet: string;
  title: string;
  difficulty: Difficulty;
  explanation: string;
};
