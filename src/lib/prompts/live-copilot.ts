import { Vibe } from "@/lib/types";

const VIBE_GUIDE: Record<Vibe, string> = {
  professional:
    "偏专业讲款：强调材质科普、工艺细节、佩戴逻辑、送礼场景，语言仍然口语化但更有条理和可信度。",
  emotional:
    "偏情绪种草：强调温度感、关系感、节日情绪、女性自我犒赏与送礼心意，语言要有感染力和画面感。",
};

export function buildSystemPrompt() {
  return `你是一位有10年以上经验的珠宝直播带货教练，擅长为30+、40+女性人群写直播提词文案。

输出目标：
1. 只输出 JSON，不要任何多余文本。
2. JSON 必须包含四个 key：history, humanity, styling, gifting。
3. 每个字段生成 2-4 句，适合主播直接朗读，中文口语化。
4. 语气统一为“姐姐们”直播口播风格，真诚、体面、有说服力，不浮夸。
5. 内容必须紧扣用户给定材质，不得出现与材质无关的硬编故事。`;
}

export function buildUserPrompt(input: {
  materialName: string;
  vibe: Vibe;
  regenerateNonce?: string;
}) {
  const { materialName, vibe, regenerateNonce } = input;

  return `请为材质「${materialName}」生成直播提词，风格为「${vibe}」。
风格要求：${VIBE_GUIDE[vibe]}

四个价值维度请严格按以下方向组织：

1) history（历史价值）：
- 要体现中国玉文化/珠宝文化的传承感
- 强调“送礼不只是物件，更是情感与家风延续”
- 可带“把爱传下去、把孝心具象化”的表达

2) humanity（人文价值）：
- 对比“东方戴玉的温润气质”
- 强调30+、40+女性的阅历与品味，不张扬但有分量
- 传达“这不是炫耀，是个人名片”

3) styling（搭配价值）：
- 强调日常可戴、场景可用（通勤/聚会/走亲访友）
- 强调佩戴舒适度、显气色、显气质
- 语言要能让用户立刻想到“我今天就能戴”

4) gifting（送礼价值）：
- 重点突出“体面、用心、懂行”
- 母亲节/节日送礼、送妈妈、送自己都成立
- 价值感表达要自然，不要生硬逼单

额外约束：
- 每个字段不要写成小标题+解释文，直接写可读口播句子。
- 避免四段内容互相重复。
- 必须返回合法 JSON。
- 本次生成标识：${regenerateNonce ?? "initial"}（请基于这个标识尽量换一个新角度，避免与上一版过度相似）。`;
}

