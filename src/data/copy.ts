import type { DomainId } from "./profile";
import type { Tx } from "@/lib/i18n";

export const ui = {
  brand: { en: "Inner Atlas", ko: "이너 아틀라스" },
  reportOf: { en: "Personality report", ko: "성격 리포트" },
  basedOn: { en: "Based on IPIP-NEO scores from", ko: "원본 점수 출처" },
  language: { en: "Language", ko: "언어" },
  you: { en: "You", ko: "나" },
  typical: { en: "Typical", ko: "평균" },
  high: { en: "High", ko: "높음" },
  neutral: { en: "Typical", ko: "보통" },
  low: { en: "Low", ko: "낮음" },
  ofScale: { en: "of the scale", ko: "척도 대비" },
  rawScore: { en: "Raw score", ko: "원점수" },
  facets: { en: "Facets", ko: "하위 특성" },
  readMore: { en: "How this shows up", ko: "이렇게 나타납니다" },
  nav: {
    portrait: { en: "Portrait", ko: "초상" },
    traits: { en: "Traits", ko: "특성" },
    facets: { en: "Facets", ko: "세부" },
    tensions: { en: "Signature", ko: "서명" },
    strengths: { en: "Strengths", ko: "강점" },
    life: { en: "Life", ko: "삶" },
    community: { en: "Voices", ko: "해석" },
  },
};

export const hero = {
  kicker: { en: "Your personality type", ko: "당신의 성격 유형" },
  name: { en: "The Careful Idealist", ko: "신중한 이상주의자" },
  code: "RLOAI",
  role: { en: "Diplomat · Constant Improvement", ko: "외교관 · 끊임없이 다듬는 사람" },
  tagline: {
    en: "Quiet joy, a high ethical bar, and a mind that rehearses every risk before it takes a step.",
    ko: "조용한 기쁨, 높은 원칙, 그리고 한 걸음 전에 위험을 세 번 점검하는 마음.",
  },
  rarity: {
    en: "About 2–3% of people share this SLOAN pattern.",
    ko: "이 SLOAN 패턴을 가진 사람은 대략 2–3%입니다.",
  },
  nearby: {
    en: "Closest popular maps: INFJ · Enneagram 6w5",
    ko: "가까운 유형 지도: INFJ · 에니어그램 6w5",
  },
  letters: [
    {
      letter: "R",
      name: { en: "Reserved", ko: "내향" },
      meaning: { en: "Energy comes from solitude, not the room.", ko: "에너지는 사람이 많은 방이 아니라 혼자 있는 시간에서 옵니다." },
    },
    {
      letter: "L",
      name: { en: "Limbic", ko: "민감" },
      meaning: { en: "Feelings arrive early and stay loud.", ko: "감정은 빨리 도착하고, 오래 남습니다." },
    },
    {
      letter: "O",
      name: { en: "Organized", ko: "정돈" },
      meaning: { en: "Duty and caution outrun mess and delay.", ko: "의무와 신중함이 어수선함과 미루기보다 앞에 있습니다." },
    },
    {
      letter: "A",
      name: { en: "Accommodating", ko: "배려" },
      meaning: { en: "Harmony matters — without naive trust.", ko: "조화를 중시하되, 순진하게 믿지는 않습니다." },
    },
    {
      letter: "I",
      name: { en: "Inquisitive", ko: "탐구" },
      meaning: { en: "Novelty, image, and inner life come first.", ko: "새로움, 상상, 그리고 내면의 삶이 먼저입니다." },
    },
  ] as const,
};

export const portrait = {
  title: { en: "The portrait", ko: "초상" },
  lead: {
    en: "You are not a gloomy introvert. You are a privately sunny person who feels the weather inside the body, holds a strict honesty code, and would rather think three moves ahead than look impulsive for even a second.",
    ko: "당신은 우울한 내향인이 아닙니다. 혼자 있을 때 밝고, 몸 안의 날씨를 잘 느끼며, 정직함에 엄격하고, 충동적으로 보이느니 수를 세 번 더 두는 사람입니다.",
  },
  paragraphs: [
    {
      en: "Big Five scores are not a costume. They are five independent sliders. Yours stack into a rare shape: high sensitivity, low social voltage, high imagination, high cooperativeness, and high duty — with several facets that refuse the stereotype.",
      ko: "빅파이브 점수는 분장이 아닙니다. 서로 독립된 다섯 개의 슬라이더입니다. 당신의 조합은 드뭅니다. 높은 민감성, 낮은 사회적 전압, 풍부한 상상, 높은 협력, 높은 의무감. 그리고 고정관념을 깨는 하위 점수들이 있습니다.",
    },
    {
      en: "Five of six extraversion facets sit low. You do not reach out first, do not enjoy crowds, do not seize the room, and do not chase noise. Then Cheerfulness scores high. Research usually ties cheerfulness to extraversion and emotional stability. You break that pattern: the warmth is real, it just lives indoors.",
      ko: "외향성 여섯 조각 중 다섯이 낮습니다. 먼저 다가가지 않고, 군중을 즐기지 않으며, 자리를 장악하지 않고, 소음을 쫓지 않습니다. 그런데 쾌활함만 높습니다. 연구에서는 쾌활함이 보통 외향성과 정서 안정과 함께 갑니다. 당신은 그 공식을 깹니다. 따뜻함은 진짜이되, 집 안에 있습니다.",
    },
    {
      en: "Neuroticism is high, but not as appetite. Anxiety, self-consciousness, low mood, and stress-fragility are elevated. Immoderation is low. You do not get hijacked by cravings. The nervous system is an early-warning radio, not a binge switch.",
      ko: "신경증은 높지만, 탐닉의 형태는 아닙니다. 불안, 자의식, 가라앉는 기분, 스트레스에 대한 취약성은 높습니다. 절제력 부족은 낮습니다. 갈망에 쉽게 끌려가지 않습니다. 신경계는 폭식 스위치가 아니라 조기 경보 라디오입니다.",
    },
    {
      en: "Agreeableness is high in the ways that cost you something: candor, helpfulness, conflict-avoidance. It is low in the ways that would make you easy to fool or flood. Trust is low. Sympathy is low. You help because it is right, not because you melt. You keep the door on the chain.",
      ko: "우호성은 ‘당신에게 비용이 되는’ 면에서 높습니다. 솔직함, 도움, 갈등 회피. 반대로 속거나 감정에 잠기기 쉬운 면은 낮습니다. 신뢰와 동정심이 낮습니다. 마음이 녹아서가 아니라, 그게 옳아서 돕습니다. 문은 체인을 걸어 둡니다.",
    },
    {
      en: "Conscientiousness is the same kind of split. You believe you can do the work. You feel obligated. You aim high. Cautiousness is the single highest facet in the whole report — 19 out of 20. And yet orderliness and self-discipline are low. You are the person who writes the perfect plan, then stares at the first step.",
      ko: "성실성도 같은 종류의 분열입니다. 해낼 수 있다고 믿고, 의무를 느끼며, 목표를 높게 잡습니다. 신중함은 리포트 전체에서 가장 높은 조각입니다 — 20점 만점에 19. 그런데 질서감과 자기 훈련은 낮습니다. 완벽한 계획을 써 놓고, 첫 단계를 바라보는 사람입니다.",
    },
  ] as Tx[],
  rememberTitle: { en: "If you remember three things", ko: "이것만 기억한다면" },
  remember: [
    {
      en: "Your introversion is social, not emotional. You can be happy without being outgoing.",
      ko: "당신의 내향성은 사회적인 것이지, 감정적인 침울함이 아닙니다. 사교적이지 않아도 기쁠 수 있습니다.",
    },
    {
      en: "Your ethics are stronger than your trust. People will feel your sincerity before they feel your warmth.",
      ko: "당신의 원칙은 신뢰보다 강합니다. 사람들은 당신의 온기보다 진솔함을 먼저 느낍니다.",
    },
    {
      en: "Caution is a gift that turns into a trap when it replaces starting. The work is not more planning.",
      ko: "신중함은 선물이지만, 시작을 대신하는 순간 덫이 됩니다. 필요한 일은 더 많은 계획이 아닙니다.",
    },
  ] as Tx[],
};

