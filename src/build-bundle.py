"""
build-bundle.py — KTR 가이드 단일 파일 번들러
=============================================
실행: python build-bundle.py
결과: 상위 폴더에 KTR-가이드-bundle.html 생성

특징:
  - HTML + CSS + JS + 전체 페이지 콘텐츠를 파일 하나로 합침
  - 서버/Python 불필요 — 더블클릭으로 브라우저에서 바로 실행
  - 관리자 편집·저장(localStorage), 이미지(IndexedDB) 모두 정상 동작
  - 내부 링크는 해시(#step-01) 기반 SPA 라우팅으로 처리
"""

import os, re, sys, base64, shutil, hashlib
from html import escape
from datetime import datetime, timedelta, timezone

# ── 실행 옵션 ──────────────────────────────────────────────────
#   --out <경로> : 번들을 이 경로에 쓴다 (기본: 상위 폴더에 날짜 붙인 파일)
#   --ci         : GitHub Actions 자동 빌드 — 소스 백업·PNG 변환 생략
ARGS = sys.argv[1:]
CI_MODE = '--ci' in ARGS
OUT_ARG = ARGS[ARGS.index('--out') + 1] if '--out' in ARGS else None

# ── 경로 설정 ──────────────────────────────────────────────────
BASE     = os.path.dirname(os.path.abspath(__file__))
date_str = datetime.now(timezone(timedelta(hours=9))).strftime('%y%m%d %H%M%S')  # 한국 시간
OUT_PATH = os.path.abspath(OUT_ARG) if OUT_ARG else os.path.join(os.path.dirname(BASE), f'erp-rnd-web-guide({date_str}).html')
BACKUP_ROOT = os.path.join(BASE, '_backups')

PAGE_IDS = [
    'index',
    'step-01', 'step-02', 'step-03', 'step-04',
    'step-05', 'step-06', 'step-07', 'step-08',
    'faq', 'cases', 'wichok', 'yongyeok', 'vat', 'rnd', 'info', '관리자가이드',
]

# ── 빌드 전 소스 백업 ──────────────────────────────────────────
def backup_sources():
    """빌드 직전 모든 *.html 소스를 _backups/<타임스탬프>/ 에 복사한다.
    이미지(assets/*.png)는 콘텐츠 해시 기반 파일명이라 변경이 드물고
    용량이 크므로 백업 대상에서 제외한다."""
    stamp_dir = os.path.join(BACKUP_ROOT, date_str.replace(' ', '_'))
    os.makedirs(stamp_dir, exist_ok=True)
    count = 0
    for fname in os.listdir(BASE):
        if fname.endswith('.html') and os.path.isfile(os.path.join(BASE, fname)):
            try:
                shutil.copy2(os.path.join(BASE, fname), os.path.join(stamp_dir, fname))
                count += 1
            except Exception as e:
                print(f'  [경고] {fname} 백업 실패: {e}')
    return stamp_dir, count

def prune_old_backups(keep=20):
    """오래된 백업 폴더를 정리하여 최근 keep개만 유지"""
    if not os.path.isdir(BACKUP_ROOT):
        return 0
    entries = [
        os.path.join(BACKUP_ROOT, d) for d in os.listdir(BACKUP_ROOT)
        if os.path.isdir(os.path.join(BACKUP_ROOT, d))
    ]
    entries.sort(key=os.path.getmtime, reverse=True)
    removed = 0
    for old in entries[keep:]:
        try:
            shutil.rmtree(old)
            removed += 1
        except Exception as e:
            print(f'  [경고] 백업 정리 실패 ({os.path.basename(old)}): {e}')
    return removed

bdir = None
if CI_MODE:
    print('[CI] 소스 백업·PNG 변환 생략 (저장 이력은 GitHub 커밋에 남음)')
else:
    try:
        bdir, bcount = backup_sources()
        rel = os.path.relpath(bdir, BASE)
        print(f'[백업] {bcount}개 HTML → {rel}')
        pruned = prune_old_backups(keep=20)
        if pruned:
            print(f'       오래된 백업 {pruned}개 정리 (최근 20개 유지)')
    except Exception as e:
        print(f'[경고] 백업 실패 — 빌드는 계속 진행: {e}')
        bdir = None

