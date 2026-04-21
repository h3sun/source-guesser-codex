import { type QuizSet, type Source } from "@/lib/types";

export const sources: Record<string, Source> = {
  xiaohongshu: {
    id: "xiaohongshu",
    name: "小红书",
    shortName: "小红书",
    color: "#FF2E63",
  },
  "one-acre": {
    id: "one-acre",
    name: "一亩三分地",
    shortName: "一亩三分地",
    color: "#2F7A59",
  },
  hupu: {
    id: "hupu",
    name: "虎扑",
    shortName: "虎扑",
    color: "#1F5FAE",
  },
  zhihu: {
    id: "zhihu",
    name: "知乎",
    shortName: "知乎",
    color: "#0F88EB",
  },
};

export const quizSets: Record<string, QuizSet> = {
  "cn-community-gauntlet": {
    id: "cn-community-gauntlet",
    name: "小红书 vs 虎扑 vs 知乎 vs 一亩三分地",
    questionCount: 10,
    sourceIds: ["xiaohongshu", "hupu", "zhihu", "one-acre"],
    labels: {
      xiaohongshu: sources.xiaohongshu.name,
      hupu: sources.hupu.name,
      zhihu: sources.zhihu.name,
      "one-acre": sources["one-acre"].name,
    },
  },
};

export const defaultQuizSetId = "cn-community-gauntlet";