export const domainCopy: Record<
  DomainId,
  {
    name: Tx;
    alias: Tx;
    blurb: Tx;
    site: Tx;
    fit: Tx;
    highLooks: string[];
    yourRead: Tx;
  }
> = {
  neuroticism: {
    name: { en: "Neuroticism", ko: "신경증" },
    alias: { en: "Sensitivity", ko: "정서 민감성" },
    blurb: {
      en: "How quickly negative feeling arrives, and how long it stays.",
      ko: "부정적인 느낌이 얼마나 빨리 오고, 얼마나 오래 남는지.",
    },
    site: {
      en: "The original report calls this high: you are easily upset by ordinary demands, and people read you as sensitive and emotional.",
      ko: "원본 리포트는 이 점수를 높음으로 봅니다. 평범한 요구에도 쉽게 흔들리고, 사람들은 당신을 민감하고 감정적인 사람으로 봅니다.",
    },
    fit: {
      en: "Truity treats neuroticism as the counterpart of extraversion: extraversion is how often positive emotion fires, neuroticism is how often negative emotion fires. JobCannon reframes the high end as risk intelligence — an early-warning system that is costly when it never clocks off. Your profile matches that: anxiety and vulnerability are high, but you are not impulse-led.",
      ko: "Truity는 신경증을 외향성의 짝으로 봅니다. 외향성은 긍정 감정이 얼마나 자주 켜지는지, 신경증은 부정 감정이 얼마나 자주 켜지는지. JobCannon은 높은 쪽을 ‘위험 지능’으로 다시 읽습니다. 꺼지지 않을 때 비싼, 조기 경보 시스템. 당신의 프로파일은 그와 맞습니다. 불안과 취약성은 높지만, 충동에 끌려가지는 않습니다.",
    },
    highLooks: ["Anxious", "Self-conscious", "Stress-fragile", "Emotionally vivid"],
    yourRead: {
      en: "You scan for danger, feel watched, and can fold under pressure. You do not, however, live for short-term indulgence. The heat is vigilance, not chaos.",
      ko: "위험을 훑고, 시선을 의식하며, 압박에 무너질 수 있습니다. 다만 단기 쾌락을 위해 살지는 않습니다. 이 열기는 혼돈이 아니라 경계입니다.",
    },
  },
  extraversion: {
    name: { en: "Extraversion", ko: "외향성" },
    alias: { en: "Social voltage", ko: "사회적 전압" },
    blurb: {
      en: "How much the outer world — people, pace, noise — charges you.",
      ko: "바깥세상, 사람, 속도, 소음이 당신을 얼마나 충전하는지.",
    },
    site: {
      en: "The original report calls this low: introverted, reserved, quiet, with a social life built around a few close people.",
      ko: "원본 리포트는 이 점수를 낮음으로 봅니다. 내향적이고 말수가 적으며, 사교는 가까운 몇 사람에게 한정됩니다.",
    },
    fit: {
      en: "Raw extraversion is 61/120 — mid on the ruler, low against how most adults score. Truity notes that introversion is not shyness; shyness lives in neuroticism. You have both: low social appetite and high self-consciousness. The twist is Cheerfulness at 15. You are not a flat affect introvert. You are a bright inner climate with a locked front door.",
      ko: "원점수 외향성은 61/120입니다. 자 위에서는 중간, 성인 평균에 비하면 낮습니다. Truity는 내향성이 수줍음이 아니라고 합니다. 수줍음은 신경증 쪽에 있습니다. 당신은 둘 다 있습니다. 낮은 사교 욕구와 높은 자의식. 반전은 쾌활함 15점입니다. 감정이 납작한 내향인이 아닙니다. 현관은 잠겨 있고, 집 안 기후는 밝은 사람입니다.",
    },
    highLooks: ["Reserved", "Crowd-averse", "Unassertive", "Inwardly cheerful"],
    yourRead: {
      en: "Solitude restores you. Groups drain you. You rarely take the lead. And you still have access to optimism and delight — just not as a public performance.",
      ko: "혼자 있는 시간이 회복입니다. 그룹은 소모입니다. 앞에 잘 서지 않습니다. 그래도 낙관과 기쁨은 있습니다. 다만 대중 공연은 아닙니다.",
    },
  },
  openness: {
    name: { en: "Openness", ko: "경험에 대한 개방성" },
    alias: { en: "Inner landscape", ko: "내면의 풍경" },
    blurb: {
      en: "Imagination, aesthetic hunger, and appetite for the unfamiliar.",
      ko: "상상, 미적 허기, 익숙하지 않은 것에 대한 식욕.",
    },
    site: {
      en: "The original report calls this high: you enjoy novelty, variety, and change. Curious, imaginative, creative.",
      ko: "원본 리포트는 이 점수를 높음으로 봅니다. 새로움과 다양성, 변화를 즐깁니다. 호기심 많고 상상력이 풍부하며 창의적입니다.",
    },
    fit: {
      en: "This is your highest domain. Imagination and emotionality lead; intellect is only typical. You are less a debate-club open person and more a novelist-of-the-self. Adventurousness is high while excitement-seeking is low: you want a new country, not a louder Friday.",
      ko: "다섯 영역 중 가장 높습니다. 상상과 감정성이 앞서고, 지성은 보통입니다. 토론 동아리형 개방이라기보다, 자기 안의 소설가형 개방입니다. 모험심은 높은데 흥분 추구는 낮습니다. 원하는 것은 더 시끄러운 금요일이 아니라, 새로운 나라입니다.",
    },
    highLooks: ["Imaginative", "Aesthetically alive", "Emotionally literate", "Convention-skeptical"],
    yourRead: {
      en: "The real world is often too plain, so you furnish it. You notice beauty. You know what you feel. You will take the unfamiliar path if it is meaningful, not if it is merely stimulating.",
      ko: "현실 세계는 종종 너무 밋밋해서, 당신이 가구를 들입니다. 아름다움을 알아챕니다. 자기 감정을 압니다. 의미 있으면 낯선 길을 갑니다. 자극뿐이면 가지 않습니다.",
    },
  },
  agreeableness: {
    name: { en: "Agreeableness", ko: "우호성" },
    alias: { en: "Moral cooperation", ko: "원칙 있는 협력" },
    blurb: {
      en: "How much other people’s needs steer your choices.",
      ko: "다른 사람의 필요가 당신의 선택을 얼마나 이끄는지.",
    },
    site: {
      en: "The original report calls this high: strong interest in others’ needs, pleasant, sympathetic, cooperative.",
      ko: "원본 리포트는 이 점수를 높음으로 봅니다. 타인의 필요에 관심이 많고, 상냥하며 협조적입니다.",
    },
    fit: {
      en: "The headline is true and incomplete. Morality (18) and Cooperation (17) are elite. Trust (9) and Sympathy (10) are not. You are the honest, helpful, confrontation-avoiding person who still assumes people can be selfish, and who would rather be fair than flooded by pity. That is a principled skeptic, not a soft touch.",
      ko: "헤드라인은 맞지만 불완전합니다. 도덕성(18)과 협력(17)은 최상위입니다. 신뢰(9)와 동정(10)은 아닙니다. 솔직하고 도우며 대립을 피하지만, 사람은 이기적일 수 있다고 보고, 연민에 잠기기보다 공정하려고 합니다. 부드러운 사람이 아니라, 원칙 있는 회의주의자입니다.",
    },
    highLooks: ["Candid", "Helpful", "Conflict-averse", "Wary"],
    yourRead: {
      en: "You will compromise to keep the peace and tell the truth while you do it. You will not automatically believe the story you are told, and you will not make policy out of tears.",
      ko: "평화를 위해 타협하고, 그 와중에도 진실을 말합니다. 들려오는 이야기를 자동으로 믿지는 않고, 눈물로 방침을 정하지도 않습니다.",
    },
  },
  conscientiousness: {
    name: { en: "Conscientiousness", ko: "성실성" },
    alias: { en: "Directed will", ko: "방향 있는 의지" },
    blurb: {
      en: "How you aim impulses — toward goals, duty, or later.",
      ko: "충동을 목표와 의무 쪽으로, 혹은 나중으로 어떻게 돌리는지.",
    },
    site: {
      en: "The original report calls this high: clear goals, determined pursuit, seen as reliable and hard-working.",
      ko: "원본 리포트는 이 점수를 높음으로 봅니다. 목표가 분명하고 추진력이 있으며, 신뢰할 수 있고 성실해 보입니다.",
    },
    fit: {
      en: "Healthy-neuroticism research asks whether high neuroticism plus high conscientiousness becomes useful worry — the kind that plans, checks, and prevents. Evidence on health is mixed; the folk pattern is familiar on typology forums: anxious, dutiful people who over-prepare. Your facet split is the more precise story. Cautiousness 19, Dutifulness 15, Self-efficacy 14. Orderliness 8, Self-discipline 7. You have the conscience of a strategist and the desk of a novelist.",
      ko: "건강한 신경증 연구는, 높은 신경증과 높은 성실성이 합쳐지면 ‘쓸모 있는 걱정’이 되는지 묻습니다. 계획하고 점검하고 막는 걱정. 건강 증거는 갈리고, 유형 포럼에서는 익숙한 이야기입니다. 불안하면서도 의무적인, 과잉 준비하는 사람. 더 정확한 이야기는 하위 점수의 분열입니다. 신중함 19, 책임감 15, 자기 효능 14. 질서감 8, 자기 훈련 7. 전략가의 양심과 소설가의 책상입니다.",
    },
    highLooks: ["Dutiful", "Ambitious", "Extremely cautious", "Inconsistent follow-through"],
    yourRead: {
      en: "You take obligations seriously and hate reckless moves. Starting, tidying, and staying on a boring stretch are the leaks in the hull.",
      ko: "의무를 진지하게 여기고, 무모한 수를 싫어합니다. 시작하기, 정리하기, 지루한 구간을 버티기가 선체의 구멍입니다.",
    },
  },
};

