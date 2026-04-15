export type Vibe = "professional" | "emotional";

export type ScriptBlock = {
  history: string;
  humanity: string;
  styling: string;
  gifting: string;
};

export type PromptCardKey = keyof ScriptBlock;

export type MaterialScript = {
  materialName: string;
  vibe: Vibe;
  scripts: ScriptBlock;
};

export type ScriptApiResponse = MaterialScript & {
  source: "llm" | "db";
};

export type PromptCardConfig = {
  key: PromptCardKey;
  title: string;
  accentClass: string;
};
