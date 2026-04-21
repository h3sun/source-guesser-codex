import Link from "next/link";
import { ActivePairPreview } from "@/components/active-pair-preview";
import { getActiveQuizSet, getQuizItemsForActiveSet } from "@/lib/quiz-data";

export default function HomePage() {
  const sourcePair = getActiveQuizSet();
  const items = getQuizItemsForActiveSet();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col justify-center px-5 py-6 sm:px-8 sm:py-10">
      <section className="relative overflow-hidden rounded-[2.5rem] border border-white/50 bg-[var(--surface)] px-6 py-8 shadow-[var(--shadow)] ring-1 ring-white/35 backdrop-blur-2xl md:px-10 md:py-10 lg:px-12 lg:py-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.6),transparent_32%),radial-gradient(circle_at_bottom_right,rgba(255,173,122,0.18),transparent_25%)]" />
        <div className="absolute -left-18 top-10 h-44 w-44 rounded-full bg-[#ffd8b8]/50 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[#dce8ff]/55 blur-3xl" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-white/10 via-white/90 to-white/10" />

        <div className="relative grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <div className="space-y-6">
            <div className="space-y-3">
              <p className="text-sm font-semibold tracking-[0.18em] text-[var(--accent-strong)]">
                10题测试 | 测测你的网感
              </p>
              <h1 className="max-w-3xl font-[family:var(--font-display)] text-4xl font-extrabold tracking-[-0.04em] text-[var(--text)] sm:text-5xl lg:text-[3.9rem] lg:leading-[1.02]">
                互联网“成分”鉴定测试
              </h1>
              <p className="max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
                不同平台的画风差异到底有多大？测测你的网感。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#ff7a59] via-[#ff6a45] to-[#ff5a3d] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(255,106,69,0.34)] transition duration-150 hover:-translate-y-0.5 hover:shadow-[0_18px_36px_rgba(255,106,69,0.38)] active:translate-y-0.5 active:shadow-[0_8px_16px_rgba(255,106,69,0.28)]"
              >
                接受挑战
              </Link>
              <div className="rounded-full border border-white/60 bg-white/55 px-4 py-2.5 text-sm font-medium text-[var(--muted)] shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
                {items.length}题模式
              </div>
            </div>

            <div className="max-w-2xl rounded-[1.75rem] border border-white/55 bg-white/35 px-5 py-4 text-center text-sm leading-7 text-[var(--muted)] shadow-[inset_0_1px_0_rgba(255,255,255,0.85)] backdrop-blur-xl sm:px-6">
              规则：读一段帖子内容，从 4 个平台里选出你觉得最像的那个。
            </div>
          </div>

          <div className="lg:pl-4">
            <ActivePairPreview sourcePair={sourcePair} />
          </div>
        </div>
      </section>
    </main>
  );
}
