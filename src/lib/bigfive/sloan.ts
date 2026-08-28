import type { Domain, DomainId } from "@/data/profile";
import type { Tx } from "@/lib/i18n";

export const SLOAN_TYPES: Record<
  string,
  { name: Tx; role: Tx; tagline: Tx }
> = {
  RCOAI: {
    name: { en: "The Calm Counselor", ko: "차분한 조언자" },
    role: { en: "Diplomat · Confident Independence", ko: "외교관 · 고요한 독립" },
    tagline: {
      en: "A quiet, open mind that keeps the peace and finishes the work.",
      ko: "평화를 지키고 일을 끝내는, 고요하고 열린 마음.",
    },
  },
  RCOAN: {
    name: { en: "The Steady Steward", ko: "든든한 관리인" },
    role: { en: "Sentinel · Constant Improvement", ko: "수호자 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Calm hands, a practical mind, and a duty list that actually gets done.",
      ko: "차분한 손, 실용적인 머리, 그리고 실제로 끝나는 의무 목록.",
    },
  },
  RCOEI: {
    name: { en: "The Quiet Analyst", ko: "조용한 분석가" },
    role: { en: "Analyst · Confident Independence", ko: "분석가 · 고요한 독립" },
    tagline: {
      en: "Reserved, exacting, and curious — without the social performance.",
      ko: "내향적이고 정확하며 好奇하다. 사교 공연은 없이.",
    },
  },
  RCOEN: {
    name: { en: "The Practical Sentinel", ko: "실용적인 파수꾼" },
    role: { en: "Sentinel · People Mastery", ko: "수호자 · 사람보다 일" },
    tagline: {
      en: "Grounded, organized, and unwilling to be rushed by other people's weather.",
      ko: "발 딛고, 정돈되어 있으며, 남의 날씨에 서둘리지 않는다.",
    },
  },
  RCUAI: {
    name: { en: "The Soft Dreamer", ko: "부드러운 몽상가" },
    role: { en: "Diplomat · Constant Improvement", ko: "외교관 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Gentle, imaginative, and allergic to rigid systems.",
      ko: "온화하고 상상력이 풍부하며, 경직된 시스템을 싫어한다.",
    },
  },
  RCUAN: {
    name: { en: "The Gentle Traditionalist", ko: "온화한 전통주의자" },
    role: { en: "Sentinel · People Mastery", ko: "수호자 · 사람 중심" },
    tagline: {
      en: "Kind, private, and happiest inside a known rhythm.",
      ko: "친절하고 사적이며, 아는 리듬 안에서 가장 편하다.",
    },
  },
  RCUEI: {
    name: { en: "The Lone Thinker", ko: "혼자인 사유가" },
    role: { en: "Analyst · Confident Independence", ko: "분석가 · 고요한 독립" },
    tagline: {
      en: "Ideas over people, freedom over checklists.",
      ko: "사람보다 생각, 체크리스트보다 자유.",
    },
  },
  RCUEN: {
    name: { en: "The Private Realist", ko: "사적인 현실주의자" },
    role: { en: "Explorer · People Mastery", ko: "탐험가 · 사람보다 일" },
    tagline: {
      en: "Unsentimental, unhurried, and hard to impress with theory.",
      ko: "감상적이지 않고, 서두르지 않으며, 이론에 잘 감탄하지 않는다.",
    },
  },
  RLOAI: {
    name: { en: "The Careful Idealist", ko: "신중한 이상주의자" },
    role: { en: "Diplomat · Constant Improvement", ko: "외교관 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Quiet joy, a high ethical bar, and a mind that rehearses every risk before it takes a step.",
      ko: "조용한 기쁨, 높은 원칙, 그리고 한 걸음 전에 위험을 세 번 점검하는 마음.",
    },
  },
  RLOAN: {
    name: { en: "The Anxious Guardian", ko: "불안한 수호자" },
    role: { en: "Sentinel · Constant Improvement", ko: "수호자 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Duty first, novelty later, and a nervous system that never clocks off.",
      ko: "의무가 먼저, 새로움은 나중, 꺼지지 않는 신경계.",
    },
  },
  RLOEI: {
    name: { en: "The Intense Scholar", ko: "강렬한 학자" },
    role: { en: "Analyst · Constant Improvement", ko: "분석가 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "A private intellect that feels everything and still wants the elegant answer.",
      ko: "모든 것을 느끼면서도 우아한 답을 원하는 사적인 지성.",
    },
  },
  RLOEN: {
    name: { en: "The Worried Realist", ko: "걱정하는 현실주의자" },
    role: { en: "Sentinel · Constant Improvement", ko: "수호자 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Practical, conscientious, and scanning the room for what could go wrong.",
      ko: "실용적이고 성실하며, 잘못될 수 있는 것을 방을 훑는다.",
    },
  },
  RLUAI: {
    name: { en: "The Sensitive Poet", ko: "민감한 시인" },
    role: { en: "Diplomat · Constant Improvement", ko: "외교관 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "A furnished inner life, thin skin, and little interest in the grind.",
      ko: "가구가 있는 내면, 얇은 피부, 그리고 고된 일에는 적은 관심.",
    },
  },
  RLUAN: {
    name: { en: "The Tender Traditionalist", ko: "여린 전통주의자" },
    role: { en: "Sentinel · Social Engagement", ko: "수호자 · 사회적 관여" },
    tagline: {
      en: "Loyal to the known world, easily bruised, slow to advertise it.",
      ko: "아는 세계에 충실하고, 쉽게 상처받으며, 그걸 잘 광고하지 않는다.",
    },
  },
  RLUEI: {
    name: { en: "The Restless Mind", ko: "쉬지 않는 마음" },
    role: { en: "Analyst · Constant Improvement", ko: "분석가 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Ideas arrive faster than systems. The body keeps the receipt.",
      ko: "생각은 시스템보다 빨리 도착한다. 몸이 영수증을 챙긴다.",
    },
  },
  RLUEN: {
    name: { en: "The Fragile Realist", ko: "연약한 현실주의자" },
    role: { en: "Explorer · Constant Improvement", ko: "탐험가 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Unimpressed by fantasy, easily overwhelmed, and honest about both.",
      ko: "환상에는 감탄하지 않고, 쉽게 버거워하며, 둘 다 솔직하다.",
    },
  },
  SCOAI: {
    name: { en: "The Warm Builder", ko: "따뜻한 건설자" },
    role: { en: "Diplomat · People Mastery", ko: "외교관 · 사람 숙련" },
    tagline: {
      en: "Outgoing, organized, and building rooms other people can live in.",
      ko: "외향적이고 정돈되어 있으며, 다른 사람이 살 수 있는 방을 짓는다.",
    },
  },
  SCOAN: {
    name: { en: "The Social Steward", ko: "사교적인 관리인" },
    role: { en: "Sentinel · People Mastery", ko: "수호자 · 사람 숙련" },
    tagline: {
      en: "Reliable in public. Practical in private. The checklist has a smile.",
      ko: "공적으로는 믿을 수 있고, 사적으로는 실용적이다. 체크리스트에 미소가 있다.",
    },
  },
  SCOEI: {
    name: { en: "The Bold Architect", ko: "대담한 건축가" },
    role: { en: "Analyst · People Mastery", ko: "분석가 · 사람 숙련" },
    tagline: {
      en: "Social voltage plus systems plus new ideas. A lot of engine.",
      ko: "사회적 전압에 시스템과 새 생각. 엔진이 많다.",
    },
  },
  SCOEN: {
    name: { en: "The Outgoing Operator", ko: "외향적인 운영자" },
    role: { en: "Sentinel · People Mastery", ko: "수호자 · 사람 숙련" },
    tagline: {
      en: "Gets people moving and keeps the machine on time.",
      ko: "사람을 움직이게 하고, 기계를 시간에 맞춘다.",
    },
  },
  SCUAI: {
    name: { en: "The Friendly Explorer", ko: "친근한 탐험가" },
    role: { en: "Diplomat · Social Engagement", ko: "외교관 · 사회적 관여" },
    tagline: {
      en: "Warm, curious, and allergic to being boxed in.",
      ko: "따뜻하고 好奇하며, 상자 안에 갇히는 것을 싫어한다.",
    },
  },
  SCUAN: {
    name: { en: "The Sociable Traditionalist", ko: "사교적인 전통주의자" },
    role: { en: "Explorer · Social Engagement", ko: "탐험가 · 사회적 관여" },
    tagline: {
      en: "Likes people, likes the known path, leaves the spreadsheet to someone else.",
      ko: "사람을 좋아하고, 아는 길을 좋아하며, 스프레드시트는 남에게 맡긴다.",
    },
  },
  SCUEI: {
    name: { en: "The Charismatic Maverick", ko: "카리스마 있는 이단아" },
    role: { en: "Explorer · People Mastery", ko: "탐험가 · 사람 숙련" },
    tagline: {
      en: "Big room energy, new ideas, and a loose relationship with plans.",
      ko: "큰 방의 에너지, 새 생각, 그리고 계획과는 느슨한 관계.",
    },
  },
  SCUEN: {
    name: { en: "The Blunt Extravert", ko: "직설적인 외향인" },
    role: { en: "Explorer · People Mastery", ko: "탐험가 · 사람 숙련" },
    tagline: {
      en: "Says it, does it, does not decorate it.",
      ko: "말하고, 하고, 장식하지 않는다.",
    },
  },
  SLOAI: {
    name: { en: "The Passionate Idealist", ko: "열정적인 이상주의자" },
    role: { en: "Diplomat · Constant Improvement", ko: "외교관 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Feels the room, imagines a better one, and cannot leave the feeling alone.",
      ko: "방을 느끼고, 더 나은 방을 상상하며, 그 느낌을 그냥 두지 못한다.",
    },
  },
  SLOAN: {
    name: { en: "The Anxious Host", ko: "불안한 주인" },
    role: { en: "Sentinel · Constant Improvement", ko: "수호자 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Keeps people together and pays for it in overnight rehearsal.",
      ko: "사람을 모아 두고, 그 값을 밤샘 리허설로 낸다.",
    },
  },
  SLOEI: {
    name: { en: "The Driven Visionary", ko: "추진력 있는 비전가" },
    role: { en: "Analyst · Constant Improvement", ko: "분석가 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Public intensity, private worry, and a hunger for the next idea.",
      ko: "공적인 강렬함, 사적인 걱정, 다음 생각에 대한 허기.",
    },
  },
  SLOEN: {
    name: { en: "The Stressed Achiever", ko: "긴장한 성취자" },
    role: { en: "Sentinel · Constant Improvement", ko: "수호자 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Visible drive. Invisible catastrophizing. The work still ships.",
      ko: "보이는 추진력. 보이지 않는 파국 상상. 일은 그래도 나간다.",
    },
  },
  SLUAI: {
    name: { en: "The Dramatic Artist", ko: "극적인 예술가" },
    role: { en: "Diplomat · Social Engagement", ko: "외교관 · 사회적 관여" },
    tagline: {
      en: "Color, feeling, people — and a calendar that cannot hold any of it.",
      ko: "색, 느낌, 사람. 그리고 그중 아무것도 담지 못하는 달력.",
    },
  },
  SLUAN: {
    name: { en: "The Emotional Host", ko: "감정적인 주인" },
    role: { en: "Explorer · Social Engagement", ko: "탐험가 · 사회적 관여" },
    tagline: {
      en: "Needs company, feels weather, prefers the familiar stage.",
      ko: "동료가 필요하고, 날씨를 느끼며, 익숙한 무대를 선호한다.",
    },
  },
  SLUEI: {
    name: { en: "The Volatile Creator", ko: "변덕스러운 창작자" },
    role: { en: "Explorer · Constant Improvement", ko: "탐험가 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "A spark looking for a form. The form keeps changing.",
      ko: "형태를 찾는 불꽃. 형태는 계속 바뀐다.",
    },
  },
  SLUEN: {
    name: { en: "The Restless Performer", ko: "쉬지 않는 연기자" },
    role: { en: "Explorer · Social Engagement", ko: "탐험가 · 사회적 관여" },
    tagline: {
      en: "Loud enough to be seen, raw enough to pay for it later.",
      ko: "보일 만큼 크고, 나중에 값을 치를 만큼 날것이다.",
    },
  },
};