# ── PNG → WebP 자동 변환 ─────────────────────────────────────
#  - 빌드 시 assets/*.png가 있으면 자동으로 *.webp로 변환
#  - HTML 소스의 src="assets/X.png"도 .webp로 일괄 치환
#  - 변환된 원본 PNG는 백업 폴더로 이동(삭제 X) → 시각 결함 시 즉시 복구
#  - Pillow가 없으면 경고만 출력하고 변환 건너뜀 (빌드는 계속)
def convert_pngs_to_webp(backup_dir=None, quality=85):
    try:
        from PIL import Image
    except ImportError:
        return None  # Pillow 미설치 — 호출자가 경고 메시지 출력

    assets_dir = os.path.join(BASE, 'assets')
    if not os.path.isdir(assets_dir):
        return (0, 0, 0)
    pngs = sorted(f for f in os.listdir(assets_dir) if f.lower().endswith('.png'))
    if not pngs:
        return (0, 0, 0)  # 변환할 PNG 없음

    # 변환 대상 PNG를 백업 폴더로 미리 복사 (롤백 안전망)
    if backup_dir:
        png_backup_dir = os.path.join(backup_dir, 'assets')
        os.makedirs(png_backup_dir, exist_ok=True)
        for fname in pngs:
            try:
                shutil.copy2(os.path.join(assets_dir, fname),
                             os.path.join(png_backup_dir, fname))
            except Exception as e:
                print(f'  [경고] {fname} PNG 백업 실패: {e}')

    converted = []
    total_png = 0
    total_webp = 0
    for fname in pngs:
        png_path = os.path.join(assets_dir, fname)
        webp_path = os.path.splitext(png_path)[0] + '.webp'
        try:
            png_size = os.path.getsize(png_path)
            img = Image.open(png_path)
            img.save(webp_path, 'WEBP', quality=quality, method=6)
            webp_size = os.path.getsize(webp_path)
            total_png += png_size
            total_webp += webp_size
            converted.append(fname)
        except Exception as e:
            print(f'  [경고] {fname} 변환 실패: {e}')

    # HTML src 일괄 치환 (.png → .webp). assets/ 안 PNG만.
    html_files = [f for f in os.listdir(BASE) if f.endswith('.html')]
    total_replaced = 0
    for hf in html_files:
        hp = os.path.join(BASE, hf)
        try:
            with open(hp, 'r', encoding='utf-8') as fr:
                text = fr.read()
            new_text, n = re.subn(r'(src=")(assets/[^"]+)\.png(")', r'\1\2.webp\3', text)
            if n > 0:
                with open(hp, 'w', encoding='utf-8') as fw:
                    fw.write(new_text)
                total_replaced += n
        except Exception as e:
            print(f'  [경고] {hf} src 치환 실패: {e}')

    # 변환 성공한 원본 PNG 삭제 (백업은 위에서 이미 복사됨)
    for fname in converted:
        try:
            os.remove(os.path.join(assets_dir, fname))
        except Exception:
            pass

    saved_kb = (total_png - total_webp) / 1024
    return (len(converted), total_replaced, saved_kb)

try:
    result = (0, 0, 0) if CI_MODE else convert_pngs_to_webp(backup_dir=bdir)
    if result is None:
        print('[WebP] Pillow 미설치 — 변환 건너뜀 (py -m pip install Pillow)')
    elif result[0] > 0:
        n_conv, n_src, saved_kb = result
        print(f'[WebP] {n_conv}개 PNG → WebP 변환 ({saved_kb:.1f} KB 절감), HTML src {n_src}곳 치환')
        print(f'       원본 PNG는 백업 폴더로 이동됨 (롤백 가능)')
except Exception as e:
    print(f'[경고] WebP 변환 실패 — 빌드는 계속 진행: {e}')

# ── 에셋 읽기 ──────────────────────────────────────────────────
def read(path):
    with open(path, encoding='utf-8') as f:
        return f.read()

def embed_img_assets(html_content):
    """src="assets/파일명" 을 base64 data URL 로 치환 (번들 내 이미지 인라인 임베딩)"""
    mime_map = {
        '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
        '.gif': 'image/gif', '.webp': 'image/webp', '.svg': 'image/svg+xml',
    }
    def replacer(m):
        rel = m.group(1)
        abs_path = os.path.join(BASE, rel)
        if not os.path.exists(abs_path):
            return m.group(0)  # 파일 없으면 그대로 유지
        ext = os.path.splitext(abs_path)[1].lower()
        mime = mime_map.get(ext, 'application/octet-stream')
        with open(abs_path, 'rb') as f:
            b64 = base64.b64encode(f.read()).decode('ascii')
        # data-src-asset: 관리자 온라인 저장 시 원래 파일 경로로 되돌리는 표시
        return f'src="data:{mime};base64,{b64}" data-src-asset="{rel}"'
    return re.sub(r'src="(assets/[^"]+)"', replacer, html_content)

def git_blob_sha(path):
    """GitHub에 저장된 파일과 같은 방식(git blob sha1)으로 계산 — 관리자 저장 충돌 확인용"""
    with open(path, 'rb') as f:
        data = f.read()
    return hashlib.sha1(b'blob %d\0' % len(data) + data).hexdigest()

try:
    css = read(os.path.join(BASE, 'assets', 'style.css'))
    js  = read(os.path.join(BASE, 'assets', 'app.js'))