export const facetCopy: Record<
  string,
  { name: Tx; meaning: Tx; you: Tx }
> = {
  anxiety: {
    name: { en: "Anxiety", ko: "불안" },
    meaning: {
      en: "How easily the fight-or-flight system switches on.",
      ko: "싸움-도피 시스템이 얼마나 쉽게 켜지는지.",
    },
    you: {
      en: "You often feel as if something risky is about to happen. Tension is a default weather, not a special event.",
      ko: "위험한 일이 곧 닥칠 것 같은 느낌을 자주 받습니다. 긴장은 특별한 사건이 아니라 기본 날씨입니다.",
    },
  },
  anger: {
    name: { en: "Anger", ko: "분노" },
    meaning: {
      en: "How quickly unfairness or blocked goals turn into heat.",
      ko: "불공정이나 막힌 목표가 얼마나 빨리 열기로 바뀌는지.",
    },
    you: {
      en: "You are not a hair-trigger. Irritation exists, but it is not the main instrument in the case.",
      ko: "쉽게 폭발하는 편은 아닙니다. 짜증은 있지만, 케이스 안의 주악기는 아닙니다.",
    },
  },
  depression: {
    name: { en: "Depression", ko: "우울" },
    meaning: {
      en: "Tendency toward sadness, low energy, and stalled starts.",
      ko: "슬픔, 낮은 에너지, 시작이 미끄러지는 경향.",
    },
    you: {
      en: "Energy dips and initiation gets heavy. This pairs with low self-discipline: the engine is there, the ignition sticks.",
      ko: "에너지가 가라앉고 시작이 무거워집니다. 낮은 자기 훈련과 만납니다. 엔진은 있는데 시동이 뻑뻑합니다.",
    },
  },
  selfConsciousness: {
    name: { en: "Self-consciousness", ko: "자의식" },
    meaning: {
      en: "How much other people’s imagined gaze shapes your body.",
      ko: "다른 사람의 상상된 시선이 몸을 얼마나 만드는지.",
    },
    you: {
      en: "Rejection and ridicule feel close. Shyness here is neuroticism, not a lack of interest in people.",
      ko: "거절과 조롱이 가깝게 느껴집니다. 이곳의 수줍음은 사람에 대한 무관심가 아니라 신경증입니다.",
    },
  },
  immoderation: {
    name: { en: "Immoderation", ko: "절제력 부족" },
    meaning: {
      en: "Strength of cravings versus the ability to refuse them.",
      ko: "갈망의 힘 대 그것을 거절하는 힘.",
    },
    you: {
      en: "A quiet strength. You are not run by urges. Combined with extreme cautiousness, this is self-command — in appetite, not in starting the hard thing.",
      ko: "조용한 강점입니다. 욕망에 끌려가지 않습니다. 극단적인 신중함과 합쳐지면, 식욕에서는 자제이고, 어려운 일의 시작에서는 아닙니다.",
    },
  },
  vulnerability: {
    name: { en: "Vulnerability", ko: "취약성" },
    meaning: {
      en: "What stress does to clarity — poise versus panic.",
      ko: "스트레스가 명료함에 하는 일. 침착 대 공황.",
    },
    you: {
      en: "Pressure can scramble the map. You need recovery room after emotionally loud days, not another analysis pass.",
      ko: "압박은 지도를 뒤섞을 수 있습니다. 감정적으로 시끄러운 날 다음에는, 분석이 아니라 회복 공간이 필요합니다.",
    },
  },
  friendliness: {
    name: { en: "Friendliness", ko: "친근함" },
    meaning: {
      en: "How openly liking other people shows on the surface.",
      ko: "다른 사람을 좋아하는 마음이 표면에 얼마나 드러나는지.",
    },
    you: {
      en: "You do not broadcast warmth. Distance can be misread as coldness; it is usually conservation.",
      ko: "온기를 방송하지 않습니다. 거리가 차가움으로 오해받기도 합니다. 대개는 에너지 절약입니다.",
    },
  },
  gregariousness: {
    name: { en: "Gregariousness", ko: "사교성" },
    meaning: {
      en: "Whether a crowd feels like food or weather you hide from.",
      ko: "군중이 음식처럼 느껴지는지, 숨고 싶은 날씨인지.",
    },
    you: {
      en: "Large rooms cost more than they pay. A few known people is the actual social diet.",
      ko: "큰 방은 주는 것보다 받는 비용이 큽니다. 실제 식단은 아는 몇 사람입니다.",
    },
  },
  assertiveness: {
    name: { en: "Assertiveness", ko: "자기주장" },
    meaning: {
      en: "Appetite for taking the wheel in a group.",
      ko: "그룹에서 핸들을 잡고 싶은 정도.",
    },
    you: {
      en: "You let others steer. With high cooperation, this can become a disappearing act — useful until your needs are the ones erased.",
      ko: "다른 사람이 Steer하게 둡니다. 높은 협력과 만나면 사라지는 기술이 됩니다. 당신의 필요가 지워지기 전까지는 유용합니다.",
    },
  },
  activityLevel: {
    name: { en: "Activity level", ko: "활동 수준" },
    meaning: {
      en: "Pace of the day — sprint versus stroll.",
      ko: "하루의 속도. 질주 대 산책.",
    },
    you: {
      en: "You prefer a human tempo. Busyness is not a personality for you; it is a tax.",
      ko: "사람의 템포를 선호합니다. 바쁨은 성격이 아니라 세금입니다.",
    },
  },
  excitementSeeking: {
    name: { en: "Excitement-seeking", ko: "흥분 추구" },
    meaning: {
      en: "Hunger for thrill, noise, and risk-as-fun.",
      ko: "스릴, 소음, 재미로서의 위험에 대한 허기.",
    },
    you: {
      en: "Hustle and glare overwhelm you. Adventure, for you, is not adrenaline. It is a new idea or a new place with a quiet pulse.",
      ko: "부산함과 눈부심은 버겁습니다. 당신에게 모험은 아드레날린이 아닙니다. 맥박이 조용한 새로운 생각, 새로운 장소입니다.",
    },
  },
  cheerfulness: {
    name: { en: "Cheerfulness", ko: "쾌활함" },
    meaning: {
      en: "Access to joy, enthusiasm, optimism — separate from sadness.",
      ko: "기쁨, 열의, 낙관에 닿는 정도. 슬픔과는 별개.",
    },
    you: {
      en: "The hidden extraversion. You can light up from the inside. People who only meet you in groups will under-guess this.",
      ko: "숨은 외향성입니다. 안에서 밝아질 수 있습니다. 그룹에서만 만난 사람은 이 점을 낮게 짐작합니다.",
    },
  },
  imagination: {
    name: { en: "Imagination", ko: "상상력" },
    meaning: {
      en: "Using fantasy to thicken a thin reality.",
      ko: "얇은 현실을 두껍게 하기 위해 공상을 쓰는 정도.",
    },
    you: {
      en: "One of your strongest instruments. You build rooms in the mind because the given rooms are not enough.",
      ko: "가장 강한 악기 중 하나입니다. 주어진 방이 모자라서, 마음속에 방을 짓습니다.",
    },
  },
  artisticInterests: {
    name: { en: "Artistic interests", ko: "예술적 관심" },
    meaning: {
      en: "Absorption in beauty — art, nature, made things.",
      ko: "아름다움에 흡수되는 정도. 예술, 자연, 만들어진 것.",
    },
    you: {
      en: "Beauty is not optional decoration. It is a way the nervous system settles and a way meaning arrives.",
      ko: "아름다움은 선택 장식이 아닙니다. 신경계가 가라앉는 방법이자, 의미가 도착하는 방법입니다.",
    },
  },
  emotionality: {
    name: { en: "Emotionality", ko: "감정성" },
    meaning: {
      en: "How clearly you can see and name your own feeling.",
      ko: "자기 감정을 얼마나 선명하게 보고 이름 붙이는지.",
    },
    you: {
      en: "You have language for inner weather. Combined with high neuroticism, this is both a gift and a floodlamp.",
      ko: "내면의 날씨에 대한 언어가 있습니다. 높은 신경증과 만나면 선물이자 탐조등입니다.",
    },
  },
  adventurousness: {
    name: { en: "Adventurousness", ko: "모험심" },
    meaning: {
      en: "Appetite for new activities, places, and routes.",
      ko: "새로운 활동, 장소, 길에 대한 식욕.",
    },
    you: {
      en: "You want difference. Routine bores you. The difference you want is textured, not chaotic.",
      ko: "다름을 원합니다. 반복은 지루합니다. 원하는 다름은 혼돈이 아니라, 결이 있는 다름입니다.",
    },
  },
  intellect: {
    name: { en: "Intellect", ko: "지성" },
    meaning: {
      en: "Play with ideas — not IQ, a style of attention.",
      ko: "아이디어를 가지고 노는 것. IQ가 아니라 주의의 스타일.",
    },
    you: {
      en: "Typical, not defining. You think, but you are more image-and-feeling than puzzle-for-its-own-sake.",
      ko: "보통이며, 성격을 정의하지는 않습니다. 생각은 하되, 퍼즐 자체보다 이미지와 느낌 쪽입니다.",
    },
  },
  liberalism: {
    name: { en: "Liberalism", ko: "자유주의" },
    meaning: {
      en: "Readiness to question authority, custom, and inherited rules.",
      ko: "권위, 관습, 물려받은 규칙을 질문할 준비.",
    },
    you: {
      en: "Tradition is not automatically sacred. This is a psychological stance, not a party membership.",
      ko: "전통이 자동으로 성스럽지는 않습니다. 정당이 아니라 심리적인 태도입니다.",
    },
  },
  trust: {
    name: { en: "Trust", ko: "신뢰" },
    meaning: {
      en: "Default assumption that people are fair and well-intended.",
      ko: "사람들이 공정하고 선의라는 기본 가정.",
    },
    you: {
      en: "You do not start from innocence. Combined with high morality, this is ‘I will be straight with you, and I will watch’.",
      ko: "순수함에서 시작하지 않습니다. 높은 도덕성과 만나면, ‘나는 솔직할 것이고, 지켜볼 것이다’가 됩니다.",
    },
  },
  morality: {
    name: { en: "Morality", ko: "도덕성" },
    meaning: {
      en: "Candor versus social maneuvering. Straightforwardness.",
      ko: "솔직함 대 사회적 조작. 직진성.",
    },
    you: {
      en: "Your second-highest facet. Pretense feels dirty. People can attach to this quickly — and may not notice the private guardedness underneath.",
      ko: "두 번째로 높은 조각입니다. 가식은 더럽게 느껴집니다. 사람들은 여기에 빨리 붙습니다. 그 아래의 사적인 경계는 못 볼 수도 있습니다.",
    },
  },
  altruism: {
    name: { en: "Altruism", ko: "이타주의" },
    meaning: {
      en: "Whether helping feels like fulfillment or a bill.",
      ko: "돕는 일이 성취처럼 느껴지는지, 청구서처럼 느껴지는지.",
    },
    you: {
      en: "Helping is meaningful. You are not collecting gold stars. You are keeping a private standard.",
      ko: "돕는 일에는 의미가 있습니다. 별점을 모으는 것이 아닙니다. 사적인 기준을 지키는 것입니다.",
    },
  },
  cooperation: {
    name: { en: "Cooperation", ko: "협력" },
    meaning: {
      en: "Willingness to yield rather than escalate a fight.",
      ko: "싸움을 키우기보다 양보하려는 의지.",
    },
    you: {
      en: "You will drop your claim to keep the air breathable. Necessary — until it teaches people that your claim never arrives.",
      ko: "공기가 숨 쉴 만하게 남도록 자기 주장을 내려놓습니다. 필요하지만, 당신의 주장은 도착하지 않는다고 가르치기 시작하면 문제입니다.",
    },
  },
  modesty: {
    name: { en: "Modesty", ko: "겸손" },
    meaning: {
      en: "Comfort claiming you are better than other people.",
      ko: "남보다 낫다고 말하는 일에 대한 편안함.",
    },
    you: {
      en: "Neither self-erasing nor self-advertising. You do not need a pedestal. You also do not need to disappear.",
      ko: "스스로를 지우지도, 광고하지도 않습니다. 받침대는 필요 없습니다. 사라질 필요도 없습니다.",
    },
  },
  sympathy: {
    name: { en: "Sympathy", ko: "동정심" },
    meaning: {
      en: "How much others’ pain becomes your body.",
      ko: "다른 사람의 고통이 얼마나 당신의 몸이 되는지.",
    },
    you: {
      en: "You care without drowning. Justice and accuracy outrank pity. This surprises people who expect high-agreeableness to mean soft-heartedness.",
      ko: "익사하지 않으면서  squ습니다. 연민보다 정의와 정확성이 앞섭니다. 우호성이 높으면 마음이 여릴 거라 기대하는 사람을 놀라게 합니다.",
    },
  },
  selfEfficacy: {
    name: { en: "Self-efficacy", ko: "자기 효능감" },
    meaning: {
      en: "Belief that you can actually get the thing done.",
      ko: "그 일을 실제로 해낼 수 있다는 믿음.",
    },
    you: {
      en: "You believe you have the mind and the drive. The gap is not identity. The gap is ignition and systems.",
      ko: "머리와 추진력이 있다고 믿습니다. 빈틈은 정체성이 아닙니다. 빈틈은 시동과 시스템입니다.",
    },
  },
  orderliness: {
    name: { en: "Orderliness", ko: "질서감" },
    meaning: {
      en: "Lists, routines, and a place for every object.",
      ko: "목록, 루틴, 모든 물건의 자리.",
    },
    you: {
      en: "The environment does not stay sorted. You can live in a pile while holding a precise moral and strategic map.",
      ko: "환경은 정돈된 채로 남지 않습니다. 정밀한 도덕·전략 지도를 들고도, 더미 속에서 살 수 있습니다.",
    },
  },
  dutifulness: {
    name: { en: "Dutifulness", ko: "책임감" },
    meaning: {
      en: "Weight of promises, rules, and oughts.",
      ko: "약속, 규칙, 마땅함의 무게.",
    },
    you: {
      en: "Obligation lands. You do not treat agreements as optional texture. This is why people experience you as reliable even when your desk is not.",
      ko: "의무가 落地합니다. 약속을 선택적 질감으로 보지 않습니다. 책상이 그렇지 않아도, 사람들이 당신을 믿을 수 있다고 느끼는 이유입니다.",
    },
  },
  achievementStriving: {
    name: { en: "Achievement-striving", ko: "성취 노력" },
    meaning: {
      en: "Hunger to be excellent, recognized, aimed.",
      ko: "탁월하고 인정받고 방향 있고 싶은 허기.",
    },
    you: {
      en: "You want a life that goes somewhere. The risk is a beautiful standard with no daily machinery underneath it.",
      ko: "어디론가 가는 삶을 원합니다. 위험은, 매일의 기계 없이 아름다운 기준만 남는 것입니다.",
    },
  },
  selfDiscipline: {
    name: { en: "Self-discipline", ko: "자기 훈련" },
    meaning: {
      en: "Staying with the dull or difficult until it is finished.",
      ko: "지루하거나 어려운 일을 끝날 때까지 붙드는 힘.",
    },
    you: {
      en: "The leak. You postpone, even on work you care about. Pair this with 19 cautiousness and you get elegant delay: one more check, one more angle, then the day is gone.",
      ko: "새는 곳입니다. 아끼는 일에서도 미룹니다. 신중함 19과 만나면 우아한 지연이 됩니다. 점검 한 번 더, 각도 하나 더, 그리고 하루가 사라집니다.",
    },
  },
  cautiousness: {
    name: { en: "Cautiousness", ko: "신중함" },
    meaning: {
      en: "Thinking through consequences before a move.",
      ko: "움직이기 전에 결과를 끝까지 생각해 보는 성향.",
    },
    you: {
      en: "The peak of the whole inventory. You almost never leap. This keeps you out of stupid fires. It also keeps you in the hallway.",
      ko: "전체 목록의 정점입니다. 거의 뛰어내리지 않습니다. 어리석은 불에서는 구해 줍니다. 복도에도 가둬 둡니다.",
    },
  },
};

