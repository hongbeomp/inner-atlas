import type { Domain, DomainId } from "@/data/profile";
import { domainCopy, facetCopy, ui } from "@/data/copy";
import type { Tx } from "@/lib/i18n";
import { sloanFromDomains } from "@/lib/bigfive/sloan";
import { domainMap, facetMap, signatureNotes } from "@/lib/bigfive/score";

export type ReportModel = {
  id: string;
  kind: "featured" | "generated";
  sourceUrl?: string;
  domains: Domain[];
  signatureHigh: { id: string; score: number }[];
  signatureLow: { id: string; score: number }[];
  hero: {
    kicker: Tx;
    name: Tx;
    code: string;
    role: Tx;
    tagline: Tx;
    rarity: Tx;
    nearby: Tx;
    letters: Array<{ letter: string; name: Tx; meaning: Tx }>;
  };
  portrait: {
    title: Tx;
    lead: Tx;
    paragraphs: Tx[];
    rememberTitle: Tx;
    remember: Tx[];
  };
  domainReads: Record<
    DomainId,
    { site: Tx; fit: Tx; yourRead: Tx; highLooks: string[] }
  >;
  facetYou: Record<string, Tx>;
  tensions: {
    title: Tx;
    lead: Tx;
    items: Array<{ title: Tx; a: Tx; b: Tx; text: Tx }>;
  };
  strengths: {
    title: Tx;
    strengthsTitle: Tx;
    frictionTitle: Tx;
    strengths: Array<{ title: Tx; text: Tx }>;
    frictions: Array<{ title: Tx; text: Tx }>;
  };
  life: {
    title: Tx;
    workTitle: Tx;
    workLead: Tx;
    workGoodTitle: Tx;
    workPoorTitle: Tx;
    workGood: Array<{ title: Tx; match: number; text: Tx }>;
    workPoor: Array<{ title: Tx; text: Tx }>;
    workEnvTitle: Tx;
    workEnv: Tx[];
    loveTitle: Tx;
    love: Tx[];
    friendsTitle: Tx;
    friends: Tx[];
    stressTitle: Tx;
    stress: Array<{ title: Tx; text: Tx }>;
  };
  community?: {
    title: Tx;
    lead: Tx;
    items: Array<{ source: string; sourceNote: Tx; quote: Tx; take: Tx }>;
  };
  sources: { title: Tx; items: Array<{ name: string; href: string }> };
};

const RARITY: Record<string, Tx> = {
  RLOAI: {
    en: "About 2–3% of people share this SLOAN pattern.",
    ko: "이 SLOAN 패턴을 가진 사람은 대략 2–3%입니다.",
  },
  RCOAN: {
    en: "About 3% of people share this SLOAN pattern.",
    ko: "이 SLOAN 패턴을 가진 사람은 대략 3%입니다.",
  },
};

const NEARBY: Record<string, Tx> = {
  RLOAI: {
    en: "Closest popular maps: INFJ · Enneagram 6w5",
    ko: "가까운 유형 지도: INFJ · 에니어그램 6w5",
  },
  RCOAN: {
    en: "Closest popular maps: ISFJ · Enneagram 1w9",
    ko: "가까운 유형 지도: ISFJ · 에니어그램 1w9",
  },
  RCOAI: {
    en: "Closest popular maps: INFJ · a calmer Diplomat",
    ko: "가까운 유형 지도: INFJ · 더 차분한 외교관",
  },
  RLOAN: {
    en: "Closest popular maps: ISFJ · a more anxious Guardian",
    ko: "가까운 유형 지도: ISFJ · 더 불안한 수호자",
  },
};

function nearbyFor(code: string): Tx {
  return (
    NEARBY[code] ?? {
      en: "SLOAN is a five-letter overlay on Big Five, not a clinical type.",
      ko: "SLOAN은 빅파이브 위의 다섯 글자 오버레이이며, 임상 유형이 아닙니다.",
    }
  );
}

function looksFor(domain: Domain): string[] {
  const highs = domain.facets
    .filter((facet) => facet.score >= 14)
    .map((facet) => facetCopy[facet.id]?.name.en ?? facet.id);
  const lows = domain.facets
    .filter((facet) => facet.score <= 9)
    .map((facet) => `Low ${facetCopy[facet.id]?.name.en ?? facet.id}`);
  return [...highs, ...lows].slice(0, 4);
}

