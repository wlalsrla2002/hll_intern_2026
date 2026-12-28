// ─── Navigation ───
function showPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  if (btn) {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    btn.classList.add('active');
  }
  if (id.startsWith('week')) renderWeekPage(id);
}

// ─── Version Switch ───
let currentVersion = 'standard';
function setVersion(v, btn) {
  currentVersion = v;
  document.querySelectorAll('.v-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  const banner = document.getElementById('versionBanner');
  const w3 = document.getElementById('week3-card');
  const w4 = document.getElementById('week4-card');
  const configs = {
    short:    { cls:'short',    icon:'🔵', title:'단기 2주 버전', desc:'Day 1~5 + Day 6, 8, 11, 14, 20 선택 진행 | 카카오·구글 집중 실습' },
    standard: { cls:'standard', icon:'🟢', title:'표준 4주 버전 (권장)', desc:'전체 Day 1~20 진행 | 주요 매체 균형 실습 + 최종 발표' },
    long:     { cls:'long',     icon:'🟡', title:'장기 8주 버전', desc:'1~4주 표준 + 5주 실전투입 + 6주 Meta/틱톡 + 7주 독립운영 + 8주 종합발표' }
  };
  const c = configs[v];
  banner.className = 'version-banner ' + c.cls;
  banner.innerHTML = `<span class="banner-icon">${c.icon}</span><div class="banner-text"><div class="banner-title">${c.title}</div><div class="banner-desc">${c.desc}</div></div>`;
  if (v === 'short') { w3.classList.add('hidden'); w4.classList.add('hidden'); }
  else { w3.classList.remove('hidden'); w4.classList.remove('hidden'); }
}

// ─── Progress ───
function updateProgress() {
  const all = document.querySelectorAll('.day-check');
  const done = document.querySelectorAll('.day-item.done .day-check');
  const pct = all.length ? Math.round((done.length / all.length) * 100) : 0;
  document.getElementById('progressPct').textContent = pct + '%';
  document.getElementById('progressBar').style.width = pct + '%';
}

function toggleDone(el, e) {
  e.stopPropagation();
  el.closest('.day-item').classList.toggle('done');
  el.textContent = el.closest('.day-item').classList.contains('done') ? '✓' : '';
  updateProgress();
}

// ─── Day Modal Data ───
const dayData = {
  day1: {
    week:'1주차', title:'오리엔테이션 & 팀 온보딩',
    tags:['환경세팅','팀파악','목표수립'],
    items:['회사 소개, 팀 구조, 담당 클라이언트 업종 파악','업무 툴 세팅: 슬랙, 구글 워크스페이스, 광고관리자 계정 초대','인턴 기간 목표, 평가 기준, 소통 방식 안내','현재 운영 중인 캠페인 대시보드 둘러보기(읽기 전용)'],
    mission:'팀 소개 메모 작성 — 본인의 강점과 배우고 싶은 것 정리'
  },
  day2: {
    week:'1주차', title:'퍼포먼스 마케팅 개념 이해',
    tags:['PM개념','마케팅퍼널','광고구조'],
    items:['브랜딩 광고 vs 퍼포먼스 광고 차이점 이해','마케팅 퍼널: 인지 → 고려 → 전환 → 리텐션 4단계','공통 광고 계정 구조: 캠페인 > 광고그룹 > 소재','퍼포먼스 마케터의 하루 루틴 설명 (실무자 강의)'],
    mission:'마케팅 퍼널 4단계를 자신의 언어로 정리해서 제출'
  },
  day3: {
    week:'1주차', title:'핵심 KPI 지표 마스터',
    tags:['CPM','CPC','CTR','CVR','CPA','ROAS'],
    table: [
      ['CPM','1,000회 노출당 비용','광고비 ÷ 노출수 × 1,000'],
      ['CPC','클릭 1회당 비용','광고비 ÷ 클릭수'],
      ['CTR','클릭률','클릭수 ÷ 노출수 × 100'],
      ['CVR','전환율','전환수 ÷ 클릭수 × 100'],
      ['CPA','전환 1건당 비용','광고비 ÷ 전환수'],
      ['ROAS','광고비 대비 매출','매출 ÷ 광고비 × 100'],
      ['CPV','영상 조회당 비용','광고비 ÷ 조회수'],
      ['빈도','1인당 평균 광고 노출 횟수','노출수 ÷ 도달수']
    ],
    tableHeaders:['지표','설명','계산식'],
    mission:'샘플 데이터를 보고 CPA·ROAS를 직접 계산해서 제출 (멘토가 데이터 제공)'
  },
  day4: {
    week:'1주차', title:'타겟팅 & 추적 기술 이해',
    tags:['픽셀','UTM','리타겟팅','어트리뷰션'],
    table:[
      ['리타겟팅','기방문자·장바구니 이탈자에게 광고 재노출','사이트 픽셀 필수'],
      ['LAL','전환자와 유사한 새로운 유저 탐색','씨드(Seed) 오디언스 필요'],
      ['픽셀/SDK','웹/앱 사용자 행동 추적 코드','각 매체별 별도 설치'],
      ['UTM','광고 유입 경로 추적 URL 파라미터','GA4와 연동해서 분석'],
      ['어트리뷰션','전환의 기여를 어느 광고에 돌릴지 결정','마지막클릭/첫클릭/데이터기반'],
      ['뷰어블 노출','광고가 실제 화면에 50% 이상 1초+ 노출된 횟수','매체별 기준 상이']
    ],
    tableHeaders:['개념','설명','핵심 포인트'],
    mission:'Google Campaign URL Builder로 UTM 파라미터 직접 만들어보기'
  },
  day5: {
    week:'1주차', title:'매체 생태계 비교 & 정리',
    tags:['매체비교','플랫폼이해'],
    table:[
      ['네이버 SA','파워링크 검색광고','구매 의도 높은 유저 포착','검색·전환 유입'],
      ['네이버 GFA','디스플레이 DA','국내 최대 DA 인벤토리','브랜딩·리타겟팅'],
      ['카카오모먼트','카카오톡 생태계','4,700만 카카오 유저','앱설치·전환'],
      ['구글','전 채널 AI 자동화','글로벌 AI 최적화','검색·앱·전 채널'],
      ['Meta','Facebook·Instagram','정밀 관심사 타겟팅','신규 유입·리타겟팅'],
      ['크리테오','쇼핑 리타겟팅 DSP','프리미엄 커머스 인벤토리','상시 리타겟팅'],
      ['틱톡','세로형 숏폼 영상','MZ세대 집중','앱설치·브랜딩'],
      ['당근마켓','지역 기반 광고','동네 주민 초정밀 타겟','로컬·오프라인'],
      ['토스애즈','금융 앱 내 광고','금융 고의도 유저','금융·커머스 전환']
    ],
    tableHeaders:['매체','유형','강점','주 활용'],
    mission:'매체 비교표를 암기하고 멘토 앞에서 구두로 5분 설명'
  },
  day6: {
    week:'2주차', title:'네이버 검색광고(SA) 실습',
    tags:['파워링크','품질지수','키워드전략'],
    items:[
      '캠페인 구조: 캠페인 > 광고그룹 > 키워드 + 소재',
      '캠페인 유형: 파워링크(텍스트 검색), 쇼핑검색, 브랜드검색, 플레이스',
      '품질지수(1~7등급): 예상CTR + 랜딩 관련성으로 결정. 높을수록 낮은 입찰가로 높은 순위 가능',
      '광고 랭킹 = 입찰가 × 품질지수',
      '키워드 전략: 탐색(브랜드 없는 일반어) / 비교 / 구매(전환율 높음) / 롱테일(CPC 낮음)',
      '확장 소재 활용: 웹사이트정보, 가격, 플러스링크 등 → CTR 향상'
    ],
    mission:'가상 클라이언트(의류 쇼핑몰) 기준 핵심 키워드 20개 리스트 작성'
  },
  day7: {
    week:'2주차', title:'네이버 성과형 DA(GFA) 실습',
    tags:['GFA','학습상태','NDA','MAT'],
    items:[
      '캠페인 목표: 전환 / 방문 / 브랜드인지 선택 기준 이해',
      '학습 상태(Learning State): 캠페인 초기 7~14일. 이 기간에는 수정 최소화 필수',
      '노출 방식: 가중(성과 좋은 소재 집중) / 균등(로테이션) / 최적화(자동)',
      '타겟팅: 관심사·구매의도 / 유사타겟 / MAT / 리타겟팅',
      '특화상품: 동영상(인스트림·아웃스트림), NDA 다이내믹광고(브랜드스토어 연동), 쇼핑 프로모션',
      '미노출 체크리스트: 심사상태 / 예산소진 / 입찰가 / 노출 조건 미충족'
    ],
    mission:'GFA 테스트 계정에서 캠페인 구조 설계 및 타겟팅 설정 시뮬레이션'
  },
  day8: {
    week:'2주차', title:'카카오모먼트 실습',
    tags:['비즈보드','익스팬더블','픽셀SDK','채널추가'],
    items:[
      '계정 구조: 카카오모먼트 계정 + 톡채널 연동 개념',
      '주요 상품: 비즈보드(기본형/익스팬더블), 카카오채널 추가 광고, 알림톡, 비즈니스폼',
      '익스팬더블: 배너 클릭 시 전체화면 확장, 과금은 확장 시점 기준',
      '타겟팅: 개인정보(전화번호·이메일) 매칭 가능 여부 이해',
      '픽셀&SDK 설치 확인 방법, 전환수 미집계 시 체크리스트',
      '전환 집계 기준: 뷰어블 임프레션 vs 클릭 어트리뷰션 차이'
    ],
    mission:'비즈보드 캠페인 구조 설계 + 타겟팅 조합 스케치 제출'
  },
  day9: {
    week:'2주차', title:'국내 매체 통합 실습',
    tags:['통합실습','멘토리뷰'],
    items:[
      '가상 클라이언트(의류 쇼핑몰) 기준 3개 매체 동시 운영 시뮬레이션',
      '네이버SA: 핵심 키워드 20개 + 소재 텍스트 2세트 작성',
      '네이버GFA: 캠페인 목표 선택 + 타겟팅 조합 설계',
      '카카오모먼트: 비즈보드 캠페인 구조 + 예산 배분 계획',
      '3개 매체 간 역할 분담 논리 정리'
    ],
    mission:'멘토 피드백 세션 (각 매체 설계안 10분 발표)'
  },
  day10: {
    week:'2주차', title:'2주차 복습 & 퀴즈',
    tags:['복습','퀴즈','개념정리'],
    items:[
      '네이버SA vs GFA: 언제 각각 쓰는가? 차이점 심화 이해',
      '품질지수·학습상태 개념 복습',
      '카카오 비즈보드 vs 카카오 채널 추가 광고 차이',
      '상황별 판단 퀴즈: 주어진 클라이언트 상황에서 적합한 매체/전략 선택'
    ],
    mission:'퀴즈 10문항 풀기 + 오답 정리 제출'
  },
  day11: {
    week:'3주차', title:'구글 광고 실습 (PMAX · 검색 · 앱)',
    tags:['PMAX','검색광고','앱캠페인','DemandGen'],
    table:[
      ['검색광고(SA)','키워드 기반 텍스트 광고','검색 유입·전환','품질지수, 키워드 매칭'],
      ['PMAX','AI 기반 전 채널 자동화','전환 최대화','소재 10개+ 등록 권장'],
      ['앱 캠페인(AC)','앱 설치·전환 특화','앱 마케팅','Firebase 연동 필수'],
      ['DemandGen','이미지·영상 비주얼','브랜딩·리타겟팅','유튜브·Discover 노출'],
      ['쇼핑 캠페인','GMC 피드 연동','이커머스 전환','GMC 비승인 주의']
    ],
    tableHeaders:['캠페인','특징','목적','핵심 사항'],
    items:[
      'PMAX: 이미지(가로/정방/세로) + 카피(짧은 제목 30자, 긴 제목 90자) 다수 등록 → AI 최적화',
      '앱 캠페인: 실적 변동 원인 = 소재 소진 / 알고리즘 재학습 / 계절성',
      'Firebase vs 3rd Party 트래커 어트리뷰션 방식 차이 이해',
      'GMC(Google Merchant Center): 쇼핑 캠페인 필수 연동, 비승인 원인 파악법'
    ],
    mission:'구글 PMAX용 소재 목록 작성 (이미지 비율별 + 카피 5세트)'
  },
  day12: {
    week:'3주차', title:'크리테오(Criteo) 실습',
    tags:['리타겟팅DSP','LF캠페인','LAL','Acquisition'],
    items:[
      '크리테오: 쇼핑 리타겟팅 전문 DSP. 프리미엄 인벤토리 기반',
      '카탈로그 피드 세팅 필수 — 상품 정보 자동 연동으로 동적 배너 생성',
      'LF(Lower Funnel): 방문자·장바구니 이탈 리타겟팅. 상시 핵심 캠페인',
      '예산 설정: 월간(엔진 자율 배분, 성수기에 더 소진) vs 일간(균등 제어)',
      'Acquisition: 신규 유저 Prospecting. 상단 퍼널 확장 목적',
      'CV LAL: 구매 완료자 유사 타겟. 효율 좋은 신규 유입 채널',
      '캠페인 목표: 방문(CVR 낮을 때) → 전환(직접 최적화) → 매출(ROAS 기반)'
    ],
    mission:'크리테오 캠페인 유형 3가지(LF/Acquisition/CV LAL) 언제 쓰는지 1페이지 정리'
  },
  day13: {
    week:'3주차', title:'Meta & 기타 매체 개요',
    tags:['Meta','Advantage+','틱톡','당근','토스애즈'],
    items:[
      'Meta 구조: 캠페인(목표) > 광고세트(타겟·예산·일정) > 광고(소재)',
      'Meta 목표: 인지도/트래픽/참여/리드/앱/전환/카탈로그 판매',
      'Advantage+: AI 기반 타겟·소재·예산 자동 최적화 (2024~ 주력 고려)',
      '픽셀 + Conversions API(CAPI) 병행: iOS14 이후 필수 구성',
      '틱톡: 9:16 세로형 영상 9~15초 권장. MZ세대 집중. 세이프존 준수 필수',
      '당근마켓: 지역 기반 초정밀 타겟. 동네 주민. 1:1 또는 1.91:1 이미지',
      '토스애즈: 금융 고의도 유저. 네온 컬러 etc 제한 있음. 검수 2~3 영업일'
    ],
    mission:'Meta 광고 캠페인 목표 7가지 중 커머스 클라이언트에 적합한 목표 선택 + 이유 설명'
  },
  day14: {
    week:'3주차', title:'소재 규격 & 카피라이팅',
    tags:['소재규격','훅전략','A/B테스트','카피'],
    table:[
      ['Meta 피드','JPG/PNG/MP4','1:1, 4:5','텍스트 20% 이하 권장'],
      ['Meta 스토리','JPG/PNG/MP4','9:16 (1080×1920)','CTA 영역 핵심 오브젝트 배치 금지'],
      ['카카오 비즈보드','PNG(투명배경)','315×258px','오브젝트 219px↑, 150KB 이하'],
      ['네이버 스마트채널','PNG(투명배경)','260×160px','실사용 70%이하, 좌우 여백 40px'],
      ['네이버 GFA 피드','JPG/PNG','1200×1200 / 1200×628','문구 최대 65자'],
      ['구글 PMAX','JPG/PNG/MP4','가로·정방·세로 멀티','이미지 10개+ 등록 권장'],
      ['틱톡','MP4','9:16 (1080×1920)','9~15초, 세이프존 준수'],
      ['당근마켓','JPG/PNG','1080×1080 / 1200×628','제목 40자, 설명 80자']
    ],
    tableHeaders:['매체','형식','규격','주의사항'],
    items:[
      '훅(Hook) 전략: 첫 3초·첫 문장에 핵심 메시지 또는 강렬한 질문',
      '카피 3요소: 구체적 혜택 + 타겟 언급("당신은") + 명확한 CTA',
      'A/B 테스트 원칙: 변수는 반드시 1개씩만 변경 (소재 vs 카피는 동시 테스트 금지)'
    ],
    mission:'가상 클라이언트의 Meta·카카오·네이버 소재 기획안 작성 (카피 + 규격 + 비주얼 방향)'
  },
  day15: {
    week:'3주차', title:'매체 믹스 전략 수립',
    tags:['퍼널별전략','예산배분','매체조합'],
    table:[
      ['인지(Awareness)','Meta 관심사 광고, 틱톡 영상, 네이버 GFA 동영상','CPM·도달 중심'],
      ['고려(Consideration)','구글 검색광고, 네이버 SA, Meta 트래픽','CTR·클릭 중심'],
      ['전환(Conversion)','카카오 전환 캠페인, 크리테오 LF, Meta 전환','CVR·CPA 중심'],
      ['재구매(Retention)','크리테오 LAL, Meta 리타겟팅, 카카오 채널 메시지','ROAS·LTV 중심']
    ],
    tableHeaders:['퍼널 단계','활용 매체','핵심 지표'],
    mission:'샘플 클라이언트 대상 매체 믹스 전략 1페이지 작성 (퍼널별 매체·예산 비율 포함)'
  },
  day16: {
    week:'4주차', title:'GA4 & 전환 추적 기초',
    tags:['GA4','GTM','전환추적','어트리뷰션'],
    items:[
      'GA4 구조: 이벤트 기반 수집. 세션 → 이벤트 → 전환(Key Event)',
      '핵심 이벤트: purchase, sign_up, add_to_cart, view_item',
      '채널별 트래픽 분석: 소스/매체 분석으로 어느 광고에서 유입되는지 파악',
      'GTM(구글 태그 관리자): 컨테이너 → 태그 → 트리거 구조. 마케터가 직접 태그 관리',
      '어트리뷰션 모델: 마지막 클릭 / 첫 클릭 / 데이터 기반 차이 이해',
      '전환 추적 스크립트 점검: 각 매체별 픽셀 정상 작동 여부 확인 방법'
    ],
    mission:'GA4 데모 계정 접속하여 채널별 트래픽 보고서 스크린샷 + 해석 제출'
  },
  day17: {
    week:'4주차', title:'리포팅 & 대시보드 제작',
    tags:['리포팅','LookerStudio','구글스프레드시트'],
    items:[
      '리포트 구성 원칙: ① 요약 KPI → ② 매체별 성과 → ③ 소재별 성과 → ④ 인사이트 & 다음 액션',
      '"Why + So What + Next" 프레임: 숫자만 나열 금지, 반드시 해석과 액션 포함',
      '구글 스프레드시트: 데이터 정리 + ROAS·CPA 공식 연결',
      'Looker Studio: 매체 데이터 자동 연동 → 시각화 대시보드 구성'
    ],
    mission:'샘플 데이터로 주간 리포트 1개 독립 작성 (스프레드시트 또는 Looker Studio)'
  },
  day18: {
    week:'4주차', title:'캠페인 최적화 & 커뮤니케이션',
    tags:['최적화','트러블슈팅','클라이언트보고'],
    table:[
      ['CTR 낮음','소재 피로 또는 타겟 미스매치','소재 교체, 타겟 세분화'],
      ['CVR 낮음','랜딩페이지 문제 또는 유입 질 낮음','LP 개선, 타겟 정제'],
      ['예산 미소진','타겟 좁음 또는 입찰가 낮음','타겟 확대, 입찰가 조정'],
      ['CPA 급등','소재 소진 또는 알고리즘 재학습','소재 보충, 학습 대기'],
      ['ROAS 급락','고CPA 유입 증가 또는 상품 마진 변화','유입 질 점검, 상품 구성 재검토']
    ],
    tableHeaders:['문제 현상','원인 진단','대응 액션'],
    items:[
      '클라이언트 보고: 나쁜 성과도 원인 + 대응 액션 세트로 전달해야 신뢰 유지',
      '보고서에 항상 "다음 테스트 계획" 포함 — 수동적 보고 탈피'
    ],
    mission:'실제 성과 데이터(멘토 제공) 분석 → 개선 제안서 1페이지 작성'
  },
  day19: {
    week:'4주차', title:'미니 프로젝트 준비',
    tags:['기획서','캠페인설계','소재기획'],
    items:[
      '가상 클라이언트 브리프 수령 (업종·목표·예산 제시)',
      '제출물 1: 타겟 오디언스 정의 (인구통계 + 관심사 + 행동 패턴)',
      '제출물 2: 매체 믹스 전략 (매체 선택 이유 + 예산 배분 비율)',
      '제출물 3: 캠페인 구조 설계 (캠페인 > 광고그룹 > 소재 구성)',
      '제출물 4: 소재 기획안 (카피 + 규격 + 비주얼 방향)',
      '제출물 5: 예상 KPI + 최적화 계획 (학습 기간 이후 액션 플랜)'
    ],
    mission:'기획서 완성 후 발표 자료(슬라이드 5~8장) 준비'
  },
  day20: {
    week:'4주차', title:'🎓 최종 발표 & 수료',
    tags:['최종발표','수료','피드백'],
    items:[
      '미니 프로젝트 최종 발표: 10분 발표 + 5분 Q&A',
      '발표 내용: 클라이언트 분석 → 전략 → 캠페인 설계 → 소재 → KPI',
      '팀원 상호 피드백 세션',
      '멘토 종합 피드백 및 평가',
      '인턴 소감 공유',
      '향후 학습 로드맵 안내: 추천 자격증(Google Skillshop, Meta Blueprint) + 커뮤니티'
    ],
    mission:'축하합니다! 🎉 수료 후 배운 내용 중 3가지 핵심 인사이트를 팀 노션에 공유'
  }
};

function openModal(dayId, e) {
  if (e) e.stopPropagation();
  const d = dayData[dayId];
  if (!d) return;
  document.getElementById('modalEyebrow').textContent = d.week;
  document.getElementById('modalTitle').textContent = d.title;

  const diffMap = { easy:['diff-easy','🟢 입문'], normal:['diff-normal','🟡 보통'], hard:['diff-hard','🔴 심화'] };
  const [diffCls, diffLabel] = (diffMap[d.diff] || diffMap.normal);

  const modal = document.getElementById('detailModal');
  const old = modal.querySelector('.modal-meta-bar');
  if (old) old.remove();
  modal.querySelector('.modal-header').insertAdjacentHTML('afterend',
    `<div class="modal-meta-bar"><span class="diff-badge ${diffCls}">${diffLabel}</span>${d.time ? `<span class="time-badge">⏱ ${d.time}</span>` : ''}</div>`);

  let html = '';
  if (d.why) html += `<div class="why-box"><div class="why-label">💬 왜 배우나요?</div><div class="why-text">${d.why}</div></div>`;
  if (d.tags) html += `<div class="content-block"><div class="tag-wrap">${d.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div></div>`;
  if (d.table) {
    html += `<div class="content-block"><div class="block-title">📋 핵심 내용</div><div class="info-card" style="padding:0;overflow:hidden"><table class="styled-table"><thead><tr>${d.tableHeaders.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${d.table.map(row=>`<tr>${row.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    if (d.example) html += `<div class="example-box"><div class="example-label">📎 실무 예시</div><div class="example-text">${d.example}</div></div>`;
    html += '</div>';
  }
  if (d.items) {
    html += `<div class="content-block"><div class="block-title">📌 학습 내용</div><ul class="content-list">${d.items.map(i=>`<li>${i}</li>`).join('')}</ul>`;
    if (d.example && !d.table) html += `<div class="example-box"><div class="example-label">📎 실무 예시</div><div class="example-text">${d.example}</div></div>`;
    html += '</div>';
  }
  if (d.tips) html += `<div class="tip-box"><div class="tip-label">🐣 초보자 팁</div><ul class="tip-list">${d.tips.map(t=>`<li>${t}</li>`).join('')}</ul></div>`;
  if (d.mission) html += `<div class="mission-box" style="margin-top:20px"><div class="mission-label">🎯 오늘의 미션</div><div class="mission-text">${d.mission}</div></div>`;

  document.getElementById('modalBody').innerHTML = html;
  document.getElementById('detailOverlay').classList.add('open');
}

function closeModal() { document.getElementById('detailOverlay').classList.remove('open'); }
function closeModalOutside(e) { if (e.target === document.getElementById('detailOverlay')) closeModal(); }
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ─── Week Pages ───
const weekMeta = {
  week1: { num:'Week 01', title:'디지털 광고 기초 & 용어', sub:'KPI 지표 · 타겟팅 · 매체 생태계 이해', grad:'var(--gradient-week1)', days:['day1','day2','day3','day4','day5'] },
  week2: { num:'Week 02', title:'국내 매체 실습', sub:'네이버 SA · 네이버 GFA · 카카오모먼트', grad:'var(--gradient-week2)', days:['day6','day7','day8','day9','day10'] },
  week3: { num:'Week 03', title:'글로벌 매체 + 소재 기획', sub:'구글 · 크리테오 · Meta · 틱톡 · 소재 규격', grad:'var(--gradient-week3)', days:['day11','day12','day13','day14','day15'] },
  week4: { num:'Week 04', title:'데이터 분석 & 실전 프로젝트', sub:'GA4 · 리포팅 · 최적화 · 최종 발표', grad:'var(--gradient-week4)', days:['day16','day17','day18','day19','day20'] }
};

function renderWeekPage(weekId) {
  const m = weekMeta[weekId];
  const container = document.getElementById('page-' + weekId);
  container.innerHTML = `
    <div class="hero" style="padding-bottom:0">
      <div class="hero-eyebrow" style="background:rgba(255,255,255,0.06);color:var(--text-secondary);border-color:var(--border)">${m.num}</div>
      <h1 class="hero-title" style="font-size:32px">${m.title}</h1>
      <p class="hero-desc" style="margin-bottom:0">${m.sub}</p>
    </div>
    <div class="section-wrap">
      <div class="section-header"><span class="section-title">일차별 학습</span><span style="font-size:12px;color:var(--text-muted)">클릭하면 상세 내용을 볼 수 있어요</span></div>
      <div style="display:flex;flex-direction:column;gap:10px">
        ${m.days.map((d,i) => {
          const data = dayData[d];
          return `<div class="week-card" onclick="openModal('${d}',event)" style="cursor:pointer">
            <div class="week-gradient-bar" style="background:${m.grad}"></div>
            <div style="padding:18px 20px;display:flex;align-items:center;gap:16px">
              <div style="flex-shrink:0">
                <div style="font-size:11px;font-weight:700;color:var(--text-muted);margin-bottom:3px">Day ${(m.days.indexOf(d)+1) + (m.days.indexOf(d)>=0 ? (weekId==='week1'?0:weekId==='week2'?5:weekId==='week3'?10:15) : 0)}</div>
                <div style="font-size:15px;font-weight:700">${data.title}</div>
              </div>
              <div style="margin-left:auto;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end">
                ${(data.tags||[]).slice(0,3).map(t=>`<span class="tag" style="font-size:10px">${t}</span>`).join('')}
              </div>
              <span style="color:var(--text-muted);font-size:18px;flex-shrink:0">›</span>
            </div>
          </div>`;
        }).join('')}
      </div>
    </div>`;
}

// ─── Media Guide ───
const mediaData = [
  { icon:'🟡', name:'카카오모먼트', type:'국내 디스플레이', bg:'rgba(254,203,0,0.12)', tags:['비즈보드','채널추가','알림톡','전환'], desc:'카카오톡 생태계 기반. 4,700만 카카오 유저 대상. 비즈보드, 채널 추가, 비즈니스폼 등 다양한 상품 운영.'},
  { icon:'🟢', name:'네이버 SA', type:'검색광고', bg:'rgba(3,199,90,0.1)', tags:['파워링크','품질지수','키워드','전환'], desc:'구매 의도 높은 유저가 직접 검색하는 채널. 품질지수가 광고 순위와 CPC에 직접 영향. 파워링크·쇼핑검색·브랜드검색.'},
  { icon:'🟢', name:'네이버 GFA', type:'성과형 DA', bg:'rgba(3,199,90,0.1)', tags:['학습상태','NDA','MAT','다이내믹'], desc:'국내 최대 DA 인벤토리. 학습 상태 기간(7~14일) 관리 중요. NDA 다이내믹광고, 동영상, 쇼핑프로모션 특화.'},
  { icon:'🔵', name:'구글 Ads', type:'글로벌 전 채널', bg:'rgba(66,133,244,0.1)', tags:['PMAX','검색','앱캠페인','AI자동화'], desc:'AI 기반 전 채널 자동화. PMAX로 검색·디스플레이·유튜브·쇼핑을 통합 운영. 글로벌 최대 광고 네트워크.'},
  { icon:'🔵', name:'Meta', type:'Facebook/Instagram', bg:'rgba(24,119,242,0.1)', tags:['Advantage+','CAPI','DPA','관심사타겟'], desc:'정밀한 관심사·행동 타겟팅. Advantage+ AI 자동화. 픽셀+CAPI 병행 필수. 카탈로그 DPA로 커머스에 강점.'},
  { icon:'🟠', name:'크리테오', type:'쇼핑 리타겟팅 DSP', bg:'rgba(255,87,34,0.1)', tags:['LF캠페인','LAL','카탈로그피드','리타겟팅'], desc:'프리미엄 커머스 인벤토리 기반 리타겟팅 DSP. LF(하단퍼널)·Acquisition·CV LAL 캠페인 유형 운영.'},
  { icon:'⚫', name:'틱톡', type:'숏폼 영상', bg:'rgba(255,255,255,0.05)', tags:['9:16','세이프존','MZ세대','앱설치'], desc:'MZ세대 집중. 9:16 세로형 영상 9~15초 권장. 몰입도 높은 네이티브 광고. 세이프존 준수 필수.'},
  { icon:'🟠', name:'당근마켓', type:'지역 기반 DA', bg:'rgba(255,111,0,0.1)', tags:['지역타겟','동네주민','로컬','오프라인'], desc:'지역 기반 초정밀 타겟. 동네 주민 대상. 오프라인 매장 연결에 최적. 제목 40자, 설명 80자 제한.'},
  { icon:'🔵', name:'토스애즈', type:'금융 앱 광고', bg:'rgba(82,87,255,0.1)', tags:['금융유저','고의도','다양한포맷','검수'], desc:'금융 고의도 유저 대상. 네온 컬러 등 자극적 소재 금지. 문구 강조형·이미지·영상 등 다양한 포맷. 검수 2~3 영업일.'}
];

function renderMedia() {
  document.getElementById('mediaGrid').innerHTML = mediaData.map(m => `
    <div class="media-card">
      <div class="media-logo" style="background:${m.bg}">${m.icon}</div>
      <div class="media-name">${m.name}</div>
      <div class="media-type">${m.type}</div>
      <p style="font-size:12px;color:var(--text-muted);line-height:1.6;margin:10px 0">${m.desc}</p>
      <div class="media-tags">${m.tags.map(t=>`<span class="media-tag">${t}</span>`).join('')}</div>
    </div>`).join('');
}

// ─── Glossary ───
const glossaryData = [
  { term:'CPM', en:'Cost Per Mille', cat:'과금', catColor:'purple', desc:'광고가 1,000회 노출될 때 지불하는 비용. 브랜딩 캠페인의 주요 과금 방식.', formula:'광고비 ÷ 노출수 × 1,000' },
  { term:'CPC', en:'Cost Per Click', cat:'과금', catColor:'purple', desc:'광고 클릭 1회당 지불하는 비용. 검색 광고의 기본 과금 모델.', formula:'광고비 ÷ 클릭수' },
  { term:'CPA', en:'Cost Per Action', cat:'과금', catColor:'purple', desc:'구매·가입 등 특정 전환 1건당 지불하는 비용. 퍼포먼스의 핵심 지표.', formula:'광고비 ÷ 전환수' },
  { term:'CPV', en:'Cost Per View', cat:'과금', catColor:'purple', desc:'영상 광고가 일정 기준 이상 재생됐을 때 지불하는 비용.', formula:'광고비 ÷ 조회수' },
  { term:'CTR', en:'Click-Through Rate', cat:'지표', catColor:'blue', desc:'광고 노출 대비 클릭 비율. 소재의 매력도를 나타내는 핵심 지표.', formula:'클릭수 ÷ 노출수 × 100(%)' },
  { term:'CVR', en:'Conversion Rate', cat:'지표', catColor:'blue', desc:'클릭(유입) 대비 전환이 발생한 비율. 랜딩페이지와 상품력의 지표.', formula:'전환수 ÷ 클릭수 × 100(%)' },
  { term:'ROAS', en:'Return On Ad Spend', cat:'지표', catColor:'blue', desc:'광고비 1원당 발생한 매출. 퍼포먼스 캠페인의 최종 효율 지표.', formula:'매출 ÷ 광고비 × 100(%)' },
  { term:'빈도', en:'Frequency', cat:'지표', catColor:'blue', desc:'광고를 본 1인당 평균 노출 횟수. 너무 높으면 광고 피로도 발생.', formula:'노출수 ÷ 도달수' },
  { term:'리타겟팅', en:'Retargeting', cat:'타겟팅', catColor:'green', desc:'사이트 방문·장바구니 이탈 등 특정 행동을 한 유저에게 광고 재노출.', formula:null },
  { term:'LAL', en:'Lookalike Audience', cat:'타겟팅', catColor:'green', desc:'기존 전환자·고가치 유저와 유사한 신규 유저를 찾아 타겟팅하는 방식.', formula:null },
  { term:'픽셀', en:'Pixel', cat:'추적', catColor:'orange', desc:'웹사이트에 삽입하는 추적 코드. 사용자 행동을 광고 플랫폼으로 전송.', formula:null },
  { term:'UTM', en:'Urchin Tracking Module', cat:'추적', catColor:'orange', desc:'광고 유입 경로를 추적하기 위해 URL에 붙이는 파라미터 코드.', formula:'?utm_source=&utm_medium=&utm_campaign=' },
  { term:'어트리뷰션', en:'Attribution', cat:'추적', catColor:'orange', desc:'전환의 기여를 어느 광고/채널에 돌릴지 결정하는 방식. 마지막클릭/첫클릭/데이터기반 등.', formula:null },
  { term:'퍼널', en:'Marketing Funnel', cat:'개념', catColor:'yellow', desc:'인지 → 고려 → 전환 → 리텐션 4단계 고객 여정. 단계별 다른 전략 적용.', formula:null },
  { term:'품질지수', en:'Quality Score', cat:'개념', catColor:'yellow', desc:'네이버·구글 검색광고의 광고 품질 점수. 높을수록 낮은 입찰가로 높은 순위 획득.', formula:'예상CTR × 랜딩관련성 × 전환율' },
  { term:'학습 상태', en:'Learning Phase', cat:'개념', catColor:'yellow', desc:'광고 플랫폼 알고리즘이 최적의 유저를 찾는 초기 7~14일 기간. 섣불리 수정하면 학습 초기화.', formula:null },
  { term:'CTA', en:'Call To Action', cat:'개념', catColor:'yellow', desc:'지금 구매, 더 알아보기 등 유저 행동을 유도하는 버튼 또는 문구.', formula:null },
  { term:'CAPI', en:'Conversions API', cat:'추적', catColor:'orange', desc:'서버 투 서버 전환 데이터 전송. iOS 14 이후 픽셀 손실 보완을 위해 Meta 필수 세팅.', formula:null },
  { term:'DPA', en:'Dynamic Product Ads', cat:'개념', catColor:'yellow', desc:'카탈로그 피드와 연동, 유저가 본 상품을 자동으로 광고 소재에 삽입하는 동적 광고.', formula:null },
  { term:'PMAX', en:'Performance Max', cat:'개념', catColor:'yellow', desc:'구글의 AI 기반 전 채널 자동 최적화 캠페인. 검색·디스플레이·유튜브·쇼핑을 하나로 통합.', formula:null }
];

let activeFilter = 'ALL';
function renderGlossary(data) {
  const cats = ['ALL', ...new Set(glossaryData.map(g => g.cat))];
  document.getElementById('glossaryFilter').innerHTML = cats.map(c =>
    `<button class="filter-btn ${c===activeFilter?'active':''}" onclick="setFilter('${c}')">${c}</button>`).join('');
  document.getElementById('glossaryGrid').innerHTML = data.map(g => `
    <div class="glossary-card">
      <div class="g-term">${g.term} <span class="g-en">${g.en}</span>
        <span class="g-category tag ${g.catColor}" style="margin-left:auto">${g.cat}</span>
      </div>
      <div class="g-desc">${g.desc}</div>
      ${g.formula ? `<div class="g-formula">= ${g.formula}</div>` : ''}
    </div>`).join('');
}

function setFilter(cat) {
  activeFilter = cat;
  const q = document.getElementById('glossarySearch').value.toLowerCase();
  filterGlossaryWith(q);
}

function filterGlossary() {
  const q = document.getElementById('glossarySearch').value.toLowerCase();
  filterGlossaryWith(q);
}

function filterGlossaryWith(q) {
  let data = glossaryData;
  if (activeFilter !== 'ALL') data = data.filter(g => g.cat === activeFilter);
  if (q) data = data.filter(g => g.term.toLowerCase().includes(q) || g.en.toLowerCase().includes(q) || g.desc.includes(q));
  renderGlossary(data);
}

// ─── Specs ───
const specData = [
  { icon:'📘', name:'Meta (피드/스토리)', tagline:'Facebook & Instagram', bg:'rgba(24,119,242,0.15)',
    rows:[['피드 비율','1:1, 4:5 권장'],['스토리 비율','9:16 (1080×1920)'],['형식','JPG, PNG, MP4'],['영상 길이','스토리: 15초 이하, 릴스: 60초'],['주의사항','스토리 상하단 CTA·네비게이션 영역에 핵심 요소 배치 금지'],['텍스트','텍스트 과다 시 도달 감소 (20% 이하 권장)']]},
  { icon:'🟡', name:'카카오 비즈보드', tagline:'카카오톡 채팅탭 상단 배너', bg:'rgba(254,203,0,0.12)',
    rows:[['규격','315×258px'],['오브젝트 최소 폭','219px 이상 권장'],['형식','PNG (투명 배경 필수)'],['용량','150KB 이하'],['주의사항','배경 없는 오브젝트 형태 필수'],['필수 표기','브랜드명 또는 제품명 반드시 포함']]},
  { icon:'🟢', name:'네이버 스마트채널', tagline:'네이버 GFA 프리미엄 지면', bg:'rgba(3,199,90,0.08)',
    rows:[['규격','260×160px'],['형식','PNG (투명 배경 필수)'],['실사용 면적','전체의 70% 이하'],['좌우 여백','각 40px 이상 확보'],['용량','200KB 이하'],['주의사항','배경색 없이 오브젝트만 배치']]},
  { icon:'🟢', name:'네이버 GFA 피드', tagline:'네이버 피드 지면', bg:'rgba(3,199,90,0.08)',
    rows:[['비율','1:1 (1200×1200), 16:9 (1200×628)'],['형식','JPG, PNG, MP4'],['텍스트 길이','최대 65자'],['영상 길이','5~60초'],['컬렉션','600×600 썸네일 복수 이미지'],['주의사항','텍스트 60% 이상 이미지 면적 차지 금지']]},
  { icon:'🔵', name:'구글 PMAX', tagline:'Performance Max 전 채널', bg:'rgba(66,133,244,0.08)',
    rows:[['가로 이미지','1200×628px (1.91:1)'],['정방 이미지','1200×1200px (1:1)'],['세로 이미지','960×1200px (4:5)'],['권장 등록 수','이미지 10개+, 로고 5개+'],['짧은 제목','30자 이하 (5개 권장)'],['긴 제목','90자 이하 (5개 권장)']]},
  { icon:'⚫', name:'틱톡', tagline:'세로형 숏폼 영상', bg:'rgba(255,255,255,0.05)',
    rows:[['비율','9:16 (1080×1920) 필수'],['영상 길이','9~15초 권장 (최대 60초)'],['형식','MP4, MOV'],['세이프존','하단·우측 아이콘 영역 핵심 요소 배치 금지'],['텍스트','하단 20% 영역 피하기'],['사운드','음악/사운드 필수 (묵음 광고 효과 낮음)']]},
  { icon:'🟠', name:'당근마켓', tagline:'지역 기반 DA', bg:'rgba(255,111,0,0.08)',
    rows:[['비율','1:1 (1080×1080), 1.91:1 (1200×628)'],['형식','JPG, PNG'],['제목','40자 이하'],['설명','80자 이하'],['주의사항','지역 관련성 높은 소재 권장'],['특이사항','실제 동네 주민처럼 자연스러운 톤앤매너']]},
  { icon:'🔵', name:'토스애즈', tagline:'토스 앱 내 광고', bg:'rgba(82,87,255,0.08)',
    rows:[['유형','문구강조형, 이미지강조형, 보드배너, 영상배너'],['형식','JPG, PNG, MP4'],['금지사항','네온컬러 · 반짝임 효과 · 과장 문구'],['검수기간','2~3 영업일'],['특이사항','금융 관련 자격 증빙 필요한 업종 있음'],['권장','신뢰감 있는 깔끔한 디자인']]}
];

function renderSpecs() {
  document.getElementById('specGrid').innerHTML = specData.map(s => `
    <div class="spec-card">
      <div class="spec-header" style="background:${s.bg}">
        <div class="spec-icon" style="background:${s.bg}">${s.icon}</div>
        <div><div class="spec-name">${s.name}</div><div class="spec-tagline">${s.tagline}</div></div>
      </div>
      <div class="spec-body">
        ${s.rows.map(r=>`<div class="spec-row"><span class="spec-key">${r[0]}</span><span class="spec-val">${r[1]}</span></div>`).join('')}
      </div>
    </div>`).join('');
}

// ─── FAQ ───
const faqData = [
  { q:'CPM, CPC, ROAS... 약어가 너무 많아요. 언제 다 외우나요?',
    a:'처음에 다 외울 필요 없습니다! 가장 먼저 알아야 할 것은 CTR(클릭률)·CPA(전환당 비용)·ROAS(광고비 대비 매출) 세 가지입니다. 나머지는 실무에서 쓰이면서 자연스럽게 익혀집니다.' },
  { q:'광고관리자 화면이 너무 복잡해서 무서워요',
    a:'처음부터 모든 기능을 파악하려 하지 마세요. "캠페인 만들기 → 소재 올리기 → 성과 확인하기" 이 세 가지 흐름만 먼저 익히면 됩니다. 나머지 버튼은 필요할 때 배우면 됩니다.' },
  { q:'네이버 SA와 GFA의 차이를 모르겠어요',
    a:'SA(검색광고)는 유저가 직접 검색할 때 나오는 텍스트 광고입니다. "살 마음이 있는 사람"을 잡는 것. GFA(디스플레이)는 네이버 피드·블로그에 이미지/영상으로 노출됩니다. "관심이 있을 것 같은 사람"에게 보여주는 차이입니다.' },
  { q:'학습 상태(Learning Phase)가 뭔가요? 왜 건드리면 안 되나요?',
    a:'광고 알고리즘이 어떤 유저에게 보여야 성과가 나는지 스스로 학습하는 초기 7~14일입니다. 이 기간에 예산·타겟·소재를 자주 수정하면 학습이 리셋됩니다. 마치 공부 시작한 학생에게 매일 전공을 바꾸는 것과 같아요.' },
  { q:'ROAS 300%면 좋은 건가요?',
    a:'ROAS 100% = 본전. 광고비만큼 매출이 난 것. 보통 커머스는 300~500%를 목표로 합니다. 단 마진 구조에 따라 다릅니다. 클라이언트와 미리 "손익분기 ROAS"를 계산해두는 것이 중요합니다.' },
  { q:'리타겟팅과 LAL의 차이는 무엇인가요?',
    a:'리타겟팅: 이미 우리 사이트에 온 사람(관심 있음)에게 다시 광고합니다. 전환율이 높습니다. LAL: 기존 구매자와 유사한 신규 유저를 탐색합니다. 아직 우리를 모르지만 살 가능성이 높은 사람들입니다.' },
  { q:'CTR은 높은데 CPA가 비싸면 어떻게 해야 하나요?',
    a:'CTR 높음 = 소재는 매력적. CPA 비쌈 = 클릭 후 구매가 안 됨 = 랜딩페이지 문제. 이 경우 LP 로딩 속도, 모바일 UI, 가격 경쟁력, 후기·신뢰 요소를 먼저 점검하세요.' },
  { q:'픽셀이 제대로 설치됐는지 어떻게 확인하나요?',
    a:'Meta: "Meta Pixel Helper" 크롬 확장 프로그램. 구글: "Tag Assistant" 크롬 확장. 카카오: 카카오모먼트 픽셀 관리 메뉴에서 최근 이벤트 수신 여부 확인. 이벤트가 잡히지 않으면 개발자에게 재설치 요청하세요.' },
  { q:'광고 예산을 어떻게 배분해야 하나요?',
    a:'초보자 가이드라인: 리타겟팅(하단퍼널) 40% + 전환 캠페인 40% + 인지·상단퍼널 20%. 단 리타겟팅 모수가 작으면(월 방문자 1만 미만) 효과가 약합니다. 이 경우 신규 유입 중심으로 운영하세요.' },
  { q:'크리테오는 어떤 클라이언트에게 적합한가요?',
    a:'월 방문자 10만명 이상의 이커머스(쇼핑몰)에 적합합니다. 상품 카탈로그 피드가 필요하고 상품 수가 많을수록 동적 배너 효과가 커집니다. 방문자·상품이 적다면 Meta DPA가 더 현실적입니다.' }
];

function renderFAQ() {
  const el = document.getElementById('faqGrid');
  if (!el) return;
  el.innerHTML = faqData.map((f,i) =>
    `<div class="faq-item" id="faq-${i}">
      <div class="faq-q" onclick="toggleFAQ(${i})">${f.q}<span class="faq-icon">+</span></div>
      <div class="faq-a">${f.a}</div>
    </div>`).join('');
}

function toggleFAQ(i) {
  document.getElementById('faq-'+i).classList.toggle('open');
}

// ─── Welcome Modal ───
function closeWelcome() {
  document.getElementById('welcomeOverlay').classList.remove('open');
  sessionStorage.setItem('welcomed','1');
}

// ─── Init ───
renderMedia();
renderGlossary(glossaryData);
renderSpecs();
renderFAQ();
if (!sessionStorage.getItem('welcomed')) {
  document.getElementById('welcomeOverlay').classList.add('open');
}