except FileNotFoundError as e:
    print(f'[오류] 파일을 찾을 수 없습니다: {e}')
    sys.exit(1)

# ── 페이지 HTML 수집 ───────────────────────────────────────────
pages = {}
for pid in PAGE_IDS:
    path = os.path.join(BASE, f'{pid}.html')
    if not os.path.exists(path):
        continue
    src = read(path)

    # <main id="content"> ... </main> 추출
    m = re.search(r'<main id="content">(.*?)</main>', src, re.DOTALL)
    if not m:
        continue

    # 페이지 제목
    t = re.search(r'<title>([^<]+)</title>', src)

    # KTRGuide.init('step-01') 에서 init ID 추출
    #  — 실제 호출은 페이지 맨 아래 <script>라 마지막 것을 씀 (본문 예시 코드에 같은 글자가 있어도 안전)
    init_all = re.findall(r"KTRGuide\.init\('([^']+)'\)", src)

    pages[pid] = {
        'content':  embed_img_assets(m.group(1).strip()),
        'title':    t.group(1) if t else pid,
        'init_id':  init_all[-1] if init_all else pid,
        'sha':      git_blob_sha(path),
    }

if not pages:
    print('[오류] 번들할 HTML 페이지가 없습니다.')
    sys.exit(1)

# ── 숨김 페이지 저장소 HTML ────────────────────────────────────
store_html = '\n'.join(
    f'<div id="sp-{pid}" data-init="{escape(data["init_id"])}" '
    f'data-title="{escape(data["title"])}" data-sha="{data["sha"]}">\n{data["content"]}\n</div>'
    for pid, data in pages.items()
)

# ── SPA 라우터 ─────────────────────────────────────────────────
router_js = r"""
/* ══ SPA Router (bundle mode) ══════════════════════════════ */
(function () {
  var DEFAULT_PAGE = 'index';

  function navigate(pageId, anchor) {
    /* 관리자 저장(소스 쓰기) 중에는 이동 보류 — 다른 페이지 이름으로 저장되는 오류 방지 */
    if (typeof AdminMode !== 'undefined' && AdminMode.isSaving && AdminMode.isSaving()) {
      alert('저장 중입니다. 저장이 끝난 뒤 이동해 주세요.');
      return;
    }
    var store = document.getElementById('sp-' + pageId);
    if (!store) { navigate(DEFAULT_PAGE); return; }

    /* 관리자 모드: 지금 페이지의 저장 전 수정본을 보관 (돌아오면 다시 보여주고, 저장 때 함께 저장) */
    if (typeof AdminMode !== 'undefined' && AdminMode.beforeLeave) AdminMode.beforeLeave();

    var initId = store.dataset.init;
    var title  = store.dataset.title;

    /* 콘텐츠 교체 */
    var content = document.getElementById('content');
    content.innerHTML = store.innerHTML;

    /* 공통 UI 갱신 */
    renderSidebar(initId);
    renderFeedback(initId);
    document.title = title;

    /* 페이지별 초기화 */
    AdminMode.initContent(initId);
    initLightbox();
    initImageSlots();
    if (sessionStorage.getItem('ktr-admin') === '1') {
      AdminMode.reenterIfActive();
    }

    /* TOC: 비동기로 DOM 안정 후 생성 */
    document.getElementById('sidebar-toc') &&
      document.getElementById('sidebar-toc').remove();
    setTimeout(function () { buildPageTOC(initId); }, 0);

    /* URL 해시 갱신 */
    if (location.hash !== '#' + pageId) {
      history.pushState({ pageId: pageId }, '', '#' + pageId);
    }

    /* 앵커 스크롤: 앵커가 있으면 해당 위치로, 없으면 상단으로 */
    if (anchor) {
      setTimeout(function () {
        var el = document.getElementById(anchor);
        if (el) {
          var offset = el.getBoundingClientRect().top + window.scrollY - 72;
          window.scrollTo({ top: offset, behavior: 'smooth' });
        } else {
          window.scrollTo(0, 0);
        }
      }, 60);
    } else {
      window.scrollTo(0, 0);
    }
  }

  /* 내부 링크 클릭 가로채기 — anchor 포함 지원 */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href');
    if (!href) return;

    /* *.html(#anchor)? 패턴이면 SPA 탐색 */
    var m = href.match(/^([a-z가-힣\d\-_]+)\.html(?:#(.+))?$/);
    if (m) {
      var pid    = m[1];
      var anchor = m[2] || null;
      if (document.getElementById('sp-' + pid)) {
        e.preventDefault();
        navigate(pid, anchor);
        return;
      }
    }

    /* 같은 페이지 내 앵커 링크 (#anchor) */
    if (href.startsWith('#') && href.length > 1) {
      var el = document.getElementById(href.slice(1));
      if (el) {
        e.preventDefault();
        var offset = el.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top: offset, behavior: 'smooth' });
      }
      return;
    }
  });

  /* 검색 결과 onclick 패치 (location.href → spaNav) */
  var resultsEl = document.getElementById('search-results');
  if (resultsEl) {
    new MutationObserver(function () {
      resultsEl.querySelectorAll('.search-result-item').forEach(function (el) {
        var oc = el.getAttribute('onclick') || '';
        var m2 = oc.match(/location\.href\s*=\s*['"]([^'"]+\.html)['"]/);
        if (m2) {
          var pid2 = m2[1].replace('.html', '');
          el.setAttribute('onclick', "spaNav('" + pid2 + "'); closeSearch()");
        }
      });
    }).observe(resultsEl, { childList: true });
  }

  /* 전역 노출 (검색 결과 onclick에서 사용) */
  window.spaNav = navigate;

  /* 브라우저 뒤로/앞으로 */
  window.addEventListener('popstate', function (e) {
    navigate((e.state && e.state.pageId) || DEFAULT_PAGE);
  });

  /* 초기 페이지 (해시 or 기본) */
  /* 한글 페이지(관리자가이드)는 주소에 %EA… 로 인코딩되어 있으므로 풀어서 찾음 */
  var initPage = location.hash.slice(1);
  try { initPage = decodeURIComponent(initPage); } catch (e) {}
  initPage = initPage || DEFAULT_PAGE;
  navigate(initPage);
})();
"""