export const tensions = {
  title: { en: "Your signature tensions", ko: "당신의 서명 같은 긴장" },
  lead: {
    en: "Domain labels flatten you. The interesting person lives in the contradictions. These six are the fingerprint.",
    ko: "영역 라벨은 당신을 납작하게 만듭니다. 흥미로운 사람은 모순 속에 있습니다. 이 여섯 개가 지문입니다.",
  },
  items: [
    {
      title: { en: "The cheerful introvert", ko: "쾌활한 내향인" },
      a: { en: "Cheerfulness 15", ko: "쾌활함 15" },
      b: { en: "Friendliness & crowds 9", ko: "친근함·사교성 9" },
      text: {
        en: "Positive emotion is available. Social broadcast is not. People who need visible enthusiasm will miss you. People who sit with you will not.",
        ko: "긍정 감정은 있습니다. 사회적 방송은 없습니다. 눈에 보이는 열의를 필요로 하는 사람은 당신을 놓칩니다. 옆에 앉아 있는 사람은 놓치지 않습니다.",
      },
    },
    {
      title: { en: "The quiet explorer", ko: "조용한 탐험가" },
      a: { en: "Adventurousness 13", ko: "모험심 13" },
      b: { en: "Excitement-seeking 11", ko: "흥분 추구 11" },
      text: {
        en: "You want newness with a low pulse: a different street, a foreign month, a stranger idea. You do not want the club, the dare, or the bright lights.",
        ko: "맥박이 낮은 새로움을 원합니다. 다른 거리, 낯선 한 달, 낯선 생각. 클럽도, 내기 도전도, 밝은 조명도 원하지 않습니다.",
      },
    },
    {
      title: { en: "The principled skeptic", ko: "원칙 있는 회의주의자" },
      a: { en: "Morality 18 · Cooperation 17", ko: "도덕성 18 · 협력 17" },
      b: { en: "Trust 9 · Sympathy 10", ko: "신뢰 9 · 동정 10" },
      text: {
        en: "You tell the truth and make room. You do not hand over the keys. Help is a standard, not a swoon.",
        ko: "진실을 말하고 자리를 만듭니다. 열쇠는 넘기지 않습니다. 도움은 기준이지, 홀림이 아닙니다.",
      },
    },
    {
      title: { en: "The careful postponement", ko: "신중한 미루기" },
      a: { en: "Cautiousness 19 · Duty 15", ko: "신중함 19 · 책임 15" },
      b: { en: "Self-discipline 7 · Order 8", ko: "자기 훈련 7 · 질서 8" },
      text: {
        en: "The conscience is finished before the morning is. Forums call this ‘I planned it perfectly and then didn’t open the file.’ That is not laziness. It is fear wearing a project plan.",
        ko: "양심은 아침보다 먼저 끝납니다. 포럼에서는 이렇게 부릅니다. ‘완벽하게 계획하고 파일을 열지 않았다.’ 게으름이 아닙니다. 프로젝트 계획을 입은 두려움입니다.",
      },
    },
    {
      title: { en: "Vigilant, not indulgent", ko: "방종이 아닌 경계" },
      a: { en: "Anxiety 17 · Vulnerability 13", ko: "불안 17 · 취약성 13" },
      b: { en: "Immoderation 7", ko: "절제력 부족 7" },
      text: {
        en: "The alarm is loud. The pantry is not raided. High neuroticism here is a watchtower, not a binge.",
        ko: "경보는 큽니다. 식료품 저장실은 털리지 않습니다. 여기서 높은 신경증은 폭식이 아니라 망루입니다.",
      },
    },
    {
      title: { en: "Feeling-rich, voice-quiet", ko: "느낌은 많고 목소리는 작다" },
      a: { en: "Emotionality 16", ko: "감정성 16" },
      b: { en: "Assertiveness 8", ko: "자기주장 8" },
      text: {
        en: "You know what you feel and often do not put it on the table. Others experience mystery. You experience a full room with no microphone.",
        ko: "무엇을 느끼는지는 알고, 테이블 위에 잘 올리지 않습니다. 다른 사람은 신비를 경험합니다. 당신은 마이크 없는 가득 찬 방을 경험합니다.",
      },
    },
  ],
};

