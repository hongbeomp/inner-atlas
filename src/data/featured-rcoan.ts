import type { Domain } from "./profile";
import type { ReportModel } from "@/lib/bigfive/generate";
import { domainsFromFacetScores } from "@/lib/bigfive/score";

export const RCOAN_ID = "6a8fe2c592740cec54360ba6";
export const RCOAN_URL = `https://bigfive-test.com/result/${RCOAN_ID}`;

export const rcoanScores = {
  anxiety: 7,
  anger: 9,
  depression: 4,
  selfConsciousness: 11,
  immoderation: 9,
  vulnerability: 7,
  friendliness: 12,
  gregariousness: 7,
  assertiveness: 10,
  activityLevel: 12,
  excitementSeeking: 7,
  cheerfulness: 17,
  imagination: 4,
  artisticInterests: 5,
  emotionality: 16,
  adventurousness: 7,
  intellect: 5,
  liberalism: 8,
  trust: 12,
  morality: 20,
  altruism: 17,
  cooperation: 17,
  modesty: 11,
  sympathy: 11,
  selfEfficacy: 18,
  orderliness: 20,
  dutifulness: 19,
  achievementStriving: 19,
  selfDiscipline: 18,
  cautiousness: 20,
};

export const rcoanDomains: Domain[] = domainsFromFacetScores(rcoanScores);

export const rcoanOverlay: Pick<
  ReportModel,
  | "hero"
  | "portrait"
  | "domainReads"
  | "facetYou"
  | "tensions"
  | "strengths"
  | "life"
  | "community"
  | "sources"
