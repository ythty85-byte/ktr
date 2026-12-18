/* ============================================================
   KTR ERP 과제계정·관리 가이드 — app.js
   순수 Vanilla JS, 외부 의존성 없음
   ============================================================ */

/* ── 사이트 설정 (변경 가능) ─────────────────────────────── */
const CFG = {
  title:          'KTR ERP 과제관리 웹 가이드',
  googleFormUrl:  'https://docs.google.com/forms/d/e/1FAIpQLSdAITW0FtpoEr4gz51uvQOI0Q6GbR4xOb6vXViZVtWir-WhhA/viewform',
  erpUrl:         'https://erp.ktr.or.kr/',
  /* 관리자 로그인·온라인 저장 — Apps Script 웹앱 URL(_admin-api/). 비밀번호는 여기 두지 않고 웹앱이 확인 */
  adminApiUrl:    'https://script.google.com/macros/s/AKfycbyH0cdpcRAVIWqlfbkBre-COpkS-iBBCYYwQrxB31aMkxS8Yn1W5V46S4fJjKnhPADP/exec',
  /* 헤더 조회수 — Apps Script 웹앱 URL(_ga-stats/). 비어 있으면 표시 안 함 */
  statsUrl:       'https://script.google.com/macros/s/AKfycbxy5XSt1QMFOEHoTR7b_G2NMdKWPWrIS97M2RXGxQ-kXG3lB7Kv7hBBxV4XF89TJAUb/exec',
};

/* ── 네비게이션 구조 ────────────────────────────────────── */
const NAV = [
  { type: 'link', label: '🏠 홈',          href: 'index.html',   id: 'home' },
  { type: 'sep',  label: '과제 진행 단계' },
  { type: 'link', label: '사전검토',        href: 'step-01.html', id: 'step-01', num: '1' },
  { type: 'link', label: '계약·협약 내부결재', href: 'step-02.html', id: 'step-02', num: '2' },
  { type: 'link', label: 'ERP 계정등록',    href: 'step-03.html', id: 'step-03', num: '3' },
  { type: 'link', label: '사업비 집행',     href: 'step-04.html', id: 'step-04', num: '4' },
  { type: 'link', label: '변경신청',        href: 'step-05.html', id: 'step-05', num: '5' },
  { type: 'link', label: '완료보고·정산',   href: 'step-06.html', id: 'step-06', num: '6' },
  { type: 'sep',  label: '보조 절차' },
  { type: 'link', label: '📂 가계정 등록',  href: 'step-07.html', id: 'step-07' },
  { type: 'link', label: '❌ 지출요구 취소', href: 'step-08.html', id: 'step-08' },
  { type: 'sep',  label: '참고' },
  { type: 'link', label: '💡 FAQ',          href: 'faq.html',     id: 'faq' },
  { type: 'link', label: '📋 케이스 모음',   href: 'cases.html',   id: 'cases' },
  { type: 'link', label: '👤 위촉연구원 채용 가이드', href: 'wichok.html', id: 'wichok' },
  { type: 'link', label: '🗺️ 한 눈에 보는 용역과제 등록 절차', href: 'yongyeok.html', id: 'yongyeok' },
  { type: 'link', label: '💡 면세 vs 과세 과제 개념 안내', href: 'vat.html', id: 'vat' },
  { type: 'sep',  label: '과제 제안/수행에 도움이 되는 정보' },
  { type: 'link', label: '📢 R&D 공고/수요조사', href: 'rnd.html', id: 'rnd' },
  { type: 'link', label: '👥 연구원 인원 현황', href: 'info.html', id: 'info' },
];

/* ── 검색 인덱스 ─────────────────────────────────────────
   관리자: 새 페이지 추가 시 이 배열에 항목을 추가하세요.
   ─────────────────────────────────────────────────────── */