export function sloanFromDomains(domains: Domain[]) {
  const byId = Object.fromEntries(domains.map((d) => [d.id, d])) as Record<DomainId, Domain>;
  const letters = {
    extraversion: byId.extraversion.level === "high" ? "S" : "R",
    neuroticism: byId.neuroticism.level === "high" ? "L" : "C",
    conscientiousness: byId.conscientiousness.level === "high" ? "O" : "U",
    agreeableness: byId.agreeableness.level === "high" ? "A" : "E",
    openness: byId.openness.level === "high" ? "I" : "N",
  };
  const code = `${letters.extraversion}${letters.neuroticism}${letters.conscientiousness}${letters.agreeableness}${letters.openness}`;
  return {
    code,
    letters: [
      {
        letter: letters.extraversion,
        name:
          letters.extraversion === "R"
            ? { en: "Reserved", ko: "내향" }
            : { en: "Social", ko: "사교" },
        meaning:
          letters.extraversion === "R"
            ? { en: "Energy comes from solitude, not the room.", ko: "에너지는 방이 아니라 고독에서 옵니다." }
            : { en: "The room charges you.", ko: "방이 당신을 충전합니다." },
      },
      {
        letter: letters.neuroticism,
        name:
          letters.neuroticism === "L"
            ? { en: "Limbic", ko: "민감" }
            : { en: "Calm", ko: "차분" },
        meaning:
          letters.neuroticism === "L"
            ? { en: "Feelings arrive early and stay loud.", ko: "감정은 빨리 도착하고 오래 남습니다." }
            : { en: "Stress does not own the day.", ko: "스트레스가 하루를 소유하지 않습니다." },
      },
      {
        letter: letters.conscientiousness,
        name:
          letters.conscientiousness === "O"
            ? { en: "Organized", ko: "정돈" }
            : { en: "Unstructured", ko: "비정형" },
        meaning:
          letters.conscientiousness === "O"
            ? { en: "Duty and plans outrun drift.", ko: "의무와 계획이 표류보다 앞섭니다." }
            : { en: "The day improvises you back.", ko: "하루가 당신을 즉흥으로 되돌려 줍니다." },
      },
      {
        letter: letters.agreeableness,
        name:
          letters.agreeableness === "A"
            ? { en: "Accommodating", ko: "배려" }
            : { en: "Egocentric", ko: "자기 중심" },
        meaning:
          letters.agreeableness === "A"
            ? { en: "Harmony matters.", ko: "조화가 중요합니다." }
            : { en: "Your claim arrives first.", ko: "당신의 주장이 먼저 도착합니다." },
      },
      {
        letter: letters.openness,
        name:
          letters.openness === "I"
            ? { en: "Inquisitive", ko: "탐구" }
            : { en: "Non-curious", ko: "현실" },
        meaning:
          letters.openness === "I"
            ? { en: "Novelty and inner life come first.", ko: "새로움과 내면의 삶이 먼저입니다." }
            : { en: "The concrete world is enough.", ko: "구체적인 세계로 충분합니다." },
      },
    ],
    type: SLOAN_TYPES[code] ?? SLOAN_TYPES.RLOAI,
  };
}