export const strengths = {
  title: { en: "Strengths & friction", ko: "강점과 마찰" },
  strengthsTitle: { en: "What this wiring does well", ko: "이 배선이 잘하는 일" },
  frictionTitle: { en: "Where it rubs", ko: "마찰이 나는 곳" },
  strengths: [
    {
      title: { en: "Risk intelligence", ko: "위험 지능" },
      text: {
        en: "You see the break before it happens. Teams that dismiss this as overthinking lose the warning. Phrase it as prevention, not weather.",
        ko: "금이 가기 전에 봅니다. 과잉 생각이라고 치우는 팀은 경고를 잃습니다. 날씨가 아니라 예방으로 말하십시오.",
      },
    },
    {
      title: { en: "Unforced honesty", ko: "애쓰지 않는 정직" },
      text: {
        en: "Morality at 18 means people relax around your words. You are easy to believe. That is rare social capital.",
        ko: "도덕성 18은, 사람들이 당신의 말 옆에서 긴장을 푼다는 뜻입니다. 믿기 쉽습니다. 드문 사회적 자본입니다.",
      },
    },
    {
      title: { en: "A furnished inner life", ko: "가구가 있는 내면" },
      text: {
        en: "Imagination and emotionality let you write, design, counsel, and make meaning when the outer day is thin.",
        ko: "상상과 감정성 덕분에, 바깥하루가 얇을 때에도 쓰고 설계하고 상담하고 의미를 만들 수 있습니다.",
      },
    },
    {
      title: { en: "Cooperation without gullibility", ko: "잘 속지 않는 협력" },
      text: {
        en: "You can share a kitchen without handing over the house. Harmony plus skepticism is a grown combination.",
        ko: "집을 넘기지 않고도 부엌을 나눌 수 있습니다. 조화와 회의는 어른의 조합입니다.",
      },
    },
    {
      title: { en: "Appetite control", ko: "식욕의 자제" },
      text: {
        en: "Low immoderation is an underrated form of freedom. You are not leased to the next craving.",
        ko: "낮은 절제력 부족은 과소평가된 자유입니다. 다음 갈망에 임대되지 않습니다.",
      },
    },
    {
      title: { en: "Private brightness", ko: "사적인 밝음" },
      text: {
        en: "High cheerfulness inside a reserved life means you can recover without an audience. That is durable.",
        ko: "내향적인 삶 안의 높은 쾌활함은, 관객 없이도 회복할 수 있다는 뜻입니다. 오래갑니다.",
      },
    },
  ],
  frictions: [
    {
      title: { en: "Freeze under load", ko: "부하에서 얼어붙기" },
      text: {
        en: "Vulnerability plus anxiety means pressure can blank the screen. You need pre-decided moves for crunch hours.",
        ko: "취약성과 불안이 만나면, 압박이 화면을 하얗게 만듭니다. 바쁜 시간을 위한 미리 정해 둔 수가 필요합니다.",
      },
    },
    {
      title: { en: "Elegant delay", ko: "우아한 지연" },
      text: {
        en: "Another angle can always be found. Caution without a start-time is a closed loop.",
        ko: "각도는 언제나 하나 더 있습니다. 시작 시각 없는 신중함은 닫힌 고리입니다.",
      },
    },
    {
      title: { en: "A voice that yields", ko: "양보하는 목소리" },
      text: {
        en: "Low assertiveness and high cooperation make you easy to work with and easy to overlook. Resentment grows in that soil.",
        ko: "낮은 자기주장과 높은 협력은, 함께 일하기는 쉽고 알아보기는 어렵게 합니다. 원망은 그 흙에서 자랍니다.",
      },
    },
    {
      title: { en: "The watched feeling", ko: "보여진다는 느낌" },
      text: {
        en: "Self-consciousness can turn a room into a stage you never asked to stand on. Most people are not scoring you.",
        ko: "자의식은 방을, 서고 싶지 않은 무대로 바꿉니다. 대부분은 당신을 채점하고 있지 않습니다.",
      },
    },
    {
      title: { en: "Systems versus standards", ko: "시스템 대 기준" },
      text: {
        en: "High ambition, low order. The standard is real. The shelf is not. Shame about mess wastes the fuel you need for the work.",
        ko: "높은 야심, 낮은 질서. 기준은 진짜입니다. 선반은 아닙니다. 어수선함에 대한 부끄러움은, 일에 써야 할 연료를 태웁니다.",
      },
    },
    {
      title: { en: "Warmth that does not advertise", ko: "광고하지 않는 온기" },
      text: {
        en: "Low friendliness plus low trust can read as aloof. You may need one extra sentence of welcome that feels unnatural and is kind.",
        ko: "낮은 친근함과 낮은 신뢰는 쌀쌀함으로 읽힐 수 있습니다. 부자연스럽게 느껴져도 친절한, 환영의 문장 하나가 필요할 수 있습니다.",
      },
    },
  ],
};