function genericFacetYou(id: string, score: number, level: Domain["level"]): Tx {
  const name = facetCopy[id]?.name;
  if (level === "high") {
    return {
      en: `${name?.en ?? id} is elevated at ${score}/20. This is one of the louder notes in the profile.`,
      ko: `${name?.ko ?? id}은(는) ${score}/20으로 높습니다. 이 프로필에서 큰 음 중 하나입니다.`,
    };
  }
  if (level === "low") {
    return {
      en: `${name?.en ?? id} is low at ${score}/20. This is a quiet or resisted part of the wiring.`,
      ko: `${name?.ko ?? id}은(는) ${score}/20으로 낮습니다. 배선에서 조용하거나 저항하는 부분입니다.`,
    };
  }
  return {
    en: `${name?.en ?? id} sits near the middle at ${score}/20. It is available, not defining.`,
    ko: `${name?.ko ?? id}은(는) ${score}/20으로 가운데 가깝습니다. 쓸 수 있지만 성격을 정의하지는 않습니다.`,
  };
}

function domainRead(domain: Domain): ReportModel["domainReads"][DomainId] {
  const copy = domainCopy[domain.id];
  const value = Math.round((domain.score / domain.max) * 100);
  const peaks = domain.facets
    .slice()
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((facet) => `${facetCopy[facet.id].name.en} ${facet.score}`)
    .join(", ");
  const dips = domain.facets
    .slice()
    .sort((a, b) => a.score - b.score)
    .slice(0, 2)
    .map((facet) => `${facetCopy[facet.id].name.en} ${facet.score}`)
    .join(", ");

  const site: Tx =
    domain.level === "high"
      ? {
          en: `The inventory calls this high (${domain.score}/120). ${copy.blurb.en}`,
          ko: `이 목록은 이 점수를 높음으로 봅니다 (${domain.score}/120). ${copy.blurb.ko}`,
        }
      : domain.level === "low"
        ? {
            en: `The inventory calls this low (${domain.score}/120). ${copy.blurb.en}`,
            ko: `이 목록은 이 점수를 낮음으로 봅니다 (${domain.score}/120). ${copy.blurb.ko}`,
          }
        : {
            en: `This domain sits near typical (${domain.score}/120). ${copy.blurb.en}`,
            ko: `이 영역은 전형 근처에 있습니다 (${domain.score}/120). ${copy.blurb.ko}`,
          };

  return {
    site,
    fit: {
      en: `On the ruler this is ${value}% of the scale. The interesting split is ${peaks} against ${dips}.`,
      ko: `자 위에서는 척도의 ${value}%입니다. 흥미로운 분열은 ${peaks} 대 ${dips}입니다.`,
    },
    yourRead: {
      en: `${copy.alias.en} is ${ui[domain.level].en.toLowerCase()} here. Read the facets before you take the headline.`,
      ko: `${copy.alias.ko}은(는) 여기서 ${ui[domain.level].ko}입니다. 헤드라인보다 하위 특성을 먼저 읽으십시오.`,
    },
    highLooks: looksFor(domain),
  };
}

