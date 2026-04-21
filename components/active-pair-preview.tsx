import { type QuizSet } from "@/lib/types";

type ActivePairPreviewProps = {
  sourcePair: QuizSet;
};

export function ActivePairPreview({ sourcePair }: ActivePairPreviewProps) {
  return (
    <aside className="rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface-strong)] p-6 shadow-[0_16px_48px_rgba(67,35,15,0.08)]">
      <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent-strong)]">
        本轮来源
      </p>
      <div className="mt-5 grid gap-3">
        {sourcePair.sourceIds.map((sourceId, index) => (
          <div
            key={sourceId}
            className="rounded-2xl border border-[var(--border)] bg-white/70 px-4 py-4"
          >
            <div className="text-xs uppercase tracking-[0.2em] text-[var(--muted)]">选项 {index + 1}</div>
            <div className="mt-2 text-xl font-semibold">{sourcePair.labels[sourceId]}</div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-2xl bg-[#23150d] px-4 py-4 text-sm leading-6 text-[#f5e8d7]">
        <div className="font-semibold text-white">玩法说明</div>
        <p className="mt-2">
          读题后直接作答，不会立刻公布答案。整套结束后再统一查看结果和解析。
        </p>
      </div>
    </aside>
  );
}