> = {
  hero: {
    kicker: { en: "Your personality type", ko: "당신의 성격 유형" },
    name: { en: "The Steady Steward", ko: "든든한 관리인" },
    code: "RCOAN",
    role: { en: "Sentinel · Constant Improvement", ko: "수호자 · 끊임없이 다듬는 사람" },
    tagline: {
      en: "Calm hands, a practical mind, and a duty list that actually gets done.",
      ko: "차분한 손, 실용적인 머리, 그리고 실제로 끝나는 의무 목록.",
    },
    rarity: {
      en: "About 3% of people share this SLOAN pattern.",
      ko: "이 SLOAN 패턴을 가진 사람은 대략 3%입니다.",
    },
    nearby: {
      en: "Closest popular maps: ISFJ · Enneagram 1w9",
      ko: "가까운 유형 지도: ISFJ · 에니어그램 1w9",
    },
    letters: [
      {
        letter: "R",
        name: { en: "Reserved", ko: "내향" },
        meaning: {
          en: "Energy comes from solitude, not the room.",
          ko: "에너지는 방이 아니라 고독에서 옵니다.",
        },
      },
      {
        letter: "C",
        name: { en: "Calm", ko: "차분" },
        meaning: {
          en: "Stress does not own the day.",
          ko: "스트레스가 하루를 소유하지 않습니다.",
        },
      },
      {
        letter: "O",
        name: { en: "Organized", ko: "정돈" },
        meaning: {
          en: "Duty, order, and caution sit near the ceiling.",
          ko: "의무, 정돈, 신중이 천장 근처에 있습니다.",
        },
      },
      {
        letter: "A",
        name: { en: "Accommodating", ko: "배려" },
        meaning: {
          en: "You help because it is right, not because you melt.",
          ko: "마음이 녹아서가 아니라, 옳아서 돕습니다.",
        },
      },
      {
        letter: "N",
        name: { en: "Non-curious", ko: "현실" },
        meaning: {
          en: "The concrete world is enough — except other people’s feelings.",
          ko: "구체적인 세계로 충분합니다. 다만 다른 사람의 감정은 예외입니다.",
        },
      },
    ],
  },
  portrait: {
    title: { en: "The portrait", ko: "초상" },
    lead: {
      en: "You are not a dry clerk. You are a privately sunny person who stays even when the room is not, keeps a near-perfect duty list, and feels other people in high definition while having almost no interest in fantasy.",
      ko: "당신은 메마른 사무원이 아닙니다. 혼자 있을 때 밝고, 방이 흔들려도 평정을 지키며, 거의 완벽한 의무 목록을 유지하고, 환상에는 관심이 거의 없으면서도 다른 사람을 고화질로 느끼는 사람입니다.",
    },
    paragraphs: [
      {
        en: "This profile is the opposite of theatrical. Neuroticism is low — Depression 4, Anxiety 7, Vulnerability 7. Extraversion is low against how adults usually score, except Cheerfulness at 17. Openness is low except Emotionality at 16. Agreeableness is high in the costly ways: Morality is a perfect 20. Conscientiousness is almost the ceiling: 114 out of 120.",
        ko: "이 프로필은 연극의 반대입니다. 신경증은 낮습니다. 우울 4, 불안 7, 취약성 7. 외향성은 성인 평균에 비해 낮지만 쾌활함만 17입니다. 개방성은 낮지만 감정성만 16입니다. 우호성은 비용이 되는 면에서 높습니다. 도덕성은 만점 20. 성실성은 거의 천장입니다. 120점 만점에 114.",
      },
      {
        en: "Five of six extraversion facets sit typical or low. You do not collect crowds, thrills, or the center of the room. Then Cheerfulness scores high. The warmth is real. It just does not need an audience. SimilarMinds’ harsher cloud says ‘usually happy, does not like small talk.’ Keep that center. Throw out ‘socially unskilled.’ You are skilled in a small room.",
        ko: "외향성 여섯 조각 중 다섯이 보통이거나 낮습니다. 군중도, 스릴도, 방의 중심도 모으지 않습니다. 그런데 쾌활함만 높습니다. 따뜻함은 진짜입니다. 관객은 필요 없습니다. SimilarMinds의 거친 구름은 ‘대체로 행복하고, 스몰토크를 싫어한다’고 합니다. 그 중심은 남기십시오. ‘사회적 서툼’은 버리십시오. 당신은 작은 방에서 숙련되어 있습니다.",
      },
      {
        en: "Openness is the unusual chord. Imagination 4, Artistic interests 5, Intellect 5, Adventurousness 7 — and Emotionality 16. You are not a novelist-of-the-self. You are a person who can name a feeling in the room and still prefer the proven method. People who only read ‘low openness’ will miss that you are emotionally literate.",
        ko: "개방성이 특이한 화음입니다. 상상 4, 예술적 관심 5, 지성 5, 모험심 7. 그리고 감정성 16. 자기 안의 소설가가 아닙니다. 방의 감정에 이름을 붙이면서도 검증된 방법을 선호하는 사람입니다. ‘낮은 개방성’만 읽는 사람은, 당신이 감정에 문해하다는 것을 놓칩니다.",
      },
      {
        en: "Agreeableness is high without being naive. Morality 20, Altruism 17, Cooperation 17. Trust is only typical. Sympathy is low-typical. You will not cheat, you will help, you will yield to keep the air breathable — and you will not make policy out of tears. That is a steward, not a soft touch.",
        ko: "우호성은 높되 순진하지 않습니다. 도덕성 20, 이타 17, 협력 17. 신뢰는 보통입니다. 동정은 낮음-보통입니다. 속이지 않고, 돕고, 공기가 숨 쉴 만하게 양보합니다. 눈물로 방침을 정하지는 않습니다. 부드러운 사람이 아니라 관리인입니다.",
      },
      {
        en: "Conscientiousness is the headline and it is not a split. Every facet is high. Orderliness 20, Cautiousness 20, Dutifulness 19, Achievement-striving 19. This is the closed loop: you do not leave doors ajar. The gift is reliability that other people can build a week on. The cost is rigidity — a good-enough plan may never ship if a cleaner one is still imaginable.",
        ko: "성실성은 헤드라인이고, 분열이 아닙니다. 모든 조각이 높습니다. 질서 20, 신중 20, 책임 19, 성취 19. 닫힌 고리입니다. 문을 열어 두지 않습니다. 선물은 다른 사람이 일주일을 걸 수 있는 신뢰입니다. 대가는 경직입니다. 더 깨끗한 계획이 떠오르면 괜찮은 계획은 출발하지 못할 수 있습니다.",
      },
    ],
    rememberTitle: { en: "If you remember three things", ko: "이것만 기억한다면" },
    remember: [
      {
        en: "Your introversion is social, not gloomy. Cheerfulness 17 lives indoors.",
        ko: "당신의 내향성은 사회적인 것이지, 침울함이 아닙니다. 쾌활함 17은 집 안에 있습니다.",
      },
      {
        en: "You feel people more than you theorize them. Low openness is not low heart.",
        ko: "이론보다 사람을 느낍니다. 낮은 개방성은 낮은 마음이 아닙니다.",
      },
      {
        en: "The list will get done. Leave one door unlocked on purpose so the system does not become a cage.",
        ko: "목록은 끝납니다. 체계가 우리가 되지 않도록, 일부러 문 하나를 열어 두십시오.",
      },
    ],
  },
  domainReads: {
    neuroticism: {
      site: {
        en: "The original report calls this low: exceptionally calm, composed, unflappable. You do not react with intense emotion even when most people would.",
        ko: "원본 리포트는 이 점수를 낮음으로 봅니다. 예외적으로 차분하고 흔들리지 않습니다. 대부분의 사람이 흔들릴 상황에서도 강렬한 감정으로 반응하지 않습니다.",
      },
      fit: {
        en: "47/120 is a quiet nervous system. Depression at 4 is the lowest note in the whole inventory. Self-consciousness is the only facet near typical — you are not invisible to yourself, you are just not hijacked.",
        ko: "47/120은 조용한 신경계입니다. 우울 4는 전체 목록에서 가장 낮은 음입니다. 자의식만 보통에 가깝습니다. 자신에게 보이지 않는 것이 아니라, 납치되지 않을 뿐입니다.",
      },
      yourRead: {
        en: "You stay even. People will borrow this. The risk is skipping a quiet signal — yours or theirs.",
        ko: "평정을 지킵니다. 사람들이 이것을 빌립니다. 위험은 작은 신호를 건너뛰는 것입니다. 당신의 것이든 상대의 것이든.",
      },
      highLooks: ["Composed", "Hard to rattle", "Low gloom", "Crisis-steady"],
    },
    extraversion: {
      site: {
        en: "The original report calls this low: introverted, reserved, quiet, with a social life built around a few close people.",
        ko: "원본 리포트는 이 점수를 낮음으로 봅니다. 내향적이고 말수가 적으며, 사교는 가까운 몇 사람에게 한정됩니다.",
      },
      fit: {
        en: "65/120 is mid on the ruler and low against adult norms. Gregariousness 7 and Excitement-seeking 7 do the work. Cheerfulness 17 is the twist — the same cheerful-introvert pattern as the Careful Idealist, without the alarm system.",
        ko: "65/120은 자 위에서는 중간, 성인 규범에 비하면 낮습니다. 사교성 7과 흥분 추구 7이 그 일을 합니다. 반전은 쾌활함 17입니다. 신중한 이상주의자와 같은 쾌활한 내향 패턴이되, 경보 체계는 없습니다.",
      },
      yourRead: {
        en: "Solitude restores you. Crowds drain you. You can still light up from the inside.",
        ko: "혼자 있는 시간이 회복입니다. 군중은 소모입니다. 그래도 안에서 밝아질 수 있습니다.",
      },
      highLooks: ["Reserved", "Crowd-averse", "Inwardly cheerful", "Unthrilled"],
    },
    openness: {
      site: {
        en: "The original report calls this low: you like to think in plain terms. Others describe you as down-to-earth, practical, conservative.",
        ko: "원본 리포트는 이 점수를 낮음으로 봅니다. 단순하고 분명하게 생각하기를 좋아합니다. 사람들은 당신을 발 딛고, 실용적이고, 보수적으로 봅니다.",
      },
      fit: {
        en: "45/120 is the lowest domain. Imagination and intellect are basement notes. Emotionality is not. You are a practical person with a high-definition feeling channel — Guardian wiring with a Diplomat’s ear.",
        ko: "45/120은 가장 낮은 영역입니다. 상상과 지성은 지하실의 음입니다. 감정성은 아닙니다. 고화질 감정 채널을 가진 실용적인 사람입니다. 외교관의 귀를 단 수호자 배선입니다.",
      },
      yourRead: {
        en: "The given world is enough, except the weather inside other people. You do not need a new country. You need the known path to stay kind.",
        ko: "주어진 세계로 충분합니다. 다른 사람 안의 날씨만 빼고. 새로운 나라는 필요 없습니다. 아는 길이 친절하게 남으면 됩니다.",
      },
      highLooks: ["Practical", "Routine-loyal", "Emotionally literate", "Unabstract"],
    },
    agreeableness: {
      site: {
        en: "The original report calls this high: strong interest in others’ needs, pleasant, sympathetic, cooperative.",
        ko: "원본 리포트는 이 점수를 높음으로 봅니다. 타인의 필요에 관심이 많고, 상냥하며 협조적입니다.",
      },
      fit: {
        en: "88/120 is elite. Morality is a perfect 20 — the single most candid note in either featured report. Trust and sympathy stay nearer the middle. You are helpful and hard to fool with a sob story.",
        ko: "88/120은 최상위입니다. 도덕성은 만점 20. 두 추천 리포트 중 가장 솔직한 음입니다. 신뢰와 동정은 가운데에 가깝습니다. 잘 돕고, 슬픈 이야기에 잘 속지 않습니다.",
      },
      yourRead: {
        en: "You keep the peace and tell the truth. Mercy does not automatically outrank justice.",
        ko: "평화를 지키고 진실을 말합니다. 연민이 정의를 자동으로 이기지는 않습니다.",
      },
      highLooks: ["Candid", "Helpful", "Conflict-averse", "Even-handed"],
    },
    conscientiousness: {
      site: {
        en: "The original report calls this high: clear goals, determined pursuit, seen as reliable and hard-working.",
        ko: "원본 리포트는 이 점수를 높음으로 봅니다. 목표가 분명하고 추진력이 있으며, 신뢰할 수 있고 성실해 보입니다.",
      },
      fit: {
        en: "114/120 is almost the instrument’s ceiling. Every facet is high. This is the inverse of the Careful Idealist’s messy desk: you have the conscience and the shelves. SimilarMinds says punctual, prepared, prefers to finish ahead of schedule. Believe that.",
        ko: "114/120은 거의 악기의 천장입니다. 모든 조각이 높습니다. 신중한 이상주의자의 어수선한 책상의 반대입니다. 양심과 선반이 둘 다 있습니다. SimilarMinds는 시간 엄수, 준비, 일정보다 먼저 끝내기를 선호한다고 합니다. 그것을 믿으십시오.",
      },
      yourRead: {
        en: "You close the loop. The work is to leave one imperfect door so the week can still breathe.",
        ko: "고리를 닫습니다. 할 일은, 일주일이 숨 쉴 수 있도록 불완전한 문 하나를 남기는 것입니다.",
      },
      highLooks: ["Exacting", "Punctual", "Extremely cautious", "Finishes"],
    },
  },
  facetYou: {
    anxiety: {
      en: "The fight-or-flight system is quiet. Fear is not the default weather.",
      ko: "싸움-도피 시스템은 조용합니다. 두려움은 기본 날씨가 아닙니다.",
    },
    anger: {
      en: "Irritation exists and does not run the house. Unfairness can wait for a clean sentence.",
      ko: "짜증은 있고, 집을 운영하지는 않습니다. 불공정은 깨끗한 문장을 기다릴 수 있습니다.",
    },
    depression: {
      en: "The lowest note in the inventory. Energy is available. Starts are not heavy.",
      ko: "목록에서 가장 낮은 음입니다. 에너지는 있습니다. 시작이 무겁지 않습니다.",
    },
    selfConsciousness: {
      en: "Near typical. You can feel a gaze without turning the room into a stage.",
      ko: "보통에 가깝습니다. 시선을 느끼되, 방을 무대로 바꾸지는 않습니다.",
    },
    immoderation: {
      en: "Cravings do not lease you. Combined with extreme caution, this is self-command.",
      ko: "갈망이 당신을 임대하지 않습니다. 극단적인 신중함과 만나면 자제입니다.",
    },
    vulnerability: {
      en: "Pressure does not scramble the map. You stay clear when other people panic.",
      ko: "압박이 지도를 뒤섞지 않습니다. 다른 사람이 공황일 때 당신은 명료합니다.",
    },
    friendliness: {
      en: "Warmth is available without broadcast. Distance here is conservation, not coldness.",
      ko: "온기는 방송 없이도 있습니다. 이곳의 거리는 차가움이 아니라 절약입니다.",
    },
    gregariousness: {
      en: "Large rooms cost more than they pay. A few known people is the diet.",
      ko: "큰 방은 주는 것보다 비용이 큽니다. 식단은 아는 몇 사람입니다.",
    },
    assertiveness: {
      en: "You let others steer more than you seize the wheel. Useful until your claim never arrives.",
      ko: "핸들을 잡기보다 남이 잡게 둡니다. 당신의 주장이 도착하지 않기 전까지는 유용합니다.",
    },
    activityLevel: {
      en: "A human tempo. Busyness is a tool, not an identity.",
      ko: "사람의 템포입니다. 바쁨은 정체성이 아니라 도구입니다.",
    },
    excitementSeeking: {
      en: "Noise and dare are a tax. You want the known pulse.",
      ko: "소음과 내기는 세금입니다. 아는 맥박을 원합니다.",
    },
    cheerfulness: {
      en: "The hidden extraversion. You can light up from the inside. Groups will under-guess this.",
      ko: "숨은 외향성입니다. 안에서 밝아질 수 있습니다. 그룹은 이 점을 낮게 짐작합니다.",
    },
    imagination: {
      en: "The given rooms are enough. You do not furnish a second world for sport.",
      ko: "주어진 방으로 충분합니다. 취미로 두 번째 세계를 들이지 않습니다.",
    },
    artisticInterests: {
      en: "Beauty is not the main instrument. Function outranks ornament.",
      ko: "아름다움은 주악기가 아닙니다. 장식보다 기능이 앞섭니다.",
    },
    emotionality: {
      en: "The openness exception. You have language for inner weather — yours and other people’s.",
      ko: "개방성의 예외입니다. 내면의 날씨에 대한 언어가 있습니다. 당신의 것과 다른 사람의 것.",
    },
    adventurousness: {
      en: "The known path is a comfort, not a failure of nerve. Change needs a reason.",
      ko: "아는 길은 배짱의 실패가 아니라 위안입니다. 변화에는 이유가 필요합니다.",
    },
    intellect: {
      en: "Ideas-for-their-own-sake do not feed you. People and finished things do.",
      ko: "아이디어 자체는 당신을 먹이지 않습니다. 사람과 끝난 일이 먹입니다.",
    },
    liberalism: {
      en: "Inherited rules are not automatically the enemy. Stability has a vote.",
      ko: "물려받은 규칙이 자동으로 적은 아닙니다. 안정에도 표가 있습니다.",
    },
    trust: {
      en: "Typical, not naive. You start from fairness and still watch.",
      ko: "보통이며, 순진하지 않습니다. 공정에서 시작하되 그래도 지켜봅니다.",
    },
    morality: {
      en: "A perfect 20. Pretense feels dirty. People attach to this quickly.",
      ko: "만점 20. 가식은 더럽게 느껴집니다. 사람들은 여기에 빨리 붙습니다.",
    },
    altruism: {
      en: "Helping is fulfillment, not a bill. You keep a private standard.",
      ko: "돕는 일은 청구서가 아니라 성취입니다. 사적인 기준을 지킵니다.",
    },
    cooperation: {
      en: "You will drop a claim to keep the air breathable. Necessary — until it teaches people you have no claim.",
      ko: "공기가 숨 쉴 만하게 주장을 내려놓습니다. 필요하지만, 주장이 없다고 가르치기 시작하면 문제입니다.",
    },
    modesty: {
      en: "Neither self-erasing nor self-advertising. You do not need a pedestal.",
      ko: "스스로를 지우지도, 광고하지도 않습니다. 받침대는 필요 없습니다.",
    },
    sympathy: {
      en: "You care without drowning. Justice can outrank pity, and people may not expect that from high agreeableness.",
      ko: "익사하지 않으면서 돕습니다. 연민보다 정의가 앞설 수 있고, 우호성이 높으면 여릴 거라 기대하는 사람을 놀라게 합니다.",
    },
    selfEfficacy: {
      en: "You believe you can finish. The identity matches the desk.",
      ko: "끝낼 수 있다고 믿습니다. 정체성이 책상과 맞습니다.",
    },
    orderliness: {
      en: "A perfect 20. Lists, routines, a place for the object. The environment stays sorted.",
      ko: "만점 20. 목록, 루틴, 물건의 자리. 환경은 정돈된 채로 남습니다.",
    },
    dutifulness: {
      en: "Obligation lands. Agreements are not optional texture.",
      ko: "의무가 내려앉습니다. 약속은 선택적 질감이 아닙니다.",
    },
    achievementStriving: {
      en: "You want a life that goes somewhere, and you have the daily machinery underneath it.",
      ko: "어디론가 가는 삶을 원하고, 그 아래 매일의 기계가 있습니다.",
    },
    selfDiscipline: {
      en: "You stay with the dull stretch. This is the leak the other featured report has — and you do not.",
      ko: "지루한 구간을 버팁니다. 다른 추천 리포트가 새는 곳입니다. 당신은 그렇지 않습니다.",
    },
    cautiousness: {
      en: "A perfect 20. You almost never leap. This keeps you out of stupid fires. It can also keep a good plan in the hallway.",
      ko: "만점 20. 거의 뛰어내리지 않습니다. 어리석은 불에서는 구해 줍니다. 괜찮은 계획을 복도에 가둘 수도 있습니다.",
    },
  },
  tensions: {
    title: { en: "Your signature tensions", ko: "당신의 서명 같은 긴장" },
    lead: {
      en: "The headlines say calm, reserved, practical, kind, dutiful. The person is in the exceptions.",
      ko: "헤드라인은 차분, 내향, 실용, 친절, 성실입니다. 사람은 예외에 있습니다.",
    },
    items: [
      {
        title: { en: "The cheerful introvert", ko: "쾌활한 내향인" },
        a: { en: "Cheerfulness 17", ko: "쾌활함 17" },
        b: { en: "Gregariousness 7", ko: "사교성 7" },
        text: {
          en: "Positive emotion is available. Crowds are not. This is the same twist as the Careful Idealist — without the 3 a.m. radio.",
          ko: "긍정 감정은 있습니다. 군중은 없습니다. 신중한 이상주의자와 같은 반전이되, 새벽 세 시의 라디오는 없습니다.",
        },
      },
      {
        title: { en: "Feeling without fantasy", ko: "환상 없는 감정" },
        a: { en: "Emotionality 16", ko: "감정성 16" },
        b: { en: "Imagination 4 · Intellect 5", ko: "상상 4 · 지성 5" },
        text: {
          en: "You read the room, not the theory. People feel seen. Whiteboards do not. Low openness is not a closed heart.",
          ko: "이론이 아니라 방을 읽습니다. 사람은 이해받는 느낌을 받고, 화이트보드는 아닙니다. 낮은 개방성은 닫힌 마음이 아닙니다.",
        },
      },
      {
        title: { en: "The closed loop", ko: "닫힌 고리" },
        a: { en: "Order 20 · Caution 20", ko: "질서 20 · 신중 20" },
        b: { en: "Conscientiousness 114/120", ko: "성실성 114/120" },
        text: {
          en: "Every conscientious facet is high. You do not leave doors ajar. The cost is a system so clean it can refuse to ship.",
          ko: "성실성 조각이 모두 높습니다. 문을 열어 두지 않습니다. 대가는, 너무 깨끗해서 출발을 거부할 수 있는 체계입니다.",
        },
      },
      {
        title: { en: "Principled, not melted", ko: "녹지 않는 원칙" },
        a: { en: "Morality 20 · Altruism 17", ko: "도덕성 20 · 이타 17" },
        b: { en: "Sympathy 11 · Trust 12", ko: "동정 11 · 신뢰 12" },
        text: {
          en: "Help is a standard. Pity is not a policy. People who expect high agreeableness to mean soft-heartedness will misread you.",
          ko: "도움은 기준입니다. 연민은 방침이 아닙니다. 우호성이 높으면 마음이 여릴 거라 기대하는 사람은 당신을 오해합니다.",
        },
      },
      {
        title: { en: "Calm steward, quiet voice", ko: "차분한 관리인, 작은 목소리" },
        a: { en: "Vulnerability 7", ko: "취약성 7" },
        b: { en: "Assertiveness 10", ko: "자기주장 10" },
        text: {
          en: "You keep the map under load and still let others steer. The room may not notice who is holding the week together.",
          ko: "부하 속에서도 지도를 지키고, 그래도 남이 핸들을 잡게 둡니다. 누가 일주일을 붙들고 있는지 방이 모를 수 있습니다.",
        },
      },
      {
        title: { en: "Known path, living pulse", ko: "아는 길, 살아있는 맥박" },
        a: { en: "Adventurousness 7", ko: "모험심 7" },
        b: { en: "Emotionality 16", ko: "감정성 16" },
        text: {
          en: "You do not need a new country. You need the familiar street to stay human. Change is expensive; feeling is not optional.",
          ko: "새로운 나라는 필요 없습니다. 익숙한 거리가 인간으로 남으면 됩니다. 변화는 비싸고, 느낌은 선택 사항이 아닙니다.",
        },
      },
    ],
  },
  strengths: {
    title: { en: "Strengths & friction", ko: "강점과 마찰" },
    strengthsTitle: { en: "What this wiring does well", ko: "이 배선이 잘하는 일" },
    frictionTitle: { en: "Where it rubs", ko: "마찰이 나는 곳" },
    strengths: [
      {
        title: { en: "Calm under load", ko: "부하 속의 평정" },
        text: {
          en: "Depression 4 and Vulnerability 7 mean the map stays readable. Teams borrow this in a crisis and forget to name it as skill.",
          ko: "우울 4와 취약성 7은 지도가 읽힌다는 뜻입니다. 팀은 위기에서 이것을 빌리고, 기술로 이름을 붙이는 것을 잊습니다.",
        },
      },
      {
        title: { en: "A list that ends", ko: "끝나는 목록" },
        text: {
          en: "114 conscientiousness is rare. People can build a week on your word. That is infrastructure.",
          ko: "성실성 114는 드뭅니다. 사람들은 당신의 말에 일주일을 걸 수 있습니다. 그것은 기반 시설입니다.",
        },
      },
      {
        title: { en: "Unforced honesty", ko: "애쓰지 않는 정직" },
        text: {
          en: "Morality 20 means people relax around your words. Easy to believe. Rare social capital.",
          ko: "도덕성 20은, 사람들이 당신의 말 옆에서 긴장을 푼다는 뜻입니다. 믿기 쉽습니다. 드문 사회적 자본입니다.",
        },
      },
      {
        title: { en: "Feeling without theater", ko: "연극 없는 감정" },
        text: {
          en: "Emotionality 16 inside a practical mind is counsel, nursing, operations, family — work that needs a pulse and a procedure.",
          ko: "실용적인 머리 안의 감정성 16은 상담, 돌봄, 운영, 가족입니다. 맥박과 절차가 둘 다 필요한 일.",
        },
      },
      {
        title: { en: "Private brightness", ko: "사적인 밝음" },
        text: {
          en: "Cheerfulness 17 inside a reserved life means you recover without an audience.",
          ko: "내향적인 삶 안의 쾌활함 17은, 관객 없이도 회복한다는 뜻입니다.",
        },
      },
      {
        title: { en: "Help without gullibility", ko: "잘 속지 않는 도움" },
        text: {
          en: "You can share a kitchen without handing over the house.",
          ko: "집을 넘기지 않고도 부엌을 나눌 수 있습니다.",
        },
      },
    ],
    frictions: [
      {
        title: { en: "A perfect system as a cage", ko: "우리가 된 완벽한 체계" },
        text: {
          en: "Order 20 plus Caution 20 can refuse a good-enough Tuesday. Schedule a 90% ending on purpose.",
          ko: "질서 20과 신중 20은 괜찮은 화요일을 거절할 수 있습니다. 일부러 90% 결말을 일정에 넣으십시오.",
        },
      },
      {
        title: { en: "A voice that yields", ko: "양보하는 목소리" },
        text: {
          en: "Assertiveness 10 and Cooperation 17 make you easy to work with and easy to overlook.",
          ko: "자기주장 10과 협력 17은, 함께 일하기는 쉽고 알아보기는 어렵게 합니다.",
        },
      },
      {
        title: { en: "Change as a tax", ko: "세금으로서의 변화" },
        text: {
          en: "Low adventurousness plus low liberalism can calcify a method that used to be kind.",
          ko: "낮은 모험심과 낮은 자유주의는, 한때 친절했던 방법을 굳힐 수 있습니다.",
        },
      },
      {
        title: { en: "A quiet signal missed", ko: "놓친 작은 신호" },
        text: {
          en: "Low neuroticism can skip the feeling someone else is still having — or a small crack in your own week.",
          ko: "낮은 신경성은 상대가 아직 느끼는 것, 혹은 당신 일주일의 작은 균열을 건너뛸 수 있습니다.",
        },
      },
      {
        title: { en: "Warmth that does not advertise", ko: "광고하지 않는 온기" },
        text: {
          en: "Low gregariousness plus typical friendliness can read as aloof. One extra sentence of welcome is kindness.",
          ko: "낮은 사교성과 보통의 친근함은 쌀쌀함으로 읽힐 수 있습니다. 환영의 문장 하나는 친절입니다.",
        },
      },
      {
        title: { en: "Idea rooms that never close", ko: "닫히지 않는 아이디어 방" },
        text: {
          en: "Brainstorm theater will bore you. You are paid by finished things, not by tabs.",
          ko: "브레인스토밍 극장은 지루합니다. 당신은 탭이 아니라 끝난 일로 값을 받습니다.",
        },
      },
    ],
  },
  life: {
    title: { en: "How this lives", ko: "이 성격이 사는 법" },
    workTitle: { en: "Work", ko: "일" },
    workLead: {
      en: "You do best where a loop can close, a person can be cared for, and the method is already known.",
      ko: "고리를 닫을 수 있고, 사람을 돌볼 수 있으며, 방법이 이미 알려진 곳에서 잘합니다.",
    },
    workGoodTitle: { en: "Stronger fits", ko: "잘 맞는 일" },
    workPoorTitle: { en: "Costly fits", ko: "비싼 일" },
    workGood: [
      {
        title: { en: "Operations and quality", ko: "운영과 품질" },
        match: 94,
        text: {
          en: "Stewardship over spectacle. You keep the machine kind and on time.",
          ko: "구경거리보다 관리. 기계를 친절하게, 시간에 맞게 지킵니다.",
        },
      },
      {
        title: { en: "Nurse, counselor, one-to-one teaching", ko: "돌봄, 상담, 일대일 가르침" },
        match: 90,
        text: {
          en: "ISFJ-adjacent career lists lean here. Emotionality 16 plus duty 19 is the pairing.",
          ko: "ISFJ에 가까운 커리어 목록이 이쪽입니다. 감정성 16과 책임 19의 짝입니다.",
        },
      },
      {
        title: { en: "Archive, compliance, standards", ko: "기록, 준수, 기준" },
        match: 88,
        text: {
          en: "Caution 20 is a product sense. Jobs that pay you to keep the door closed correctly.",
          ko: "신중 20은 제품 감각입니다. 문을 올바르게 닫는 일에 돈을 받는 직업.",
        },
      },
      {
        title: { en: "Crisis coordination", ko: "위기 조율" },
        match: 84,
        text: {
          en: "Low neuroticism plus high conscientiousness is high-stakes calm. You keep the list while the room shakes.",
          ko: "낮은 신경증과 높은 성실성은 높은 이해관계의 평정입니다. 방이 흔들려도 목록을 지킵니다.",
        },
      },
    ],
    workPoor: [
      {
        title: { en: "Idea theater", ko: "아이디어 극장" },
        text: {
          en: "Open-ended brainstorm roles with no closed loop. Low intellect and imagination will experience this as waste.",
          ko: "닫힌 고리 없는 열린 브레인스토밍. 낮은 지성과 상상은 이것을 낭비로 경험합니다.",
        },
      },
      {
        title: { en: "Always-on rooms", ko: "꺼지지 않는 방" },
        text: {
          en: "Event floors, cabin crew, call centers. Reserved plus crowd-averse is a daily overdraft.",
          ko: "행사 현장, 객실 승무, 콜센터. 내향과 군중 회피는 매일의 마이너스 통장입니다.",
        },
      },
      {
        title: { en: "Hard-close sales", ko: "강하게 닫는 영업" },
        text: {
          en: "Low assertiveness and low excitement-seeking. The role asks you to perform hunger you do not feel.",
          ko: "낮은 자기주장과 낮은 흥분 추구. 직무는 느껴지지 않는 허기를 연기하라고 합니다.",
        },
      },
    ],
    workEnvTitle: { en: "The room that works", ko: "작동하는 방" },
    workEnv: [
      { en: "Clear expectations, a closable loop", ko: "분명한 기대, 닫을 수 있는 고리" },
      { en: "A small trusted circle, not an open office", ko: "열린 사무실이 아니라 작은 신뢰 서클" },
      { en: "Fairness as a design constraint", ko: "공정이 설계 제약인 곳" },
      { en: "A proven method you are allowed to keep kind", ko: "친절하게 지킬 수 있는 검증된 방법" },
      { en: "Recognition for the week you held together", ko: "당신이 붙든 일주일에 대한 알아봄" },
    ],
    loveTitle: { en: "Love", ko: "사랑" },
    love: [
      {
        en: "You attach through reliability. The meal happens. The bill is paid. Say the warm sentence out loud anyway — Cheerfulness 17 is real and often private.",
        ko: "신뢰로 붙습니다. 식사가 됩니다. 청구서가 나갑니다. 따뜻한 문장은 그래도 소리 내어 말하십시오. 쾌활함 17은 진짜이고, 종종 사적입니다.",
      },
      {
        en: "Partners who need novelty as proof of love will feel starved. You offer a known path that stays human. That is a different gift.",
        ko: "사랑의 증거로 새로움을 필요로 하는 상대는 허기질 수 있습니다. 당신은 인간으로 남는 아는 길을 줍니다. 다른 선물입니다.",
      },
      {
        en: "Conflict-avoidance will hide the real issue. Practice one clean disagreement a week. Cooperation is not disappearance.",
        ko: "갈등 회피는 진짜 문제를 숨깁니다. 일주일에 깨끗한 반대 하나. 협력은 사라짐이 아닙니다.",
      },
      {
        en: "SLOAN compatibility writeups favor shared order and a concrete world — RCOAN, RLOAN, SCOAN — with a slightly more open partner as a door, not a demolition.",
        ko: "SLOAN 궁합 글은 정돈과 구체적인 세계를 공유하는 쪽 — RCOAN, RLOAN, SCOAN — 을 선호하고, 조금 더 열린 파트너는 철거가 아니라 문으로 봅니다.",
      },
    ],
    friendsTitle: { en: "Friendship", ko: "우정" },
    friends: [
      {
        en: "A few close people is the design. Depth over inventory. Small talk is a tax; a walking conversation is food.",
        ko: "가까운 몇 사람은 설계입니다. 목록보다 깊이. 스몰토크는 세금이고, 걷는 대화는 음식입니다.",
      },
      {
        en: "You are easy to trust once known — if they value candor and follow-through more than sparkle.",
        ko: "알고 나면 믿기 쉽습니다. 반짝임보다 솔직함과 마무리를 아는 사람에게.",
      },
      {
        en: "People will use you as infrastructure. That is an honor until it is an unpaid job. Name the load.",
        ko: "사람들은 당신을 기반 시설로 씁니다. 무급 일이 되기 전까지는 명예입니다. 부하에 이름을 붙이십시오.",
      },
    ],
    stressTitle: { en: "Stress & growth", ko: "스트레스와 성장" },
    stress: [
      {
        title: { en: "Schedule a mess", ko: "엉망을 일정에 넣기" },
        text: {
          en: "Once a week, leave something 90% done on purpose. Practice ending without polishing the last edge.",
          ko: "일주일에 한 번, 일부러 90%에서 멈추십시오. 마지막 모서리를 다듬지 않고 끝내는 연습.",
        },
      },
      {
        title: { en: "One new input", ko: "새로운 입력 하나" },
        text: {
          en: "You do not need to become abstract. You need one unfamiliar input a week so the system does not calcify.",
          ko: "추상적이 될 필요는 없습니다. 체계가 굳지 않도록 주에 낯선 입력 하나면 됩니다.",
        },
      },
      {
        title: { en: "One audible preference", ko: "소리 나는 선호 하나" },
        text: {
          en: "A single spoken preference per meeting keeps you in the room you are already holding together.",
          ko: "회의마다 소리 낸 선호 하나가, 이미 붙들고 있는 방에 당신을 남겨 둡니다.",
        },
      },
      {
        title: { en: "Leave a sensor on", ko: "센서 하나를 켜 두기" },
        text: {
          en: "Ask one trusted person what you are not seeing. Your calm can skip a quiet crack.",
          ko: "신뢰하는 한 사람에게 당신이 못 보는 것을 물으십시오. 평정이 작은 균열을 건너뛸 수 있습니다.",
        },
      },
      {
        title: { en: "Name the infrastructure", ko: "기반 시설에 이름 붙이기" },
        text: {
          en: "If the week runs because you run it, say so. Duty that is invisible becomes duty that is endless.",
          ko: "당신이 돌려서 일주일이 돌아간다면, 그렇게 말하십시오. 보이지 않는 의무는 끝없는 의무가 됩니다.",
        },
      },
    ],
  },
  community: {
    title: { en: "What the web says about this shape", ko: "이 모양에 대해 웹이 말하는 것" },
    lead: {
      en: "The original test page describes each slider. It does not describe the chord. These readings come from SimilarMinds, Personality NFT, and the Global 5 / MBTI correlation tables — the places people actually argue about RCOAN.",
      ko: "원본 테스트 페이지는 슬라이더를 설명합니다. 화음을 설명하지는 않습니다. 아래 읽기는 SimilarMinds, Personality NFT, Global 5 · MBTI 상관 표에서 왔습니다. 사람들이 RCOAN을 실제로 논하는 곳입니다.",
    },
    items: [
      {
        source: "SimilarMinds Global 5",
        sourceNote: { en: "Type base rates and trait cloud", ko: "유형 비율과 특성 구름" },
        quote: {
          en: "RCOAN: about 2.7% of women, 3.3% of men. Organized, level emotions, thinks before acting, punctual, honest, averse to crowds, usually happy, does not like small talk.",
          ko: "RCOAN: 여성 약 2.7%, 남성 약 3.3%. 정돈되고, 감정이 평평하며, 행동 전에 생각하고, 시간을 지키며, 정직하고, 군중을 피하며, 대체로 행복하고, 스몰토크를 싫어합니다.",
        },
        take: {
          en: "Their adjective cloud also says unadventurous, not curious, socially unskilled. Keep the useful center: private, prepared, calm in crisis, realistic. Throw out the insult pile. Emotionality 16 and Cheerfulness 17 are not ‘unskilled.’ They are a small-room instrument.",
          ko: "형용사 구름은 모험 없음, 호기심 없음, 사회적 서툼도 말합니다. 쓸모 있는 중심만 남기십시오. 사적, 준비됨, 위기에서 차분, 현실적. 모욕 더미는 버리십시오. 감정성 16과 쾌활함 17은 서툼이 아닙니다. 작은 방의 악기입니다.",
        },
      },
      {
        source: "SimilarMinds correlations",
        sourceNote: { en: "Global 5 to Jung / MBTI", ko: "Global 5와 MBTI" },
        quote: {
          en: "ISFJ maps to RCOAN and RLOAN. INFJ maps to RCOAI and RLOAI.",
          ko: "ISFJ는 RCOAN과 RLOAN에 대응합니다. INFJ는 RCOAI와 RLOAI에 대응합니다.",
        },
        take: {
          en: "That is the clean contrast with the other featured report. Same reserved + accommodating letters. Different weather (calm versus limbic) and different world (concrete versus imaginative). Guardian, not Diplomat — except the ear for feeling.",
          ko: "다른 추천 리포트와의 깨끗한 대조입니다. 같은 내향 + 배려 글자. 다른 날씨(차분 대 민감), 다른 세계(구체 대 상상). 외교관이 아니라 수호자입니다. 감정을 듣는 귀만 빼고.",
        },
      },
      {
        source: "Personality NFT",
        sourceNote: { en: "RCOAN SLOAN type", ko: "RCOAN SLOAN 유형" },
        quote: {
          en: "Reserved, calm, organized, accommodating, non-curious. Compatible types share order and a concrete world.",
          ko: "내향, 차분, 정돈, 배려, 현실. 궁합이 맞는 유형은 정돈과 구체적인 세계를 공유합니다.",
        },
        take: {
          en: "Use this as a room description, not a destiny. Your Emotionality 16 is the door. A slightly more open partner or colleague is ballast, not a demolition of the system.",
          ko: "운명이 아니라 방의 설명으로 쓰십시오. 감정성 16이 문입니다. 조금 더 열린 파트너나 동료는 체계의 철거가 아니라 밸러스트입니다.",
        },
      },
      {
        source: "Enneagram analog",
        sourceNote: { en: "A loose map, not a typed result", ko: "느슨한 지도, 유형 결과가 아님" },
        quote: {
          en: "Principled, composed, allergic to chaos — closer to 1w9 or a calm 6 than to a 4.",
          ko: "원칙적이고 차분하며 혼란을 싫어합니다. 4번보다 1w9나 차분한 6번에 가깝습니다.",
        },
        take: {
          en: "1w9 is the reformer who keeps the peace. That maps onto Morality 20, Caution 20, and low anger. Wear it as a story. Do not file it as law.",
          ko: "1w9는 평화를 지키는 개혁가입니다. 도덕성 20, 신중 20, 낮은 분노와 겹칩니다. 이야기로 입으십시오. 법칙으로 철하지 마십시오.",
        },
      },
    ],
  },
  sources: {
    title: { en: "Sources", ko: "출처" },
    items: [
      {
        name: "bigfive-test.com IPIP-NEO result",
        href: RCOAN_URL,
      },
      {
        name: "SimilarMinds — RCOAN Global 5",
        href: "https://similarminds.com/global5/rcoan.html",
      },
      {
        name: "Personality NFT — RCOAN SLOAN type",
        href: "https://personalitynft.com/personality/traits/big-5/sloan/rcoan/",
      },
      {
        name: "SimilarMinds — Global 5 to Jung/MBTI correlations",
        href: "https://research.similarminds.com/global5/g5-jung.html",
      },
      {
        name: "Johnson 120 IPIP-NEO-PI-R",
        href: "https://github.com/rubynor/bigfive-web",
      },
    ],
  },
};