const SEARCH_INDEX = [
  /* ══ 홈 ═══════════════════════════════════════════════ */
  {
    id: 'index', href: 'index.html', title: '홈 · ERP 과제관리 웹 가이드',
    tags: ['홈','가이드','공지사항','공지','검토요청','알림톡','자동발송','진행단계','빠른이동','접속주소','즐겨찾기','R&D기획실'],
    excerpt: '용역과제 수행부서 실무자를 위한 ERP 가이드 홈. 과제 진행 6단계·보조 절차 바로가기와 상황별 빠른 이동. 공지 2026-08-26: 변경신청 시 [검토요청] 자동 발송 기능 추가(PPJ 번호 전달 → 버튼 클릭으로 변경).'
  },

  /* ══ 단계별 메인 ═══════════════════════════════════════ */
  {
    id: 'step-01', href: 'step-01.html', title: '1단계 · 사전검토',
    tags: ['사전검토','과제등록신청','사전점검표','사업비사용계획서','부가세적용분류표','기여분','산정검토서','서식','변경구분','사업구분','학술용역','공동연구개발','계약금액','전결','선정'],
    excerpt: '과제 선정 통보 직후, 협약 전에 ERP 과제등록신청으로 사전검토. 첨부: 사전점검표(서식1)·사업비 사용계획서(서식2)·부가세적용분류표·(필요시) 기여분(간접비) 산정 검토서. 간접비는 총 사업비 10% 이상. 사전검토·내부결재·계정등록·완료보고는 연차마다 진행.'
  },
  {
    id: 'step-02', href: 'step-02.html', title: '2단계 · 계약·협약 내부결재',
    tags: ['내부결재','그룹웨어','협약','계약','전자결재','협약서','과제서식','기안','결재선','협조자','R&D기획실장','연구개발계획서'],
    excerpt: '전담기관과 협약서 서명 전 그룹웨어로 내부결재. 결재 > 기안 작성하기 > 과제서식 > [과제 계약-협약 승인 요청]. 협조자에 R&D기획실장을 반드시 지정. 첨부: 사전검토 결재문서·협약서(초안)·연구개발계획서·사업비 사용계획서. 결재 완료 PDF는 3단계 계정등록 시 첨부.'
  },
  {
    id: 'step-03', href: 'step-03.html', title: '3단계 · ERP 계정등록',
    tags: ['계정등록','과제계정','협약완료','예산','참여자등록','사전검토내역','간접경비','130101','110101','참여금액','인건비정보','과제등록신청','검토요청','알림톡','결재상신'],
    excerpt: '협약 완료 후 서류를 ERP에 업로드하면 R&D기획실이 계정을 생성. 개인업무 > 과제관리 > 과제등록신청 > [입력] → 사전검토내역 불러오기 → 참여자등록 → 첨부파일 → 과제예산등록 → 저장 → [검토요청](알림톡) → 검토완료 후 [결재상신].'
  },
  {
    id: 'step-04', href: 'step-04.html', title: '4단계 · 사업비 집행',
    tags: ['인건비','지출요구','간접비','연구수당','직접비','재료비','여비','인건비과제','참여년월','반기','매월','수시','일괄지급'],
    excerpt: '집행 유형: 인건비(매월 초)·직접비(수시)·연구수당(종료 1개월 전~사업실적보고 전 1회)·간접비(반기, 직접비 50% 이상 집행 시 1회 전액). 인건비는 회계관리 > 지출요구관리 > 지출요구입력 > [인건비(과제)] 버튼으로 전용 화면에서 처리.'
  },
  {
    id: 'step-05', href: 'step-05.html', title: '5단계 · 변경신청',
    tags: ['변경신청','사업비변경','참여연구원변경','기간연장','비목전용','연구책임자변경','총사업비','고정해제','잠금','검토요청','알림톡','협조문'],
    excerpt: '사업비 비목 변경, 참여연구원 추가·교체, 기간 연장 등. 변경 유형별 전담기관 승인 필요 여부 확인 후 진행. 사업비는 증감액이 아닌 최종 변경 금액을 원 단위로 입력하고, 금액이 없어진 비목도 0원으로 유지. 기여분 감액 시 R&D기획실에 협조문 선발송.'
  },
  {
    id: 'step-06', href: 'step-06.html', title: '6단계 · 완료보고·정산',
    tags: ['완료보고','정산','회계감사보고서','결과보고서','연구노트','환수금','전결자','연차','변경구분','기반구축','센터장'],
    excerpt: '정산·환수금 반납이 모두 끝난 후 ERP 완료보고. 과제정보조회 > [변경신청] → 변경구분 [완료보고] → 첨부(최종(연차)보고서·정산서류·회계감사보고서·연구노트 스캔본) → [검토요청] → [결재상신]. 전결자: 기반구축 원장 / 일반 과제 센터장·팀장. 연차 과제는 연차마다 진행.'
  },
  {
    id: 'step-07', href: 'step-07.html', title: '가계정 등록',
    tags: ['가계정','임시계정','협약전','협조문','비고란','본계정','전환','사전검토','내부결재','변경신청','검토요청','인건비정보','과제예산정보','R&D기획실장'],
    excerpt: '협약 완료 전 사업비를 먼저 집행해야 할 때 쓰는 예외적 절차. R&D기획실 사전 협의 → 그룹웨어 협조문(수신 R&D기획실장) → 3단계 계정등록과 같은 방법으로 입력(비고란 "가계정 등록", 인건비 정보·과제예산정보 필수). 협약 완료 후 1단계 사전검토·2단계 내부결재를 거쳐 과제정보조회 > 변경신청으로 본계정 전환(비고란 "본계정 전환").'
  },
  {
    id: 'step-08', href: 'step-08.html', title: '지출요구 취소 (인건비 마이너스 처리)',
    tags: ['지출요구취소','마이너스','음수','인건비취소','지출완료건','적용','참여년월','자동해제','인건비과제'],
    excerpt: '결재 완료된 인건비 지출요구 취소 전용 절차. [인건비(과제)] 버튼 → 참여년월 + [지출완료건] 체크 후 조회 → 취소할 건 선택 → [적용] → 마이너스 자동 생성 → 저장 → 결재상신. 결재 완료 시 인건비 고정이 자동 해제됩니다.'
  },

  /* ══ 단계별 세부 항목 ═══════════════════════════════════ */
  {
    id: 'step-03', href: 'step-03.html#참여자-등록', title: '참여자 등록 · 인건비 정보 등록 방법',
    tags: ['참여자등록','인건비정보','참여율관리','자동분배','자동분배제외','월별인건비계산','고정','월별직접입력','참여금액'],
    excerpt: '[참여자 등록]으로 참여율관리 화면을 띄우고 참여금액 합계 = 과제예산 인건비가 되도록 입력. [인건비 정보] → [월별 인건비 계산]으로 월별 정보 생성(자동분배제외 체크 시 1회 일괄 지급). 참여금액과 월금액 합산액이 다르면 저장 불가.'
  },
  {
    id: 'step-03', href: 'step-03.html#비목별-예산입력', title: '과제 예산 — 비목별 입력 방법',
    tags: ['비목별예산','110101','110201','110202','110301','130101','내부인건비','외부인건비','위촉','간접경비','연구수당','다년과제'],
    excerpt: '인건비: 참여연구원별 연간 계상액(참여금액 = 인건비 계상액). 코드 110101 내부인건비·110301 연구수당(식약처용역)은 기여분 O, 110201·110202 외부인건비는 기여분 X. 간접비는 반드시 130101. 다년 과제는 연도별로 예산 분할.'
  },
  {
    id: 'step-04', href: 'step-04.html#인건비-지출요구', title: '인건비 지출요구 입력 방법',
    tags: ['인건비지출요구','인건비과제','참여년월','적용','월별지급','일괄지급','조회','제목','적요','자동고정'],
    excerpt: '회계관리 > 지출요구관리 > 지출요구입력 > [인건비(과제)] 버튼. 월별 지급 과제는 해당 월로, 1회 일괄 지급 과제는 과제 시작월로 조회 → 체크박스 선택 → [적용]. 일괄 지급 과제는 제목·적요를 지출 내용에 맞게 수정. 이미 지출요구된 인건비는 자동 고정됩니다.'
  },
  {
    id: 'step-04', href: 'step-04.html#직접비-지출요구', title: '직접비 지출요구 (재료비·여비·회의비)',
    tags: ['직접비','재료비','시작품제작비','여비','회의비','지출요구','수시','증빙'],
    excerpt: '재료비·시작품제작비·여비·회의비 등 직접비 비목은 일반 지출요구 절차로 입력. 회계관리 > 지출요구관리 > 지출요구입력. 입력 항목과 증빙 요건은 사내 회계 절차 및 전담기관 운영지침을 따릅니다.'
  },
  {
    id: 'step-04', href: 'step-04.html#연구수당', title: '연구수당 집행 시기와 조건',
    tags: ['연구수당','종료1개월전','사업실적보고','11월','12월','산업부','80%','20%','70%','기여도평가표','지급신청서','수정인건비'],
    excerpt: '과제 기간 종료 1개월 전 ~ 사업실적보고 전 1회 집행. 12월 종료 과제는 11월 중, 산업부 과제는 마지막 달 인건비 집행 후. 직접비 80% 이상 집행 시 전액 지급. 수정인건비의 20% 초과 불가, 1인에게 총액의 70% 초과 지급 불가. 준비: 기여도 평가표·지급 신청서·미지급 사유서.'
  },
  {
    id: 'step-04', href: 'step-04.html#간접비', title: '간접비 집행 시기와 조건',
    tags: ['간접비','반기','직접비','50%','일회집행','간접경비','130101'],
    excerpt: '간접비는 반기(과제 기간 1/2 시점) 기준. 해당 반기에 직접비를 50% 이상 집행한 경우 간접비를 1회로 모두 집행합니다.'
  },
  {
    id: 'step-05', href: 'step-05.html', title: '참여연구원 추가·교체 방법',
    tags: ['연구원추가','연구원교체','참여자등록','인건비정보','전체인원','삭제금지','지급분유지','승인공문'],
    excerpt: '추가: [참여자 등록]으로 신규 인원을 넣고 변경된 인원만이 아니라 전체 인원이 입력되어 있어야 합니다. 교체: 제외되는 기존 인원을 삭제하지 말고 새 인원을 추가 — 이미 지급된 인건비는 유지되고 교체 시점 이후분만 신규 연구원에게 지급됩니다.'
  },
  {
    id: 'step-05', href: 'step-05.html#고정-해제', title: '인건비 고정(잠금) 해제 후 변경신청',
    tags: ['고정','잠금','해제','인건비변경','재등록','변경신청','자동변경안됨'],
    excerpt: '고정 해제 → 변경신청 입력 → 내부결재·전담기관 승인 → 변경된 금액으로 인건비 정보 재등록. 고정 상태로 변경신청해도 ERP 인건비 정보는 자동으로 바뀌지 않으므로 승인 후 반드시 직접 수정해야 합니다.'
  },
  {
    id: 'step-08', href: 'step-08.html#인건비-취소', title: '인건비 지출요구 취소 (전용 절차)',
    tags: ['인건비취소','지출완료건','참여년월','적용','마이너스','지출요구번호','사원명','인건비과제'],
    excerpt: '개인업무 > 구매/지출신청 > 지출요구입력 → [인건비(과제)] → 참여년월 + [지출완료건] 필터 체크 후 조회 → 월·사원명·지출요구번호 확인 후 행 선택 → [적용] → 마이너스 자동 생성 → 저장 → 결재상신.'
  },
  {
    id: 'step-08', href: 'step-08.html#결재-완료-후', title: '인건비 취소 결재 완료 후 동작',
    tags: ['결재완료','고정','자동해제','지출요구번호','임시저장','변경신청'],
    excerpt: '마이너스 취소 결재 진행 중에는 인건비정보 팝업에 마이너스 지출요구번호가 임시저장 상태로 표시. 결재가 완료되면 고정(잠금)이 자동으로 풀리고 수정이 가능해집니다 → 5단계 변경신청으로 정보 수정.'
  },

  /* ══ FAQ 요약 ══════════════════════════════════════════ */
  {
    id: 'faq', href: 'faq.html', title: 'FAQ · 자주 묻는 질문',
    tags: ['FAQ','질문','사전검토','계정등록','인건비','연구수당','결재선','계산서','바우처','산학연','가계정','기여분','통장','카드','부가세'],
    excerpt: '과제 ERP 사용 중 자주 묻는 질문 56건 모음. 사전검토·계정등록, 결재선, 사업비 집행, 계산서·실적, 통장·카드, 변경신청, 완료보고·정산, 전담기관별, 바우처, 산학연협력 등 실무 질문 전체 수록.'
  },

  /* ══ FAQ — 사전검토·계정등록 ═══════════════════════════ */
  {
    id: 'faq', href: 'faq.html#faq-q1', title: 'FAQ — 과제 선정 통보 후 ERP 신청 시기',
    tags: ['선정','통보','신청','시기','사전검토','협약서','협약전','즉시'],
    excerpt: '선정 통보를 받는 즉시 1단계 사전검토 진행. 협약서(안)이 아직 없어도 선정 통보서만으로 신청 가능하며, 사업비·기간은 협약 확정 시 수정 신청합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-q3', title: 'FAQ — 가계정이 필요한지 판단',
    tags: ['가계정','임시계정','협약전','선실적','선집행','집행','판단','필요'],
    excerpt: '협약 완료 전에 인건비 등을 먼저 집행해야 한다면 가계정이 필요. 판단이 어려우면 R&D기획실에 문의하세요.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-사전검토변경', title: 'FAQ — 사전검토 후 사업비가 변경되어 협약된 경우',
    tags: ['사전검토','재진행','사업비','변경','협약','사용계획서','수정','서명','내부결재','계정등록'],
    excerpt: '사전검토는 다시 할 필요 없음. 사업비 사용계획서를 협약 시 변경된 사업비로 수정 → 서명 재요청 → 내부결재·계정등록 진행.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-가계정순서', title: 'FAQ — 협약 전 계산서·가계정 등록 순서',
    tags: ['가계정','계산서','협약전','실적','순서','협조전','사전검토','내부결재'],
    excerpt: '가계정 등록은 정식 계정등록과 동일 순서: 협조전 → 사전검토(ERP) → 내부결재(그룹웨어) → 계정등록(ERP). 협약 완료 후 본계정으로 전환.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-참여연구원등록', title: 'FAQ — 참여연구원·사업비 직접 등록 책임',
    tags: ['참여연구원','사업비','직접','등록','신청','대행','검토','R&D기획실'],
    excerpt: '참여연구원·사업비 등록·변경은 해당 과제의 참여연구원이 직접 신청. R&D기획실에서 작성 대행은 불가하고 검토는 가능합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-예산등록', title: 'FAQ — ERP 과제 예산등록 방법',
    tags: ['예산등록','세세목','기여분','간접경비','내부인건비','과제예산정보','항','예산과목명'],
    excerpt: '과제등록신청 화면 우측 하단 과제예산정보 창에서 세세목별로 등록. 내부인건비·간접비는 기여분에도 금액을 작성하며, 간접비를 기여분으로 넣을 때는 항·예산과목명 모두 [간접경비]로 지정합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-첨부파일', title: 'FAQ — ERP 첨부파일 위치',
    tags: ['첨부파일','첨부','업로드','자체변경','변경신청서','승인공문','전담기관','과제등록신청'],
    excerpt: '과제등록신청 창 하단 가운데 [과제관련 첨부파일]에 등록. 자체변경은 변경신청서만, 전담기관 승인 변경은 승인요청·승인공문도 함께 첨부합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-erp코드', title: 'FAQ — 기여분 ERP 코드번호 (인건비·간접경비)',
    tags: ['ERP코드','코드번호','기여분','110101','130101','내부인건비','간접경비','지출제외'],
    excerpt: '내부인건비 계열(1101/110101/110102/110103)과 간접경비 130101. 이 코드는 지출 제외 처리되어 기여분으로 인정됩니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-기여분25', title: 'FAQ — 기여분 25% 미달 시 사업비산정검토서',
    tags: ['기여분','25%','미달','사업비산정검토서','검토서','사업개요','미달사유','사전검토','내부결재','첨부'],
    excerpt: '기여분이 25% 이상 되지 않으면 사업비산정검토서가 필요합니다. 정해진 양식은 없고 사업개요와 기여분 미달 사유가 확인되도록 작성해 사전검토·내부결재 시 첨부파일에 첨부합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-전담기관없음', title: 'FAQ — 시행부처/전담기관이 ERP에 없을 때',
    tags: ['시행부처','전담기관','지방자치단체','기타','정부부처','공공기관','등록'],
    excerpt: '시행부처·전담기관은 정부부처·공공기관만 기본 등록되어 있습니다. 기타 기관은 [지방자치단체] 또는 [기타]로 등록하세요.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-주관기관없음', title: 'FAQ — 주관기관이 ERP에 없을 때',
    tags: ['주관기관','거래처','거래처정보등록','공통관리','권한','고객지원팀','접수담당자','등록'],
    excerpt: 'ERP공통관리 > 거래처정보등록에서 주관기관을 등록할 수 있습니다. 권한이 없으면 권한 있는 분(고객지원팀·접수담당자)에게 요청하세요.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-이름검색안됨', title: 'FAQ — 과제 참여자 이름이 검색되지 않음',
    tags: ['참여자','검색','이름','참여율','체크','해제','100%','초과'],
    excerpt: '참여율 체크 여부의 체크를 해제하고 검색하세요. ERP에서 과제 참여율이 100%를 넘으면 검색되지 않습니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-참여율확인', title: 'FAQ — 연구원 개인 과제 참여율 100% 확인',
    tags: ['참여율','참여율현황','100%','초과','확인','개인별','과제관리','기간내참여율'],
    excerpt: 'ERP > 개인업무 > 과제관리 > 참여율현황 메뉴에서 개인별로 확인할 수 있습니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-참여율확인', title: 'FAQ — 참여율현황이 100%를 넘으면 어떻게 되나요?',
    tags: ['참여율','100%','초과','국가연구개발혁신법','혁신법','국가계약법','지방계약법','용역','비R&D','동시수행','인건비계상율','제외'],
    excerpt: '참여율현황·기간내참여율에는 R&D·비R&D(용역) 모든 과제가 표시됩니다. 국가연구개발혁신법 적용 사업은 합산 100%를 넘으면 안 되지만, 국가계약법·지방계약법을 적용받는 일반 용역은 산정 기준에서 제외 — 용역 참여율을 뺀 전체가 100% 이하면 됩니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-참여율확인', title: 'FAQ — 퇴사한 직원을 ERP 과제참여자에 추가',
    tags: ['퇴사','퇴사자','직원','추가','참여연구원','변경신청','정보전산실','협조'],
    excerpt: '참여연구원 변경으로 변경신청 → 퇴사한 직원 성명을 R&D기획실에 알림 → 정보전산실 협조로 추가됩니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-검토요청', title: 'FAQ — [검토요청] 버튼을 누르면 누구에게 알림톡이 가나요?',
    tags: ['검토요청','알림톡','메세지','PPJ','신청번호','계정등록담당자','승인','결재상신'],
    excerpt: 'R&D기획실 계정등록 담당자에게 "000님이 신청한 PPJ-20xx-xxxxxx 검토요청이 있습니다" 메시지가 전송됩니다. 검토가 끝나면 신청자에게 승인 메시지가 오고, 그 후 [결재상신]하면 됩니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-내부양식', title: 'FAQ — 과제 관련 신청서 내부 양식',
    tags: ['양식','내부양식','과제서식','서식','용역과제운영요령','요령','그룹웨어','게시판'],
    excerpt: '그룹웨어 요령 게시판의 용역과제운영요령에 서식으로 포함되어 있습니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-변경신청위치', title: 'FAQ — 과제 변경신청 위치',
    tags: ['변경신청','위치','메뉴','과제정보조회','과제명','검색','버튼','비활성화'],
    excerpt: 'ERP > 개인업무 > 과제정보조회 > 과제명 검색 > 좌측 상단 [변경신청] 클릭. 이미 과제등록신청 창이 열려 있으면 버튼이 비활성화됩니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-변경버튼', title: 'FAQ — 변경신청 중 과제예산정보·참여자정보 버튼 비활성화',
    tags: ['버튼','비활성화','활성화','변경구분','사업비변경','참여연구원변경','저장','조회','과제예산정보','참여자정보'],
    excerpt: '변경구분에서 [사업비변경] 또는 [참여연구원변경]을 선택 → [저장] → [조회]를 누르면 버튼이 활성화됩니다.'
  },

  /* ══ FAQ — 결재선 ══════════════════════════════════════ */
  {
    id: 'faq', href: 'faq.html#faq-x-결재센터장', title: 'FAQ — 참여연구원이 과제책임자와 다른 부서일 때 결재',
    tags: ['결재','센터장','다른부서','다른팀','과제책임자','결재선','실적분배'],
    excerpt: '과제책임자가 속한 센터의 센터장님 결재를 받으면 됩니다. (실적분배와 무관)'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-결재500', title: 'FAQ — 과제 지출금액 500만원 이상 결재',
    tags: ['결재','500만원','1000만원','본부장','전결','위임전결','과제책임자','팀장'],
    excerpt: '과제책임자가 팀장급 이상이면 전결권자입니다. 1,000만원을 초과하는 경우 내부결재(본부장) 공문 첨부가 필요합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-결재퇴사', title: 'FAQ — 과제책임자 퇴사 후 결재',
    tags: ['퇴사','결재','센터장','대체','과제책임자','실적부서'],
    excerpt: '과제 실적부서의 센터장님 결재로 대체하여 진행하시면 됩니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-결재부원장', title: 'FAQ — 부원장 부재 시 결재 (1억 이상 과제)',
    tags: ['부원장','부재','원장','결재','1억','내부결재'],
    excerpt: '1억이 넘어 부원장님 결재가 필요한데 부재중이면 원장님 결재를 받으면 됩니다.'
  },

  /* ══ FAQ — 사업비 집행 ═════════════════════════════════ */
  {
    id: 'faq', href: 'faq.html#faq-q4', title: 'FAQ — 지난달 인건비를 이번 달에 처리 (소급)',
    tags: ['소급','인건비','지난달','이번달','처리','전담기관','규정','R&D기획실','확인'],
    excerpt: '소급 처리는 가능하지만 전담기관 규정에 따라 인정 여부가 다릅니다. 반드시 R&D기획실에 먼저 확인하세요.'
  },
  {
    id: 'faq', href: 'faq.html#faq-q5', title: 'FAQ — 위촉연구원 인건비 집행 서류',
    tags: ['위촉','위촉연구원','계약서','양식','계좌','참여확인서','지출요구','서류'],
    excerpt: '필요 서류: 위촉 계약서(정해진 양식 없음 — 과제책임자가 직접 작성), 위촉연구원 계좌 정보, 과제 참여 확인서. 위촉 계약서 없이는 지출요구 불가.'
  },
  {
    id: 'faq', href: 'faq.html#faq-q6', title: 'FAQ — 재료비로 계상된 예산을 여비로 사용 가능?',
    tags: ['비목','전용','재료비','여비','승인','자율','10%','변경신청'],
    excerpt: '비목 간 전용은 원칙적으로 전담기관 승인이 필요합니다(일부 기관은 10% 이내 자율 전용 허용). 5단계 변경신청을 먼저 진행하세요.'
  },
  {
    id: 'faq', href: 'faq.html#faq-취소방법', title: 'FAQ — 결재 완료된 지출요구 취소 방법',
    tags: ['지출요구','취소','인건비','직접비','마이너스','음수','지출완료','체크박스','적용'],
    excerpt: '인건비와 직접비의 취소 방법이 다릅니다. 인건비: [인건비(과제)] 버튼 → [지출완료건] 체크 → 마이너스 자동 생성. 직접비: 동일 비목으로 음수(-) 직접 입력.'
  },
  {
    id: 'faq', href: 'faq.html#faq-연구수당', title: 'FAQ — 연구수당은 언제 집행하나요?',
    tags: ['연구수당','집행','시기','1개월전','11월','12월','종료','사업실적보고','산업부','80%','전액'],
    excerpt: '과제 기간 종료 1개월 전 ~ 사업실적보고 전 1회. 12월 종료 과제는 11월 중 1회. 산업부 과제는 마지막 달 인건비 집행 후. 전액 지급은 직접비 80% 이상 집행 시.'
  },
  {
    id: 'faq', href: 'faq.html#faq-인건비정보등록', title: 'FAQ — 인건비 정보 등록이란?',
    tags: ['인건비정보','계상액','참여연구원','등록','상신','불가','조회','지출요구'],
    excerpt: '참여연구원별 연간 인건비 계상액을 미리 ERP에 등록하는 절차. 미등록 시 지출요구 화면에서 해당 연구원이 조회되지 않아 상신할 수 없습니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-조회안됨', title: 'FAQ — [인건비(과제)] 버튼에서 참여연구원 조회 안 됨',
    tags: ['조회','안됨','참여연구원','인건비정보','미등록','참여기간','년월','변경신청'],
    excerpt: '원인 3가지: ① 인건비 정보 미등록(가장 흔함), ② 선택 년월이 참여 기간 밖, ③ 변경신청 승인 후 ERP 반영 미완료.'
  },
  {
    id: 'faq', href: 'faq.html#faq-고정해제', title: 'FAQ — 인건비 금액이 고정(잠금)되어 수정·취소 안 됨',
    tags: ['고정','잠금','해제','수정','취소','불가','인건비','인건비정보'],
    excerpt: '인건비 정보 등록 시 고정 처리된 경우입니다. 인건비 정보 등록 화면에서 해당 연구원의 고정을 먼저 해제한 후 취소·변경을 진행하세요.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-구매지출', title: 'FAQ — 과제 구매요구·지출요구 자격',
    tags: ['구매요구','지출요구','출장요구','교통비','참여연구원','자격','아무나'],
    excerpt: '과제의 구매·지출요구는 과제 참여연구원만 올릴 수 있습니다. 출장요구·교통비도 마찬가지입니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-세세목', title: 'FAQ — 세세목 선택을 잘못했을 때',
    tags: ['세세목','수정','변경','지출','완료','R&D기획실','요청'],
    excerpt: '세세목 변경은 지출이 모두 완료된 이후 R&D기획실에 요청해 주세요.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-부가세등록', title: 'FAQ — 사업비 부가가치세 ERP 등록 방법',
    tags: ['부가세','부가가치세','등록','과제예산','세세목','계약금액','제외'],
    excerpt: '부가가치세는 ERP 과제예산에 따로 등록하지 않습니다. 계약금액·세세목 등록 시 부가세를 제외한 금액을 입력하세요.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-면세과세', title: 'FAQ — 면세/과세 과제 판단',
    tags: ['면세','과세','부가세','전담기관','판단','문의'],
    excerpt: '면세/과세 판단은 전담기관에 문의하세요. 일반적으로 정부출연금만 있으면 면세, 부가세를 따로 받으면 과세입니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-비영리', title: 'FAQ — KTR 비영리기관 입증 자료 (회계법인 요구 시)',
    tags: ['비영리','비영리기관','부가세','미환원','환원','회계법인','확인서','직인','날인','법인등기부등본','KTR','재무회계실','민법','법령'],
    excerpt: '(재)한국화학융합시험연구원은 국가표준기본법 부칙 제2조 및 민법 제32조에 의한 비영리기관입니다. 부가세 미환원 기관임을 명기한 확인서(직인 날인, 양식 없음)를 직접 작성해 전달하고, 통과되지 않으면 재무회계실에 부가세 환원을 받지 않았다는 서류를 요청하세요.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-간접비관리', title: 'FAQ — 모든 과제의 간접비 관리 주체',
    tags: ['간접비','관리','산학연','산학연협력사업','연구원','수입','R&D기획실'],
    excerpt: 'R&D기획실은 산학연협력사업의 간접비만 관리합니다. 그 외 모든 과제의 간접비는 연구원 수입으로 반영됩니다.'
  },

  /* ══ FAQ — 계산서·실적 ═════════════════════════════════ */
  {
    id: 'faq', href: 'faq.html#faq-x-계산서실적', title: 'FAQ — 계정등록 후 계산서 발행·실적 반영',
    tags: ['계산서','실적','IST','RCMS','발행','재무회계실','R&D기획실','사용권한'],
    excerpt: 'ERP 계정등록 시 IST 의뢰시험신청서를 함께 첨부하면 R&D기획실이 재무회계실에 계산서 발행을 요청합니다. 실적은 계산서 발행 후 하루 정도 뒤 반영. RCMS로 지출되는 과제는 재무회계실 담당자에게 사용권한을 부여해야 발행 가능합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-선금계산서', title: 'FAQ — 선금 70% 받은 후 잔금 계산서 발행',
    tags: ['선금','잔금','70%','계산서','발행','IST','의뢰시험신청서','재무회계실','자체발행'],
    excerpt: '나머지 금액을 받을 때 해당 금액에 대한 IST 의뢰시험신청서를 만들어 재무회계실로 직접 전달하여 계산서를 발행합니다. 지원 지출 과제는 자체 발행.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-부가세계산서', title: 'FAQ — 부가세 신고 안 하는 전담기관이 계산서 거부 (식약처·기정원)',
    tags: ['부가세','신고','계산서','거부','식약처','기정원','상위기관','담당자','참여연구원'],
    excerpt: '계산서 업체는 전담기관 혹은 상위기관으로 하되, 계산서 담당자를 KTR 참여연구원 중 한 명으로 선택하여 발행합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-IST', title: 'FAQ — 의뢰시험신청서(IST) 만드는 방법',
    tags: ['IST','의뢰시험신청서','상담접수관리','접수등록','업무분류','용역과제'],
    excerpt: 'ERP 상담접수관리 > 기타-접수등록 > 업무분류: 용역과제로 설정하여 작성합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-실적배분', title: 'FAQ — 실적 100% A팀 배정 방법',
    tags: ['실적','배분','100%','담당부서','수행실적','마케팅실적','협조요청','실적분배','상담접수관리','추가정보선택'],
    excerpt: '접수는 상담접수관리 권한자가 진행하되 담당부서를 A팀으로 설정 → 상단 추가정보선택 > 협조요청 실적분배창에서 A팀 추가, 실적 100 설정 → 수행실적·마케팅실적 모두 A팀에 배정됩니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-실적배분', title: 'FAQ — 서로 다른 부서가 같은 과제를 수행할 때 지출 분배',
    tags: ['부서','지출','분배','나누기','소속부서','기안','구매요구','지출요구','기획조정실','지출비율','조정'],
    excerpt: '인건비를 제외한 직접비 지출은 기안하는 연구자의 소속부서로 잡히며 과제책임자·결재자 소속과 무관합니다. ① 부서별로 각각 기안하거나, ② 한 부서가 기안한 뒤 합의된 지출비율을 기획조정실에 전달해 지출 조정을 요청합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-나라장터', title: 'FAQ — 나라장터 계약 과제 계산서 발행',
    tags: ['나라장터','계산서','세금계산서','발행','수행부서','R&D기획실','계정담당자'],
    excerpt: '나라장터 계약 과제는 수행부서 담당자가 계산서를 나라장터에서 직접 발행합니다. 발행된 세금계산서는 반드시 R&D기획실 계정담당자에게 전달하세요.'
  },

  /* ══ FAQ — 통장·카드 ═══════════════════════════════════ */
  {
    id: 'faq', href: 'faq.html#faq-x-통장', title: 'FAQ — 과제용 통장 만드는 방법',
    tags: ['통장','개설','재무회계실','협조전','과제서식','그룹웨어','통장개설신청서','협약전'],
    excerpt: '과제용 통장은 재무회계실에 협조전을 발송합니다(그룹웨어 > 결재 > 기안하기 > 과제서식 > 과제 통장개설 신청서). 계정등록 전에 먼저 개설 가능합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-카드', title: 'FAQ — 과제 카드 만드는 방법',
    tags: ['카드','과제카드','발급','등록신청서','재무회계실','그룹웨어','과제서식','자체발행'],
    excerpt: 'ERP 계정등록 완료 후 재무회계실에 카드 발행을 요청합니다(그룹웨어 > 결재 > 기안 작성하기 > 과제서식 > 06. 과제카드발급 및 등록신청서). 지원 지출과제는 자체 발행.'
  },

  /* ══ FAQ — 변경신청 ════════════════════════════════════ */
  {
    id: 'faq', href: 'faq.html#faq-q9', title: 'FAQ — 참여연구원 교체 절차',
    tags: ['참여연구원','교체','연구원','전담기관','승인','소급','취소','변경신청'],
    excerpt: '5단계 변경신청을 통해 처리합니다. 전담기관 승인이 필요한 경우가 대부분이므로 R&D기획실에 사전 문의하세요. 기존 연구원에게 이미 지급된 인건비는 소급 취소되지 않습니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-협조문', title: 'FAQ — 변경신청 시 R&D기획실 협조문 필요 여부',
    tags: ['협조문','변경신청','기여분','R&D기획실장','협의','발송','첨부'],
    excerpt: '기여분이 변경되지 않으면 ERP 변경신청만으로 됩니다. 기여분 변경 건은 R&D기획실장과 협의 후 기여분 변경 협조문을 먼저 발송하고, ERP 변경신청 시 협조문도 첨부합니다.'
  },

  /* ══ FAQ — 완료보고·정산 ═══════════════════════════════ */
  {
    id: 'faq', href: 'faq.html#faq-q11', title: 'FAQ — 과제 종료 후 미집행 예산 처리',
    tags: ['미집행','잔액','종료','반납','이월','전담기관','문의'],
    excerpt: '원칙적으로 전담기관에 반납합니다. 일부 기관은 이월을 허용하기도 하므로 정확한 내용은 전담기관에 문의하세요.'
  },
  {
    id: 'faq', href: 'faq.html#faq-q11', title: 'FAQ — 과제 완료보고는 언제 어떻게 하나요?',
    tags: ['완료보고','정산','환수금','반납','변경구분','과제정보조회','최종보고서','회계정산보고서','연구노트','첨부'],
    excerpt: '과제 정산 및 환수금 반납까지 모두 처리된 이후에 진행합니다. ERP > 개인업무 > 과제정보조회 > 과제명 검색 > 변경신청 > 변경구분: 완료보고. 첨부: 최종보고서·회계정산보고서·정산서류(PDF)·연구노트 스캔본.'
  },

  /* ══ FAQ — 전담기관별 ══════════════════════════════════ */
  {
    id: 'faq', href: 'faq.html#faq-q13', title: 'FAQ — KEIT vs KIAT 집행 방식 차이',
    tags: ['KEIT','KIAT','전담기관','연구수당','분기','반기','자율전용','10%','참여율'],
    excerpt: 'KEIT 연구수당은 분기별, KIAT은 반기별. 비목 자율 전용 한도는 KEIT 10%, KIAT은 별도 지침. 인건비 계상 방식은 양쪽 모두 참여율 기반.'
  },

  /* ══ FAQ — 바우처 ══════════════════════════════════════ */
  {
    id: 'faq', href: 'faq.html#faq-x-바우처', title: 'FAQ — 바우처 사용 방법',
    tags: ['바우처','쿠폰','사업장','사용처','현금화','현물','청구계산서','시험의뢰'],
    excerpt: '바우처는 쿠폰과 같아 정해진 사업장에서만 사용하며 현금화는 불가합니다. 인건비는 현물로 지원. KTR에 시험의뢰 시 일반 접수 후 청구계산서를 발행합니다.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-혁신바우처', title: 'FAQ — 제조중소기업혁신바우처 사용',
    tags: ['혁신바우처','제조중소기업','수행계약서','서비스신청','접수','순서','부가세'],
    excerpt: '수행계약서를 작성하고 시스템에서 서비스를 신청한 이후에 접수를 진행해야 합니다. 접수를 먼저 하면 절대 사용 불가이므로 반드시 서비스 신청을 먼저 진행하세요.'
  },

  /* ══ FAQ — 산학연 ══════════════════════════════════════ */
  {
    id: 'faq', href: 'faq.html#faq-x-산학연관리', title: 'FAQ — 산학연협력사업을 R&D기획실에서 관리하는 이유',
    tags: ['산학연','산학연협력','R&D기획실','운영요령','36조','전담조직','총괄책임자','간접비','300만원','연회비'],
    excerpt: 'R&D기획실은 중소기업기술개발 운영요령 제36조 중소기업 지원 전담조직의 설치운영에 의해 운영되며, R&D기획실장이 산학연협력사업 총괄책임자입니다. 과제별 최대 300만원 지원 가능(홍보부스·해외학회참가비·교육비 등), 간접비 책정금액에 비례해 협회 연회비 납부.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-산학연사업목록', title: 'FAQ — 중소기업기술개발 지원사업 제3조 1항 사업 목록',
    tags: ['산학연','중소기업기술개발','지원사업','제3조','기술혁신촉진법','Collabo','출연','사업타당성','사업화','경영기술지도','생산성'],
    excerpt: '중소기업 기술혁신 촉진법에 의거한 사업 목록(시행 26.01.21). 기술혁신 촉진 지원사업(제9조), 기술혁신 중소기업자 출연(제10조), 산학연 공동기술혁신 출연(산학연 Collabo R&D, 제11조), 사업타당성 조사(제12조), 사업화 지원(제14조) 등.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-해외신용조사', title: 'FAQ — 해외수요처 국외기업 신용조사',
    tags: ['해외','국외기업','신용조사','구매조건부','신제품개발','한국무역보험공사','ksure','보고서'],
    excerpt: '구매조건부신제품개발사업 기업제안과제 신청 시 한국무역보험공사가 발급한 국외기업 신용조사보고서가 필수입니다. cyber.ksure.or.kr 가입 후 [국외기업신용조사]를 진행하되 기간을 여유 있게 잡으세요.'
  },
  {
    id: 'faq', href: 'faq.html#faq-x-출장비', title: 'FAQ — 출장시험 출장비 3급 11호봉 산정 근거',
    tags: ['출장','출장시험','출장비','3급','11호봉','일반의뢰시험규정','급여규정','평균급여','산정표','다운로드','CS전략실'],
    excerpt: '일반의뢰시험규정 제16조(출장시험) 제3항: 출장시험 출장비는 급여규정의 3급 11호봉에 해당하는 1일 평균급여에 준하는 금액 이상을 받고, 1일을 넘으면 초과일수만큼 더합니다. 2027년 의뢰시험 출장비 산정표 다운로드(내용문의: CS전략실).'
  },

  /* ══ 케이스 모음 ═══════════════════════════════════════ */
  {
    id: 'cases', href: 'cases.html', title: '케이스 모음 · 실무 시나리오',
    tags: ['케이스','시나리오','인건비취소','참여자','위촉연구원','퇴사','결재선','전결자','동시변경','검토','세세목','나라장터','기여분','미집행'],
    excerpt: '실무 상황별 처리 15건. 인건비·지출요구(1~4) / 결재선·전결자(5~8) / 변경·검토(9~12) / 등록·계산서·정산(13~15) 4개 카테고리.'
  },
  {
    id: 'cases', href: 'cases.html#case-01', title: 'CASE 1 — 이미 지출요구된 인건비를 취소해야 해요',
    tags: ['인건비','취소','지출완료건','참여년월','적용','마이너스','고정','자동해제'],
    excerpt: '회계관리 > 지출요구관리 > 지출요구입력 > [인건비(과제)] → 참여년월 설정 + [지출완료건] 체크 후 조회 → 취소할 건 선택 → [적용] → 마이너스 자동 생성 → 저장 → 결재상신. 취소 결재 완료 시 고정이 자동 해제됩니다.'
  },
  {
    id: 'cases', href: 'cases.html#case-02', title: 'CASE 2 — 과제 참여자 검색 시 직원이름이 안 나와요',
    tags: ['참여자','검색','이름','참여율','체크','해제','100%','초과','참여율현황'],
    excerpt: '참여율 체크여부 체크박스를 해제하고 다시 검색하세요. 해당 연구원의 ERP 과제참여율이 100%를 초과하면 검색되지 않습니다. 개인별 참여율은 ERP > 개인업무 > 과제관리 > 참여율현황에서 확인.'
  },
  {
    id: 'cases', href: 'cases.html#case-03', title: 'CASE 3 — 위촉연구원을 새로 채용·등록해야 해요',
    tags: ['위촉연구원','채용','등록','사전협의','협조전','R&D기획실','내부인건비','비목','분리'],
    excerpt: '위촉연구원 채용 시 R&D기획실과 사전협의(협조전)가 필요합니다. 이후 참여연구원 등록(또는 변경신청)으로 ERP에 추가하며, 내부인건비와 위촉연구원 인건비는 비목을 분리해 등록합니다(내부인건비 / 내부인건비(위촉)).'
  },
  {
    id: 'cases', href: 'cases.html#case-04', title: 'CASE 4 — 퇴사한 직원을 ERP 과제참여자에 추가해야 해요',
    tags: ['퇴사','직원','추가','참여연구원','변경신청','R&D기획실','정보전산실','협조'],
    excerpt: '참여연구원 변경으로 변경신청을 먼저 올린 후, 퇴사한 직원명을 R&D기획실에 알리면 정보전산실 협조를 거쳐 추가됩니다.'
  },
  {
    id: 'cases', href: 'cases.html#case-05', title: 'CASE 5 — 참여연구원과 과제책임자가 다른 팀인데 누구 결재를 받나요?',
    tags: ['결재선','센터장','과제책임자','다른팀','실적분배'],
    excerpt: '과제책임자가 속한 센터의 센터장님 결재를 받으면 됩니다. (실적분배와 무관) 예) 참여연구원(A센터) → 과제책임자(B센터) → B센터장.'
  },
  {
    id: 'cases', href: 'cases.html#case-06', title: 'CASE 6 — 과제 지출금액이 1,000만 원을 넘으면?',
    tags: ['1000만원','본부장','전결','위임전결세칙','내부결재','공문','장비','기조팀'],
    excerpt: '과제책임자가 팀장급 이상이면 과제책임자가 전결권자입니다(위임전결세칙). 단 1,000만 원이 넘으면 본부장까지 내부결재 공문을 첨부해야 하며, 장비 구입 시에는 기조팀 검토도 필요합니다.'
  },
  {
    id: 'cases', href: 'cases.html#case-07', title: 'CASE 7 — 1억 이상 과제 부원장 결재인데 부원장이 부재중이에요',
    tags: ['부원장','부재','원장','결재','1억'],
    excerpt: '원장 결재를 받아 진행하시면 됩니다.'
  },
  {
    id: 'cases', href: 'cases.html#case-08', title: 'CASE 8 — 과제 종료 후 과제책임자가 퇴사했는데 결재가 필요해요',
    tags: ['과책','퇴사','센터장','대체','실적부서','결재'],
    excerpt: '과제 실적부서의 센터장님 결재로 대체하여 진행하시면 됩니다.'
  },
  {
    id: 'cases', href: 'cases.html#case-09', title: 'CASE 9 — 사업비와 참여연구원을 동시에 변경하고 싶어요',
    tags: ['동시변경','사업비','참여연구원','순차','초기화','결재완료','변경신청'],
    excerpt: '두 가지 이상의 변경은 동시에 신청할 수 없습니다. 하나를 먼저 변경신청 → R&D기획실 결재 완료 후 다음 변경을 진행하세요. 결재 완료 전에 다음 신청을 작성하면 먼저 변경했던 내용이 초기화됩니다.'
  },
  {
    id: 'cases', href: 'cases.html#case-10', title: 'CASE 10 — 변경신청 중 과제예산정보·참여자정보 버튼이 활성화되지 않아요',
    tags: ['버튼','활성화','변경구분','사업비변경','참여연구원변경','저장','조회'],
    excerpt: '변경구분에서 [사업비변경] 또는 [참여연구원변경]을 선택 → [저장] → [조회]를 누르면 해당 버튼이 활성화됩니다.'
  },
  {
    id: 'cases', href: 'cases.html#case-11', title: 'CASE 11 — ERP 등록·변경을 작성했는데 검토를 받고 싶어요',
    tags: ['검토','PPJ','신청번호','R&D기획실','결재상신','상신전','첨부서류'],
    excerpt: 'ERP 신청번호 PPJ-2026-******를 R&D기획실에 알려주면 등록 내용과 첨부 서류를 확인해 줍니다. 결재상신 후 변경하려면 결재를 풀어야 하므로 반드시 결재상신 전에 검토를 요청하세요.'
  },
  {
    id: 'cases', href: 'cases.html#case-12', title: 'CASE 12 — 지출 시 세세목을 잘못 선택했는데 수정이 안 돼요',
    tags: ['세세목','변경','수정','지출','완료','R&D기획실','요청'],
    excerpt: '세세목 변경은 지출이 모두 완료된 이후 R&D기획실에 요청하면 처리됩니다.'
  },
  {
    id: 'cases', href: 'cases.html#case-13', title: 'CASE 13 — 나라장터에서 계약한 과제의 계산서는 어떻게 발행하나요?',
    tags: ['나라장터','계산서','발행','직접','재무회계실','R&D기획실','계정등록'],
    excerpt: '나라장터 계약 과제의 계산서는 나라장터에서 직접 발행합니다. ERP 계정등록 이후 발행받은 계산서를 재무회계실·R&D기획실에 전달하세요.'
  },
  {
    id: 'cases', href: 'cases.html#case-14', title: 'CASE 14 — 기여분이 25% 미달이에요',
    tags: ['기여분','25%','미달','산정검토서','사유서','사전검토','내부결재','사업비사용계획서','본부장','소장'],
    excerpt: '기여분·간접비 산정 검토서(사유서)를 작성해 사전검토 첨부파일 및 내부결재 시 사업비 사용계획서와 함께 업로드합니다. 내부인건비·간접비 외에 연구원에 기여되는 비용을 포함한 기여율이 25% 이상임을 명기하고, ERP 사전검토 결재 라인을 본부장/소장까지 받습니다.'
  },
  {
    id: 'cases', href: 'cases.html#case-15', title: 'CASE 15 — 과제 종료 후 미집행 예산이 남았어요',
    tags: ['미집행','예산','이월','반납','전담기관','계속비','비고란','R&D기획실'],
    excerpt: '이월 인정 여부와 반납 절차는 전담기관별로 다르며, 매뉴얼은 이월금에 대해 "비목 비고란에 계속비 기재"만 규정합니다. 구체적인 처리 방법은 R&D기획실에 문의하세요.'
  },

  /* ══ 위촉연구원 채용 가이드 ═════════════════════════════ */
  {
    id: 'wichok', href: 'wichok.html', title: '위촉연구원 채용 가이드',
    tags: ['위촉연구원','채용','채용기준','급여','박사급','석사급','학사급','320만원','260만원','계약해지','내부결재','채용공고','협조전','비밀유지서약서','사전협의'],
    excerpt: '용역과제운영요령 제43조에 따라 R&D기획실과 사전협의 필수. 채용 기준: 과제 금액 1.5억 이상 + 연구원 기여분 30% 이상, 계약기간 2년 이내. 급여 상한(참여율 100% 기준): 박사급 별도협의·석사급 320만원·학사급 260만원(4대보험 미포함). 절차: 내부결재(전결 본부장/단장) → 채용공고 → 채용완료 협조전(비밀유지서약서 첨부).'
  },

  /* ══ 용역과제 등록절차 한눈에 ═══════════════════════════ */
  {
    id: 'yongyeok', href: 'yongyeok.html', title: '한 눈에 보는 용역과제 등록절차',
    tags: ['용역과제','등록절차','절차도','한눈에','전결자','가계정','사전검토','협약승인','계정등록','완료보고','수입관리용신청서'],
    excerpt: '용역과제 수행 전 과정을 한 장으로 정리한 절차도. 사전검토·협약승인 내부결재·계정등록·사업 수행 및 집행·완료보고 단계별 시스템(ERP/그룹웨어)과 서류를 한눈에 확인. 과제책임자가 팀장 이상이면 과제책임자가 전결자.'
  },

  /* ══ 면세 vs 과세 과제 ═════════════════════════════════ */
  {
    id: 'vat', href: 'vat.html', title: '면세 vs 과세 과제 개념 안내',
    tags: ['면세','과세','부가세','VAT','세금계산서','계산서','매입세액','환급','비영리','면세사업자','신고','가산세','예산','미환원','확인서'],
    excerpt: '비영리 면세사업자(KTR) 기준. 면세과제는 부가세 없이 계산서 발행·신고 의무 없음. 과세과제는 부가세 별도 수령·세금계산서 발행·연 2회 신고 납부 의무(1기 7월, 2기 다음 해 1월). 매입 부가세는 양쪽 모두 환급 불가 → 예산에 10% 포함 필수.'
  },

  /* ══ 연구원 인원 현황 ══════════════════════════════════ */
  {
    id: 'info', href: 'info.html', title: '연구원 인원 현황',
    tags: ['인원','인원현황','총원','정규','계약','박사','석사','학사','전문대졸','직고용','학력'],
    excerpt: '2026년 6월 30일 기준 직고용(정규·계약직). 총원 1,093명(정규 994·계약 99). 학력: 박사 103·석사 507·학사 403·전문대졸 이하 80명.'
  },
];