export const life = {
  title: { en: "How this lives", ko: "이 성격이 사는 법" },
  workTitle: { en: "Work", ko: "일" },
  workLead: {
    en: "You do best where meaning, depth, and predictable load matter more than performance energy.",
    ko: "공연 에너지보다 의미, 깊이, 예측 가능한 부하가 중요한 곳에서 잘합니다.",
  },
  workGoodTitle: { en: "Stronger fits", ko: "잘 맞는 일" },
  workPoorTitle: { en: "Costly fits", ko: "비싼 일" },
  workGood: [
    {
      title: { en: "Writer, editor, designer", ko: "작가, 편집, 디자인" },
      match: 92,
      text: {
        en: "Imagination, emotionality, and solitude are the job. High neuroticism is common in creative fields and can be fuel if the deadline is real.",
        ko: "상상, 감정성, 고독이 업무입니다. 창작 분야에서 높은 신경증은 흔하고, 마감이 진짜일 때 연료가 됩니다.",
      },
    },
    {
      title: { en: "Researcher or specialist", ko: "연구자, 전문가" },
      match: 88,
      text: {
        en: "Psychology Today notes creative and research roles run high on openness; software and engineering run low on extraversion. Deep work is home.",
        ko: "Psychology Today는 창작·연구 직무가 개방성이 높고, 소프트웨어와 공학은 외향성이 낮다고 봅니다. 깊은 일이 집입니다.",
      },
    },
    {
      title: { en: "Counsel, archive, teaching one-to-one", ko: "상담, 기록, 일대일 가르침" },
      match: 84,
      text: {
        en: "RLOAI career lists lean psychologist, archivist, professor, educational consultant. You help from principle and precision, not from melting.",
        ko: "RLOAI 커리어 목록은 심리, 기록, 교수, 교육 컨설팅 쪽으로 기울습니다. 녹아서가 아니라 원칙과 정밀함으로 돕습니다.",
      },
    },
    {
      title: { en: "Analyst who prevents failure", ko: "실패를 막는 분석가" },
      match: 80,
      text: {
        en: "Cautiousness 19 is a product sense. Quality, research ops, risk, editorial standards — jobs that pay you to notice the crack.",
        ko: "신중함 19는 제품 감각입니다. 품질, 리서치 운영, 리스크, 편집 기준 — 균열을 보는 일에 돈을 받는 직업.",
      },
    },
  ],
  workPoor: [
    {
      title: { en: "Hard-close sales", ko: "강하게 닫는 영업" },
      text: {
        en: "Low assertiveness, low trust, high self-consciousness. The role asks you to perform hunger you do not feel.",
        ko: "낮은 자기주장, 낮은 신뢰, 높은 자의식. 직무는 느껴지지 않는 허기를 연기하라고 합니다.",
      },
    },
    {
      title: { en: "Emergency tempo", ko: "응급의 템포" },
      text: {
        en: "EMT, crisis floors, chaotic launches. Vulnerability under stress is a real tax here, not a vibe.",
        ko: "응급, 위기 현장, 혼돈의 런칭. 스트레스 아래의 취약성은 분위기가 아니라 실제 세금입니다.",
      },
    },
    {
      title: { en: "Always-on rooms", ko: "꺼지지 않는 방" },
      text: {
        en: "Call centers, cabin crew, event floors. Reserved plus crowd-averse plus high sensitivity is a daily overdraft.",
        ko: "콜센터, 객실 승무, 행사 현장. 내향, 군중 회피, 높은 민감성은 매일의 마이너스 통장입니다.",
      },
    },
  ],
  workEnvTitle: { en: "The room that works", ko: "작동하는 방" },
  workEnv: [
    { en: "Clear expectations, low arbitrary chaos", ko: "분명한 기대, 적은 임의적 혼돈" },
    { en: "Long blocks of uninterrupted work", ko: "끊기지 않는 긴 작업 블록" },
    { en: "A manager who treats caution as quality", ko: "신중함을 품질로 보는 관리자" },
    { en: "Meaning you can defend on a tired day", ko: "피곤한 날에도 변호할 수 있는 의미" },
    { en: "Feedback that is specific, not theatrical", ko: "연극적이지 않고 구체적인 피드백" },
  ] as Tx[],
  loveTitle: { en: "Love", ko: "사랑" },
  love: [
    {
      en: "You attach slowly. Low trust is not a lack of loyalty. It is a locked door that opens for a small number of people and then stays open.",
      ko: "천천히 붙습니다. 낮은 신뢰는 충성의 부족이 아닙니다. 소수에게 열리고, 그때부터는 열린 채로 있는 잠긴 문입니다.",
    },
    {
      en: "Partners who need constant visible affection may feel starved. Your cheerfulness is real and often private. Say the sentence out loud anyway.",
      ko: "눈에 보이는 애정을 끊임없이 필요로 하는 상대는 허기질 수 있습니다. 쾌활함은 진짜이고, 종종 사적입니다. 그래도 그 문장을 소리 내어 말하십시오.",
    },
    {
      en: "Conflict-avoidance will hide the real issue until it is a weather system. Practice one clean disagreement a week. Cooperation is not the same as disappearance.",
      ko: "갈등 회피는 진짜 문제를 날씨가 될 때까지 숨깁니다. 일주일에 깨끗한 반대 하나. 협력은 사라짐이 아닙니다.",
    },
    {
      en: "SLOAN compatibility writeups favor shared conscientiousness and openness, with calmer partners (RCOAI, SCOAI) as ballast for the limbic side.",
      ko: "SLOAN 궁합 글은 성실성과 개방성을 공유하고, 더 차분한 파트너(RCOAI, SCOAI)가 민감한 쪽의 밸러스트가 된다고 봅니다.",
    },
  ] as Tx[],
  friendsTitle: { en: "Friendship", ko: "우정" },
  friends: [
    {
      en: "A few close people is not a failure of extraversion. It is the design. Depth over inventory.",
      ko: "가까운 몇 사람은 외향성의 실패가 아닙니다. 설계입니다. 목록보다 깊이.",
    },
    {
      en: "You are hard to get to know and easy to trust once known — if they value candor more than sparkle.",
      ko: "알기까지는 어렵고, 알고 나면 믿기 쉽습니다. 반짝임보다 솔직함을 아는 사람에게.",
    },
    {
      en: "Group chats and surprise parties will feel like weather you did not dress for. One-to-one walking conversations will feel like food.",
      ko: "단톡과 깜짝 파티는 옷차림이 안 맞는 날씨입니다. 둘이 걷는 대화는 음식입니다.",
    },
  ] as Tx[],
  stressTitle: { en: "Stress & growth", ko: "스트레스와 성장" },
  stress: [
    {
      title: { en: "The 3 a.m. loop", ko: "새벽 세 시의 고리" },
      text: {
        en: "JobCannon’s note for high neuroticism: when you are simulating collapse at 3 a.m., the nervous system needs a reset, not a better argument. Treat the spiral as physiology first.",
        ko: "높은 신경증에 대한 JobCannon의 메모: 새벽 세 시에 붕괴를 시뮬레이션하고 있다면, 필요한 것은 더 나은 논증이 아니라 리셋입니다. 나선을 먼저 생리로 다루십시오.",
      },
    },
    {
      title: { en: "Start times, not more plans", ko: "더 많은 계획이 아니라 시작 시각" },
      text: {
        en: "Cautiousness will always find a missing input. Put a stupid-small first step on the calendar and honor it as duty — you already respect duty.",
        ko: "신중함은 언제나 빠진 입력을 찾아냅니다. 바보처럼 작은 첫 단계를 달력에 넣고, 의무로 지키십시오. 당신은 이미 의무를 존중합니다.",
      },
    },
    {
      title: { en: "One audible preference", ko: "소리 나는 선호 하나" },
      text: {
        en: "Low assertiveness will not become theatrical. It does not need to. A single spoken preference per meeting keeps you in the room.",
        ko: "낮은 자기주장이 연극이 될 필요는 없습니다. 회의마다 소리 낸 선호 하나가 당신을 방에 남겨 둡니다.",
      },
    },
    {
      title: { en: "Good-enough shelves", ko: "괜찮은 선반" },
      text: {
        en: "Orderliness is not your identity. Install boring containers so the standard can live somewhere other than your head.",
        ko: "질서감은 당신의 정체성이 아닙니다. 기준이 머리가 아닌 어딘가에 살도록, 지루한 그릇을 두십시오.",
      },
    },
    {
      title: { en: "Channel, don’t pathologize", ko: "병으로 보지 말고 흘려보내라" },
      text: {
        en: "High sensitivity plus high openness is the ‘intense creative’ pairing in popular writeups. Adele, Kahlo, Dickens are the usual names — not as destiny, as proof that feeling can be made into work.",
        ko: "높은 민감성과 높은 개방성은, 대중 글에서 ‘강렬한 창작자’ 짝입니다. Adele, Kahlo, Dickens가 흔히 거론됩니다. 운명이 아니라, 느낌이 일이 될 수 있다는 증거로.",
      },
    },
  ],
};

