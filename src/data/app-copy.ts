import type { Tx } from "@/lib/i18n";

export const appUi = {
  takeTest: { en: "Take the test", ko: "테스트 시작" },
  continueTest: { en: "Continue test", ko: "이어서 하기" },
  importLink: { en: "Paste a result link", ko: "결과 링크 붙이기" },
  importPlaceholder: {
    en: "https://bigfive-test.com/result/…",
    ko: "https://bigfive-test.com/result/…",
  },
  importAction: { en: "Open report", ko: "리포트 열기" },
  importing: { en: "Reading scores…", ko: "점수를 읽는 중…" },
  importError: {
    en: "Could not read that result. Check the link, or take the test here.",
    ko: "그 결과를 읽지 못했습니다. 링크를 확인하거나, 여기서 테스트를 보세요.",
  },
  featured: { en: "Featured reports", ko: "추천 리포트" },
  compare: { en: "Compare the two", ko: "둘을 비교" },
  home: { en: "Home", ko: "홈" },
  inventoryNote: {
    en: "120 items from Johnson’s open IPIP-NEO-PI-R. About ten minutes. Nothing is uploaded except what you choose to share.",
    ko: "Johnson의 공개 IPIP-NEO-PI-R 120문항. 약 십 분. 당신이 공유하기로 한 것 외에는 올라가지 않습니다.",
  },
  questionOf: { en: "Question", ko: "문항" },
  of: { en: "of", ko: " / " },
  back: { en: "Back", ko: "이전" },
  next: { en: "Next", ko: "다음" },
  seeReport: { en: "See the report", ko: "리포트 보기" },
  scoring: { en: "Scoring…", ko: "채점 중…" },
  unanswered: {
    en: "Answer this item to continue.",
    ko: "계속하려면 이 문항에 답하십시오.",
  },
  restart: { en: "Start over", ko: "처음부터" },
  restartConfirm: {
    en: "Clear saved answers and start again?",
    ko: "저장된 답을 지우고 다시 시작할까요?",
  },
  notFoundTitle: { en: "No report for this link", ko: "이 링크의 리포트가 없습니다" },
  notFoundBody: {
    en: "The id may be incomplete, or the imported page did not contain 30 facet scores.",
    ko: "아이디가 불완전하거나, 가져온 페이지에 30개 하위 점수가 없었습니다.",
  },
  takeOwn: { en: "Take your own test", ko: "직접 테스트 보기" },
  importedFrom: { en: "Imported from", ko: "가져온 곳" },
  officialInventory: {
    en: "Scored with the official Johnson 120 calculator.",
    ko: "공식 Johnson 120 계산기로 채점했습니다.",
  },
};

export const homeCopy = {
  kicker: { en: "Inner Atlas", ko: "이너 아틀라스" },
  title: {
    en: "A personality report that reads the chord, not just the sliders.",
    ko: "슬라이더만이 아니라 화음을 읽는 성격 리포트.",
  },
  lead: {
    en: "Take the open-source Big Five inventory here, or paste a bigfive-test.com result. You get a type name, the 30-facet fingerprint, and a reading of the contradictions.",
    ko: "여기서 오픈 소스 빅파이브 문항을 보거나, bigfive-test.com 결과를 붙이십시오. 유형 이름, 30개 하위 특성의 지문, 그리고 모순에 대한 읽기를 받습니다.",
  },
  testCardTitle: { en: "Take the 120-item test", ko: "120문항 테스트" },
  testCardBody: {
    en: "Johnson’s IPIP-NEO-PI-R, the same inventory behind bigfive-test.com. English and Korean. Answers stay in this browser until you finish.",
    ko: "bigfive-test.com 뒤에 있는 것과 같은 Johnson IPIP-NEO-PI-R. 영어와 한국어. 답이 끝날 때까지 이 브라우저에 남습니다.",
  },
  importCardTitle: { en: "Already have a result?", ko: "이미 결과가 있나요?" },
  importCardBody: {
    en: "Paste a bigfive-test.com result link. Known ids open a hand-written report. Others are scored into the same atlas.",
    ko: "bigfive-test.com 결과 링크를 붙이십시오. 아는 아이디는 손으로 쓴 리포트를 엽니다. 나머지는 같은 아틀라스로 채점됩니다.",
  },
  featuredLead: {
    en: "Two real results, read in full. Same cheerful-introvert honesty. Opposite weather, opposite desks.",
    ko: "실제 결과 두 개, 끝까지 읽음. 같은 쾌활한 내향의 정직. 반대 날씨, 반대 책상.",
  },
};

export const compareCopy = {
  title: { en: "Two rooms, one instrument", ko: "두 개의 방, 하나의 악기" },
  lead: {
    en: "Both profiles are reserved, privately cheerful, and morally strict. One rehearses risk and postpones. The other stays even and closes the loop.",
    ko: "두 프로필 모두 내향적이고, 사적으로 밝으며, 도덕적으로 엄격합니다. 한쪽은 위험을 리허설하고 미룹니다. 다른 쪽은 평정을 지키고 고리를 닫습니다.",
  } satisfies Tx,
};