/* ══════════════════════════════════════════════════
   헤더 렌더링
══════════════════════════════════════════════════ */
function renderHeader() {
  const el = document.getElementById('site-header');
  if (!el) return;
  el.innerHTML = `
    <div class="header-left">
      <button class="menu-toggle" onclick="toggleSidebar()" aria-label="메뉴">☰</button>
      <a href="index.html" class="site-logo">${CFG.title.replace('KTR', '<span>KTR</span>')}${typeof BUILD_VER !== 'undefined' && BUILD_VER ? '&nbsp;&nbsp;<small class="build-ver">(V' + BUILD_VER + ')</small>' : ''}</a>
    </div>
    <div class="header-right">
      <button class="search-btn" onclick="openSearch()" aria-label="검색">🔍 검색 <small style="opacity:.7">(Ctrl+K)</small></button>
      <a href="${CFG.erpUrl}" target="_blank" class="header-erp-btn" rel="noopener">ERP 바로가기 ↗</a>
      <button class="admin-header-btn" onclick="AdminMode.showLoginModal()" title="관리자 로그인 (Ctrl+Shift+A)" aria-label="관리자">🔐</button>
    </div>
  `;
}

/* ══════════════════════════════════════════════════
   사이드바 렌더링
══════════════════════════════════════════════════ */
function renderSidebar(currentId) {
  const el = document.getElementById('sidebar');
  if (!el) return;
  let html = '';
  for (const item of NAV) {
    if (item.type === 'sep') {
      html += `<div class="sidebar-section"><div class="sidebar-section-label">${item.label}</div></div>`;
    } else {
      const isActive = item.id === currentId;
      const num = item.num ? `<span class="sidebar-step-num">${item.num}</span>` : '';
      html += `<div class="sidebar-section">
        <a href="${item.href}" class="sidebar-link ${isActive ? 'active' : ''}">${num}${item.label}</a>
      </div>`;
    }
  }
  el.innerHTML = html;
}

/* ══════════════════════════════════════════════════
   피드백 버튼
══════════════════════════════════════════════════ */
/* ══════════════════════════════════════════════════
   헤더 조회수 (Total · Month · Week) — CFG.statsUrl(Apps Script 웹앱)의 views(GA screenPageViews)
══════════════════════════════════════════════════ */
const VISIT_STATS_KEY = 'ktr-visit-stats-v4';
const VISIT_STATS_TTL = 10 * 60 * 1000;

function _readVisitCache() {
  try { return JSON.parse(localStorage.getItem(VISIT_STATS_KEY) || 'null'); }
  catch (e) { return null; }
}

function _fetchVisitStats() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  return fetch(CFG.statsUrl, { signal: ctrl.signal })
    .then(r => r.json())
    .then(d => {
      if (!d || !d.ok || !d.views) throw new Error((d && d.error) || 'stats error');
      try { localStorage.setItem(VISIT_STATS_KEY, JSON.stringify({ t: Date.now(), d })); } catch (e) {}
      return d;
    })
    .finally(() => clearTimeout(timer));
}