function tensionsFor(domains: Domain[]): ReportModel["tensions"]["items"] {
  const f = facetMap(domains);
  const items: ReportModel["tensions"]["items"] = [];
  const pair = (
    title: Tx,
    aId: string,
    bId: string,
    text: Tx,
    pred: boolean,
  ) => {
    if (!pred) return;
    items.push({
      title,
      a: {
        en: `${facetCopy[aId].name.en} ${f[aId].score}`,
        ko: `${facetCopy[aId].name.ko} ${f[aId].score}`,
      },
      b: {
        en: `${facetCopy[bId].name.en} ${f[bId].score}`,
        ko: `${facetCopy[bId].name.ko} ${f[bId].score}`,
      },
      text,
    });
  };

  pair(
    { en: "The cheerful introvert", ko: "쾌활한 내향인" },
    "cheerfulness",
    "gregariousness",
    {
      en: "Positive emotion is available. A crowded room is not. People who only meet you in groups will under-guess the brightness.",
      ko: "긍정 감정은 있습니다. 붐비는 방은 아닙니다. 그룹에서만 만난 사람은 밝기를 낮게 짐작합니다.",
    },
    f.cheerfulness.score >= 14 && f.gregariousness.score <= 10,
  );
  pair(
    { en: "The quiet explorer", ko: "조용한 탐험가" },
    "adventurousness",
    "excitementSeeking",
    {
      en: "You want new terrain with a low pulse — a different street, not a louder Friday.",
      ko: "맥박이 낮은 새로운 지형을 원합니다. 더 시끄러운 금요일이 아니라 다른 거리.",
    },
    f.adventurousness.score >= 13 && f.excitementSeeking.score <= 11,
  );
  pair(
    { en: "The principled skeptic", ko: "원칙 있는 회의주의자" },
    "morality",
    "trust",
    {
      en: "You tell the truth and keep the door on the chain. Fairness is not the same as softness.",
      ko: "진실을 말하고 문에는 체인을 겁니다. 공정과 부드러움은 다릅니다.",
    },
    f.morality.score >= 16 && (f.trust.score <= 12 || f.sympathy.score <= 11),
  );
  pair(
    { en: "Careful postponement", ko: "신중한 미루기" },
    "cautiousness",
    "selfDiscipline",
    {
      en: "The conscience finishes before the morning does. Another angle can always be found.",
      ko: "양심은 아침보다 먼저 끝납니다. 각도는 언제나 하나 더 있습니다.",
    },
    f.cautiousness.score >= 16 && (f.selfDiscipline.score <= 10 || f.orderliness.score <= 10),
  );
  pair(
    { en: "The closed loop", ko: "닫힌 고리" },
    "orderliness",
    "cautiousness",
    {
      en: "Order, duty, and caution sit near the ceiling. Chaos is not charming; it is a problem to close. The cost is rigidity.",
      ko: "정돈, 의무, 신중이 천장 근처입니다. 혼란은 매력이 아니라 닫아야 할 문제입니다. 대가는 경직입니다.",
    },
    f.orderliness.score >= 16 && f.cautiousness.score >= 16 && f.selfDiscipline.score >= 16,
  );
  pair(
    { en: "Vigilant, not indulgent", ko: "방종이 아닌 경계" },
    "anxiety",
    "immoderation",
    {
      en: "The alarm is loud. The pantry is not raided. This is a watchtower, not a binge.",
      ko: "경보는 큽니다. 식료품 저장실은 털리지 않습니다. 폭식이 아니라 망루입니다.",
    },
    f.anxiety.score >= 14 && f.immoderation.score <= 10,
  );
  pair(
    { en: "Feeling without fantasy", ko: "환상 없는 감정" },
    "emotionality",
    "imagination",
    {
      en: "You read the room, not the theory. People feel seen. Whiteboards do not.",
      ko: "이론이 아니라 방을 읽습니다. 사람은 이해받는 느낌을 받고, 화이트보드는 아닙니다.",
    },
    f.emotionality.score >= 14 && f.imagination.score <= 8 && f.intellect.score <= 8,
  );
  pair(
    { en: "Feeling-rich, voice-quiet", ko: "느낌은 많고 목소리는 작다" },
    "emotionality",
    "assertiveness",
    {
      en: "You know what you feel and often do not put it on the table.",
      ko: "무엇을 느끼는지는 알고, 테이블 위에 잘 올리지 않습니다.",
    },
    f.emotionality.score >= 14 && f.assertiveness.score <= 10 && items.length < 6,
  );

  if (items.length === 0) {
    const notes = signatureNotes(domains, 1);
    const high = notes.high[0];
    const low = notes.low[0];
    if (high && low) {
      items.push({
        title: { en: "A split in the profile", ko: "프로필의 균열" },
        a: {
          en: `${facetCopy[high.id].name.en} ${high.score}`,
          ko: `${facetCopy[high.id].name.ko} ${high.score}`,
        },
        b: {
          en: `${facetCopy[low.id].name.en} ${low.score}`,
          ko: `${facetCopy[low.id].name.ko} ${low.score}`,
        },
        text: {
          en: "The interesting part of a Big Five report is rarely the average. It is the facet that refuses the average.",
          ko: "빅파이브 리포트에서 흥미로운 부분은 평균이 아닙니다. 평균을 거부하는 하위 특성입니다.",
        },
      });
    }
  }

  return items.slice(0, 6);
}

