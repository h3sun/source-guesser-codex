import { oneAcreQuizItems } from "../sources/one-acre";
import { hupuQuizItems } from "../sources/hupu";
import { xiaohongshuQuizItems } from "../sources/xiaohongshu";
import { zhihuQuizItems } from "../sources/zhihu";

export const cnCommunityGauntletQuizItems = [
  ...xiaohongshuQuizItems,
  ...hupuQuizItems,
  ...zhihuQuizItems,
  ...oneAcreQuizItems,
];
