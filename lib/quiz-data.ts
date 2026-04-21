import { defaultQuizSetId, quizSets, sources } from "@/config/sources";
import { quizDataByPairId } from "@/data/quizzes";
import { type QuizItem } from "@/lib/types";

function shuffle<T>(items: T[]) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

export function getActiveQuizSet() {
  const quizSet = quizSets[defaultQuizSetId];

  if (!quizSet) {
    throw new Error(`Unknown default quiz set: ${defaultQuizSetId}`);
  }

  return quizSet;
}

export function getQuizItemsForActiveSet(): QuizItem[] {
  const quizSet = getActiveQuizSet();
  const items = quizDataByPairId[quizSet.id] ?? [];

  return shuffle(items.filter((item) => quizSet.sourceIds.includes(item.sourceId))).slice(
    0,
    quizSet.questionCount,
  );
}

export function validateSourceConfiguration() {
  Object.values(quizSets).forEach((quizSet) => {
    quizSet.sourceIds.forEach((sourceId) => {
      if (!sources[sourceId]) {
        throw new Error(`Quiz set "${quizSet.id}" references unknown source "${sourceId}"`);
      }
    });
  });
}

validateSourceConfiguration();
