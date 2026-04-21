"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { type QuizItem, type QuizSet } from "@/lib/types";

type QuizExperienceProps = {
  initialItems: QuizItem[];
  sourcePair: QuizSet;
};

export function QuizExperience({ initialItems, sourcePair }: QuizExperienceProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [expandedReviewIndex, setExpandedReviewIndex] = useState<number | null>(0);

  const currentItem = initialItems[currentIndex];
  const totalQuestions = initialItems.length;
  const selectedSourceId = answers[currentIndex] ?? null;
  const answeredCount = Object.keys(answers).length;
  const progress = totalQuestions > 0 ? (answeredCount / totalQuestions) * 100 : 0;
  const optionLabels = ["A", "B", "C", "D"];

  const score = useMemo(() => {
    return initialItems.reduce((total, item, index) => {
      return total + (answers[index] === item.sourceId ? 1 : 0);
    }, 0);
  }, [answers, initialItems]);

  const percentage = useMemo(() => {
    if (totalQuestions === 0) {
      return 0;
    }

    return Math.round((score / totalQuestions) * 100);
  }, [score, totalQuestions]);

  const handleAnswer = (sourceId: string) => {
    if (!currentItem) {
      return;
    }

    const nextAnswers = {
      ...answers,
      [currentIndex]: sourceId,
    };

    setAnswers(nextAnswers);

    const nextIndex = currentIndex + 1;

    if (nextIndex >= totalQuestions) {
      setIsFinished(true);
      return;
    }

    setCurrentIndex(nextIndex);
  };

  const handlePrevious = () => {
    if (currentIndex === 0) {
      return;
    }

    setCurrentIndex((value) => value - 1);
  };

  const handleNextNavigation = () => {
    if (currentIndex >= totalQuestions - 1 || !selectedSourceId) {
      return;
    }

    setCurrentIndex((value) => value + 1);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setAnswers({});
    setIsFinished(false);
    setExpandedReviewIndex(0);
  };

  if (totalQuestions === 0) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-4xl items-center px-6 py-8">
        <div className="w-full rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent-strong)]">
            没有题库数据
          </p>
          <h1 className="mt-4 text-3xl font-semibold">请先为当前题组补充本地题目。</h1>
          <p className="mt-3 text-[var(--muted)]">
            当前配置的题组还没有匹配到任何数据。
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white"
          >
            返回首页
          </Link>
        </div>
      </main>
    );
  }

  if (isFinished) {
    return (
      <main className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-6 py-8">
        <section className="w-full rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-8 shadow-[0_20px_80px_rgba(73,37,15,0.12)] backdrop-blur sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent-strong)]">
            最终结果
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight">
            最终得分：{score}/{totalQuestions}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-[var(--muted)]">
            本轮正确率 {percentage}%。你可以展开下面任意一题，查看自己的选择、正确答案和判断理由。
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <ResultStat label="答对题数" value={`${score}`} />
            <ResultStat label="正确率" value={`${percentage}%`} />
            <ResultStat label="题组" value={sourcePair.name} />
          </div>

          <div className="mt-8 space-y-4">
            {initialItems.map((item, index) => {
              const userAnswer = answers[index];
              const isCorrect = userAnswer === item.sourceId;
              const isExpanded = expandedReviewIndex === index;

              return (
                <article
                  key={item.id}
                  className="overflow-hidden rounded-[1.5rem] border border-[var(--border)] bg-white/75"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setExpandedReviewIndex((current) => (current === index ? null : index))
                    }
                    className="flex w-full items-start justify-between gap-4 px-5 py-5 text-left"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-[#20140b] px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-white">
                          Q{index + 1}
                        </span>
                        <span
                          className={[
                            "rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]",
                            isCorrect
                              ? "bg-[rgba(47,122,89,0.12)] text-[var(--success)]"
                              : "bg-[rgba(183,63,44,0.12)] text-[var(--danger)]",
                          ].join(" ")}
                        >
                          {isCorrect ? "答对了" : "答错了"}
                        </span>
                        <Badge>{item.difficulty}</Badge>
                      </div>
                      <p className="mt-3 text-lg font-semibold">{item.title}</p>
                      <p className="mt-2 line-clamp-2 text-sm leading-6 text-[var(--muted)]">
                        {item.snippet}
                      </p>
                    </div>
                    <span className="mt-1 text-sm font-semibold text-[var(--muted)]">
                      {isExpanded ? "收起" : "展开"}
                    </span>
                  </button>

                  {isExpanded ? (
                    <div className="border-t border-[var(--border)] bg-[var(--surface-strong)] px-5 py-5">
                      <div className="grid gap-4 md:grid-cols-3">
                        <ReviewStat
                          label="你的答案"
                          value={userAnswer ? sourcePair.labels[userAnswer] : "未作答"}
                        />
                        <ReviewStat label="正确答案" value={sourcePair.labels[item.sourceId]} />
                        <ReviewStat label="结果" value={isCorrect ? "正确" : "错误"} />
                      </div>
                      <p className="mt-5 rounded-[1.25rem] border border-[var(--border)] bg-white/80 p-4 text-base leading-7">
                        “{item.snippet}”
                      </p>
                      <p className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--accent-strong)]">
                        为什么是它
                      </p>
                      <p className="mt-2 max-w-3xl leading-7 text-[var(--muted)]">
                        {item.explanation}
                      </p>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
            >
              再来一局
            </button>
            <Link
              href="/"
              className="inline-flex rounded-full border border-[var(--border)] bg-white/70 px-6 py-3 text-sm font-semibold"
            >
              返回首页
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 sm:px-8">
      <section className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_20px_80px_rgba(73,37,15,0.12)] backdrop-blur sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent-strong)]">
              {sourcePair.name}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              读帖子，猜来源。
            </h1>
          </div>

          <div className="flex gap-3">
            <ScorePill label="模式" value="盲答复盘" />
            <ScorePill label="进度" value={`${currentIndex + 1}/${totalQuestions}`} />
          </div>
        </div>

        <div className="mt-6 h-3 overflow-hidden rounded-full bg-white/70">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[#efb85d] transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <article className="mt-8 rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface-strong)] p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-3">
            <Badge>{currentItem.difficulty}</Badge>
            <Badge>{currentItem.title}</Badge>
          </div>
          <p className="mt-6 text-lg leading-8 text-[var(--text)] sm:text-xl">
            “{currentItem.snippet}”
          </p>
        </article>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {sourcePair.sourceIds.map((sourceId, index) => {
            const isPicked = selectedSourceId === sourceId;

            return (
              <button
                key={sourceId}
                type="button"
                onClick={() => handleAnswer(sourceId)}
                className={[
                  "rounded-[1.5rem] border px-5 py-5 text-left transition",
                  isPicked
                    ? "border-[#20140b] bg-[#20140b] text-white"
                    : "border-[var(--border)] bg-white/70 hover:border-[var(--accent)] hover:bg-white",
                  "cursor-pointer",
                ].join(" ")}
              >
                <div className="flex items-center gap-3">
                  <span
                    className={[
                      "inline-flex h-10 w-10 items-center justify-center rounded-full text-sm font-semibold",
                      isPicked ? "bg-white text-[#20140b]" : "bg-[#20140b] text-white",
                    ].join(" ")}
                  >
                    {optionLabels[index] ?? index + 1}
                  </span>
                  <div className="text-2xl font-semibold">{sourcePair.labels[sourceId]}</div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className={[
              "inline-flex rounded-full px-5 py-3 text-sm font-semibold",
              currentIndex === 0
                ? "cursor-not-allowed border border-[var(--border)] bg-white/40 text-[var(--muted)]"
                : "border border-[var(--border)] bg-white/75 text-[var(--text)]",
            ].join(" ")}
          >
            上一题
          </button>
          <button
            type="button"
            onClick={handleNextNavigation}
            disabled={currentIndex >= totalQuestions - 1 || !selectedSourceId}
            className={[
              "inline-flex rounded-full px-5 py-3 text-sm font-semibold",
              currentIndex >= totalQuestions - 1 || !selectedSourceId
                ? "cursor-not-allowed border border-[var(--border)] bg-white/40 text-[var(--muted)]"
                : "border border-[var(--border)] bg-white/75 text-[var(--text)]",
            ].join(" ")}
          >
            下一题
          </button>
        </div>
      </section>
    </main>
  );
}

function ScorePill({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-full border border-[var(--border)] bg-white/65 px-4 py-3 text-sm">
      <span className="text-[var(--muted)]">{label}</span>{" "}
      <span className="font-semibold text-[var(--text)]">{value}</span>
    </div>
  );
}

function ResultStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-[var(--border)] bg-white/70 p-5">
      <div className="text-sm uppercase tracking-[0.22em] text-[var(--muted)]">{label}</div>
      <div className="mt-2 text-2xl font-semibold">{value}</div>
    </div>
  );
}

function ReviewStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.25rem] border border-[var(--border)] bg-white/80 p-4">
      <div className="text-xs uppercase tracking-[0.22em] text-[var(--muted)]">{label}</div>
      <div className="mt-2 text-base font-semibold">{value}</div>
    </div>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-[var(--border)] bg-white/80 px-3 py-1 text-sm font-medium text-[var(--muted)]">
      {children}
    </span>
  );
}