function _drawVisitStats(d) {
  const right = document.querySelector('#site-header .header-right');
  if (!right || !d || !d.views) return;
  let el = document.getElementById('hdr-stats');
  if (!el) {
    el = document.createElement('div');
    el.id = 'hdr-stats';
    right.insertBefore(el, right.firstChild);
  }
  const u = d.views;
  const rows = [['Total', u.total], ['Month', u.month], ['Week', u.week]];
  el.title = `조회수 (Google Analytics 기준 · Month: 30일 전~어제 · Week: 7일 전~어제 · ${d.updated || ''} 갱신)`;
  el.innerHTML = '<span class="hs-title">조회수</span><dl class="hs-rows">' +
    rows.map(([k, v]) => `<dt>${k}</dt><dd>${Number(v) || 0}</dd>`).join('') + '</dl>';
}

function renderVisitStats() {
  if (!CFG.statsUrl) return;
  const cached = _readVisitCache();
  if (cached && cached.d) _drawVisitStats(cached.d);
  if (!cached || Date.now() - cached.t > VISIT_STATS_TTL) {
    _fetchVisitStats().then(_drawVisitStats).catch(e => console.warn('[조회수] 불러오기 실패', e));
  }
}

function renderFeedback(pageId) {
  const el = document.getElementById('feedback-btn');
  if (!el) return;
  const navItem = NAV.find(n => n.id === pageId);
  // 단계 번호 있으면 "1단계 · 사전검토", 없으면 이모지만 제거
  const pageLabel = navItem
    ? (navItem.num ? `${navItem.num}단계 · ${navItem.label}` : navItem.label.replace(/^[\p{Emoji}\s]+/u, '').trim())
    : (pageId || '');
  const url = `${CFG.googleFormUrl}?usp=pp_url&entry.2026959541=${encodeURIComponent(pageLabel)}`;
  el.innerHTML = `<a href="${url}" target="_blank" rel="noopener" title="내용 오류·추가·수정 요청">✏️ 내용 추가/수정 요청</a>`;
}

/* ══════════════════════════════════════════════════
   사이드바 토글 (모바일)
══════════════════════════════════════════════════ */
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}
document.addEventListener('click', e => {
  const sb = document.getElementById('sidebar');
  if (sb && sb.classList.contains('open') && !sb.contains(e.target) && !e.target.closest('.menu-toggle')) {
    sb.classList.remove('open');
  }
});

/* ══════════════════════════════════════════════════
   검색
══════════════════════════════════════════════════ */
function openSearch() {
  document.getElementById('search-overlay').classList.add('open');
  document.getElementById('search-input').focus();
}
function closeSearch() {
  document.getElementById('search-overlay').classList.remove('open');
  document.getElementById('search-input').value = '';
  document.getElementById('search-results').innerHTML = '';
}