function portraitFor(domains: Domain[], sloan: ReturnType<typeof sloanFromDomains>): ReportModel["portrait"] {
  const d = domainMap(domains);
  const f = facetMap(domains);
  const lead: Tx = {
    en: `${sloan.type.name.en} is not a costume. It is five sliders that happen to stack this way: ${d.neuroticism.level} sensitivity, ${d.extraversion.level} social voltage, ${d.openness.level} inner landscape, ${d.agreeableness.level} cooperation, and ${d.conscientiousness.level} directed will.`,
    ko: `${sloan.type.name.ko}은(는) 분장이 아닙니다. 다섯 슬라이더가 이렇게 쌓인 것입니다. ${d.neuroticism.level === "high" ? "높은" : d.neuroticism.level === "low" ? "낮은" : "보통"} 민감성, ${d.extraversion.level === "high" ? "높은" : d.extraversion.level === "low" ? "낮은" : "보통"} 사회적 전압, ${d.openness.level === "high" ? "높은" : d.openness.level === "low" ? "낮은" : "보통"} 내면, ${d.agreeableness.level === "high" ? "높은" : d.agreeableness.level === "low" ? "낮은" : "보통"} 협력, ${d.conscientiousness.level === "high" ? "높은" : d.conscientiousness.level === "low" ? "낮은" : "보통"} 의지.`,
  };

  const paragraphs: Tx[] = [
    {
      en:
        d.extraversion.level === "low" && f.cheerfulness.score >= 14
          ? "Five rooms can be quiet while the inner weather stays bright. You are not a flat-affect introvert. You are a privately sunny person with a locked front door."
          : d.extraversion.level === "low"
            ? "Energy comes from solitude and a few known people. Groups cost more than they pay."
            : "People charge you. Silence is a tool, not a home.",
      ko:
        d.extraversion.level === "low" && f.cheerfulness.score >= 14
          ? "다섯 방이 조용해도 안의 날씨는 밝을 수 있습니다. 감정이 납작한 내향인이 아닙니다. 현관은 잠겨 있고 집 안은 밝은 사람입니다."
          : d.extraversion.level === "low"
            ? "에너지는 고독과 아는 몇 사람에게서 옵니다. 그룹은 주는 것보다 비용이 큽니다."
            : "사람이 충전합니다. 침묵은 집이 아니라 도구입니다.",
    },
    {
      en:
        d.neuroticism.level === "high"
          ? "The nervous system is an early-warning radio. Feelings arrive early and stay loud. That is costly when it never clocks off, and useful when a team needs someone who sees the crack."
          : d.neuroticism.level === "low"
            ? "You stay even when the room is not. Stress does not own the day. People will borrow your calm — do not skip the feeling they are still having."
            : "You feel enough to stay informed, not enough to drown in it.",
      ko:
        d.neuroticism.level === "high"
          ? "신경계는 조기 경보 라디오입니다. 감정은 빨리 도착하고 오래 남습니다. 꺼지지 않으면 비싸고, 균열이 보여야 하는 팀에서는 쓸모 있습니다."
          : d.neuroticism.level === "low"
            ? "방이 흔들려도 평정을 지킵니다. 스트레스가 하루를 소유하지 않습니다. 사람들은 당신의 침착을 빌립니다. 상대가 아직 느끼는 것을 건너뛰지 마십시오."
            : "가라앉지 않을 만큼만 느끼고, 상황을 파악할 만큼은 느낍니다.",
    },
    {
      en:
        d.openness.level === "high"
          ? "Ideas are a habitat. You furnish a thin day with image, feeling, and the unfamiliar path."
          : d.openness.level === "low" && f.emotionality.score >= 14
            ? "You are not abstract for sport. You still feel other people in high definition. Practical, and emotionally literate."
            : d.openness.level === "low"
              ? "You prefer the concrete, the proven, the thing that still works on Tuesday."
              : "Curiosity shows up when it is useful, not as a lifestyle.",
      ko:
        d.openness.level === "high"
          ? "아이디어가 서식지입니다. 얇은 하루에 이미지와 느낌, 낯선 길을 들입니다."
          : d.openness.level === "low" && f.emotionality.score >= 14
            ? "추상을 취미로 삼지는 않습니다. 다만 다른 사람을 고화질로 느낍니다. 실용적이고, 감정에 문해합니다."
            : d.openness.level === "low"
              ? "구체적이고 검증된 것, 화요일에도 작동하는 것을 선호합니다."
              : "호기심은 생활양식이 아니라, 쓸모 있을 때 나타납니다.",
    },
    {
      en:
        d.agreeableness.level === "high" && f.morality.score >= 16
          ? "You help because it is right. Harmony matters — without handing over the keys."
          : d.agreeableness.level === "high"
            ? "Other people’s comfort is not optional for you."
            : "You would rather be accurate than agreeable.",
      ko:
        d.agreeableness.level === "high" && f.morality.score >= 16
          ? "옳아서 돕습니다. 조화는 중요합니다. 열쇠는 넘기지 않습니다."
          : d.agreeableness.level === "high"
            ? "다른 사람의 편안함은 선택 사항이 아닙니다."
            : "맞추기보다 정확한 쪽을 택합니다.",
    },
    {
      en:
        f.cautiousness.score >= 16 && f.selfDiscipline.score <= 10
          ? "You write the careful plan, then stare at the first step. Caution is a gift that turns into a trap when it replaces starting."
          : d.conscientiousness.level === "high"
            ? "You finish what you start, and you start what matters. Systems soothe you."
            : "Structure is a costume you can wear, not always a native language.",
      ko:
        f.cautiousness.score >= 16 && f.selfDiscipline.score <= 10
          ? "신중한 계획을 써 놓고 첫 단계를 바라봅니다. 신중함은 선물이지만, 시작을 대신하면 덫이 됩니다."
          : d.conscientiousness.level === "high"
            ? "시작한 것을 끝내고, 중요한 것을 시작합니다. 체계가 마음을 가라앉힙니다."
            : "구조는 입을 수 있는 옷이지, 언제나 모국어는 아닙니다.",
    },
  ];

  return {
    title: { en: "The portrait", ko: "초상" },
    lead,
    paragraphs,
    rememberTitle: { en: "If you remember three things", ko: "이것만 기억한다면" },
    remember: [
      {
        en: sloan.type.tagline.en,
        ko: sloan.type.tagline.ko,
      },
      {
        en: "Read the 30 facets before you wear the five letters. The person lives in the splits.",
        ko: "다섯 글자를 입기 전에 30개 하위 특성을 읽으십시오. 사람은 분열 속에 있습니다.",
      },
      {
        en: "This is a reading of scores, not a cage. Traits are sliders.",
        ko: "점수에 대한 읽기이지, 감옥이 아닙니다. 특성은 슬라이더입니다.",
      },
    ],
  };
}