export const community = {
  title: { en: "What the web says about this shape", ko: "이 모양에 대해 웹이 말하는 것" },
  lead: {
    en: "The original test page describes each slider. It does not describe the chord. These readings come from Truity-style reports, career research, SLOAN communities, and typology forums — the places people actually argue about this mix. Reddit’s public pages blocked automated reads, so the forum layer is Personality Cafe, Personality Database, and SimilarMinds, which host the same conversations.",
    ko: "원본 테스트 페이지는 슬라이더를 설명합니다. 화음을 설명하지는 않습니다. 아래 읽기는 Truity 스타일 리포트, 커리어 연구, SLOAN 커뮤니티, 유형 포럼에서 왔습니다. 사람들이 이 조합을 실제로 논하는 곳입니다. Reddit 공개 페이지는 자동 읽기를 막아, 포럼 층은 같은 대화를 담는 Personality Cafe, Personality Database, SimilarMinds입니다.",
  },
  items: [
    {
      source: "Personality Cafe",
      sourceNote: { en: "INFJ / Big Five thread", ko: "INFJ · 빅파이브 스레드" },
      quote: {
        en: "INFJs are almost always either RCOAI or RLOAI.",
        ko: "INFJ는 거의 언제나 RCOAI 아니면 RLOAI입니다.",
      },
      take: {
        en: "A long-running thread treats your exact letter code as the anxious, highly sensitive sibling of the calmer INFJ pattern. Limbic posters there describe art, music, games, and social anxiety — not as a diagnosis, as a climate. The C/L split (calm versus limbic) is the argument they care about: same values, different weather.",
        ko: "오래된 스레드는 당신의 글자 코드를, 더 차분한 INFJ 패턴의 불안하고 민감한 형제로 봅니다.  limbic 쪽 글은 예술, 음악, 게임, 사회 불안을 진단이 아니라 기후로 말합니다. 그들이 아끼는 논점은 C/L(차분 대 민감) 분열입니다. 같은 가치, 다른 날씨.",
      },
    },
    {
      source: "Personality Database",
      sourceNote: { en: "Community consensus on RLOAI", ko: "RLOAI 커뮤니티 합의" },
      quote: {
        en: "RLOAI is most commonly typed INFJ and Enneagram 6w5.",
        ko: "RLOAI는 가장 흔히 INFJ, 에니어그램 6w5로 분류됩니다.",
      },
      take: {
        en: "6w5 is the loyal skeptic: duty, anxiety, hunger for inner security, a mind that checks the exits. That maps onto Cautiousness 19, low Trust, high Cooperation, and the watchtower neuroticism. INFJ is a looser costume — reserved, meaning-seeking, organized-enough — useful as a story, not as a law.",
        ko: "6w5는 충실한 회의주의자입니다. 의무, 불안, 내적 안전에 대한 허기, 출구를 확인하는 머리. 신중함 19, 낮은 신뢰, 높은 협력, 망루형 신경증과 겹칩니다. INFJ는 더 느슨한 옷입니다. 내향, 의미 추구, 어느 정도 정돈. 법칙이 아니라 이야기로 쓸모 있습니다.",
      },
    },
    {
      source: "SimilarMinds Global 5",
      sourceNote: { en: "Type base rates and trait cloud", ko: "유형 비율과 특성 구름" },
      quote: {
        en: "RLOAI: about 3.1% of women, 2.3% of men. Withdrawn, crowd-averse, thinks before acting, plays it safe, private, easily hurt.",
        ko: "RLOAI: 여성 약 3.1%, 남성 약 2.3%. 물러나 있고, 군중을 피하며, 행동 전에 생각하고, 안전하게 가며, 사적이고, 쉽게 상처받습니다.",
      },
      take: {
        en: "Their adjective cloud is harsher than your facets deserve — it underweights cheerfulness, morality, and imagination, and overweights self-loathing. Keep the useful center: private, risk-averse, slow to speak, easily overstimulated — and throw out the insult pile. You are not a deficit. You are a specific instrument.",
        ko: "형용사 구름은 당신의 하위 점수가 감당할 만큼보다 가혹합니다. 쾌활함, 도덕성, 상상력은 낮게 보고, 자기혐오는 높게 봅니다. 쓸모 있는 중심만 남기십시오. 사적, 위험 회피, 말 느림, 쉽게 과잉 자극. 모욕 더미는 버리십시오. 결핍이 아닙니다. 특정한 악기입니다.",
      },
    },
    {
      source: "Truity",
      sourceNote: { en: "Sample Big Five report science", ko: "빅파이브 샘플 리포트" },
      quote: {
        en: "Extraversion is the frequency of positive emotion. Neuroticism is the frequency of negative emotion. Introversion is not shyness.",
        ko: "외향성은 긍정 감정의 빈도입니다. 신경증은 부정 감정의 빈도입니다. 내향성은 수줍음이 아닙니다.",
      },
      take: {
        en: "This is why your profile feels like a paradox to other people. High N plus low E usually reads as ‘serious, low-key, worried.’ Your Cheerfulness 15 violates the textbook. You have both radios on: the threat radio and the delight radio. That is uncommon, and it is the reason solitude can still be sweet.",
        ko: "그래서 다른 사람에게 당신의 프로파일이 역설로 느껴집니다. 높은 N과 낮은 E는 보통 ‘진지하고, 낮고, 걱정 많은’으로 읽힙니다. 쾌활함 15는 교과서를 어깁니다. 위협 라디오와 기쁨 라디오가 둘 다 켜져 있습니다. 드물고, 그래서 고독이 여전히 달 수 있습니다.",
      },
    },
    {
      source: "JobCannon · Psychology Today",
      sourceNote: { en: "Career trait maps", ko: "직무와 특성 지도" },
      quote: {
        en: "High neuroticism: risk intelligence. High openness: artists, writers, researchers. Low extraversion: engineers and specialists.",
        ko: "높은 신경증: 위험 지능. 높은 개방성: 예술가, 작가, 연구자. 낮은 외향성: 엔지니어와 전문가.",
      },
      take: {
        en: "Your best work is not ‘be more outgoing.’ It is putting sensitivity in a room that pays for it: quality, craft, counsel, analysis. Avoid roles that sell your alarm system as a personality defect. Seek roles that buy it as a feature.",
        ko: "최고의 일은 ‘더 외향적이 되는 것’이 아닙니다. 민감성에 값을 치는 방에 두는 것입니다. 품질, 공예, 상담, 분석. 경보 시스템을 성격 결함으로 파는 역할은 피하고, 기능으로 사는 역할을 찾으십시오.",
      },
    },
    {
      source: "Healthy neuroticism research",
      sourceNote: { en: "Turiano and later replications", ko: "Turiano와 이후 재현 연구" },
      quote: {
        en: "High neuroticism plus high conscientiousness is the folk idea of useful worry. Large studies do not reliably show it protects longevity.",
        ko: "높은 신경증과 높은 성실성은 ‘쓸모 있는 걱정’이라는 통념입니다. 큰 연구들은 수명을 지킨다고 안정적으로 보여 주지 않습니다.",
      },
      take: {
        en: "So do not romanticize anxiety as a health plan. Do use the practical half: your worry already wants checklists. Give it a start time and a stopping rule. That is the grown version of this mix.",
        ko: "불안을 건강 계획으로 낭만화하지 마십시오. 실용적인 반쪽은 쓰십시오. 당신의 걱정은 이미 체크리스트를 원합니다. 시작 시각과 멈추는 규칙을 주십시오. 이 조합의 어른 버전입니다.",
      },
    },
  ],
};

