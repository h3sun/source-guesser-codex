import { QuizExperience } from "@/components/quiz-experience";
import { getActiveQuizSet, getQuizItemsForActiveSet } from "@/lib/quiz-data";

export default function QuizPage() {
  const sourcePair = getActiveQuizSet();
  const items = getQuizItemsForActiveSet();

  return <QuizExperience initialItems={items} sourcePair={sourcePair} />;
}