function strengthsFor(domains: Domain[]): ReportModel["strengths"] {
  const d = domainMap(domains);
  const f = facetMap(domains);
  const strengths: ReportModel["strengths"]["strengths"] = [];
  const frictions: ReportModel["strengths"]["frictions"] = [];

  if (d.neuroticism.level === "high") {
    strengths.push({
      title: { en: "Risk intelligence", ko: "위험 지능" },
      text: {
        en: "You see the break before it happens. Phrase it as prevention, not weather.",
        ko: "금이 가기 전에 봅니다. 날씨가 아니라 예방으로 말하십시오.",
      },
    });
    frictions.push({
      title: { en: "Freeze under load", ko: "부하에서 얼어붙기" },
      text: {
        en: "Pressure can blank the screen. Pre-decide the first move for crunch hours.",
        ko: "압박이 화면을 하얗게 만들 수 있습니다. 바쁜 시간을 위한 첫 수를 미리 정하십시오.",
      },
    });
  } else {
    strengths.push({
      title: { en: "Calm under load", ko: "부하 속의 평정" },
      text: {
        en: "You keep a map when other people lose theirs. That is a real public good.",
        ko: "다른 사람이 지도를 잃을 때 당신은 지도를 지킵니다. 실제 공공재입니다.",
      },
    });
    frictions.push({
      title: { en: "A quiet signal missed", ko: "놓친 작은 신호" },
      text: {
        en: "Low sensitivity can skip a feeling that still matters. Ask one trusted person what you are not seeing.",
        ko: "낮은 민감성은 아직 중요한 느낌을 건너뛸 수 있습니다. 신뢰하는 한 사람에게 당신이 못 보는 것을 물으십시오.",
      },
    });
  }

  if (f.morality.score >= 16) {
    strengths.push({
      title: { en: "Unforced honesty", ko: "애쓰지 않는 정직" },
      text: {
        en: "People relax around your words. That is rare social capital.",
        ko: "사람들이 당신의 말 옆에서 긴장을 풉니다. 드문 사회적 자본입니다.",
      },
    });
  }
  if (d.openness.level === "high") {
    strengths.push({
      title: { en: "A furnished inner life", ko: "가구가 있는 내면" },
      text: {
        en: "You can make meaning when the outer day is thin.",
        ko: "바깥하루가 얇을 때에도 의미를 만들 수 있습니다.",
      },
    });
  } else {
    strengths.push({
      title: { en: "Practical hands", ko: "실용적인 손" },
      text: {
        en: "You keep the thing that works on Tuesday. Spectacle does not impress you.",
        ko: "화요일에도 작동하는 것을 지킵니다. 구경거리에는 감탄하지 않습니다.",
      },
    });
  }
  if (d.conscientiousness.level === "high") {
    strengths.push({
      title: { en: "Closed loops", ko: "닫힌 고리" },
      text: {
        en: "Duty lands. People experience you as someone who finishes.",
        ko: "의무가 내려앉습니다. 사람들은 당신을 끝내는 사람으로 경험합니다.",
      },
    });
  }
  if (f.cheerfulness.score >= 14 && d.extraversion.level === "low") {
    strengths.push({
      title: { en: "Private brightness", ko: "사적인 밝음" },
      text: {
        en: "You can recover without an audience. That is durable.",
        ko: "관객 없이도 회복할 수 있습니다. 오래갑니다.",
      },
    });
  }

  if (f.cautiousness.score >= 16 && f.selfDiscipline.score <= 10) {
    frictions.push({
      title: { en: "Elegant delay", ko: "우아한 지연" },
      text: {
        en: "Another check, another angle, then the day is gone.",
        ko: "점검 한 번 더, 각도 하나 더, 그리고 하루가 사라집니다.",
      },
    });
  }
  if (f.orderliness.score >= 18 && f.cautiousness.score >= 18) {
    frictions.push({
      title: { en: "A perfect system as a cage", ko: "우리가 된 완벽한 체계" },
      text: {
        en: "A good-enough plan may never ship if a better one is still imaginable.",
        ko: "더 나은 계획이 떠오르면 괜찮은 계획은 출발하지 못할 수 있습니다.",
      },
    });
  }
  if (f.assertiveness.score <= 9 && f.cooperation.score >= 15) {
    frictions.push({
      title: { en: "A voice that yields", ko: "양보하는 목소리" },
      text: {
        en: "Easy to work with. Easy to overlook. Resentment grows in that soil.",
        ko: "함께 일하기는 쉽고 알아보기는 어렵습니다. 원망은 그 흙에서 자랍니다.",
      },
    });
  }

  return {
    title: { en: "Strengths & friction", ko: "강점과 마찰" },
    strengthsTitle: { en: "What this wiring does well", ko: "이 배선이 잘하는 일" },
    frictionTitle: { en: "Where it rubs", ko: "마찰이 나는 곳" },
    strengths: strengths.slice(0, 6),
    frictions: frictions.slice(0, 6),
  };
}

