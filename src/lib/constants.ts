import { PromptCardConfig } from "./types";

export const MATERIAL_OPTIONS = [
  "南红",
  "蜜蜡",
  "沉香",
  "和田玉",
  "珍珠",
  "海蓝宝",
  "黄水晶",
  "绿幽灵",
  "白水晶",
  "绿檀",
  "小叶紫檀",
  "青金石",
  "蓝水翡翠",
];

export const PROMPT_CARDS: PromptCardConfig[] = [
  { key: "history", title: "History 历史价值", accentClass: "bg-amber-500" },
  { key: "humanity", title: "Humanity 人文价值", accentClass: "bg-rose-500" },
  { key: "styling", title: "Styling 搭配价值", accentClass: "bg-emerald-500" },
  { key: "gifting", title: "Gifting 送礼价值", accentClass: "bg-blue-500" },
];