# ── 최종 번들 HTML ─────────────────────────────────────────────
bundle = f"""<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>KTR ERP 과제관리 가이드</title>
  <!-- KTR 가이드 번들 — build-bundle.py 로 자동 생성된 파일입니다 -->
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-LRDJE6W68E"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){{dataLayer.push(arguments);}}
    gtag('js', new Date());
    gtag('config', 'G-LRDJE6W68E');
  </script>
  <style>
{css}
  </style>
</head>
<body>
<div id="layout">
  <header id="site-header"></header>
  <div id="main-wrap">
    <nav id="sidebar"></nav>
    <main id="content">
      <p style="color:#999;text-align:center;padding:60px 0">로딩 중...</p>
    </main>
  </div>
  <div id="feedback-btn"></div>
</div>

<!-- ══ 페이지 콘텐츠 저장소 (숨김) ══════════════════════════ -->
<div id="spa-store" hidden aria-hidden="true">
{store_html}
</div>

<!-- ══ 빌드 ID 기반 자동 캐시 무력화 ════════════════════════ -->
<!--  새 번들을 처음 열면 옛 localStorage 캐시(ktr-content-*)를 자동 폐기.
      관리자가 디스크에 저장하지 않은 미저장 편집도 함께 사라지므로,
      편집 워크플로우는 반드시 [💾 저장] → py build-bundle.py 순서로. -->
<script>
var BUILD_VER = '{date_str[:6]}';
(function () {{
  var BUILD_ID = '{date_str}';
  try {{
    var lastSeen = localStorage.getItem('ktr-build-id');
    if (lastSeen !== BUILD_ID) {{
      var removed = 0;
      Object.keys(localStorage).forEach(function (k) {{
        if (k.indexOf('ktr-content-') === 0 || k.indexOf('ktr-sha-') === 0) {{
          localStorage.removeItem(k); removed++;
        }}
      }});
      localStorage.setItem('ktr-build-id', BUILD_ID);
      if (removed > 0) {{
        console.log('[빌드 갱신] ' + removed + '개 옛 캐시 정리 (BUILD_ID=' + BUILD_ID + ')');
      }}
    }}
  }} catch (e) {{ console.warn('[빌드 ID 체크 실패]', e); }}
}})();
</script>

<!-- ══ 앱 스크립트 ══════════════════════════════════════════ -->
<script>
{js}
</script>

<!-- ══ 공통 UI 초기화 (헤더·사이드바·검색·라이트박스) ══════ -->
<script>
renderHeader();
renderVisitStats();
renderSidebar('');
renderSearchModal();
renderLightbox();
</script>

<!-- ══ SPA 라우터 ══════════════════════════════════════════ -->
<script>
{router_js}
</script>
</body>
</html>"""

# ── 파일 출력 ─────────────────────────────────────────────────
with open(OUT_PATH, 'w', encoding='utf-8') as f:
    f.write(bundle)

size_kb = os.path.getsize(OUT_PATH) / 1024
print('[OK] bundle created!')
print(f'     output : {OUT_PATH}')
print(f'     size   : {size_kb:.1f} KB  ({size_kb/1024:.2f} MB)')
print(f'     pages  : {len(pages)}  ({", ".join(pages.keys())})')
print()
print('  -> Double-click the HTML file to open in browser.')
print('  -> Re-run build-bundle.py after editing source files.')