function lifeFor(domains: Domain[]): ReportModel["life"] {
  const d = domainMap(domains);
  const f = facetMap(domains);
  const workGood: ReportModel["life"]["workGood"] = [];
  const workPoor: ReportModel["life"]["workPoor"] = [];

  if (d.openness.level === "high" && d.extraversion.level === "low") {
    workGood.push({
      title: { en: "Writer, editor, designer", ko: "작가, 편집, 디자인" },
      match: 90,
      text: {
        en: "Imagination and solitude are the job. A real deadline turns sensitivity into fuel.",
        ko: "상상과 고독이 업무입니다. 진짜 마감은 민감성을 연료로 바꿉니다.",
      },
    });
  }
  if (d.conscientiousness.level === "high" && d.openness.level === "low") {
    workGood.push({
      title: { en: "Operations, quality, stewardship", ko: "운영, 품질, 관리" },
      match: 93,
      text: {
        en: "Craft with a proven method. You close loops other people leave ajar.",
        ko: "검증된 방법의 장인 일. 남이 열어 둔 고리를 닫습니다.",
      },
    });
  }
  if (d.conscientiousness.level === "high") {
    workGood.push({
      title: { en: "Analyst who prevents failure", ko: "실패를 막는 분석가" },
      match: 86,
      text: {
        en: "Jobs that pay you to notice the crack: standards, review, risk, archives.",
        ko: "균열을 보는 일에 돈을 받는 직업. 기준, 검토, 리스크, 기록.",
      },
    });
  }
  if (d.agreeableness.level === "high" && d.extraversion.level === "low") {
    workGood.push({
      title: { en: "Counsel and one-to-one teaching", ko: "상담과 일대일 가르침" },
      match: 84,
      text: {
        en: "You help from principle and precision, in a small room.",
        ko: "작은 방에서, 원칙과 정밀함으로 돕습니다.",
      },
    });
  }
  if (d.neuroticism.level === "low" && d.conscientiousness.level === "high") {
    workGood.push({
      title: { en: "Crisis coordination", ko: "위기 조율" },
      match: 82,
      text: {
        en: "High-stakes calm. The room can shake. You keep the list.",
        ko: "높은 이해관계에서의 평정. 방은 흔들릴 수 있습니다. 당신은 목록을 지킵니다.",
      },
    });
  }
  if (workGood.length === 0) {
    workGood.push({
      title: { en: "Work that matches the high facets", ko: "높은 하위 특성과 맞는 일" },
      match: 80,
      text: {
        en: "Follow the peaks, not the brochure version of a type.",
        ko: "유형 브로슈어가 아니라 정점을 따르십시오.",
      },
    });
  }

  if (d.extraversion.level === "low") {
    workPoor.push({
      title: { en: "Always-on rooms", ko: "꺼지지 않는 방" },
      text: {
        en: "Open offices, event floors, call queues. A daily overdraft.",
        ko: "열린 사무실, 행사 현장, 콜 큐. 매일의 마이너스 통장.",
      },
    });
  }
  if (f.assertiveness.score <= 10) {
    workPoor.push({
      title: { en: "Hard-close sales", ko: "강하게 닫는 영업" },
      text: {
        en: "The role asks you to perform hunger you do not feel.",
        ko: "직무는 느껴지지 않는 허기를 연기하라고 합니다.",
      },
    });
  }
  if (d.neuroticism.level === "high") {
    workPoor.push({
      title: { en: "Emergency tempo", ko: "응급의 템포" },
      text: {
        en: "Chaotic launches and crisis floors tax vulnerability as a personality defect.",
        ko: "혼돈의 런칭과 위기 현장은 취약성을 성격 결함처럼 과세합니다.",
      },
    });
  } else if (d.openness.level === "low") {
    workPoor.push({
      title: { en: "Idea theater", ko: "아이디어 극장" },
      text: {
        en: "Brainstorm rooms that never close a loop will bore and irritate you.",
        ko: "고리를 닫지 않는 브레인스토밍 방은 지루하고 짜증납니다.",
      },
    });
  }

  const workEnv: Tx[] = [
    d.extraversion.level === "low"
      ? { en: "Long blocks of uninterrupted work", ko: "끊기지 않는 긴 작업 블록" }
      : { en: "Rooms where talking is part of the job", ko: "말하는 것이 일의 일부인 방" },
    d.conscientiousness.level === "high"
      ? { en: "Clear expectations, a closable loop", ko: "분명한 기대, 닫을 수 있는 고리" }
      : { en: "Room to improvise without shame", ko: "부끄러움 없이 즉흥할 수 있는 방" },
    d.agreeableness.level === "high"
      ? { en: "Fairness as a design constraint, not a slogan", ko: "공정이 구호가 아니라 설계 제약인 곳" }
      : { en: "Permission to be blunt without theater", ko: "연극 없이 직설해도 되는 허가" },
    d.neuroticism.level === "high"
      ? { en: "A manager who treats caution as quality", ko: "신중함을 품질로 보는 관리자" }
      : { en: "High-stakes work that needs a steady pulse", ko: "안정된 맥박이 필요한 높은 이해관계의 일" },
    { en: "Meaning you can defend on a tired day", ko: "피곤한 날에도 변호할 수 있는 의미" },
  ];

  return {
    title: { en: "How this lives", ko: "이 성격이 사는 법" },
    workTitle: { en: "Work", ko: "일" },
    workLead: {
      en:
        d.extraversion.level === "low"
          ? "You do best where meaning, depth, and predictable load matter more than performance energy."
          : "You do best where people and pace are part of the craft, not a tax on it.",
      ko:
        d.extraversion.level === "low"
          ? "공연 에너지보다 의미, 깊이, 예측 가능한 부하가 중요한 곳에서 잘합니다."
          : "사람과 속도가 세금이 아니라 공예의 일부인 곳에서 잘합니다.",
    },
    workGoodTitle: { en: "Stronger fits", ko: "잘 맞는 일" },
    workPoorTitle: { en: "Costly fits", ko: "비싼 일" },
    workGood: workGood.slice(0, 4),
    workPoor: workPoor.slice(0, 3),
    workEnvTitle: { en: "The room that works", ko: "작동하는 방" },
    workEnv,
    loveTitle: { en: "Love", ko: "사랑" },
    love: [
      d.extraversion.level === "low"
        ? {
            en: "You attach slowly and in small numbers. A partner who needs a full social calendar may read preference as rejection.",
            ko: "천천히, 소수와 붙습니다. 꽉 찬 사교 일정을 필요로 하는 상대는 선호를 거절로 읽을 수 있습니다.",
          }
        : {
            en: "You bring energy into the room. Protect recovery so warmth does not become performance.",
            ko: "방에 에너지를 가져옵니다. 온기가 연기가 되지 않도록 회복을 지키십시오.",
          },
      d.agreeableness.level === "high"
        ? {
            en: "You show love as reliability and fairness more than as display. Say the warm sentence out loud anyway.",
            ko: "사랑은 과시보다 신뢰와 공정으로 나타납니다. 따뜻한 문장은 그래도 입 밖으로 꺼내십시오.",
          }
        : {
            en: "You will not fake harmony. That is a gift if the other person wants truth.",
            ko: "조화를 위장하지 않습니다. 상대가 진실을 원한다면 그것은 선물입니다.",
          },
      d.neuroticism.level === "high"
        ? {
            en: "Name the worry before it becomes a case against the relationship.",
            ko: "걱정이 관계에 대한 기소가 되기 전에 이름을 붙이십시오.",
          }
        : {
            en: "Your calm is a gift. Do not use it to skip the feeling the other person is still having.",
            ko: "평정은 선물입니다. 상대가 아직 느끼고 있는 감정을 건너뛰는 데 쓰지 마십시오.",
          },
    ],
    friendsTitle: { en: "Friendship", ko: "우정" },
    friends: [
      d.extraversion.level === "low"
        ? {
            en: "A few close people is the design. Depth over inventory.",
            ko: "가까운 몇 사람은 설계입니다. 목록보다 깊이.",
          }
        : {
            en: "You collect rooms. Keep one friendship that does not require a stage.",
            ko: "방을 모읍니다. 무대가 필요 없는 우정 하나를 지키십시오.",
          },
      f.cheerfulness.score >= 14
        ? {
            en: "The bright mood is real — and it is not infinite social fuel.",
            ko: "밝은 기분은 진짜입니다. 무한한 사교 연료는 아닙니다.",
          }
        : {
            en: "You are easier to trust once known than you are to meet.",
            ko: "만나기보다, 알고 나면 믿기 쉽습니다.",
          },
    ],
    stressTitle: { en: "Stress & growth", ko: "스트레스와 성장" },
    stress: [
      d.neuroticism.level === "high"
        ? {
            title: { en: "Time-box the review", ko: "검토에 시간 상자" },
            text: {
              en: "Write the worry, set a 25-minute pass, then move the artifact. Anxiety is a sensor, not a project manager.",
              ko: "걱정을 적고 25분 패스를 정한 뒤 결과물을 옮기십시오. 불안은 센서이지 프로젝트 매니저가 아닙니다.",
            },
          }
        : {
            title: { en: "Leave a sensor on", ko: "센서 하나를 켜 두기" },
            text: {
              en: "Ask one trusted person what you are not seeing. Low neuroticism can miss a quiet signal.",
              ko: "신뢰하는 한 사람에게 당신이 못 보는 것을 물으십시오. 낮은 신경성은 작은 신호를 놓칠 수 있습니다.",
            },
          },
      f.cautiousness.score >= 16 && f.selfDiscipline.score <= 10
        ? {
            title: { en: "Start times, not more plans", ko: "더 많은 계획이 아니라 시작 시각" },
            text: {
              en: "Put a stupid-small first step on the calendar and honor it as duty.",
              ko: "바보처럼 작은 첫 단계를 달력에 넣고, 의무로 지키십시오.",
            },
          }
        : f.orderliness.score >= 18
          ? {
              title: { en: "Schedule a mess", ko: "엉망을 일정에 넣기" },
              text: {
                en: "Once a week, leave something 90% done on purpose.",
                ko: "일주일에 한 번, 일부러 90%에서 멈추십시오.",
              },
            }
          : {
              title: { en: "One closing ritual", ko: "닫는 의식 하나" },
              text: {
                en: "Pick one thread and write the ending. Open loops become a pile of tabs.",
                ko: "가닥 하나를 골라 결말을 쓰십시오. 열린 고리는 탭 더미가 됩니다.",
              },
            },
      {
        title: { en: "One audible preference", ko: "소리 나는 선호 하나" },
        text: {
          en: "A single spoken preference per meeting keeps you in the room.",
          ko: "회의마다 소리 낸 선호 하나가 당신을 방에 남겨 둡니다.",
        },
      },
    ],
  };
}

