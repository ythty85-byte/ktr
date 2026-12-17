# -*- coding: utf-8 -*-
"""
_verify-index.py — 수정 후 회귀 점검 (소스 기준)
===============================================
실행: py _verify-index.py
      오류가 있으면 종료코드 1, 경고만 있으면 0.

점검 항목
  [오류] SEARCH_INDEX 필드 누락 / 없는 페이지·앵커를 가리키는 href
  [오류] 검색 제외 페이지(EXCLUDED)가 인덱스에 들어감
  [오류] NAV 메뉴가 없는 페이지를 가리킴
  [오류] 표의 rowspan·셀 수가 열 수와 안 맞음
  [경고] tags 5개 미만 / 15개 초과, 중복 제목, 9자 이상 한글 태그(합성어 의심)
  [경고] 인덱스 항목이 하나도 없는 페이지
  [경고] 관리자 편집 흔적(admin-last-click 등)이 소스에 남아 있음
"""
import io, os, re, sys

sys.stdout = io.TextIOWrapper(sys.stdout.buffer, encoding='utf-8')
BASE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.join(BASE, 'assets', 'app.js')

# 검색 인덱스에서 제외하기로 확정한 페이지
EXCLUDED = {'rnd', '관리자가이드'}
ADMIN_TRACES = ['admin-last-click', 'contenteditable="true"', 'admin-editing']

errors, warns = [], []
E = errors.append
W = warns.append

src = io.open(APP, encoding='utf-8').read()

# ── 페이지 · 앵커 수집 ──────────────────────────────────────
pages, anchors, raw = {}, {}, {}
for f in os.listdir(BASE):
    if f.endswith('.html') and os.path.isfile(os.path.join(BASE, f)):
        pid = f[:-5]
        s = io.open(os.path.join(BASE, f), encoding='utf-8-sig').read()
        raw[pid] = s
        anchors[pid] = set(re.findall(r'\bid="([^"]+)"', s))

def check_href(href, where):
    m = re.match(r'^([^.#]+)\.html(?:#(.+))?$', href or '')
    if not m:
        E('%s: href 형식 오류 "%s"' % (where, href)); return None
    pid, anc = m.group(1), m.group(2)
    if pid not in anchors:
        E('%s: 없는 페이지 "%s"' % (where, href))
    elif anc and anc not in anchors[pid]:
        E('%s: 없는 앵커 "%s"' % (where, href))
    return pid

# ── NAV ─────────────────────────────────────────────────────
nav = re.search(r'const NAV = \[(.*?)\n\];', src, re.S)
if nav:
    for href in re.findall(r"href:\s*'([^']+)'", nav.group(1)):
        check_href(href, 'NAV')
else:
    E('NAV 배열을 찾지 못함')

# ── SEARCH_INDEX ────────────────────────────────────────────
start = src.find('const SEARCH_INDEX = [')
if start < 0:
    E('SEARCH_INDEX를 찾지 못함'); idx = []
else:
    end = start + re.search(r'^\];$', src[start:], re.M).end()
    block = src[start:end]
    idx = []
    for o in re.findall(r'\{\s*id:\s*(.*?)\n\s*\},', block + ',', re.S):
        g = lambda k: (re.search(k + r":\s*'((?:[^'\\]|\\.)*)'", o) or [None, None])[1]
        tm = re.search(r'tags:\s*\[(.*?)\]', o, re.S)
        idx.append(dict(href=g('href'), title=g('title'), excerpt=g('excerpt'),
                        tags=re.findall(r"'((?:[^'\\]|\\.)*)'", tm.group(1)) if tm else []))

covered = set()
for it in idx:
    name = it['title'] or it['href']
    if not (it['href'] and it['title'] and it['excerpt'] and it['tags']):
        E('인덱스 필드 누락: %s' % name)
    pid = check_href(it['href'], '인덱스 "%s"' % name)
    if pid:
        covered.add(pid)
        if pid in EXCLUDED:
            E('검색 제외 페이지가 인덱스에 있음: %s' % it['href'])
    n = len(it['tags'])
    if n < 5 or n > 15:
        W('tags %d개: %s' % (n, name))
    for t in it['tags']:
        if len(t) >= 9 and re.fullmatch(r'[가-힣]+', t):
            W('긴 태그(합성어 확인) "%s": %s' % (t, name))
titles = [i['title'] for i in idx]
for t in sorted({t for t in titles if titles.count(t) > 1}):
    W('중복 제목: %s' % t)
for pid in sorted(set(pages or anchors) - covered - EXCLUDED):
    W('인덱스 항목이 없는 페이지: %s.html' % pid)

# ── 표 rowspan / colspan 정합성 ──────────────────────────────
for pid, s in sorted(raw.items()):
    for ti, t in enumerate(re.findall(r'<table[^>]*>(.*?)</table>', s, re.S), 1):
        head = re.search(r'<thead>(.*?)</thead>', t, re.S)
        body = re.search(r'<tbody>(.*?)</tbody>', t, re.S)
        if not head or not body:
            continue
        ncol = sum(int((re.search(r'colspan="(\d+)"', a) or [0, 1])[1])
                   for a in re.findall(r'<th([^>]*)>', head.group(1)))
        carry = [0] * ncol
        for ri, row in enumerate(re.findall(r'<tr[^>]*>(.*?)</tr>', body.group(1), re.S), 1):
            cells = re.findall(r'<td([^>]*)>', row)
            used = sum(1 for c in carry if c > 0)
            width = sum(int((re.search(r'colspan="(\d+)"', a) or [0, 1])[1]) for a in cells)
            if used + width != ncol:
                E('%s.html 표%d %d행: 이월 %d + 셀 %d ≠ 열 %d' % (pid, ti, ri, used, width, ncol))
                break
            ci = 0
            for i in range(ncol):
                if carry[i] > 0:
                    carry[i] -= 1
                elif ci < len(cells):
                    carry[i] = int((re.search(r'rowspan="(\d+)"', cells[ci]) or [0, 1])[1]) - 1
                    ci += 1
        else:
            if any(c > 0 for c in carry):
                E('%s.html 표%d: rowspan이 표 끝을 넘어감 (남은 칸 %s)' % (pid, ti, carry))

# ── 관리자 편집 흔적 ─────────────────────────────────────────
for pid, s in sorted(raw.items()):
    body = re.search(r'<main id="content">(.*?)</main>', s, re.S)
    for trace in ADMIN_TRACES:
        if body and trace in body.group(1):
            W('%s.html: 편집 흔적 "%s" 남아 있음' % (pid, trace))

# ── 결과 ────────────────────────────────────────────────────
print('인덱스 %d개 · 페이지 %d개 · 검색 제외 %s' % (len(idx), len(raw), sorted(EXCLUDED)))
for x in errors: print('  [오류] ' + x)
for x in warns:  print('  [경고] ' + x)
print('결과: 오류 %d · 경고 %d' % (len(errors), len(warns)))
sys.exit(1 if errors else 0)
