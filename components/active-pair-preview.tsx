import { type QuizSet } from "@/lib/types";

type ActivePairPreviewProps = {
  sourcePair: QuizSet;
};

export function ActivePairPreview({ sourcePair }: ActivePairPreviewProps) {
  return (
    <aside className="rounded-[2rem] border border-white/60 bg-[var(--surface-strong)] p-6 shadow-[0_18px_50px_rgba(113,73,42,0.12)] ring-1 ring-white/40 backdrop-blur-2xl sm:p-7">
      <p className="text-sm font-semibold tracking-[0.16em] text-[var(--accent-strong)]">
        本轮范围
      </p>
      <div className="mt-5 grid gap-3">
        {sourcePair.sourceIds.map((sourceId, index) => (
          <div
            key={sourceId}
            className="rounded-[1.4rem] border border-white/65 bg-white/48 px-4 py-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.88)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 min-w-8 items-center justify-center rounded-full border border-white/80 bg-white/75 px-2 text-xs font-semibold text-[var(--accent-strong)] shadow-[0_4px_12px_rgba(150,92,56,0.08)]">
                {index + 1}
              </span>
              <div className="text-lg font-semibold text-[var(--text)] sm:text-xl">
                {sourcePair.labels[sourceId]}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-[1.6rem] border border-[#d9dcff] bg-[linear-gradient(135deg,rgba(230,239,255,0.95),rgba(239,230,255,0.88))] px-5 py-5 text-center text-sm leading-6 text-[#4d5370] shadow-[0_12px_24px_rgba(128,141,202,0.16)]">
        <div className="text-base font-semibold text-[#2f3654]">友情提示</div>
        <p className="mt-2">别太理性，多用感觉。</p>
      </div>
    </aside>
  );
}
