import { MaterialScript, Vibe } from "./types";

const MOCK_LIBRARY: Record<Vibe, MaterialScript> = {
  professional: {
    materialName: "蓝水翡翠",
    vibe: "professional",
    scripts: {
      history: "蓝水翡翠在明清以来的工艺体系中常用于高净度件，市场认可度稳定，传承价值明确。",
      humanity: "它的通透感适合日常高频佩戴，给人的气质是克制、干净、有分寸，适合职场和商务场景。",
      styling: "建议和低饱和穿搭搭配，米白、浅灰、雾蓝都能抬肤色，镜头里更显通透和高级感。",
      gifting: "送礼适配度高，既有材质背书又不挑年龄层，送长辈、客户或伴侣都稳妥体面。",
    },
  },
  emotional: {
    materialName: "蓝水翡翠",
    vibe: "emotional",
    scripts: {
      history: "这抹蓝像是时间留下的温柔底色，越看越安静，像把四季都戴在了身上。",
      humanity: "翡翠的好是慢慢相处出来的，每一次佩戴都像和自己说一句“今天也值得被好好对待”。",
      styling: "搭配白衬衫或针织真的很绝，镜头里会有那种不费力却很贵气的感觉。",
      gifting: "拿来送礼太有心意了，既有面子又有温度，收到的人会记很久。",
    },
  },
};

export const getMockScript = (vibe: Vibe) => MOCK_LIBRARY[vibe];

