export type ResultEntry = {
  type: string;
  name: string;
  period: string;
  /** 인물 사진 URL(https://...). 빈 문자열이면 이미지를 표시하지 않음 */
  imageUrl: string;
  /** 한 줄 요약 (대표 인물 카드) */
  tagline: string;
  /** 인물 설명 (전체) */
  desc: string;
  /** 대표 인물 카드용 짧은 설명 2~3줄 */
  descShort: string;
  /** 결과 헤더 한 줄 훅 (✨ 와 함께 표시) */
  summaryLine: string;
  personality: string;
  /** 아이 성향 체크리스트 */
  checklist: string[];
  program: string;
  /** 추천 프로그램 짧은 설명 */
  programBlurb: string;
};

export const results: Record<number, ResultEntry> = {
  1: {
    type: "분석형 전략가",
    name: "이이",
    period: "1536~1584",
    imageUrl: "https://dh.aks.ac.kr/Encyves/wiki/images/thumb/4/4a/%EC%97%AD%EC%82%AC%EC%9D%B8%EB%AC%BC%EC%B4%88%EC%83%81%ED%99%94_%EC%B4%88%EC%83%81_%EC%9D%B4%EC%9D%B4_%ED%91%9C%EC%A4%80%EC%98%81%EC%A0%95.jpg/360px-%EC%97%AD%EC%82%AC%EC%9D%B8%EB%AC%BC%EC%B4%88%EC%83%81%ED%99%94_%EC%B4%88%EC%83%81_%EC%9D%B4%EC%9D%B4_%ED%91%9C%EC%A4%80%EC%98%81%EC%A0%95.jpg",
    tagline: "조선을 대표하는 천재 학자",
    desc: "조선시대 최고의 성리학자 중 한 명으로, 어릴 때부터 매우 뛰어난 재능을 보였으며 국가의 문제를 해결하기 위한 다양한 개혁안을 제시했습니다. 현실적인 사고와 문제 해결 능력이 뛰어난 인물입니다.",
    descShort: "개혁안을 내고 현실적인 해결을 추구했던 성리학자예요. 문제를 구조적으로 풀어내려 한 인물입니다.",
    summaryLine: "논리로 문제를 푸는 타입",
    personality:
      "논리적으로 생각하고 문제를 해결하는 것을 좋아합니다. 구조를 이해하는 데 강점이 있습니다.",
    checklist: [
      "순서와 근거를 먼저 정리하려 해요",
      "‘왜 그럴까?’를 스스로 질문해요",
      "규칙·구조가 보이면 안심하는 편이에요",
    ],
    program: "보령향교 미래학교 코딩 체험",
    programBlurb: "순서와 논리를 활용해 작은 결과물을 완성하며 성취감을 느껴요.",
  },
  2: {
    type: "집요한 탐구자",
    name: "정이",
    period: "1033~1107",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Cheng_Yi.jpg/250px-Cheng_Yi.jpg",
    tagline: "끝까지 파고드는 철학자",
    desc: "중국 송나라의 성리학자로, 사물의 원리를 끝까지 탐구하는 태도를 강조했습니다. 깊이 있는 사고를 통해 학문을 발전시킨 인물입니다.",
    descShort: "원리를 끝까지 파고들며, 깊이 있는 사고로 학문을 넓힌 학자예요.",
    summaryLine: "끝까지 알고 싶은 타입",
    personality: "왜 그런지 끝까지 궁금해하고, 깊이 있게 파고드는 성향이 있습니다.",
    checklist: [
      "한 가지 주제를 오래 붙잡아요",
      "원인·원리를 계속 물어봐요",
      "시행착오를 견디며 파고들어요",
    ],
    program: "보령향교 미래학교 코딩 체험",
    programBlurb: "원리를 이해하고 시도하며 배우는 과정에 몰입하기 좋아요.",
  },
  3: {
    type: "차분한 사색가",
    name: "이황",
    period: "1501~1570",
    imageUrl: "https://i.namu.wiki/i/fKOJESaxq5i-MxOd1Vj_1imEttrkKapCAgIzgrgQrQMHPVL2KFa0I_1Y9lQ5ugdi5ByeOgc0_Pc6fxOPlHgn_Q.webp",
    tagline: "깊이 생각하는 철학자",
    desc: "조선의 대표적인 성리학자로, 인간의 마음과 도덕에 대해 깊이 연구했습니다. 조용하고 신중한 태도로 학문을 이어간 인물입니다.",
    descShort: "마음과 도덕을 깊이 연구하며, 조용히 학문을 이어간 인물이에요.",
    summaryLine: "혼자 집중해서 생각하는 타입",
    personality: "조용히 집중하며 깊이 생각하는 힘이 있습니다.",
    checklist: [
      "조용한 활동에 오래 집중해요",
      "말보다 먼저 생각이 길어요",
      "혼자만의 시간을 소중히 여겨요",
    ],
    program: "보령향교 미래학교 원예 체험",
    programBlurb: "느린 리듬으로 관찰하고 기록하며 마음을 다듬어요.",
  },
  4: {
    type: "자연 힐링형",
    name: "주돈이",
    period: "1017~1073",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/%E8%87%B3%E8%81%96%E5%85%88%E8%B3%A2%E5%8D%8A%E8%BA%AB%E5%83%8F_%E5%86%8A-111-%E5%91%A8%E6%95%A6%E9%A0%A4.jpg/250px-%E8%87%B3%E8%81%96%E5%85%88%E8%B3%A2%E5%8D%8A%E8%BA%AB%E5%83%8F_%E5%86%8A-111-%E5%91%A8%E6%95%A6%E9%A0%A4.jpg",
    tagline: "자연 속에서 깨달음을 찾은 학자",
    desc: "송나라 성리학의 기초를 만든 인물로, 자연의 질서 속에서 인간의 삶을 이해하려 했습니다. ‘연꽃을 사랑한 학자’로도 유명합니다.",
    descShort: "자연의 질서 속에서 삶을 이해하려 했고, 연꽃을 사랑한 학자예요.",
    summaryLine: "자연과 여유를 채우는 타입",
    personality: "자연을 좋아하고, 안정적인 환경에서 편안함을 느낍니다.",
    checklist: [
      "밖의 풍경·소리에 민감해요",
      "반복되는 루틴에 안정을 느껴요",
      "복잡한 자극보다 여유 있는 환경을 찾아요",
    ],
    program: "보령향교 미래학교 원예 체험",
    programBlurb: "손으로 가꾸며 느린 변화를 지켜보는 활동에 잘 맞아요.",
  },
  5: {
    type: "에너지 폭발형",
    name: "조광조",
    period: "1482~1519",
    imageUrl: "https://m.cha.go.kr/seowon/img/joe.png",
    tagline: "개혁을 꿈꾼 열정가",
    desc: "조선 중기의 개혁 정치가로, 사회를 바꾸고자 하는 강한 열정과 추진력을 가진 인물입니다.",
    descShort: "사회를 바꾸려는 열정과 추진력이 강했던 개혁 정치가예요.",
    summaryLine: "움직이며 에너지를 쓰는 타입",
    personality: "활동적이고 에너지가 넘치며, 가만히 있기보다 움직이는 것을 좋아합니다.",
    checklist: [
      "가만히 있으면 답답해해요",
      "몸으로 하는 활동에서 빛나요",
      "새로운 시도를 먼저 제안해요",
    ],
    program: "보령향교 미래학교 움직임 체험",
    programBlurb: "활동량이 많은 체험으로 에너지를 건강하게 씁니다.",
  },
  6: {
    type: "감정 표현가",
    name: "공자",
    period: "기원전 551~479",
    imageUrl: "https://pds.joongang.co.kr/news/component/htmlphoto_mmdata/200903/htm_2009031309583040004300-001.JPG",
    tagline: "사람과 관계를 중요하게 여긴 스승",
    desc: "유교를 만든 사상가로, 사람 사이의 관계와 예절을 중요하게 여겼습니다. 많은 제자를 가르친 교육자이기도 합니다.",
    descShort: "관계와 예절을 중시했고, 많은 제자를 이끈 교육자예요.",
    summaryLine: "사람 사이에서 표현이 풍부한 타입",
    personality: "사람과 어울리는 것을 좋아하고, 감정을 표현하는 데 능숙합니다.",
    checklist: [
      "말·표정으로 마음을 드러내요",
      "함께할 때 더 활발해져요",
      "분위기를 읽고 맞추려 해요",
    ],
    program: "보령향교 미래학교 움직임 체험",
    programBlurb: "호흡을 맞추는 활동으로 관계와 자신감을 키워요.",
  },
  7: {
    type: "이야기 수집가",
    name: "정몽주",
    period: "1337~1392",
    imageUrl: "https://www.kculture.or.kr/jnrepo/upload/mig/iims_data/img/pic_jungmongju_01.jpg",
    tagline: "신념을 지킨 학자",
    desc: "고려 말의 대표적인 유학자로, 충절과 신념을 끝까지 지킨 인물입니다. 외교와 학문 모두 뛰어났습니다.",
    descShort: "충절과 신념을 지켰고, 외교와 학문 모두 뛰어났던 학자예요.",
    summaryLine: "이야기와 의미를 모으는 타입",
    personality: "이야기를 듣고 이해하는 것을 좋아하며, 의미를 중요하게 생각합니다.",
    checklist: [
      "이야기 흐름을 기억하려 해요",
      "‘그게 무슨 뜻이야?’를 물어요",
      "맥락을 이어서 설명하려 해요",
    ],
    program: "보령향교 청소년 문화해설사 기초반",
    programBlurb: "공간과 이야기를 연결해 듣는 연습을 쌓을 수 있어요.",
  },
  8: {
    type: "창작형 해설가",
    name: "최치원",
    period: "857~?",
    imageUrl: "https://i.namu.wiki/i/TodkBGLmfqclPNMYRGnsRQ0hCXyNixU_EPLeSxTW-u-jxlqpKr6Hi30Eliziql3oMtA5Orz3Svuvx1RUQ1YSIw.webp",
    tagline: "글과 생각으로 세상을 표현한 학자",
    desc: "통일신라 말기의 대표적인 문장가로, 뛰어난 글쓰기 능력과 창의적인 사고를 가진 인물입니다.",
    descShort: "뛰어난 글과 창의적 사고로 이름을 남긴 문장가예요.",
    summaryLine: "만들고 표현하는 데 강한 타입",
    personality: "상상력과 표현력이 풍부하며, 만들고 창작하는 것을 좋아합니다.",
    checklist: [
      "글·그림 등으로 생각을 옮겨요",
      "‘이렇게 해볼까?’ 아이디어가 많아요",
      "설명하며 정리하는 걸 좋아해요",
    ],
    program: "보령향교 청소년 문화해설사 기초반",
    programBlurb: "자료를 바탕으로 나만의 해설을 만드는 활동에 잘 맞아요.",
  },
  9: {
    type: "논리형 토론가",
    name: "송시열",
    period: "1607~1689",
    imageUrl: "https://devin.aks.ac.kr/image/1aef7f4e-c4ba-4d40-ac23-17544f3b9985?preset=page",
    tagline: "논리로 세상을 설명한 학자",
    desc: "조선 후기의 대표적인 성리학자로, 학문적 논쟁과 정치적 영향력이 매우 컸던 인물입니다.",
    descShort: "학문 논쟁과 정치에서 논리로 영향력을 발휘한 학자예요.",
    summaryLine: "말로 논리를 세우는 타입",
    personality: "자신의 생각을 논리적으로 설명하고 말하는 것을 좋아합니다.",
    checklist: [
      "근거를 들어 말하려 해요",
      "토론·발표에서 집중이 올라가요",
      "상대 말을 반박·보완하며 정리해요",
    ],
    program: "보령향교 청소년 문화해설사 심화반",
    programBlurb: "주장을 정리하고 설득하는 연습이 성장에 도움이 돼요. 심화반은 6월 말에서 7월 초에 모집해요.",
  },
  10: {
    type: "균형 잡힌 리더형",
    name: "성혼",
    period: "1535~1598",
    imageUrl: "https://i.namu.wiki/i/6ByDFdQIU1n-0HZXQKHV9zOuVuSYh09aaKeKvAkKEqH4B8DO-yXt-LVLcwQzx-6duJwrqVL5mn5AumEkuuZYMw.webp",
    tagline: "균형과 조화를 중시한 학자",
    desc: "이이와 함께 활동한 조선의 학자로, 균형 잡힌 사고와 인간관계를 중요하게 여겼습니다.",
    descShort: "친구 관계와 사람 사이의 조화를 중요하게 생각했던 인물이에요.",
    summaryLine: "친구들 사이 중심을 잡는 타입",
    personality: "친구들 사이에서 중심을 잡고 조율하는 능력이 있습니다.",
    checklist: [
      "친구들 사이에서 중심을 잡아요",
      "갈등 상황에서 중재하려고 해요",
      "책임감 있게 역할을 수행해요",
    ],
    program: "보령향교 청소년 문화해설사 심화반",
    programBlurb: "역할을 나누고 완성도를 높이는 활동에 어울려요. 심화반은 6월 말에서 7월 초에 모집해요.",
  },
};
