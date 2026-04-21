import Link from "next/link";
import { ActivePairPreview } from "@/components/active-pair-preview";
import { getActiveQuizSet, getQuizItemsForActiveSet } from "@/lib/quiz-data";

export default function HomePage() {
  const sourcePair = getActiveQuizSet();
  const items = getQuizItemsForActiveSet();

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-6 py-8 sm:px-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] px-6 py-8 shadow-[0_20px_80px_rgba(73,37,15,0.12)] backdrop-blur md:px-10 md:py-10">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[var(--accent)] via-[#d88a4f] to-[#efc37d]" />

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-5">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--accent-strong)]">
              来源猜猜看
            </p>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
                看一段帖子，猜它来自哪里。
              </h1>
              <p className="max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
                每局 10 题，四选一。先完成整套测试，最后统一看答案和解析。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/quiz"
                className="inline-flex items-center justify-center rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--accent-strong)]"
              >
                开始测试
              </Link>
              <div className="rounded-full border border-[var(--border)] bg-white/70 px-4 py-3 text-sm text-[var(--muted)]">
                本轮 {items.length} 题
              </div>
            </div>
          </div>

          <ActivePairPreview sourcePair={sourcePair} />
        </div>
      </section>
    </main>
  );
}