function searchNavigate(href) {
  closeSearch();
  var m = href.match(/^([\w\-]+)\.html(?:#(.+))?$/);
  if (typeof window.spaNav === 'function' && m) {
    window.spaNav(m[1], m[2] || null);
  } else {
    location.href = href;
  }
}

/* 본문 텍스트 캐시 — 번들 모드의 #sp-<pid> stash 또는 #content에서 추출.
 *  주의: #spa-store는 hidden 속성이 걸려 있어 자식 요소의 innerText가
 *        빈 문자열을 반환한다. textContent를 반드시 우선 사용해야 본문 검색 가능. */
const _bodyTextCache = {};
function _getBodyText(pageId) {
  if (_bodyTextCache[pageId] !== undefined) return _bodyTextCache[pageId];
  let text = '';
  const sp = document.getElementById('sp-' + pageId);
  if (sp) {
    /* hidden div에서는 textContent가 유일하게 동작하는 추출 경로 */
    text = sp.textContent || sp.innerText || '';
  } else {
    /* 소스 파일 단독 모드: 현재 페이지의 #content가 곧 본문 */
    const c = document.getElementById('content');
    if (c) text = c.textContent || c.innerText || '';
  }
  /* 공백 정규화 — 다중 공백·줄바꿈을 단일 공백으로 (검색 안정성) */
  _bodyTextCache[pageId] = text.replace(/\s+/g, ' ').toLowerCase();
  return _bodyTextCache[pageId];
}

/* 검색 결과 표시 상한 */
const SEARCH_RESULT_LIMIT = 30;

function doSearch(query) {
  const q = query.trim().toLowerCase();
  const resultsEl = document.getElementById('search-results');
  if (!q) { resultsEl.innerHTML = ''; return; }

  /* 공백으로 토큰 분리 (AND 검색). 빈 토큰 제거. */
  const tokens = q.split(/\s+/).filter(Boolean);
  if (!tokens.length) { resultsEl.innerHTML = ''; return; }

  /* 각 인덱스 항목에 점수 부여:
   *   title 매칭 100, tags 50, excerpt 30, 본문 10
   *   모든 토큰이 어딘가에 매칭돼야(AND) 결과에 포함 */
  const scored = SEARCH_INDEX.map(item => {
    const title   = item.title.toLowerCase();
    const excerpt = (item.excerpt || '').toLowerCase();
    const tags    = (item.tags || []).map(t => t.toLowerCase());
    /* href에서 pageId 추출 — 본문 검색용 */
    const pidMatch = item.href.match(/^([^.#]+)\.html/);
    const pageId   = pidMatch ? pidMatch[1] : item.id;
    const body     = _getBodyText(pageId);

    let score = 0;
    let matchedTokens = 0;
    let titleHits = 0;

    tokens.forEach(tok => {
      let tokScore = 0;
      if (title.includes(tok))                    { tokScore += 100; titleHits++; }
      if (tags.some(t => t.includes(tok)))        tokScore += 50;
      if (excerpt.includes(tok))                  tokScore += 30;
      if (body && body.includes(tok))             tokScore += 25; /* 본문 매칭 가중치 — 인덱스에 없는 키워드도 결과에 노출되도록 상향 */
      if (tokScore > 0) { matchedTokens++; score += tokScore; }
    });

    /* 모든 토큰이 title에 들어있으면 추가 보너스 (제목 완전 매칭 우선) */
    if (titleHits === tokens.length) score += 50;

    return { item, score, matchedTokens };
  });

  /* AND 매칭만 통과 + 점수 내림차순 정렬 */
  const results = scored
    .filter(s => s.matchedTokens === tokens.length)
    .sort((a, b) => b.score - a.score)
    .slice(0, SEARCH_RESULT_LIMIT)
    .map(s => s.item);

  if (!results.length) {
    resultsEl.innerHTML = `<div class="search-empty">검색 결과가 없습니다.<br><small>"${query}"와 관련된 내용을 찾지 못했어요.</small></div>`;
    return;
  }

  resultsEl.innerHTML = results.map(r => `
    <div class="search-result-item" onclick="searchNavigate('${r.href}')">
      <div class="sr-title">${highlight(r.title, q)}</div>
      <div class="sr-excerpt">${highlight(r.excerpt, q)}</div>
      <div class="sr-tag">${r.tags.slice(0, 4).map(t => `#${t}`).join(' ')}</div>
    </div>
  `).join('');
}

function highlight(text, query) {
  if (!query) return text;
  /* 공백 분리된 각 토큰을 개별 하이라이트 (긴 토큰부터 — 부분 매칭 충돌 방지) */
  const tokens = query.trim().split(/\s+/)
    .filter(Boolean)
    .sort((a, b) => b.length - a.length)
    .map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!tokens.length) return text;
  const re = new RegExp(`(${tokens.join('|')})`, 'gi');
  return text.replace(re, '<mark style="background:#fff3b0;border-radius:2px">$1</mark>');
}

function renderSearchModal() {
  const div = document.createElement('div');
  div.id = 'search-overlay';
  div.setAttribute('role', 'dialog');
  div.setAttribute('aria-label', '검색');
  div.innerHTML = `
    <div id="search-box" onclick="event.stopPropagation()">
      <input id="search-input" type="text" placeholder="검색어 입력 (예: 인건비, 위촉연구원, 마이너스)" autocomplete="off" />
      <div id="search-results"></div>
    </div>
  `;
  div.addEventListener('click', closeSearch);
  document.body.appendChild(div);

  document.getElementById('search-input').addEventListener('input', e => doSearch(e.target.value));
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') { e.preventDefault(); openSearch(); }
    if (e.key === 'Escape') closeSearch();
  });
}

/* ══════════════════════════════════════════════════
   Lightbox
══════════════════════════════════════════════════ */
function renderLightbox() {
  const div = document.createElement('div');
  div.id = 'lightbox';
  div.innerHTML = `
    <button id="lightbox-close" onclick="closeLightbox()" aria-label="닫기">✕</button>
    <img id="lightbox-img" src="" alt="" onclick="event.stopPropagation()" />
    <div id="lightbox-caption"></div>
  `;
  div.addEventListener('click', closeLightbox);
  document.body.appendChild(div);
}

function openLightbox(src, caption) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox-caption').textContent = caption || '';
  document.getElementById('lightbox').classList.add('open');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}

function initLightbox() {
  document.querySelectorAll('.erp-shot, figure img, .img-slot img').forEach(img => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', () => {
      const caption = img.closest('figure')?.querySelector('figcaption')?.textContent
        || img.alt || '';
      openLightbox(img.src, caption);
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
}

/* ══════════════════════════════════════════════════
   이미지 슬롯 (IndexedDB 기반 업로드)
   사용법: <div class="img-slot" data-key="step01-fig1" data-caption="메뉴 경로"></div>
══════════════════════════════════════════════════ */
const ImageDB = (() => {
  const DB_NAME = 'ktr-guide-images';
  const STORE   = 'images';
  let db = null;

  function open() {
    return new Promise((resolve, reject) => {
      if (db) { resolve(db); return; }
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = e => e.target.result.createObjectStore(STORE);
      req.onsuccess = e => { db = e.target.result; resolve(db); };
      req.onerror   = e => reject(e.target.error);
    });
  }

  async function save(key, dataUrl) {
    const d = await open();
    return new Promise((resolve, reject) => {
      const tx = d.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).put(dataUrl, key);
      tx.oncomplete = resolve;
      tx.onerror = e => reject(e.target.error);
    });
  }

  async function load(key) {
    const d = await open();
    return new Promise((resolve, reject) => {
      const req = d.transaction(STORE, 'readonly').objectStore(STORE).get(key);
      req.onsuccess = e => resolve(e.target.result || null);
      req.onerror   = e => reject(e.target.error);
    });
  }

  async function remove(key) {
    const d = await open();
    return new Promise((resolve, reject) => {
      const tx = d.transaction(STORE, 'readwrite');
      tx.objectStore(STORE).delete(key);
      tx.oncomplete = resolve;
      tx.onerror = e => reject(e.target.error);
    });
  }

  return { save, load, remove };
})();

function initImageSlots() {
  document.querySelectorAll('.img-slot').forEach(slot => {
    const key     = slot.dataset.key;
    const caption = slot.dataset.caption || '';

    if (!key) return;

    // 저장된 이미지 로드
    ImageDB.load(key).then(dataUrl => {
      if (dataUrl) {
        renderSlotWithImage(slot, dataUrl, caption, key);
      } else {
        renderSlotEmpty(slot, key, caption);
      }
    }).catch(() => renderSlotEmpty(slot, key, caption));
  });
}

function renderSlotEmpty(slot, key, caption) {
  slot.classList.remove('has-image');
  slot.innerHTML = `
    <div class="img-slot-hint">
      <span class="icon">📸</span>
      <strong>ERP 화면 캡처 추가</strong><br>
      <small>클릭하거나 이미지를 끌어다 놓으세요</small><br>
      <small style="color:#aaa;font-size:0.78em;">이 기기에만 저장됩니다 (IndexedDB)</small>
    </div>
  `;
  slot.onclick = () => pickImage(slot, key, caption);

  // 드래그앤드롭
  slot.addEventListener('dragover', e => { e.preventDefault(); slot.style.borderColor = 'var(--navy)'; });
  slot.addEventListener('dragleave', () => { slot.style.borderColor = ''; });
  slot.addEventListener('drop', e => {
    e.preventDefault(); slot.style.borderColor = '';
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) saveImageFile(file, slot, key, caption);
  });
}

function renderSlotWithImage(slot, dataUrl, caption, key) {
  slot.classList.add('has-image');
  slot.onclick = null;
  slot.innerHTML = `
    <img src="${dataUrl}" alt="${caption}" class="erp-shot" style="cursor:zoom-in;">
    <div class="img-slot-caption">${caption}</div>
    <div class="img-slot-actions">
      <button class="img-slot-btn" onclick="replaceSlotImage(event,'${key}','${caption.replace(/'/g,"\\'")}')">교체</button>
      <button class="img-slot-btn" onclick="deleteSlotImage(event,'${key}','${caption.replace(/'/g,"\\'")}')">삭제</button>
    </div>
  `;
  // 이미지 클릭 → Lightbox
  slot.querySelector('img').addEventListener('click', e => {
    e.stopPropagation();
    openLightbox(dataUrl, caption);
  });
}

function pickImage(slot, key, caption) {
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/*';
  input.onchange = () => {
    if (input.files[0]) saveImageFile(input.files[0], slot, key, caption);
  };
  input.click();
}

function saveImageFile(file, slot, key, caption) {
  const reader = new FileReader();
  reader.onload = e => {
    const dataUrl = e.target.result;
    ImageDB.save(key, dataUrl).then(() => {
      renderSlotWithImage(slot, dataUrl, caption, key);
    });
  };
  reader.readAsDataURL(file);
}

window.replaceSlotImage = function(e, key, caption) {
  e.stopPropagation();
  const slot = document.querySelector(`.img-slot[data-key="${key}"]`);
  if (slot) pickImage(slot, key, caption);
};

window.deleteSlotImage = function(e, key, caption) {
  e.stopPropagation();
  if (!confirm('이 이미지를 삭제하시겠습니까?')) return;
  ImageDB.remove(key).then(() => {
    const slot = document.querySelector(`.img-slot[data-key="${key}"]`);
    if (slot) renderSlotEmpty(slot, key, caption);
  });
};

/* ══════════════════════════════════════════════════
   관리자 모드 (블로그형 편집기)
══════════════════════════════════════════════════ */
window.AdminMode = (() => {
  let _pageId = null;
  let _saving = false; // 저장(소스 쓰기) 진행 중 — 이 사이 페이지가 바뀌면 다른 페이지 이름으로 저장되던 문제 방지
  let _savedRange = null;
  let _tocTimer = null;
  let _hoverTarget = null;
  let _sourceDir = null; // File System Access API — DirectoryHandle (소스 폴더)
  let _lastClickedBlock = null; // #content 내 마지막 클릭한 직속 자식 (블록 삽입 위치)

  function _key(id) { return `ktr-content-${id}`; }
  window.addEventListener('beforeunload', e => {
    if (_saving) { e.preventDefault(); e.returnValue = ''; return; }
    if (_discarding || !_isActive()) return;
    _captureDraft();   // 새로고침에 대비해 지금 페이지 수정본도 보관
    /* 번들에서 저장하지 않은 수정이 있으면 경고 (소스 모드는 페이지 이동이 곧 새 문서라 경고하지 않음) */
    if (document.getElementById('spa-store') && _draftIds().length) { e.preventDefault(); e.returnValue = ''; }
  });

  /* ── pageId → 소스 파일명 매핑 ── */
  function _pageIdToFileName(pageId) {
    /* 번들: 보관소 id(sp-<파일 이름>)가 실제 파일 이름 — 관리자가이드처럼 init id(admin)와 파일 이름이 다른 페이지 대비 */
    const stash = document.querySelector(`#spa-store > [data-init="${pageId}"]`);
    if (stash && stash.id.startsWith('sp-')) return stash.id.slice(3) + '.html';
    const nav = NAV.find(x => x.id === pageId && x.href);
    if (nav) return nav.href.split('#')[0];
    /* 소스 모드(페이지 파일을 직접 연 경우): 지금 열린 파일 이름 */
    if (pageId === _pageId && !document.getElementById('spa-store')) {
      const f = decodeURIComponent(location.pathname.split('/').pop() || '');
      if (/\.html$/.test(f)) return f;
    }
    if (pageId === 'home') return 'index.html';
    return `${pageId}.html`;
  }

  /* 화면에 붙지 않는 별도 문서의 div — 여기서 img src를 바꿔도 브라우저가 이미지를 불러오지 않음 */
  function _inertDiv() {
    return document.implementation.createHTMLDocument('').createElement('div');
  }

  /* ── 저장 전 콘텐츠 정리 (런타임 부산물 제거) ── */
  function _cleanContentForSource(html) {
    const tmp = _inertDiv();
    tmp.innerHTML = html;
    /* buildPageTOC가 자동 삽입하는 번호 배지 제거 */
    tmp.querySelectorAll('.section-num').forEach(s => s.remove());
    /* 번들에 인라인된 이미지는 원래 파일 경로로 되돌림 (build-bundle.py가 data-src-asset에 기록) */
    tmp.querySelectorAll('img[data-src-asset]').forEach(img => {
      if ((img.getAttribute('src') || '').startsWith('data:')) img.setAttribute('src', img.getAttribute('data-src-asset'));
      img.removeAttribute('data-src-asset');
    });
    /* buildPageTOC가 자동 생성한 ID(h-1-1 형식) 제거 */
    tmp.querySelectorAll('h2, h3').forEach(h => {
      if (/^h-\d+-\d+(-\d+)?$/.test(h.id)) h.removeAttribute('id');
    });
    /* img-slot 내부 데이터 URL 제거 — 이미지는 IndexedDB에 별도 저장됨 */
    tmp.querySelectorAll('.img-slot').forEach(slot => {
      slot.innerHTML = '';
      slot.classList.remove('has-image');
    });
    /* contenteditable 잔여 속성 제거 */
    tmp.querySelectorAll('[contenteditable]').forEach(el => el.removeAttribute('contenteditable'));
    /* 마지막 클릭 표시 클래스 제거 */
    tmp.querySelectorAll('.admin-last-click').forEach(el => el.classList.remove('admin-last-click'));
    return tmp.innerHTML;
  }

  /* ── 페이지를 옮겨도 수정 내용 유지 (저장 전 수정본 보관) ──
   *  관리자 모드에서 다른 페이지로 옮기면 지금 페이지의 수정본을 보관했다가 돌아오면 다시 보여주고,
   *  [💾 저장]을 누르면 수정한 페이지를 모두 저장한다.
   *  보관 위치: 메모리 + sessionStorage(ktr-draft-<pageId>) — 새로고침에는 남고 탭을 닫으면 사라짐 */
  const _DRAFT_PREFIX = 'ktr-draft-';
  const _drafts = new Map();   // pageId → { html: 화면에 보이는 그대로, sha: 편집을 시작한 원본 확인값 }
  let _entryHtml = null;       // 지금 페이지를 열었을 때의 내용 (수정 여부 비교 기준)
  let _entryNorm = null;
  let _entrySha = null;
  let _discarding = false;     // 수정 버리고 새로고침할 때 — 보관·경고 생략

  /* 수정 여부 비교용 — 저장할 때와 같이 정리하고, 확대 커서(initLightbox가 붙임)는 무시 */
  function _normForCompare(html) {
    const tmp = _inertDiv();
    tmp.innerHTML = _cleanContentForSource(html);
    tmp.querySelectorAll('img[style]').forEach(img => {
      const s = img.getAttribute('style').replace(/cursor\s*:\s*zoom-in\s*;?/gi, '').trim();
      s ? img.setAttribute('style', s) : img.removeAttribute('style');
    });
    return tmp.innerHTML;
  }

  function _pageLabel(pageId) {
    const n = NAV.find(x => x.id === pageId);
    return n ? n.label : _pageIdToFileName(pageId);
  }

  function _currentSha(pageId) {
    let s = null;
    try { s = localStorage.getItem('ktr-sha-' + pageId); } catch (e) {}
    return s || _stashFor(pageId)?.dataset.sha || null;
  }

  /* sessionStorage 보관본은 이미지가 assets/ 경로라 번들 보관소의 인라인 이미지로 되돌림 */
  function _inflateImages(html, srcEl) {
    const map = {};
    srcEl.querySelectorAll('img[data-src-asset]').forEach(i => { map[i.getAttribute('data-src-asset')] = i.getAttribute('src'); });
    if (!Object.keys(map).length) return html;
    const tmp = _inertDiv();
    tmp.innerHTML = html;
    tmp.querySelectorAll('img[src^="assets/"]').forEach(i => {
      const p = i.getAttribute('src');
      if (map[p]) { i.setAttribute('src', map[p]); i.setAttribute('data-src-asset', p); }
    });
    return tmp.innerHTML;
  }

  function _draftIds() {
    const ids = new Set(_drafts.keys());
    try {
      for (let i = 0; i < sessionStorage.length; i++) {
        const k = sessionStorage.key(i);
        if (k && k.startsWith(_DRAFT_PREFIX)) ids.add(k.slice(_DRAFT_PREFIX.length));
      }
    } catch (e) {}
    return [...ids];
  }

  function _getDraft(pageId) {
    if (_drafts.has(pageId)) return _drafts.get(pageId);
    try {
      const raw = sessionStorage.getItem(_DRAFT_PREFIX + pageId);
      if (!raw) return null;
      const d = JSON.parse(raw);
      if (!d || typeof d.html !== 'string') return null;
      const stash = _stashFor(pageId);
      const draft = { html: stash ? _inflateImages(d.html, stash) : d.html, sha: d.sha || null };
      _drafts.set(pageId, draft);
      return draft;
    } catch (e) { return null; }
  }

  function _setDraft(pageId, html, sha) {
    _drafts.set(pageId, { html, sha });
    try {
      sessionStorage.setItem(_DRAFT_PREFIX + pageId, JSON.stringify({ html: _cleanContentForSource(html), sha }));
    } catch (e) {
      console.warn('[수정본 보관] sessionStorage 용량 초과 — 이 탭 메모리에만 보관 (새로고침하면 사라짐)', e);
    }
  }

  function _clearDraft(pageId) {
    _drafts.delete(pageId);
    try { sessionStorage.removeItem(_DRAFT_PREFIX + pageId); } catch (e) {}
  }

  /* 지금 페이지 수정본을 보관 (원래 내용과 같으면 보관본 삭제) */
  function _captureDraft() {
    if (!_isActive() || !_pageId || _entryHtml === null) return;
    const c = document.getElementById('content');
    if (!c) return;
    const html = c.innerHTML;
    if (_entryNorm === null) _entryNorm = _normForCompare(_entryHtml);
    if (_normForCompare(html) === _entryNorm) { _clearDraft(_pageId); return; }
    const prev = _getDraft(_pageId);
    _setDraft(_pageId, html, prev ? prev.sha : _entrySha);
  }

  /* 사이드바 ● 표시와 저장 버튼 글자 갱신 */
  function _updateDraftUI() {
    const ids = _isActive() ? _draftIds() : [];
    document.querySelectorAll('.sidebar-link.admin-has-draft').forEach(a => a.classList.remove('admin-has-draft'));
    ids.forEach(pid => document.querySelector(`.sidebar-link[href="${_pageIdToFileName(pid)}"]`)?.classList.add('admin-has-draft'));
    const btn = document.querySelector('.admin-tb-save');
    if (btn && !_saving && !btn.dataset.busy) {
      const others = ids.filter(id => id !== _pageId);
      btn.innerHTML = others.length ? `💾 저장 <span class="admin-tb-count">+${others.length}</span>` : '💾 저장';
      btn.title = others.length
        ? `다른 페이지 ${others.length}개의 수정도 함께 저장합니다: ${others.map(_pageLabel).join(', ')}`
        : '수정한 내용을 저장합니다';
    }
  }

  /* 글자를 고치는 즉시 지금 페이지에 ● 표시 (실제 수정 여부는 페이지를 옮기거나 저장할 때 다시 판단) */
  function _onEditInput() {
    document.querySelector(`.sidebar-link[href="${_pageIdToFileName(_pageId)}"]`)?.classList.add('admin-has-draft');
  }

  /* 번들 라우터가 페이지를 바꾸기 직전에 호출 */
  function beforeLeave() { _captureDraft(); }

  /* ── 소스 폴더 연결 (File System Access API) ── */
  async function connectSourceFolder() {
    if (!window.showDirectoryPicker) {
      alert('이 브라우저는 소스 폴더 직접 쓰기를 지원하지 않습니다.\n\n' +
            'Chrome 또는 Edge 브라우저에서 사용해 주세요.\n' +
            '현재 브라우저에서는 [📥 내보내기] 기능을 사용하세요.');
      return;
    }
    try {
      const dir = await window.showDirectoryPicker({ mode: 'readwrite' });
      /* 폴더 검증: build-bundle.py 존재 여부 */
      let ok = false;
      try { await dir.getFileHandle('build-bundle.py'); ok = true; } catch (e) {}
      if (!ok) {
        if (!confirm('선택한 폴더에서 build-bundle.py를 찾을 수 없습니다.\n\n' +
                     '"a. ktr-guide-offline" 폴더가 맞는지 확인해 주세요.\n\n' +
                     '그래도 진행하시겠습니까?')) return;
      }
      _sourceDir = dir;
      _updateFolderBtn(true);
      alert('✅ 소스 폴더 연결 완료!\n\n' +
            '이제 [💾 저장] 클릭 시 소스 파일에도 자동 반영됩니다.\n' +
            'build-bundle.py 실행 시 변경 내용이 새 번들에 포함됩니다.');
    } catch (e) {
      if (e.name !== 'AbortError') alert('폴더 연결 실패: ' + e.message);
    }
  }

  function _updateFolderBtn(connected) {
    const btn = document.querySelector('.admin-tb-folder');
    if (!btn) return;
    if (connected) {
      btn.innerHTML = '✓ 소스 연결됨';
      btn.style.background = 'rgba(22,163,74,0.4)';
      btn.style.borderColor = 'rgba(22,163,74,0.8)';
      btn.title = `연결된 폴더: ${_sourceDir.name}\n클릭하여 재연결`;
    } else {
      btn.innerHTML = '📁 소스 폴더 연결';
      btn.style.background = '';
      btn.style.borderColor = '';
      btn.title = '소스 폴더 연결 — 저장 시 소스 파일 자동 쓰기 (Chrome/Edge)';
    }
  }

  /* ── base64 데이터 URL → assets/ 파일 추출 ── */
  async function _digestHex(bytes) {
    const buf = await crypto.subtle.digest('SHA-256', bytes);
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async function _extractDataUrlsToAssets(html, pageId) {
    if (!_sourceDir) return { html, count: 0, errors: [] };

    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    const dataImgs = Array.from(tmp.querySelectorAll('img[src^="data:image/"]'));
    if (dataImgs.length === 0) return { html, count: 0, errors: [] };

    console.log(`[추출] data URL 이미지 ${dataImgs.length}개 감지`);

    /* assets 폴더 핸들 — 없으면 생성 */
    let assetsHandle;
    try {
      assetsHandle = await _sourceDir.getDirectoryHandle('assets', { create: true });
    } catch (e) {
      console.error('[assets 폴더 접근 실패]', e);
      return { html, count: 0, errors: [`assets 폴더 접근 실패: ${e.message}`] };
    }

    /* 권한 재확인 (시간이 지나면 만료될 수 있음) */
    try {
      const perm = await _sourceDir.queryPermission?.({ mode: 'readwrite' });
      if (perm === 'prompt') {
        const req = await _sourceDir.requestPermission?.({ mode: 'readwrite' });
        if (req !== 'granted') {
          return { html, count: 0, errors: ['소스 폴더 쓰기 권한이 거부되었습니다. 재연결이 필요합니다.'] };
        }
      } else if (perm === 'denied') {
        return { html, count: 0, errors: ['소스 폴더 쓰기 권한 없음. 📁 소스 폴더 연결 재실행하세요.'] };
      }
    } catch (e) { /* queryPermission 미지원 브라우저 — 무시 */ }

    const errors = [];
    let count = 0;
    for (let idx = 0; idx < dataImgs.length; idx++) {
      const img = dataImgs[idx];
      try {
        const m = img.src.match(/^data:image\/([\w+\-]+);base64,(.+)$/);
        if (!m) { console.warn(`[${idx}] 데이터 URL 형식 불일치`, img.src.substring(0, 80)); continue; }
        const ext = (m[1] === 'jpeg') ? 'jpg' : m[1].toLowerCase();
        const b64 = m[2];

        /* base64 → 바이트 */
        let bytes;
        try {
          const bin = atob(b64);
          bytes = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
        } catch (e) {
          const msg = `이미지 ${idx+1} base64 디코드 실패: ${e.message}`;
          console.error(msg, e); errors.push(msg); continue;
        }

        /* 콘텐츠 해시 기반 파일명 (중복 자동 제거) */
        const hashHex = await _digestHex(bytes);
        const filename = `${pageId}-${hashHex.substring(0, 10)}.${ext}`;

        /* 파일이 없으면 생성 */
        let exists = false;
        try { await assetsHandle.getFileHandle(filename); exists = true; } catch (e) {}
        if (!exists) {
          try {
            const fh = await assetsHandle.getFileHandle(filename, { create: true });
            const w = await fh.createWritable();
            await w.write(bytes);
            await w.close();
            count++;
            console.log(`[추출] 저장: assets/${filename} (${(bytes.length/1024).toFixed(1)}KB)`);
          } catch (e) {
            const msg = `이미지 ${idx+1} (${filename}) 저장 실패: ${e.message}`;
            console.error(msg, e); errors.push(msg); continue;
          }
        } else {
          console.log(`[추출] 기존 파일 사용: assets/${filename}`);
        }

        /* src 교체 */
        img.src = `assets/${filename}`;
      } catch (e) {
        /* 한 이미지의 예외가 다음 이미지 처리를 막지 않도록 격리 */
        const msg = `이미지 ${idx+1} 처리 중 예외: ${e.message}`;
        console.error(msg, e); errors.push(msg);
      }
    }
    return { html: tmp.innerHTML, count, errors };
  }

  /* ── 소스 파일에 직접 쓰기 ── */
  async function _writeToSourceFile(pageId, contentHtml) {
    if (!_sourceDir) throw new Error('소스 폴더가 연결되지 않았습니다.');
    const fileName = _pageIdToFileName(pageId);
    console.log(`[소스 쓰기] ${fileName} 시작`);

    const fileHandle = await _sourceDir.getFileHandle(fileName);
    const file = await fileHandle.getFile();
    let text = await file.text();
    /* <main id="content">...</main> 내부 교체 */
    if (!/<main id="content">[\s\S]*?<\/main>/.test(text)) {
      throw new Error(`${fileName}에서 <main id="content"> 태그를 찾을 수 없습니다.`);
    }
    /* 1) 동기 정리 (section-num, IDs, img-slot, contenteditable 등) */
    let cleaned = _cleanContentForSource(contentHtml);
    /* 2) base64 이미지 → assets/ 파일로 추출 (비동기) */
    const extractResult = await _extractDataUrlsToAssets(cleaned, pageId);
    cleaned = extractResult.html;
    if (extractResult.count > 0) {
      console.log(`[AdminMode] ${extractResult.count}개 인라인 이미지를 assets/로 추출했습니다.`);
    }
    /* 부분 실패가 있어도 진행 — errors는 호출자에게 반환 */
    /* 3) <main> 내부 교체 — 함수형 replacement로 $ 특수문자 안전 처리 */
    text = text.replace(
      /(<main id="content">)[\s\S]*?(<\/main>)/,
      (_m, p1, p2) => `${p1}\n\n${cleaned}\n\n    ${p2}`
    );
    const writable = await fileHandle.createWritable();
    await writable.write(text);
    await writable.close();
    console.log(`[소스 쓰기] ${fileName} 완료`);
    return { fileName, extractedImages: extractResult.count, errors: extractResult.errors || [] };
  }

  /* ══ 온라인 저장 — Apps Script 웹앱이 비밀번호 확인 후 GitHub src/에 저장 → 자동 빌드 ══ */
  const _TOKEN_KEY = 'ktr-admin-token';   // 로그인 표 (sessionStorage, 웹앱이 8시간 유효로 발급)
  const _NAME_KEY  = 'ktr-admin-name';    // 마지막으로 입력한 저장자 이름 (localStorage)
  let _loginWaiter = null;                // 저장 중 로그인 만료 → 재로그인 결과를 기다리는 resolve

  function _online() { return !!CFG.adminApiUrl; }

  async function _api(action, data) {
    /* text/plain으로 보내야 브라우저 사전 확인(preflight) 없이 Apps Script에 전달됨 */
    const res = await fetch(CFG.adminApiUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(Object.assign({ action }, data || {})),
    });
    if (!res.ok) throw new Error(`관리자 서버 응답 오류 (${res.status})`);
    return res.json();
  }

  /* 페이지의 번들 보관소(#sp-…) — pageId는 init id라 홈은 'home', 보관소는 sp-index */
  function _stashFor(pageId) {
    return document.querySelector(`#spa-store > [data-init="${pageId}"]`) || document.getElementById('sp-' + pageId);
  }

  /* 새로 넣은 이미지(data URL)만 골라 파일로 올릴 목록을 만들고 src를 assets/ 경로로 바꿈 */
  async function _collectNewImages(html, pageId) {
    const tmp = _inertDiv();
    tmp.innerHTML = html;
    const images = [];
    for (const img of tmp.querySelectorAll('img[src^="data:image/"]')) {
      const m = img.getAttribute('src').match(/^data:image\/([\w+\-]+);base64,(.+)$/);
      if (!m) continue;
      const ext = (m[1] === 'jpeg') ? 'jpg' : m[1].toLowerCase();
      const bin = atob(m[2]);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const name = `${pageId}-${(await _digestHex(bytes)).substring(0, 10)}.${ext}`;
      if (!images.some(x => x.name === name)) images.push({ name, base64: m[2] });
      img.setAttribute('src', `assets/${name}`);
    }
    return { html: tmp.innerHTML, images };
  }

  /* 저장자 이름 — 저장할 때마다 묻고 마지막 이름을 기본값으로 */
  function _askSaverName() {
    let last = '';
    try { last = localStorage.getItem(_NAME_KEY) || ''; } catch (e) {}
    const name = (prompt('저장하는 분의 이름을 입력하세요.\n(저장 기록에 남습니다)', last) || '').trim();
    if (!name) return null;
    try { localStorage.setItem(_NAME_KEY, name); } catch (e) {}
    return name;
  }

  /* 로그인이 만료됐을 때 로그인 창을 띄우고 결과(true/false)를 기다림 */
  function _waitForLogin() {
    return new Promise(resolve => { _loginWaiter = resolve; showLoginModal(true); });
  }

  async function _saveOnline(pageId, contentHtml, saverName, draftSha) {
    const file = _pageIdToFileName(pageId);
    /* 앞뒤 빈 줄은 빼고 보냄 — 웹앱이 '\n\n' + 내용 + '\n\n    '로 감싸므로, 저장할 때마다 빈 줄이 바뀌는 차이가 생기지 않게 */
    const collected = await _collectNewImages(_cleanContentForSource(contentHtml).trim(), pageId);
    /* 충돌 확인 기준: 편집을 시작한 원본 (보관본에 기록) → 없으면 지금 원본 */
    const baseSha = draftSha || _currentSha(pageId);

    let force = false;
    for (let attempt = 0; attempt < 3; attempt++) {
      const r = await _api('save', {
        token: sessionStorage.getItem(_TOKEN_KEY) || '',
        name: saverName, file, baseSha, force,
        content: collected.html, images: collected.images,
      });
      if (r.ok) {
        try { localStorage.setItem('ktr-sha-' + pageId, r.sha); } catch (e) {}
        const stash = _stashFor(pageId);
        if (stash) stash.dataset.sha = r.sha;
        return { ok: true, online: true, fileName: file, extractedImages: r.uploadedImages || 0, errors: [] };
      }
      if (r.code === 'auth') {
        if (await _waitForLogin()) continue;
        return { ok: false, online: true, code: 'auth', err: '로그인하지 않아 저장하지 못했습니다.' };
      }
      if (r.code === 'conflict' && !force) {
        if (!confirm(`⚠️ [${_pageLabel(pageId)}] 페이지는 내가 연 뒤에 다른 곳에서 먼저 수정·저장되었습니다.\n\n` +
                     '[확인] 지금 내용으로 덮어쓰기 (먼저 저장된 수정은 사라짐)\n' +
                     '[취소] 저장하지 않음 — 내 수정은 보관됨. 먼저 저장된 내용을 보려면 내 수정을 따로 복사해 두고\n' +
                     '        그 페이지에서 [↺ 초기화] 후 다시 편집')) {
          return { ok: false, online: true, err: '먼저 저장된 수정이 있어 저장을 취소했습니다.' };
        }
        force = true;
        continue;
      }
      return { ok: false, online: true, err: r.error || '알 수 없는 오류' };
    }
    return { ok: false, online: true, err: '저장을 여러 번 시도했지만 실패했습니다.' };
  }

  function _isActive() { return sessionStorage.getItem('ktr-admin') === '1'; }

  function _saveRange() {
    const sel = window.getSelection();
    return (sel && sel.rangeCount) ? sel.getRangeAt(0).cloneRange() : null;
  }
  function _restoreRange(range) {
    if (!range) return;
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  /* ── 로그인 모달 ── (reLogin: 저장 중 로그인 만료로 다시 여는 경우) */
  function showLoginModal(reLogin) {
    if (document.getElementById('admin-login-overlay')) return;
    if (_isActive() && reLogin !== true) { alert('이미 관리자 모드입니다.'); return; }
    if (!_online()) { alert('관리자 서버 주소(CFG.adminApiUrl)가 설정되지 않아 로그인할 수 없습니다.'); return; }
    const ov = document.createElement('div');
    ov.id = 'admin-login-overlay';
    ov.innerHTML = `
      <div id="admin-login-box">
        <div class="admin-login-title">🔐 관리자 로그인</div>
        ${reLogin === true ? '<div class="admin-pw-note">로그인 시간이 지났습니다. 다시 로그인하면 이어서 저장합니다.</div>' : ''}
        <input id="admin-pw-input" type="password" placeholder="비밀번호를 입력하세요" autocomplete="off">
        <div id="admin-pw-error">비밀번호가 틀렸습니다.</div>
        <div class="admin-login-btns">
          <button class="admin-btn-confirm" onclick="AdminMode.tryLogin()">로그인</button>
          <button class="admin-btn-cancel" onclick="AdminMode.closeLoginModal()">취소</button>
        </div>
        <div class="admin-login-links">
          <button type="button" class="admin-link-btn" onclick="AdminMode.showPasswordModal('change')">비밀번호 변경</button>
          <span>·</span>
          <button type="button" class="admin-link-btn" onclick="AdminMode.showPasswordModal('forgot')">비밀번호 분실</button>
        </div>
      </div>`;
    ov.addEventListener('click', e => { if (e.target === ov) closeLoginModal(); });
    document.body.appendChild(ov);
    const inp = document.getElementById('admin-pw-input');
    inp.focus();
    inp.addEventListener('keydown', e => {
      if (e.key === 'Enter') tryLogin();
      if (e.key === 'Escape') closeLoginModal();
    });
  }

  function closeLoginModal() {
    document.getElementById('admin-login-overlay')?.remove();
    if (_loginWaiter) { const w = _loginWaiter; _loginWaiter = null; w(false); }  // 재로그인 취소
  }

  async function tryLogin() {
    const inp = document.getElementById('admin-pw-input');
    const err = document.getElementById('admin-pw-error');
    const btn = document.querySelector('#admin-login-box .admin-btn-confirm');
    if (!inp || (btn && btn.disabled)) return;
    if (btn) { btn.disabled = true; btn.textContent = '확인 중…'; }
    try {
      const r = await _api('login', { password: inp.value });
      if (r.ok) {
        sessionStorage.setItem(_TOKEN_KEY, r.token);
        const waiter = _loginWaiter; _loginWaiter = null;
        document.getElementById('admin-login-overlay')?.remove();
        if (waiter) waiter(true); else _enter();
        return;
      }
      if (err) { err.textContent = r.error || '비밀번호가 틀렸습니다.'; err.style.display = 'block'; }
      inp.value = ''; inp.focus();
    } catch (e) {
      if (err) { err.textContent = '관리자 서버에 연결하지 못했습니다. 인터넷 연결을 확인하세요.'; err.style.display = 'block'; }
      console.error('[로그인 실패]', e);
    } finally {
      if (btn && document.body.contains(btn)) { btn.disabled = false; btn.textContent = '로그인'; }
    }
  }

  /* ── 비밀번호 변경('change') / 분실 초기화('forgot') 모달 ── */
  function showPasswordModal(mode) {
    document.getElementById('admin-login-overlay')?.remove();  // 로그인 창에서 넘어온 경우 (재로그인 대기는 유지)
    const forgot = mode === 'forgot';
    const ov = document.createElement('div');
    ov.id = 'admin-login-overlay';
    ov.innerHTML = `
      <div id="admin-login-box" data-mode="${forgot ? 'forgot' : 'change'}">
        <div class="admin-login-title">🔑 ${forgot ? '비밀번호 초기화' : '비밀번호 변경'}</div>
        ${forgot ? `
        <div class="admin-pw-note">등록된 관리자 메일로 인증코드(8자리, 15분 유효)를 보냅니다.</div>
        <button type="button" class="admin-btn-cancel admin-pw-code-btn" onclick="AdminMode.requestResetCode()">인증코드 받기</button>
        <input class="admin-pw-field" id="admin-pw-code" type="text" inputmode="numeric" placeholder="인증코드 8자리" autocomplete="off">
        ` : `
        <input class="admin-pw-field" id="admin-pw-current" type="password" placeholder="현재 비밀번호" autocomplete="off">
        `}
        <input class="admin-pw-field" id="admin-pw-new" type="password" placeholder="새 비밀번호 (4자 이상)" autocomplete="off">
        <input class="admin-pw-field" id="admin-pw-new2" type="password" placeholder="새 비밀번호 확인" autocomplete="off">
        <div id="admin-pw-error"></div>
        <div class="admin-login-btns">
          <button class="admin-btn-confirm" onclick="AdminMode.submitPassword()">${forgot ? '초기화' : '변경'}</button>
          <button class="admin-btn-cancel" onclick="AdminMode.closeLoginModal()">취소</button>
        </div>
      </div>`;
    ov.addEventListener('click', e => { if (e.target === ov) closeLoginModal(); });
    document.body.appendChild(ov);
    ov.querySelector('.admin-pw-field')?.focus();
    ov.addEventListener('keydown', e => { if (e.key === 'Escape') closeLoginModal(); });
  }

  function _pwError(msg) {
    const err = document.getElementById('admin-pw-error');
    if (err) { err.textContent = msg; err.style.display = 'block'; }
  }

  async function requestResetCode() {
    const btn = document.querySelector('.admin-pw-code-btn');
    if (btn) { btn.disabled = true; btn.textContent = '보내는 중…'; }
    try {
      const r = await _api('requestReset', {});
      if (r.ok) {
        if (btn) btn.textContent = '✓ 메일을 보냈습니다 (다시 받기)';
        document.getElementById('admin-pw-code')?.focus();
      } else {
        _pwError(r.error || '인증코드를 보내지 못했습니다.');
        if (btn) btn.textContent = '인증코드 받기';
      }
    } catch (e) {
      _pwError('관리자 서버에 연결하지 못했습니다.');
      if (btn) btn.textContent = '인증코드 받기';
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function submitPassword() {
    const box = document.getElementById('admin-login-box');
    const forgot = box?.dataset.mode === 'forgot';
    const val = id => (document.getElementById(id)?.value || '');
    const newPw = val('admin-pw-new');
    if (newPw.length < 4) return _pwError('새 비밀번호는 4자 이상이어야 합니다.');
    if (newPw !== val('admin-pw-new2')) return _pwError('새 비밀번호 확인이 일치하지 않습니다.');
    const btn = box.querySelector('.admin-btn-confirm');
    if (btn.disabled) return;
    btn.disabled = true; btn.textContent = '처리 중…';
    try {
      const r = forgot
        ? await _api('resetPassword', { code: val('admin-pw-code').trim(), newPassword: newPw })
        : await _api('changePassword', { current: val('admin-pw-current'), newPassword: newPw });
      if (!r.ok) { _pwError(r.error || '처리하지 못했습니다.'); return; }
      /* 비밀번호가 바뀌면 기존 로그인 표는 무효 — 관리자 모드 중이면 새 표로 교체 */
      if (r.token && _isActive()) sessionStorage.setItem(_TOKEN_KEY, r.token);
      document.getElementById('admin-login-overlay')?.remove();
      alert(forgot ? '✅ 비밀번호를 초기화했습니다.\n새 비밀번호로 로그인하세요.' : '✅ 비밀번호를 변경했습니다.');
      if (_loginWaiter) { const w = _loginWaiter; _loginWaiter = null; if (r.token) { sessionStorage.setItem(_TOKEN_KEY, r.token); w(true); } else w(false); }
      else if (!_isActive()) showLoginModal();
    } catch (e) {
      _pwError('관리자 서버에 연결하지 못했습니다.');
    } finally {
      if (document.body.contains(btn)) { btn.disabled = false; btn.textContent = forgot ? '초기화' : '변경'; }
    }
  }

  /* ── 진입 / 종료 ── */
  function _enter() {
    sessionStorage.setItem('ktr-admin', '1');
    _showToolbar();
    _enableEditing();
    _createFormatBar();
    document.body.classList.add('admin-active');
    /* 고정 툴바: 진입 즉시 항상 표시 */
    setTimeout(() => {
      const bar = document.getElementById('admin-format-bar');
      if (bar) bar.classList.add('show');
    }, 0);
    _updateDraftUI();
  }

  function exit() {
    if (_saving) { alert('저장 중입니다. 저장이 끝난 뒤 나가 주세요.'); return; }
    /* 저장하지 않은 수정이 있으면 확인 — 나가면 수정본을 버림 */
    _captureDraft();
    const ids = _draftIds();
    if (ids.length && !confirm('저장하지 않은 수정이 있습니다: ' + ids.map(_pageLabel).join(', ') + '\n\n' +
                               '[확인] 수정 내용을 버리고 관리자 모드 나가기\n' +
                               '[취소] 돌아가서 [💾 저장] 하기')) return;
    const curEdited = ids.includes(_pageId);
    ids.forEach(_clearDraft);
    sessionStorage.removeItem('ktr-admin');
    sessionStorage.removeItem(_TOKEN_KEY);
    ['admin-toolbar','admin-format-bar','admin-insert-panel','admin-block-del'].forEach(id => document.getElementById(id)?.remove());
    _disableEditing();
    document.body.classList.remove('admin-active');
    _updateDraftUI();
    /* 지금 페이지의 버린 수정이 화면에 남지 않도록 다시 불러옴 */
    if (curEdited) { _discarding = true; location.reload(); }
  }

  /* ── 상단 툴바 ── */
  function _showToolbar() {
    if (document.getElementById('admin-toolbar')) return;
    const bar = document.createElement('div');
    bar.id = 'admin-toolbar';
    bar.innerHTML = `
      <div class="admin-toolbar-left">
        <span class="admin-badge">🔐 관리자 모드</span>
        <span class="admin-hint">텍스트 클릭·드래그로 편집 · 여러 페이지를 고친 뒤 한 번에 저장(● 표시 페이지)${_online() ? ' · 1~2분 뒤 사이트에 반영' : ''} · <a href="관리자가이드.html" title="관리자 모드 사용법">📖 사용법</a></span>
      </div>
      <div class="admin-toolbar-right">
        ${_online()
          ? `<button class="admin-tb-btn admin-tb-pw" onmousedown="event.preventDefault()" onclick="AdminMode.showPasswordModal('change')" title="관리자 비밀번호 변경 (현재 비밀번호 필요)">🔑 비밀번호 변경</button>`
          : `<button class="admin-tb-btn admin-tb-folder" onmousedown="event.preventDefault()" onclick="AdminMode.connectSourceFolder()" title="소스 폴더 연결 — 저장 시 소스 파일 자동 쓰기 (Chrome/Edge)">📁 소스 폴더 연결</button>`}
        <button class="admin-tb-btn admin-tb-insert" onmousedown="event.preventDefault()" onclick="AdminMode.openInsertPanel(this)" title="마지막으로 클릭한 위치 아래에 삽입됩니다 (점선 강조 표시)">➕ 블록 추가</button>
        <button class="admin-tb-btn admin-tb-save"   onmousedown="event.preventDefault()" onclick="AdminMode.save()">💾 저장</button>
        <button class="admin-tb-btn admin-tb-export" onmousedown="event.preventDefault()" onclick="AdminMode.exportEdits()" title="편집 내용을 파일로 내보내기 (R&D기획실 전달용)">📥 내보내기</button>
        <button class="admin-tb-btn admin-tb-reset"  onmousedown="event.preventDefault()" onclick="AdminMode.reset()">↺ 초기화</button>
        <button class="admin-tb-btn admin-tb-exit"   onmousedown="event.preventDefault()" onclick="AdminMode.exit()">✕ 나가기</button>
      </div>`;
    document.body.insertBefore(bar, document.body.firstChild);
  }

  /* ── 편집 활성/비활성 ── */
  function _enableEditing() {
    const c = document.getElementById('content');
    if (!c) return;
    c.setAttribute('contenteditable', 'true');
    c.classList.add('admin-editing');
    c.addEventListener('click', _blockLinks, true);
    c.addEventListener('click', _trackLastClick);
    c.addEventListener('mouseover', _onBlockHover);
    c.addEventListener('mouseleave', _hideBlockDel);
    c.addEventListener('input', _onEditInput);
    document.addEventListener('selectionchange', _onSelection);
  }

  function _disableEditing() {
    const c = document.getElementById('content');
    if (!c) return;
    c.removeAttribute('contenteditable');
    c.classList.remove('admin-editing');
    c.removeEventListener('click', _blockLinks, true);
    c.removeEventListener('click', _trackLastClick);
    c.removeEventListener('mouseover', _onBlockHover);
    c.removeEventListener('mouseleave', _hideBlockDel);
    c.removeEventListener('input', _onEditInput);
    document.removeEventListener('selectionchange', _onSelection);
    _lastClickedBlock = null;
  }

  function _blockLinks(e) { if (e.target.closest('a')) e.preventDefault(); }

  /* ── 마지막 클릭 위치 추적 (블록 삽입 위치 fallback용) ── */
  function _trackLastClick(e) {
    const c = document.getElementById('content');
    if (!c) return;
    let node = e.target;
    while (node && node !== c && node.parentElement !== c) {
      node = node.parentElement;
    }
    if (node && node !== c && c.contains(node)) {
      _lastClickedBlock = node;
      /* 시각적 표시: 이전 표시 제거 후 현재 블록 표시 */
      c.querySelectorAll('.admin-last-click').forEach(el => el.classList.remove('admin-last-click'));
      node.classList.add('admin-last-click');
    }
  }

  /* ── 표 편집 액션 ── */
  function _tableAction(action) {
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) { alert('표 안에 커서를 먼저 클릭해 주세요.'); return; }
    const node = sel.getRangeAt(0).startContainer;
    const el   = node.nodeType === 1 ? node : node.parentElement;
    const tr   = el ? el.closest('tr') : null;
    if (!tr) { alert('표 안에 커서를 먼저 클릭해 주세요.'); return; }

    if (action === 'addrow') {
      /* 현재 행과 같은 열 수로 새 행 생성, 빈 td 채움 */
      const cellCount = tr.cells.length;
      const newTr = document.createElement('tr');
      for (let i = 0; i < cellCount; i++) {
        const td = document.createElement('td');
        td.innerHTML = ' '; // &nbsp;
        newTr.appendChild(td);
      }
      tr.after(newTr);
      /* 새 행 첫 번째 셀에 포커스 */
      const firstCell = newTr.cells[0];
      const range = document.createRange();
      range.selectNodeContents(firstCell);
      range.collapse(false);
      sel.removeAllRanges();
      sel.addRange(range);
      firstCell.scrollIntoView({ block: 'nearest', behavior: 'smooth' });

    } else if (action === 'addcol') {
      /* 커서가 있는 열 인덱스 파악 후 모든 행에 새 td/th 삽입 */
      const td = el.closest('td, th');
      if (!td) { alert('표 안에 커서를 먼저 클릭해 주세요.'); return; }
      const colIdx = td.cellIndex + 1; // 오른쪽에 삽입
      const table  = tr.closest('table');
      table.querySelectorAll('tr').forEach(row => {
        const newCell = document.createElement(
          row.cells[0]?.tagName === 'TH' ? 'th' : 'td'
        );
        newCell.innerHTML = ' ';
        if (row.cells[colIdx]) row.insertBefore(newCell, row.cells[colIdx]);
        else row.appendChild(newCell);
      });

    } else if (action === 'delrow') {
      const rowCount = tr.closest('table').rows.length;
      if (rowCount <= 1) { alert('마지막 행은 삭제할 수 없습니다.'); return; }
      if (!confirm('이 행을 삭제하겠습니까?')) return;
      tr.remove();

    } else if (action === 'delcol') {
      const td = el.closest('td, th');
      if (!td) { alert('표 안에 커서를 먼저 클릭해 주세요.'); return; }
      const table   = tr.closest('table');
      const colIdx  = td.cellIndex;
      const colCount = tr.cells.length;
      if (colCount <= 1) { alert('마지막 열은 삭제할 수 없습니다.'); return; }
      if (!confirm('이 열을 삭제하겠습니까?')) return;
      table.querySelectorAll('tr').forEach(row => {
        if (row.cells[colIdx]) row.deleteCell(colIdx);
      });
    }
  }

  /* ── 플로팅 서식 툴바 ── */
  function _createFormatBar() {
    if (document.getElementById('admin-format-bar')) return;
    const bar = document.createElement('div');
    bar.id = 'admin-format-bar';
    bar.innerHTML = `
      <button data-cmd="bold"             title="굵게 Ctrl+B"><b>B</b></button>
      <button data-cmd="italic"           title="기울임 Ctrl+I"><i>I</i></button>
      <button data-cmd="underline"        title="밑줄 Ctrl+U"><u>U</u></button>
      <button data-cmd="strikeThrough"    title="취소선"><s>S</s></button>
      <span class="fmt-sep"></span>
      <button data-blk="h2"  title="H2 대제목">H2</button>
      <button data-blk="h3"  title="H3 소제목">H3</button>
      <button data-blk="p"   title="본문으로">본문</button>
      <span class="fmt-sep"></span>
      <button data-cmd="insertUnorderedList" title="글머리 목록">• 목록</button>
      <button data-cmd="insertOrderedList"   title="번호 목록">1. 목록</button>
      <span class="fmt-sep"></span>
      <label title="글자 크기" style="display:flex;align-items:center;gap:3px;font-size:0.8em;color:#fff;cursor:pointer">
        크기
        <select id="fmt-fontsize" style="font-size:0.85em;padding:1px 2px;border-radius:4px;border:1px solid #aaa;background:#fff;color:#222;cursor:pointer">
          <option value="">-</option>
          <option value="1">매우 작게</option>
          <option value="2">작게</option>
          <option value="3">보통</option>
          <option value="4">크게</option>
          <option value="5">매우 크게</option>
          <option value="6">특대</option>
        </select>
      </label>
      <span class="fmt-sep"></span>
      <label title="글자 색상" style="display:flex;align-items:center;gap:3px;font-size:0.8em;color:#fff;cursor:pointer">
        색상
        <input type="color" id="fmt-color" value="#1a1a2e"
          style="width:28px;height:22px;padding:1px;border:1px solid #aaa;border-radius:4px;cursor:pointer;background:none">
      </label>
      <label title="형광펜(배경색)" style="display:flex;align-items:center;gap:3px;font-size:0.8em;color:#fff;cursor:pointer">
        형광
        <input type="color" id="fmt-bgcolor" value="#fff3b0"
          style="width:28px;height:22px;padding:1px;border:1px solid #aaa;border-radius:4px;cursor:pointer;background:none">
      </label>
      <span class="fmt-sep"></span>
      <button data-cmd="removeFormat" title="서식 제거">✕서식</button>
      <span class="fmt-sep"></span>
      <button data-link="edit"   title="링크 걸기·고치기 — 글자를 드래그해 선택하거나, 이미 있는 링크 글자 안을 클릭한 뒤 누르세요">🔗 링크</button>
      <button data-link="remove" title="링크 풀기 — 링크 글자 안을 클릭한 뒤 누르세요">링크 해제</button>
      <span class="fmt-sep"></span>
      <button data-tbl="addrow" title="커서가 있는 행 아래에 새 행 추가">＋행 추가</button>
      <button data-tbl="addcol" title="커서가 있는 열 오른쪽에 새 열 추가">＋열 추가</button>
      <button data-tbl="delrow" title="커서가 있는 행 삭제">－행 삭제</button>
      <button data-tbl="delcol" title="커서가 있는 열 삭제">－열 삭제</button>`;

    /* 글자 크기 */
    bar.querySelector('#fmt-fontsize').addEventListener('change', function () {
      if (this.value) document.execCommand('fontSize', false, this.value);
      this.value = '';
    });
    /* 글자 색상 — mousedown으로 selection 유지 후 input 이벤트 */
    const colorInput = bar.querySelector('#fmt-color');
    colorInput.addEventListener('mousedown', () => { _savedRange = _saveRange(); });
    colorInput.addEventListener('input', function () {
      _restoreRange(_savedRange);
      document.execCommand('foreColor', false, this.value);
    });
    /* 형광펜 */
    const bgInput = bar.querySelector('#fmt-bgcolor');
    bgInput.addEventListener('mousedown', () => { _savedRange = _saveRange(); });
    bgInput.addEventListener('input', function () {
      _restoreRange(_savedRange);
      document.execCommand('hiliteColor', false, this.value);
    });

    bar.addEventListener('mousedown', e => {
      const btn = e.target.closest('[data-cmd],[data-blk],[data-tbl],[data-link]');
      if (!btn) return;
      e.preventDefault(); // select/input은 해당 없으므로 버튼에만 적용
      if (btn.dataset.cmd) document.execCommand(btn.dataset.cmd, false, null);
      else if (btn.dataset.blk) document.execCommand('formatBlock', false, btn.dataset.blk);
      else if (btn.dataset.tbl) _tableAction(btn.dataset.tbl);
      else if (btn.dataset.link) {
        _savedRange = _saveRange();  // 링크 창을 여는 동안 선택 영역이 풀리므로 미리 보관
        if (btn.dataset.link === 'edit') _openLinkModal(); else _removeLink();
      }
    });
    document.body.appendChild(bar);
  }

  /* ── 하이퍼링크 걸기·고치기·풀기 ── */
  /* 웹가이드 페이지(step-03.html, faq.html#id 등)는 같은 화면에서, 외부 주소는 새 탭에서 연다 */
  function _isInternalHref(href) { return /^([a-z가-힣\d\-_]+\.html)?(#.+)?$/i.test(href) && href !== ''; }

  function _normalizeHref(v) {
    v = (v || '').trim();
    if (/^(https?:\/\/|mailto:|tel:)/i.test(v) || _isInternalHref(v)) return v;
    if (/^(www\.)?[\w-]+(\.[\w-]+)+([\/?#]|$)/i.test(v)) return 'https://' + v;  // ktr.or.kr → https://ktr.or.kr
    return null;
  }

  function _setLinkTarget(a) {
    if (_isInternalHref(a.getAttribute('href') || '')) { a.removeAttribute('target'); a.removeAttribute('rel'); }
    else { a.setAttribute('target', '_blank'); a.setAttribute('rel', 'noopener'); }
  }

  /* 선택 영역(또는 커서)이 들어 있는 본문 링크 */
  function _linkAt(range) {
    const c = document.getElementById('content');
    if (!range || !c) return null;
    let n = range.commonAncestorContainer;
    if (n.nodeType === 3) n = n.parentNode;
    const a = n.closest ? n.closest('a') : null;
    return (a && c.contains(a)) ? a : null;
  }

  function _inContent(range) {
    const c = document.getElementById('content');
    return !!(range && c && c.contains(range.commonAncestorContainer));
  }

  function _openLinkModal() {
    const range = _savedRange;
    if (!_inContent(range)) { alert('링크를 걸 글자를 본문에서 먼저 드래그해 선택하세요.'); return; }
    const a = _linkAt(range);
    if (!a && range.collapsed) {
      alert('링크를 걸 글자를 먼저 드래그해 선택하세요.\n이미 있는 링크를 고칠 때는 링크 글자 안을 클릭한 뒤 누르세요.');
      return;
    }
    document.getElementById('admin-link-overlay')?.remove();
    const ov = document.createElement('div');
    ov.id = 'admin-link-overlay';
    ov.innerHTML = `
      <div id="admin-link-box">
        <div class="admin-login-title">🔗 ${a ? '링크 고치기' : '링크 걸기'}</div>
        <div class="admin-pw-note">선택한 글자: <b class="admin-link-text"></b></div>
        <input class="admin-pw-field" id="admin-link-url" type="text" placeholder="주소 (예: https://… 또는 step-03.html)" autocomplete="off">
        <select class="admin-pw-field" id="admin-link-page">
          <option value="">— 또는 웹가이드 페이지로 연결 —</option>
        </select>
        <div class="admin-pw-note">외부 주소는 새 탭에서, 웹가이드 페이지는 같은 화면에서 열립니다.</div>
        <div id="admin-pw-error"></div>
        <div class="admin-login-btns">
          <button class="admin-btn-confirm" onclick="AdminMode.applyLink()">${a ? '고치기' : '링크 걸기'}</button>
          ${a ? '<button class="admin-btn-cancel" onclick="AdminMode.removeLinkFromModal()">링크 해제</button>' : ''}
          <button class="admin-btn-cancel" onclick="AdminMode.closeLinkModal()">취소</button>
        </div>
      </div>`;
    const text = (a ? a.textContent : range.toString()).replace(/\s+/g, ' ').trim();
    ov.querySelector('.admin-link-text').textContent = text.length > 40 ? text.slice(0, 40) + '…' : text;
    const sel = ov.querySelector('#admin-link-page');
    NAV.filter(n => n.type === 'link').forEach(n => {
      const o = document.createElement('option');
      o.value = n.href;
      o.textContent = (n.num ? n.num + '. ' : '') + n.label;
      sel.appendChild(o);
    });
    const inp = ov.querySelector('#admin-link-url');
    inp.value = a ? (a.getAttribute('href') || '') : '';
    sel.addEventListener('change', () => { if (sel.value) inp.value = sel.value; });
    ov.addEventListener('click', e => { if (e.target === ov) closeLinkModal(); });
    ov.addEventListener('keydown', e => {
      /* preventDefault 필수 — 창이 닫히며 본문으로 넘어간 Enter가 선택 글자를 줄바꿈으로 지운다 */
      if (e.key === 'Escape') { e.preventDefault(); closeLinkModal(); }
      if (e.key === 'Enter' && e.target === inp) { e.preventDefault(); applyLink(); }
    });
    document.body.appendChild(ov);
    inp.focus();
    inp.select();
  }

  function closeLinkModal() { document.getElementById('admin-link-overlay')?.remove(); }

  /* 보관한 선택 영역을 본문에 되살린다 (execCommand는 본문에 포커스가 있어야 동작) */
  function _restoreToContent(range) {
    document.getElementById('content')?.focus({ preventScroll: true });
    _restoreRange(range);
  }

  function applyLink() {
    const inp = document.getElementById('admin-link-url');
    const href = _normalizeHref(inp ? inp.value : '');
    const err = document.getElementById('admin-pw-error');
    if (!href) {
      if (err) {
        err.textContent = inp && inp.value.trim()
          ? '주소 형식을 확인하세요. (예: https://www.ktr.or.kr, step-03.html)'
          : '주소를 입력하세요.';
        err.style.display = 'block';
      }
      inp?.focus();
      return;
    }
    closeLinkModal();
    const c = document.getElementById('content');
    const a = _linkAt(_savedRange);
    if (a) {
      a.setAttribute('href', href);
      _setLinkTarget(a);
      return;
    }
    _restoreToContent(_savedRange);
    document.execCommand('createLink', false, href);
    /* 방금 만든 링크에 새 탭 여부 지정 */
    const s = window.getSelection();
    const r = s && s.rangeCount ? s.getRangeAt(0) : null;
    c.querySelectorAll('a').forEach(x => {
      if (x.getAttribute('href') === href && (!r || r.intersectsNode(x))) _setLinkTarget(x);
    });
  }

  function _removeLink() {
    const a = _linkAt(_savedRange);
    if (!a) { alert('풀 링크의 글자 안을 클릭한 뒤 [링크 해제]를 누르세요.'); return; }
    const r = document.createRange();
    r.selectNodeContents(a);
    _restoreToContent(r);
    document.execCommand('unlink', false, null);
  }

  function removeLinkFromModal() { closeLinkModal(); _removeLink(); }

  /* selectionchange 없이 항상 표시 — 관리자 모드 진입 시 show 클래스 추가 */
  function _onSelection() { /* 더 이상 사용 안 함 (고정 툴바 방식으로 변경) */ }

  /* ── 블록 삭제 버튼 (마우스오버) ── */
  function _onBlockHover(e) {
    const c = document.getElementById('content');
    let t = e.target;
    // case-card는 case-grid 안에 있으므로 카드 단위로 인식
    if (t.closest('.case-card')) t = t.closest('.case-card');
    else while (t && t.parentElement !== c) t = t.parentElement;
    if (!t || t === c) return;
    _hoverTarget = t;
    let del = document.getElementById('admin-block-del');
    if (!del) {
      del = document.createElement('button');
      del.id = 'admin-block-del';
      del.title = '이 블록 삭제';
      del.textContent = '✕';
      del.addEventListener('click', () => {
        if (confirm('이 블록을 삭제하시겠습니까?')) {
          _hoverTarget?.remove();
          del.remove();
          _debouncedTOCRebuild();
        }
      });
      document.body.appendChild(del);
    }
    const r = t.getBoundingClientRect();
    del.style.top  = (r.top  + window.scrollY + 4) + 'px';
    del.style.left = (r.right + window.scrollX + 6) + 'px';
  }

  function _hideBlockDel() { document.getElementById('admin-block-del')?.remove(); }

  /* ── 블록 삽입 패널 ── */
  function openInsertPanel(btn) {
    _saveSelection();
    const existing = document.getElementById('admin-insert-panel');
    if (existing) { existing.remove(); return; }
    const panel = document.createElement('div');
    panel.id = 'admin-insert-panel';
    panel.innerHTML = `
      <div class="ins-title">삽입할 블록 선택</div>
      <div class="ins-grid">
        <button data-ins="p">📝<span>단락</span></button>
        <button data-ins="h2">📌<span>H2 제목</span></button>
        <button data-ins="h3">📎<span>H3 소제목</span></button>
        <button data-ins="hr">─<span>구분선</span></button>
        <button data-ins="ul">•<span>글머리 목록</span></button>
        <button data-ins="ol">1.<span>번호 목록</span></button>
        <button data-ins="checklist">☐<span>체크리스트</span></button>
        <button data-ins="table">📋<span>표 삽입</span></button>
        <button data-ins="img">🖼️<span>이미지</span></button>
        <button data-ins="callout">📌<span>안내 박스</span></button>
        <button data-ins="callout-tip">💡<span>팁 박스</span></button>
        <button data-ins="callout-warn">⚠️<span>주의 박스</span></button>
        <button data-ins="callout-danger">🚫<span>위험 박스</span></button>
        <button data-ins="menu-path">⌨️<span>메뉴 경로</span></button>
        <button data-ins="case-card">🃏<span>케이스 카드</span></button>
        <button data-ins="case-grid">📦<span>케이스 그리드</span></button>
      </div>`;
    panel.addEventListener('click', e => {
      const b = e.target.closest('[data-ins]');
      if (!b) return;
      panel.remove();
      _insertBlock(b.dataset.ins);
    });
    document.body.appendChild(panel);
    if (btn) {
      const r = btn.getBoundingClientRect();
      panel.style.top  = (r.bottom + 4) + 'px';
      panel.style.left = Math.min(r.left, window.innerWidth - 320) + 'px';
    }
    setTimeout(() => {
      document.addEventListener('click', function close(e) {
        if (!panel.contains(e.target) && !e.target.closest('.admin-tb-insert')) {
          panel.remove(); document.removeEventListener('click', close);
        }
      });
    }, 50);
  }

  function _saveSelection() {
    const sel = window.getSelection();
    _savedRange = (sel?.rangeCount > 0) ? sel.getRangeAt(0).cloneRange() : null;
  }

  function _restoreSelection() {
    if (!_savedRange) return false;
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(_savedRange);
    return true;
  }

  /* ── 커서 위치 기반 삽입 전략 계산 ── */
  function _computeInsertStrategy() {
    const c = document.getElementById('content');
    /* 1순위: openInsertPanel에서 저장한 Range가 #content 내부에 있는지 확인 */
    let range = (_savedRange && c.contains(_savedRange.startContainer)) ? _savedRange : null;
    /* 2순위: 현재 selection이 #content 내부에 있는지 */
    if (!range) {
      const sel = window.getSelection();
      if (sel?.rangeCount > 0 && c.contains(sel.getRangeAt(0).startContainer)) {
        range = sel.getRangeAt(0);
      }
    }
    if (!range) {
      /* Range 없음 → 마지막 클릭한 블록 뒤, 그것도 없으면 맨 끝 */
      if (_lastClickedBlock && c.contains(_lastClickedBlock)) {
        return { mode: 'after', block: _lastClickedBlock };
      }
      return { mode: 'append' };
    }
    /* Range가 있으면 #content 직속 자식 블록을 찾음 */
    let block = range.startContainer;
    if (block.nodeType === Node.TEXT_NODE) block = block.parentElement;
    while (block && block.parentElement !== c) block = block.parentElement;
    if (!block || block === c || !c.contains(block)) {
      return { mode: 'append' };
    }
    /* 커서가 블록의 시작 / 끝 / 중간 중 어디인지 판정 */
    const beforeR = document.createRange();
    beforeR.setStart(block, 0);
    beforeR.setEnd(range.startContainer, range.startOffset);
    const afterR = document.createRange();
    afterR.setStart(range.startContainer, range.startOffset);
    afterR.setEnd(block, block.childNodes.length);
    const beforeEmpty = beforeR.toString().trim() === '';
    const afterEmpty  = afterR.toString().trim() === '';
    if (beforeEmpty) return { mode: 'before', block };
    if (afterEmpty)  return { mode: 'after',  block };
    /* 중간 → 텍스트성 블록이면 분할, 컨테이너면 뒤로 */
    const SPLITTABLE = ['P', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6'];
    if (SPLITTABLE.includes(block.tagName)) {
      return { mode: 'split', block, range };
    }
    return { mode: 'after', block };
  }

  /* ── 텍스트 블록 분할: 커서 이후 내용을 같은 태그의 새 블록으로 분리 ── */
  function _splitAndInsertInto(block, range, newEl) {
    const splitR = document.createRange();
    splitR.setStart(range.startContainer, range.startOffset);
    splitR.setEnd(block, block.childNodes.length);
    const tail = splitR.extractContents();
    const tailBlock = block.cloneNode(false); // 빈 복제본 (같은 태그·클래스)
    while (tail.firstChild) tailBlock.appendChild(tail.firstChild);
    /* 빈 분리본이면 만들지 않음 */
    block.after(newEl);
    if (tailBlock.textContent.trim() !== '' || tailBlock.querySelector('img, br, hr')) {
      newEl.after(tailBlock);
    }
  }

  /* ── 블록 생성 및 삽입 ── */
  function _insertBlock(type) {
    const c = document.getElementById('content');
    /* 비동기 작업(파일 선택 등) 전에 전략을 미리 계산 — selection이 손실되어도 안전 */
    const strategy = _computeInsertStrategy();

    if (type === 'img') {
      const inp = document.createElement('input');
      inp.type = 'file'; inp.accept = 'image/*';
      inp.onchange = () => {
        if (!inp.files[0]) return;
        const r = new FileReader();
        r.onload = ev => {
          const fig = document.createElement('figure');
          fig.innerHTML = `<img src="${ev.target.result}" class="erp-shot" alt="이미지"><figcaption>이미지 설명을 입력하세요</figcaption>`;
          _doInsert(fig, strategy, c);
          initLightbox();
        };
        r.readAsDataURL(inp.files[0]);
      };
      inp.click();
      return;
    }

    if (type === 'table') {
      const rows = parseInt(prompt('행 수 (헤더 포함)', '3') || '0');
      const cols = parseInt(prompt('열 수', '3') || '0');
      if (!rows || !cols) return;
      let html = '<table><thead><tr>';
      for (let c2=0;c2<cols;c2++) html += `<th>헤더${c2+1}</th>`;
      html += '</tr></thead><tbody>';
      for (let r=0;r<rows-1;r++) { html += '<tr>'; for(let c2=0;c2<cols;c2++) html += '<td>내용</td>'; html += '</tr>'; }
      html += '</tbody></table>';
      const w = document.createElement('div'); w.innerHTML = html;
      _doInsert(w.firstChild, strategy, c); return;
    }

    if (type === 'case-card') {
      const card = document.createElement('div');
      card.className = 'case-card';
      card.innerHTML = `<span class="case-tag">태그</span>
<div class="case-title">CASE 제목을 입력하세요</div>
<div class="case-desc">케이스 설명을 입력하세요. 링크나 강조 텍스트를 포함할 수 있습니다.</div>`;
      // case-card는 case-grid 안에 삽입하는 게 원칙이지만,
      // 현재 커서가 case-grid 안에 있으면 그 안에, 아니면 독립 삽입
      const sel = window.getSelection();
      let gridTarget = null;
      if (sel?.rangeCount > 0) {
        let node = sel.getRangeAt(0).endContainer;
        while (node && node !== c) {
          if (node.classList?.contains('case-grid')) { gridTarget = node; break; }
          node = node.parentElement;
        }
      }
      if (gridTarget) {
        gridTarget.appendChild(card);
        _focusEl(card);
        _debouncedTOCRebuild();
      } else {
        _doInsert(card, strategy, c);
      }
      return;
    }

    if (type === 'case-grid') {
      const grid = document.createElement('div');
      grid.className = 'case-grid';
      grid.innerHTML = `
<div class="case-card"><span class="case-tag">태그 1</span><div class="case-title">CASE 1. 제목을 입력하세요</div><div class="case-desc">설명을 입력하세요.</div></div>
<div class="case-card"><span class="case-tag">태그 2</span><div class="case-title">CASE 2. 제목을 입력하세요</div><div class="case-desc">설명을 입력하세요.</div></div>`;
      _doInsert(grid, strategy, c);
      return;
    }

    const BLOCKS = {
      p:              ['p',   '새 단락을 여기에 입력하세요.'],
      h2:             ['h2',  '새 H2 제목'],
      h3:             ['h3',  '새 H3 소제목'],
      hr:             ['hr',  null],
      ul:             ['ul',  '<li>항목 1</li><li>항목 2</li>'],
      ol:             ['ol',  '<li>항목 1</li><li>항목 2</li>'],
      checklist:      ['ul',  '<li>항목 1</li><li>항목 2</li>', 'checklist'],
      callout:        ['div', '<div class="callout-label">📌 안내</div>내용을 입력하세요.', 'callout'],
      'callout-tip':  ['div', '<div class="callout-label">💡 팁</div>내용을 입력하세요.', 'callout callout-tip'],
      'callout-warn': ['div', '<div class="callout-label">⚠️ 주의</div>내용을 입력하세요.', 'callout callout-warn'],
      'callout-danger':['div','<div class="callout-label">🚫 위험</div>내용을 입력하세요.', 'callout callout-danger'],
      'menu-path':    ['div', '메뉴 &gt; 경로 &gt; 입력', 'menu-path'],
    };
    const def = BLOCKS[type];
    if (!def) return;
    const [tag, inner, cls] = def;
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (inner) el.innerHTML = inner;
    _doInsert(el, strategy, c);
  }

  function _doInsert(el, strategy, content) {
    /* strategy 모드별 분기 */
    if (!strategy || strategy.mode === 'append') {
      content.appendChild(el);
    } else if (strategy.mode === 'before' && strategy.block && content.contains(strategy.block)) {
      strategy.block.before(el);
    } else if (strategy.mode === 'after' && strategy.block && content.contains(strategy.block)) {
      strategy.block.after(el);
    } else if (strategy.mode === 'split' && strategy.block && strategy.range && content.contains(strategy.block)) {
      _splitAndInsertInto(strategy.block, strategy.range, el);
    } else {
      content.appendChild(el);
    }
    /* 삽입된 블록을 새 기준점으로 — 연속 삽입 시 자연스러운 순서 */
    content.querySelectorAll('.admin-last-click').forEach(n => n.classList.remove('admin-last-click'));
    if (el.parentElement === content) {
      _lastClickedBlock = el;
      el.classList.add('admin-last-click');
    }
    _focusEl(el);
    _debouncedTOCRebuild();
  }

  function _focusEl(el) {
    if (!el || el.tagName === 'HR') return;
    const range = document.createRange();
    const sel = window.getSelection();
    range.selectNodeContents(el);
    range.collapse(false);
    sel.removeAllRanges();
    sel.addRange(range);
    el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function _debouncedTOCRebuild() {
    clearTimeout(_tocTimer);
    _tocTimer = setTimeout(() => {
      document.getElementById('sidebar-toc')?.remove();
      buildPageTOC(_pageId);
    }, 600);
  }

  /* ── 저장 / 복원 / 초기화 ── */
  async function save() {
    const c = document.getElementById('content');
    if (!c) { console.warn('[save] #content 없음'); return; }
    if (_saving) return;

    /* 지금 페이지 수정본까지 보관한 뒤, 수정한 페이지를 모두 저장 (지금 페이지 먼저) */
    _captureDraft();
    const curPid = _pageId;   // 저장 시작 시점의 페이지 고정 — await 뒤에 _pageId를 다시 읽지 않음
    const pids = _draftIds().sort((a, b) => (a === curPid ? -1 : b === curPid ? 1 : 0));

    const btn = document.querySelector('.admin-tb-save');
    const origBtnBg = btn ? btn.style.background : '';
    const flash = (label, bg, ms) => {
      if (!btn) return;
      btn.dataset.busy = '1'; btn.innerHTML = label; btn.style.background = bg;
      setTimeout(() => { delete btn.dataset.busy; btn.style.background = origBtnBg; _updateDraftUI(); }, ms || 4000);
    };
    if (!pids.length) { flash('✓ 바뀐 내용 없음', '#64748b', 2500); return; }

    /* 온라인 저장은 저장자 이름부터 받음 (취소하면 저장 안 함 — 수정본은 그대로 보관) */
    let saverName = null;
    if (_online()) {
      saverName = _askSaverName();
      if (!saverName) return;
    }

    const mode = _online() ? 'online' : (_sourceDir ? 'source' : 'cache');
    const done = [], failed = [], imgErrors = [];
    let extracted = 0, cacheFull = false;
    _saving = true;
    if (btn) { btn.dataset.busy = '1'; btn.style.background = '#475569'; }

    try {
      for (let i = 0; i < pids.length; i++) {
        const pid = pids[i];
        const d = _getDraft(pid);
        if (!d) continue;
        if (btn) {
          btn.innerHTML = (mode === 'online' ? '💾 온라인 저장 중…' : mode === 'source' ? '💾 소스 쓰는 중…' : '💾 저장 중…') +
                          (pids.length > 1 ? ` (${i + 1}/${pids.length})` : '');
        }

        /* 1. 원본 저장: 온라인(관리자 웹앱 → GitHub src/ → 자동 빌드) 또는 연결한 소스 폴더 */
        let r = null;
        if (mode === 'online') {
          try {
            r = await _saveOnline(pid, d.html, saverName, d.sha);
          } catch (e) {
            r = { ok: false, err: '관리자 서버에 연결하지 못했습니다. (' + (e.message || e) + ')' };
            console.error('[온라인 저장 실패]', e);
          }
        } else if (mode === 'source') {
          try {
            const w = await _writeToSourceFile(pid, d.html);
            r = { ok: true, extractedImages: w.extractedImages, errors: w.errors || [] };
          } catch (e) {
            r = { ok: false, err: e.message || String(e) };
            console.error('[소스 쓰기 실패]', e);
          }
        }
        if (r && !r.ok) {
          failed.push({ pid, err: r.err });
          if (r.code === 'auth') break;   // 로그인 취소 — 나머지도 저장할 수 없음
          continue;
        }
        if (r) {
          extracted += r.extractedImages || 0;
          (r.errors || []).forEach(x => imgErrors.push(x));
        }

        /* 2. 이 브라우저 사본(localStorage) — 같은 빌드에서는 서버 내용보다 우선 표시 */
        try {
          localStorage.setItem(_key(pid), d.html);
        } catch (e) {
          console.warn('[localStorage 저장 실패 — 용량 초과]', e);
          try { localStorage.removeItem(_key(pid)); } catch (e2) {}
          if (!r) { failed.push({ pid, err: '이 브라우저 저장 공간(localStorage)이 가득 찼습니다.' }); cacheFull = true; continue; }
        }

        /* 3. 번들 보관소(#sp-…)도 새 내용으로 — 페이지를 옮겼다 돌아와도 저장한 내용이 보이게 */
        const stash = _stashFor(pid);
        if (stash) stash.innerHTML = d.html;

        /* 4. 저장된 페이지는 수정본 보관 해제, 지금 페이지는 비교 기준을 저장한 내용으로 */
        _clearDraft(pid);
        if (pid === curPid) { _entryHtml = d.html; _entryNorm = null; _entrySha = _currentSha(pid); }
        done.push(pid);
      }
    } catch (e) {
      /* 예상치 못한 오류 — 버튼이라도 반드시 갱신 */
      console.error('[save() 예외]', e);
      failed.push({ pid: '', err: '저장 중 예외 발생: ' + (e.message || String(e)) });
    } finally {
      _saving = false;
    }

    /* 결과 표시 */
    const names = list => list.map(_pageLabel).join(', ');
    if (!failed.length) {
      const many = done.length > 1 ? `${done.length}개 페이지 ` : '';
      if (mode === 'online') flash(`✓ ${many}저장 완료 — 1~2분 뒤 사이트 반영`, '#16a34a');
      else if (mode === 'source') flash(imgErrors.length ? `⚠ 소스 저장됨 — 이미지 ${imgErrors.length}개 추출 실패`
                                        : `✓ ${many}소스+캐시 저장${extracted ? ` (이미지 ${extracted}개 추출)` : ''}`,
                                        imgErrors.length ? '#f59e0b' : '#16a34a');
      else flash(`✓ ${many}저장됨 (캐시)`, '#0ea5e9');
    } else {
      flash(done.length ? `⚠ ${done.length}개 저장 · ${failed.length}개 실패` : '⚠ 저장 실패 — 수정 내용은 보관 중',
            '#dc2626', 6000);
      const left = _draftIds();
      alert((mode === 'online' ? '온라인 저장 실패:\n' : mode === 'source' ? '소스 파일 쓰기 실패:\n' : '저장 실패:\n') +
            failed.map(f => `· ${f.pid ? '[' + _pageLabel(f.pid) + '] ' : ''}${f.err}`).join('\n') +
            (done.length ? `\n\n저장된 페이지: ${names(done)}` : '') +
            (left.length ? `\n\n저장하지 못한 수정은 이 탭에 보관되어 있습니다 (사이드바 ● 표시: ${names(left)}).\n` +
                           (cacheFull ? '[📥 내보내기]로 백업하세요.' : '다시 [💾 저장]을 눌러 주세요.') : ''));
    }
    if (imgErrors.length) {
      alert('소스 저장은 됐지만 일부 이미지 추출 실패:\n\n' + imgErrors.slice(0, 3).join('\n') +
            (imgErrors.length > 3 ? `\n... (총 ${imgErrors.length}개)` : '') + '\n\n콘솔(F12)에서 자세한 내용 확인.');
    }
    _updateDraftUI();
  }

  function reset() {
    const msg = _online()
      ? '⚠️ 이 페이지에서 저장하지 않은 수정을 버리고, 사이트에 올라가 있는 내용으로 되돌립니다.\n\n' +
        '(이미 [💾 저장]한 내용은 사이트에 남아 있습니다 — 다른 페이지의 수정은 그대로 유지)\n\n' +
        '정말 초기화하시겠습니까?'
      : '⚠️ 이 페이지의 모든 수정 내용을 영구 삭제하고 원본으로 되돌립니다.\n\n' +
        '한 번 삭제하면 복구할 수 없습니다.\n' +
        '편집 내용을 영구 보존하려면 먼저 [📥 내보내기]로 백업 후 R&D기획실에 전달해 주세요.\n\n' +
        '정말 초기화하시겠습니까?';
    if (!confirm(msg)) return;
    _clearDraft(_pageId);
    localStorage.removeItem(_key(_pageId));
    _discarding = true;
    location.reload();
  }

  /* ── 내보내기: 편집된 모든 페이지의 HTML을 한 파일로 다운로드 ── */
  function exportEdits() {
    const edits = {};
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith('ktr-content-')) {
        edits[k.replace('ktr-content-', '')] = localStorage.getItem(k);
      }
    }
    /* 아직 저장하지 않은 수정본도 포함 (저장본보다 최신) */
    _captureDraft();
    _draftIds().forEach(pid => { const d = _getDraft(pid); if (d) edits[pid] = d.html; });
    const pageIds = Object.keys(edits);
    if (pageIds.length === 0) {
      alert('내보낼 편집 내용이 없습니다.\n먼저 [💾 저장]을 눌러 편집 내용을 저장하세요.');
      return;
    }

    const ts = new Date();
    const pad = n => String(n).padStart(2, '0');
    const stamp = `${ts.getFullYear()}${pad(ts.getMonth()+1)}${pad(ts.getDate())}_${pad(ts.getHours())}${pad(ts.getMinutes())}${pad(ts.getSeconds())}`;

    let out = `<!--\n`;
    out += `  KTR 가이드 — 관리자 편집 내용 백업\n`;
    out += `  생성: ${ts.toLocaleString('ko-KR')}\n`;
    out += `  편집된 페이지 수: ${pageIds.length}\n`;
    out += `  포함 페이지: ${pageIds.join(', ')}\n`;
    out += `\n`;
    out += `  사용법:\n`;
    out += `  1. 이 파일을 R&D기획실(빌드 담당자)에게 전달\n`;
    out += `  2. 빌드 담당자는 각 PAGE 섹션 내용을 해당 소스 파일의 <main id="content">...</main> 내부에 덮어쓰기\n`;
    out += `  3. build-bundle.py 재실행 → 새 번들 생성 → 영구 보존\n`;
    out += `-->\n\n`;

    pageIds.forEach(pid => {
      out += `\n${'='.repeat(80)}\n`;
      out += `PAGE: ${pid}\n`;
      out += `FILE: ${pid}.html\n`;
      out += `${'='.repeat(80)}\n\n`;
      out += edits[pid];
      out += `\n`;
    });

    const blob = new Blob([out], { type: 'text/html;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `KTR가이드-편집백업-${stamp}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);

    alert(`✅ ${pageIds.length}개 페이지의 편집 내용을 내보냈습니다.\n\n파일명: ${a.download}\n\n이 파일을 R&D기획실에 전달하면 소스에 반영합니다.`);
  }

  function initContent(pageId) {
    _pageId = pageId;
    const c = document.getElementById('content');
    const saved = localStorage.getItem(_key(pageId));
    if (saved && c) c.innerHTML = saved;
    /* 수정 여부 비교 기준 = 이 페이지의 저장된 내용 (보관한 수정본을 덮기 전) */
    _entryHtml = c ? c.innerHTML : null;
    _entryNorm = null;
    _entrySha = _currentSha(pageId);
    /* 관리자 모드에서 고치다 옮겨 간 페이지면 그 수정본을 다시 보여줌 */
    if (c && _isActive()) {
      const d = _getDraft(pageId);
      if (d) c.innerHTML = d.html;
    }
  }

  function reenterIfActive() {
    if (_isActive()) {
      _showToolbar(); _enableEditing(); _createFormatBar();
      document.body.classList.add('admin-active');
      setTimeout(() => {
        const bar = document.getElementById('admin-format-bar');
        if (bar) bar.classList.add('show');
      }, 0);
    }
    _updateDraftUI();
  }

  document.addEventListener('keydown', e => {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
      e.preventDefault();
      _isActive() ? exit() : showLoginModal();
    }
  });

  return { showLoginModal, closeLoginModal, tryLogin, showPasswordModal, requestResetCode, submitPassword, applyLink, closeLinkModal, removeLinkFromModal, exit, save, reset, exportEdits, connectSourceFolder, openInsertPanel, initContent, reenterIfActive, beforeLeave, isSaving: () => _saving };
})();

/* ══════════════════════════════════════════════════
   사이드바 페이지 내 목차 (TOC)
══════════════════════════════════════════════════ */
function buildPageTOC(currentId) {
  const navItem = NAV.find(n => n.id === currentId);
  if (!navItem || !navItem.num) return;

  const stepNum = navItem.num;
  const headings = Array.from(document.querySelectorAll('#content h2, #content h3'));
  if (headings.length === 0) return;

  let h2Count = 0, h3Count = 0;
  let tocHtml = '';

  headings.forEach(h => {
    // 번호 배지 중복 방지: 기존 .section-num 제거 후 원본 텍스트 추출
    h.querySelectorAll('.section-num').forEach(s => s.remove());
    const rawText = h.textContent.trim();

    if (h.tagName === 'H2') {
      h2Count++;
      h3Count = 0;
      const numLabel = `${stepNum}-${h2Count}`;
      const id = h.id || `h-${stepNum}-${h2Count}`;
      h.id = id;
      h.insertAdjacentHTML('afterbegin', `<span class="section-num">${numLabel}</span>`);
      tocHtml += `<a href="#${id}" class="toc-link toc-h2" data-target="${id}">${numLabel}. ${rawText}</a>`;
    } else {
      h3Count++;
      const id = h.id || `h-${stepNum}-${h2Count}-${h3Count}`;
      h.id = id;
      tocHtml += `<a href="#${id}" class="toc-link toc-h3" data-target="${id}">${rawText}</a>`;
    }
  });

  const tocDiv = document.createElement('div');
  tocDiv.id = 'sidebar-toc';
  tocDiv.innerHTML = tocHtml;

  // 활성 링크 다음에 삽입
  const activeSection = document.querySelector('#sidebar .sidebar-link.active')?.closest('.sidebar-section');
  if (activeSection) activeSection.insertAdjacentElement('afterend', tocDiv);
  else document.getElementById('sidebar')?.appendChild(tocDiv);

  // 클릭 시 부드러운 스크롤
  tocDiv.querySelectorAll('.toc-link').forEach(a => {
    a.addEventListener('click', e => {
      e.preventDefault();
      const target = document.getElementById(a.dataset.target);
      if (target) {
        const offset = target.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: offset, behavior: 'smooth' });
        history.replaceState(null, '', `#${a.dataset.target}`);
      }
    });
  });

  // 스크롤 스파이 — 페이지 끝 도달 시 마지막 헤딩들도 활성화 처리
  function updateTOCHighlight() {
    const scrollTop = window.scrollY;
    const viewportH = window.innerHeight;
    const docH      = document.documentElement.scrollHeight;
    const triggerY  = scrollTop + 90; // 헤더 높이 보정

    /* 페이지 끝(또는 끝 근처)에 도달했는지 — 끝의 마지막 헤딩들은 trigger line에 도달 불가하므로 별도 처리 */
    const atBottom  = (scrollTop + viewportH) >= (docH - 4);

    let activeId = null;

    if (atBottom && headings.length > 0) {
      /* 페이지 끝 도달: 화면에 보이는 가장 마지막 헤딩을 active로 */
      /* viewport 내(또는 위)에 있는 헤딩 중 가장 아래 것 */
      const viewportTop = scrollTop;
      const viewportBot = scrollTop + viewportH;
      for (let i = headings.length - 1; i >= 0; i--) {
        const top = headings[i].offsetTop;
        if (top >= viewportTop && top <= viewportBot) { activeId = headings[i].id; break; }
      }
      /* 그래도 못 찾으면 그냥 마지막 헤딩 */
      if (!activeId) activeId = headings[headings.length - 1].id;
    } else {
      /* 일반: 스크롤 트리거 라인 위에 있는 마지막 헤딩 */
      headings.forEach(h => {
        if (h.offsetTop <= triggerY) activeId = h.id;
      });
    }

    tocDiv.querySelectorAll('.toc-link').forEach(a => {
      a.classList.toggle('toc-active', a.dataset.target === activeId);
    });
  }
  window.addEventListener('scroll', updateTOCHighlight, { passive: true });
  window.addEventListener('resize', updateTOCHighlight, { passive: true });
  updateTOCHighlight();
}

/* ══════════════════════════════════════════════════
   진입점 — 각 HTML 페이지 하단에서 호출
   예: KTRGuide.init('step-01')
══════════════════════════════════════════════════ */
window.KTRGuide = {
  init(currentId) {
    renderHeader();
    renderVisitStats();
    renderSidebar(currentId);
    renderFeedback(currentId);
    renderSearchModal();
    renderLightbox();

    const doInit = () => {
      AdminMode.initContent(currentId);
      buildPageTOC(currentId);
      initLightbox();
      initImageSlots();
      AdminMode.reenterIfActive();
    };

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', doInit);
    } else {
      doInit();
    }
  }
};