export const sources = {
  title: { en: "Sources", ko: "출처" },
  items: [
    {
      name: "bigfive-test.com IPIP-NEO result",
      href: "https://bigfive-test.com/result/6a8fdfa692740cec54360b70",
    },
    {
      name: "Truity — The Big Five Personality (sample report)",
      href: "https://www.truity.com/sites/default/files/fillpdf/sample_big_five_personality_test_report.pdf",
    },
    {
      name: "Truity — The Big Five Personality Traits",
      href: "https://www.truity.com/blog/page/big-five-personality-traits",
    },
    {
      name: "16Personalities — INFP / Diplomat structure (UI reference)",
      href: "https://www.16personalities.com/infp-personality",
    },
    {
      name: "SimilarMinds — RLOAI Global 5",
      href: "https://similarminds.com/global5/rloai.html",
    },
    {
      name: "Personality NFT — RLOAI SLOAN type",
      href: "https://personalitynft.com/personality/traits/big-5/sloan/rloai/",
    },
    {
      name: "Personality Cafe — INFJ Big Five / SLOAN thread",
      href: "https://www.personalitycafe.com/threads/your-big-five-sloan-thing.160104/",
    },
    {
      name: "Personality Database — RLOAI",
      href: "https://www.personality-database.com/profile/51741/rloai-global-five-sloan-mbti-personality-type",
    },
    {
      name: "JobCannon — High Neuroticism career guide",
      href: "https://jobcannon.io/tests/big-five/results/high-neuroticism",
    },
    {
      name: "Psychology Today — Jobs and Big Five trait averages",
      href: "https://www.psychologytoday.com/us/blog/people-unexplained/202411/which-jobs-match-your-personality-traits",
    },
    {
      name: "Collabra — Healthy neuroticism and chronic conditions",
      href: "https://doi.org/10.1525/collabra.267",
    },
  ],
};

export const footer = {
  note: {
    en: "This is a reading of one IPIP-NEO result, not a clinical assessment. Traits are sliders, not cages.",
    ko: "하나의 IPIP-NEO 결과에 대한 읽기이며, 임상 평가가 아닙니다. 특성은 슬라이더이지, 감옥이 아닙니다.",
  },
};
