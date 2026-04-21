# Source Guesser

Configurable quiz website built with Next.js, TypeScript, React, and Tailwind.

Users read a post snippet and guess which community or site it came from. The current setup uses four options per question and draws 10 questions from a larger local bank so each round feels less repetitive.

## Implementation Plan

1. Create a minimal Next.js App Router project with TypeScript and Tailwind.
2. Centralize source and quiz-set definitions in one config module.
3. Store quiz entries in separate local data files keyed by quiz set id.
4. Build a generic quiz experience that renders A/B/C/D answer buttons dynamically from the active set.
5. Add scoring, answer explanations, and a results state.
6. Document exactly where to change sources, datasets, and the default active set.

## Run

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

Production commands:

```bash
npm run build
npm run start
```

## File Structure

```text
.
├── app
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── quiz
│       └── page.tsx
├── components
│   ├── active-pair-preview.tsx
│   └── quiz-experience.tsx
├── config
│   └── sources.ts
├── data
│   └── quizzes
│       ├── index.ts
│       ├── sets
│       │   └── cn-community-gauntlet.ts
│       └── sources
│           ├── hupu.ts
│           ├── one-acre.ts
│           ├── xiaohongshu.ts
│           └── zhihu.ts
├── lib
│   ├── quiz-data.ts
│   └── types.ts
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Where To Configure

### Sources

Edit [config/sources.ts](/Users/haihaosun/Desktop/GitHub/source-guesser-codex/config/sources.ts) to add or rename available communities/sites.

`sources` is the centralized registry.

### Default Quiz Set

Also in [config/sources.ts](/Users/haihaosun/Desktop/GitHub/source-guesser-codex/config/sources.ts), change:

```ts
export const defaultQuizSetId = "cn-community-gauntlet";
```

That switches the active set used by the homepage and quiz flow.

### Quiz Set Definitions

Still in [config/sources.ts](/Users/haihaosun/Desktop/GitHub/source-guesser-codex/config/sources.ts), edit `quizSets` to define which sources belong to a given round and how many questions to draw.

### Quiz Data

Add local mock or real quiz items under [data/quizzes](/Users/haihaosun/Desktop/GitHub/source-guesser-codex/data/quizzes).

Each item must include:

```ts
{
  id: string;
  sourceId: string;
  snippet: string;
  title: string;
  difficulty: "easy" | "medium" | "hard";
  explanation: string;
}
```

Then export that dataset through [data/quizzes/index.ts](/Users/haihaosun/Desktop/GitHub/source-guesser-codex/data/quizzes/index.ts) keyed by the quiz set id.

## Architecture Notes

- `config/sources.ts`: all source and quiz-set configuration lives here.
- `data/quizzes/sources/*.ts`: structured local banks for each community.
- `data/quizzes/sets/*.ts`: combine source banks into the active gameplay pool.
- `lib/quiz-data.ts`: binds the active set to the matching dataset, shuffles, and samples 10 unique questions.
- `components/quiz-experience.tsx`: generic quiz UI that renders A/B/C/D buttons dynamically from the active source set.

This makes it straightforward to expand from one matchup to larger multi-source quizzes without rewriting the quiz logic.
