/* 작업물 목록 — 새 영상은 works 폴더에 mp4와 jpg(첫 화면)를 넣고 아래에 한 줄 추가하면 사이트에 바로 나옵니다.
   cat: 쇼핑·제품 리뷰 / 예능·하이라이트 / 정보·썰 / 해외 짜깁기 중 하나
   channel.js 영상은 자동으로 '해외 짜깁기' 카테고리가 됩니다.
   hide: true 면 목록·추천·재생에서 제외됩니다. 기본은 표시.
   kind: 'long' 이면 롱폼 탭의 16:9 타일로 표시됩니다. 기본은 숏폼.
   pick: true 면 첫 화면 타임라인 위 3대 화면에 나옵니다 (3개까지) */
window.WORKS = [
  { file: "01-lint", hide: true,     title: "보풀제거기",           cat: "쇼핑·제품 리뷰", sec: 21, hook: "버리려던 니트를 이거 하나로 살렸어요", note: "1인칭 손해담 훅, 위 고정 제목 2줄", pick: true },
  { file: "02-mold", hide: true,     title: "곰팡이 제거 젤",        cat: "쇼핑·제품 리뷰", sec: 23, hook: "이거 모르고 실리콘 다 뜯을 뻔했어요", note: "비포·애프터 강조, 컷마다 효과음", pick: true },
  { file: "03-scrubber", hide: true, title: "무선 전동 욕실청소기",   cat: "쇼핑·제품 리뷰", sec: 22, hook: "이거 모르고 허리 나갈 뻔했어요", note: "문제에서 해결로 빠른 전개", pick: true },
  { file: "04-coffee", role: "기획 · 편집",   title: "커피 마시는 시간",       cat: "정보·썰",     sec: 20, hook: "커피, 일어나자마자 마시면 손해예요", note: "정보형, 숫자와 시간 강조 자막" },
  { file: "05-cat", role: "기획 · 편집",      title: "새벽 4시의 고양이",      cat: "정보·썰",     sec: 19, hook: "새벽마다 저를 깨우던 고양이가 있었어요", note: "썰·스토리텔링, 감정선 따라 BGM 전환" },
  { file: "06-travel", role: "기획 · 편집",   title: "겨울 여행지 TOP3",       cat: "정보·썰",     sec: 20, hook: "겨울 여행 고민이면 이것만 보세요", note: "랭킹형, 순위 카드 전환" },
  { file: "07-chodan", role: "재편집",   title: "쵸단의 아랫니 공격",     cat: "예능·하이라이트", sec: 38, hook: "쵸단의 아랫니 공격", note: "연예인 채널 하이라이트, 웃음 포인트 위주 컷" },
  { file: "08-choihongman", role: "재편집", title: "최홍만 vs 쯔양",     cat: "예능·하이라이트", sec: 44, hook: "최홍만 vs 쯔양 식비 천만원 대결", note: "예능 하이라이트, 대결 구도 강조" },
  { file: "09-thanks", role: "기획 · 편집", title: "고마움을 모르는 사람 구분법", cat: "정보·썰", sec: 54 },
  { file: "info-01", role: "기획 · 편집", title: "용산 아파트 청약 정보", cat: "정보·썰", sec: 59, note: "부동산 정보형, 지도·자막 그래픽으로 빠른 전개" },
  { file: "info-02", role: "기획 · 편집", title: "강남 3구 청약 이야기", cat: "정보·썰", sec: 54, note: "부동산 정보형, 캐릭터·밈 컷으로 템포 유지" },
  { file: "info-03", role: "기획 · 편집", title: "서북권 대단지 분양 정보", cat: "정보·썰", sec: 60, note: "부동산 정보형, 핵심 숫자 자막과 지도 그래픽" },
  { file: "bk-01", title: "집보러왔수다 1화 · 이천 부발역 에피트", kind: "long", sec: 1436, cat: "부동산 마케팅", note: "분양 단지 홍보 예능 시리즈", role: "기획 · 섭외 · 대본", url: "https://youtu.be/DG_xJsOomq8" },
  { file: "bk-02", title: "집보러왔수다 2화 · 이수역 헤리드", kind: "long", sec: 1320, cat: "부동산 마케팅", note: "분양 단지 홍보 예능 시리즈", role: "기획 · 섭외 · 대본", url: "https://youtu.be/AYWDcnQSvN0" },
  { file: "bk-03", title: "집보러왔수다 3화 · 르피에드 인 강남", kind: "long", sec: 749, cat: "부동산 마케팅", note: "분양 단지 홍보 예능 시리즈", role: "기획 · 섭외 · 대본", url: "https://youtu.be/g6xyAdp4Hjw" },
  { file: "bk-04", title: "집보러왔수다 4화 · 해링턴 플레이스 영주", kind: "long", sec: 1290, cat: "부동산 마케팅", note: "분양 단지 홍보 예능 시리즈", role: "기획 · 섭외 · 대본", url: "https://youtu.be/xNTv9QY7hcc" },
  { file: "bk-05", title: "집보러왔수다 5화 · 센트릭사당", kind: "long", sec: 1298, cat: "부동산 마케팅", note: "분양 단지 홍보 예능 시리즈", role: "기획 · 섭외 · 대본", url: "https://youtu.be/zPkdMgEM2gM" },
  { file: "car-01", title: "BMW 118d 시승기", kind: "long", sec: 53, cat: "차량 리뷰 채널", note: "차량 시승·리뷰 콘텐츠 · 하이라이트", role: "기획 · 섭외 · 촬영 · 편집보조" },
  { file: "car-02", title: "첫차로 좋은 BMW 고르기", kind: "long", sec: 61, cat: "차량 리뷰 채널", note: "차량 시승·리뷰 콘텐츠 · 하이라이트", role: "기획 · 섭외 · 촬영 · 편집보조" },
  { file: "car-03", title: "왁스별 사용법과 차이", kind: "long", sec: 61, cat: "차량 리뷰 채널", note: "차량 관리 제품 리뷰 · 하이라이트", role: "기획 · 섭외 · 촬영 · 편집보조" },
  { file: "car-04", title: "BMW 530i 전시장 리뷰", kind: "long", sec: 63, cat: "차량 리뷰 채널", note: "차량 시승·리뷰 콘텐츠 · 하이라이트", role: "기획 · 섭외 · 촬영 · 편집보조" },
  { file: "car-05", title: "BMW 530i 시승기", kind: "long", sec: 59, cat: "차량 리뷰 채널", note: "차량 시승·리뷰 콘텐츠 · 하이라이트", role: "기획 · 섭외 · 촬영 · 편집보조" },
  { file: "bs-01", title: "하이엔드는 다르구나", cat: "부동산 마케팅", note: "집보러왔수다 · 르피에드 인 강남", role: "기획 · 섭외 · 대본", url: "https://youtube.com/shorts/U6QCAUi0RIQ" },
  { file: "bs-02", title: "진짜 몸만 들어와서 살면 되네요?!", cat: "부동산 마케팅", note: "집보러왔수다 · 르피에드 인 강남", role: "기획 · 섭외 · 대본", url: "https://youtube.com/shorts/PwEHZseX6EI" },
  { file: "bs-03", title: "와… 주방 진짜 넓다", cat: "부동산 마케팅", note: "집보러왔수다 · 센트릭사당", role: "기획 · 섭외 · 대본", url: "https://youtube.com/shorts/YymDA4yMkoY" },
  { file: "bs-04", title: "실제로 살아보면? 영주 원탑이지", cat: "부동산 마케팅", note: "집보러왔수다 · 해링턴 플레이스 영주", role: "기획 · 섭외 · 대본", url: "https://youtube.com/shorts/dhQlDS_qjj8" },
  { file: "bs-05", title: "사도 되는 좋은 집!? 언니가 알려줄게", cat: "부동산 마케팅", note: "집보러왔수다 · 센트릭사당", role: "기획 · 섭외 · 대본", url: "https://youtube.com/shorts/bhiXLlODMbU" },
  { file: "bs-06", title: "여기 호텔 아니에요?", cat: "부동산 마케팅", note: "집보러왔수다 · 르피에드 인 강남", role: "기획 · 섭외 · 대본", url: "https://youtube.com/shorts/96yEPEuXhl4" },
  { file: "bs-07", title: "보자마자 반한 강남 오피스텔", cat: "부동산 마케팅", note: "모델하우스 방문기 · 르피에드 인 강남", role: "기획 · 섭외 · 대본", url: "https://youtube.com/shorts/YvuamqQjFYc" },
  { file: "bs-08", title: "안양 사는 사람 손!", cat: "부동산 마케팅", note: "분양 정보 숏폼 · 안양자이 헤리티온", role: "기획 · 섭외 · 대본", url: "https://youtube.com/shorts/XUezB0JQAOY" }
];