export function generateReport(
  domains: Domain[],
  source: { id: string; url?: string; kind?: ReportModel["kind"] },
): ReportModel {
  const sloan = sloanFromDomains(domains);
  const notes = signatureNotes(domains);
  const facetYou = Object.fromEntries(
    domains.flatMap((domain) =>
      domain.facets.map((facet) => [facet.id, genericFacetYou(facet.id, facet.score, facet.level)]),
    ),
  );

  return {
    id: source.id,
    kind: source.kind ?? "generated",
    sourceUrl: source.url,
    domains,
    signatureHigh: notes.high,
    signatureLow: notes.low,
    hero: {
      kicker: { en: "Your personality type", ko: "당신의 성격 유형" },
      name: sloan.type.name,
      code: sloan.code,
      role: sloan.type.role,
      tagline: sloan.type.tagline,
      rarity: RARITY[sloan.code] ?? {
        en: "A less common combination in public SLOAN samples.",
        ko: "공개 SLOAN 표본에서 덜 흔한 조합입니다.",
      },
      nearby: nearbyFor(sloan.code),
      letters: sloan.letters,
    },
    portrait: portraitFor(domains, sloan),
    domainReads: {
      neuroticism: domainRead(domainMap(domains).neuroticism),
      extraversion: domainRead(domainMap(domains).extraversion),
      openness: domainRead(domainMap(domains).openness),
      agreeableness: domainRead(domainMap(domains).agreeableness),
      conscientiousness: domainRead(domainMap(domains).conscientiousness),
    },
    facetYou,
    tensions: {
      title: { en: "Your signature tensions", ko: "당신의 서명 같은 긴장" },
      lead: {
        en: "Domain labels flatten you. The interesting person lives in the contradictions.",
        ko: "영역 라벨은 당신을 납작하게 만듭니다. 흥미로운 사람은 모순 속에 있습니다.",
      },
      items: tensionsFor(domains),
    },
    strengths: strengthsFor(domains),
    life: lifeFor(domains),
    sources: {
      title: { en: "Sources", ko: "출처" },
      items: [
        {
          name: "Johnson 120 IPIP-NEO-PI-R (open inventory)",
          href: "https://github.com/rubynor/bigfive-web",
        },
        {
          name: "IPIP — International Personality Item Pool",
          href: "https://ipip.ori.org/",
        },
        {
          name: "Truity — The Big Five Personality Traits",
          href: "https://www.truity.com/blog/page/big-five-personality-traits",
        },
        ...(source.url ? [{ name: "Imported Big Five result", href: source.url }] : []),
      ],
    },
  };
}
