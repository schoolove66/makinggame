export interface Organ {
  id: string;
  name: string;
  emoji: string;
  description: string;
  parts: string[];
}

export const organs: Organ[] = [
  {
    id: "digestive",
    name: "소화기관",
    emoji: "🦷",
    description: "우리가 먹은 음식물을 소화하고 영양소를 흡수해요.",
    parts: ["입", "식도", "위", "작은창자", "큰창자"],
  },
  {
    id: "respiratory",
    name: "호흡기관",
    emoji: "🫁",
    description: "숨을 쉬며 산소를 받아들이고 이산화탄소를 내보내요.",
    parts: ["코", "기관", "기관지", "폐"],
  },
  {
    id: "circulatory",
    name: "순환기관",
    emoji: "🫀",
    description: "심장과 혈관을 통해 온몸에 피와 영양소를 날라요.",
    parts: ["심장", "혈관"],
  },
  {
    id: "musculoskeletal",
    name: "뼈와 근육",
    emoji: "🦴",
    description: "몸을 지탱하고 우리가 마음대로 움직일 수 있게 해줘요.",
    parts: ["뼈", "근육"],
  },
  {
    id: "excretory",
    name: "배설기관",
    emoji: "🧼",
    description: "몸속의 노폐물을 오줌으로 만들어 몸 밖으로 내보내요.",
    parts: ["콩팥", "방광"],
  },
];
