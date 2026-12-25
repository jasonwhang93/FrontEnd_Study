/* ==========================================================
   FrontEnd_Study · 장별 정리 노트 공통 스크립트
   1) 상단 헤더·목차 자동 생성   2) 예제(코드 + 결과 화면) 렌더링
   3) 코드 색상 강조·복사        4) 다크 모드·진행 막대·맨 위로
   5) 미니 도구(개별성 계산기, 박스 크기 실험)
   새 장을 추가하면 아래 CHAPTERS 배열에 한 줄만 추가하면 된다.
   ========================================================== */
(() => {
    const CHAPTERS = [
        { no: 4, file: 'ch04-css-basics.html', title: 'CSS 기초' },
        { no: 5, file: 'ch05-css-selectors.html', title: 'CSS 선택자' },
        { no: 6, file: 'ch06-css-properties.html', title: 'CSS 필수 속성' },
        { no: 7, file: 'ch07-css-layout.html', title: '레이아웃' },
    ];

    const $ = (s, r = document) => r.querySelector(s);
    const $$ = (s, r = document) => [...r.querySelectorAll(s)];
    const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
    const store = {
        get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* 저장 불가 환경은 무시 */ } },
    };
    const body = document.body;
    const ch = Number(body.dataset.ch || 0);

    /* ---------- 1. 다크 모드 ---------- */
    const root = document.documentElement;
    const saved = store.get('fs-theme');
    root.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

    /* ---------- 2. 상단 헤더 ---------- */
    const bar = el('header', 'topbar');
    bar.innerHTML =
        `<button class="icon-btn" id="menuBtn" aria-label="목차 열기">☰</button>
         <a class="brand" href="index.html"><span class="brand-mark">FE</span><span>정리 노트 <small>· FrontEnd_Study</small></span></a>
         <nav class="chapters" aria-label="장 이동">${CHAPTERS.map(c =>
            `<a href="${c.file}" ${c.no === ch ? 'aria-current="page"' : ''} title="${c.no}장 ${c.title}">${c.no}장</a>`).join('')}</nav>
         <button class="icon-btn" id="themeBtn" aria-label="밝은/어두운 화면 바꾸기">◐</button>`;
    body.prepend(bar);
    body.prepend(el('div', 'progress'));
    $('#themeBtn').addEventListener('click', () => {
        root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
        store.set('fs-theme', root.dataset.theme);
    });

    /* ---------- 3. 코드 색상 강조 ---------- */
    function walk(text, re, fn) {
        let out = '', i = 0, m; re.lastIndex = 0;
        while ((m = re.exec(text))) {
            out += esc(text.slice(i, m.index)) + fn(m);
            i = m.index + m[0].length;
            if (m[0] === '') re.lastIndex++;
        }
        return out + esc(text.slice(i));
    }
    const span = (c, t) => `<span class="hl-${c}">${esc(t)}</span>`;
    const hlCss = t => walk(t, /(\/\*[\s\S]*?\*\/)|([\w-]+)(\s*:\s*)((?:'[^']*'|"[^"]*"|[^;{}'"])+)(;)/g,
        m => m[1] ? span('c', m[1]) : span('p', m[2]) + esc(m[3]) + span('v', m[4]) + m[5]);
    const hlAttrs = t => walk(t, /([\w-]+)(?:(=)("[^"]*"|'[^']*'))?/g,
        m => span('a', m[1]) + (m[2] ? '=' + span('s', m[3]) : ''));
    const hlHtml = t => walk(t, /(<!--[\s\S]*?-->)|(<\/?)([\w-]+)((?:\s+[\w-]+(?:=(?:"[^"]*"|'[^']*'))?)*)(\s*\/?>)/g,
        m => m[1] ? span('c', m[1]) : esc(m[2]) + span('t', m[3]) + hlAttrs(m[4]) + esc(m[5]));
    const highlight = (text, lang) => lang === 'css' ? hlCss(text) : hlHtml(text);

    function copyBtn(getText) {
        const b = el('button', 'copy', '복사'); b.type = 'button';
        b.addEventListener('click', async () => {
            const text = getText();
            try { await navigator.clipboard.writeText(text); }
            catch (e) {
                const ta = el('textarea'); ta.value = text; body.append(ta); ta.select();
                try { document.execCommand('copy'); } catch (e2) { /* 복사 실패는 무시 */ }
                ta.remove();
            }
            b.textContent = '복사됨 ✓'; setTimeout(() => (b.textContent = '복사'), 1200);
        });
        return b;
    }
    function pane(label, text, lang) {
        const p = el('div', 'pane');
        const head = el('div', 'pane-label', `<span>${esc(label)}</span>`);
        head.append(copyBtn(() => text));
        const pre = el('pre'); pre.innerHTML = `<code>${highlight(text, lang)}</code>`;
        p.append(head, pre);
        return p;
    }

    /* 본문에 직접 쓴 <pre class="block" data-lang="css"> 도 색상 강조 */
    $$('pre.block[data-lang]').forEach(pre => {
        const text = pre.textContent.replace(/^\n+|\s+$/g, '');
        pre.innerHTML = `<code>${highlight(text, pre.dataset.lang)}</code>`;
    });

    /* ---------- 4. 예제 렌더링 ----------
       <div class="demo" data-title="제목" data-src="원본 예제 경로" data-h="고정 높이">
           <script type="text/plain" class="css">  → 결과 화면의 <style>
           <script type="text/plain" class="head"> → 결과 화면의 <head> (link 태그 등)
           <script type="text/plain" class="html"> → 결과 화면의 <body>
           <script type="text/plain" class="show" data-lang="css" data-label="파일명"> → 보여 주기만 하는 코드
       data-widths="400,420" → 결과 화면 너비를 바꾸는 버튼 (미디어 쿼리 예제용)
       결과 화면은 iframe이라서 예제끼리 CSS가 섞이지 않는다. */
    const IMG = body.dataset.img || '';
    const fixPath = t => IMG ? t.split('images/coffee.jpg').join(IMG) : t;
    const frames = [];
    $$('.demo').forEach(d => {
        const parts = $$('script[type="text/plain"]', d).map(s => ({
            kind: s.className || 'html', label: s.dataset.label, lang: s.dataset.lang,
            text: s.textContent.replace(/^\n+|\s+$/g, ''),
        }));
        const note = $('.demo-note', d);
        d.textContent = '';
        const head = el('div', 'demo-head', `<span class="tag">예제</span><span class="ttl">${esc(d.dataset.title || '')}</span>`);
        const src = d.dataset.src || (d.dataset.ex ? (body.dataset.exbase || '') + d.dataset.ex + '.html' : '');
        if (src) {
            const a = el('a', '', '원본 예제 열기 ↗'); a.href = src; a.target = '_blank'; a.rel = 'noopener';
            head.append(a);
        }
        const codeBox = el('div', 'demo-code');
        const names = { css: 'CSS', head: 'HTML · head', html: 'HTML', show: 'CODE' };
        parts.forEach(p => codeBox.append(pane(p.label || names[p.kind] || 'CODE', p.text, p.lang || (p.kind === 'css' ? 'css' : 'html'))));
        const view = el('div', 'demo-view', '<div class="pane-label"><span>결과 화면</span></div>');
        const f = el('iframe'); f.title = (d.dataset.title || '예제') + ' 결과 화면'; f.loading = 'lazy';
        const pick = k => parts.filter(p => p.kind === k).map(p => fixPath(p.text)).join('\n');
        f.srcdoc = `<!DOCTYPE html><html lang="ko"><head><meta charset="UTF-8">
<style>html{background:#fff;color-scheme:light}body{margin:12px 14px;font-family:system-ui,"Malgun Gothic","Apple SD Gothic Neo",sans-serif}</style>
${pick('head')}<style>${pick('css')}</style></head><body>${pick('html')}</body></html>`;
        // data-replay 가 있는 예제(애니메이션)는 결과 화면을 처음부터 다시 실행하는 버튼을 붙인다
        if (d.hasAttribute('data-replay')) {
            const rb = el('button', 'copy', '↻ 다시 실행'); rb.type = 'button';
            rb.addEventListener('click', () => { const doc = f.srcdoc; f.srcdoc = doc; });
            $('.pane-label', view).append(rb);
        }
        const fixed = Number(d.dataset.h || 0);
        f.style.height = (fixed || 60) + 'px';
        const fit = () => {
            if (fixed) return;
            try {
                const doc = f.contentDocument; if (!doc || !doc.body) return;
                f.style.height = '20px';
                f.style.height = Math.max(48, doc.documentElement.scrollHeight) + 'px';
            } catch (e) { /* 측정 실패 시 기본 높이 유지 */ }
        };
        f.addEventListener('load', () => { fit(); setTimeout(fit, 250); });
        frames.push(fit);
        view.append(f);
        // data-widths="400,420" 가 있는 예제(미디어 쿼리)는 결과 화면의 너비를 바꾸는 버튼을 붙인다
        if (d.dataset.widths) {
            const list = d.dataset.widths.split(',').map(Number);
            const box = el('div', 'demo-widths', '<span>결과 화면 너비</span>');
            const setW = w => {
                f.style.width = w + 'px';
                $$('button', box).forEach(b => b.setAttribute('aria-pressed', String(Number(b.dataset.w) === w)));
                setTimeout(fit, 60);
            };
            list.forEach(w => {
                const b = el('button', '', w + 'px'); b.type = 'button'; b.dataset.w = w;
                b.addEventListener('click', () => setW(w));
                box.append(b);
            });
            view.classList.add('has-widths');
            view.insertBefore(box, f);
            setW(list[0]);
        }
        const bodyBox = el('div', 'demo-body'); bodyBox.append(codeBox, view);
        d.append(head, bodyBox);
        if (note) d.append(note);
    });
    let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => frames.forEach(f => f()), 200); });

    /* ---------- 5. 목차(사이드바) 자동 생성 + 현재 위치 표시 ---------- */
    const side = $('#sidebar');
    if (side) {
        const search = el('input', 'toc-search'); search.type = 'search'; search.placeholder = '목차 검색 (예: margin, 가상 클래스)';
        search.setAttribute('aria-label', '목차 검색');
        const toc = el('ul', 'toc');
        let sub = null, n = 0;
        const links = new Map();
        $$('main h2, main .card > h3').forEach(h => {
            if (!h.id) h.id = 'sec-' + (++n);
            const no = $('.no', h);
            const a = el('a'); a.href = '#' + h.id;
            a.textContent = no ? no.textContent.trim() + ' ' + h.textContent.replace(no.textContent, '').trim() : h.textContent.trim();
            const li = el('li'); li.append(a); links.set(h, a);
            if (h.tagName === 'H2') { sub = el('ul'); li.append(sub); toc.append(li); }
            else (sub || toc).append(li);
        });
        side.append(search, toc);
        search.addEventListener('input', () => {
            const q = search.value.trim().toLowerCase();
            $$('li', toc).forEach(li => { li.hidden = !!q && !li.textContent.toLowerCase().includes(q); });
        });
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                links.forEach(a => a.classList.remove('active'));
                const a = links.get(en.target); a.classList.add('active');
                a.scrollIntoView({ block: 'nearest' });
            });
        }, { rootMargin: '-70px 0px -72% 0px' });
        links.forEach((a, h) => io.observe(h));
        $('#menuBtn').addEventListener('click', () => body.classList.toggle('menu-open'));
        toc.addEventListener('click', e => { if (e.target.closest('a')) body.classList.remove('menu-open'); });
    }

    /* ---------- 6. 읽기 진행 막대 · 맨 위로 ---------- */
    const top = el('button', 'icon-btn', '↑'); top.id = 'toTop'; top.type = 'button'; top.setAttribute('aria-label', '맨 위로');
    body.append(top);
    top.addEventListener('click', () => scrollTo({ top: 0 }));
    const prog = $('.progress');
    const onScroll = () => {
        const max = root.scrollHeight - innerHeight;
        prog.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
        top.classList.toggle('show', scrollY > 600);
    };
    addEventListener('scroll', onScroll, { passive: true }); onScroll();

    /* ---------- 7. 미니 도구 : 개별성 점수 계산기 (6.1.2) ---------- */
    const specIn = $('#specInput');
    if (specIn) {
        const calc = sel => {
            let s = sel;
            const take = re => { const c = (s.match(re) || []).length; s = s.replace(re, ' '); return c; };
            const id = take(/#[\w-]+/g);
            const pe = take(/::[\w-]+/g);
            const cls = take(/\.[\w-]+|\[[^\]]*\]|:[\w-]+(\([^)]*\))?/g);
            const tag = take(/[a-zA-Z][\w-]*/g) + pe;
            return [id, cls, tag];
        };
        const out = $$('#specOut b'), sum = $('#specSum');
        const run = () => {
            const [a, b, c] = calc(specIn.value);
            [0, a, b, c].forEach((v, i) => (out[i].textContent = v));
            sum.textContent = `${a} × 100 + ${b} × 10 + ${c} × 1 = ${a * 100 + b * 10 + c}점`;
        };
        specIn.addEventListener('input', run); run();
    }

    /* ---------- 8. 미니 도구 : 박스 크기 실험 (6.3.4) ---------- */
    const bx = $('#bx');
    if (bx) {
        const g = id => $('#' + id);
        const run = () => {
            const w = +g('bxW').value, p = +g('bxP').value, b = +g('bxB').value, bb = g('bxS').checked;
            Object.assign(bx.style, { width: w + 'px', height: '70px', padding: p + 'px', borderWidth: b + 'px', boxSizing: bb ? 'border-box' : 'content-box' });
            g('bxWv').textContent = w + 'px'; g('bxPv').textContent = p + 'px'; g('bxBv').textContent = b + 'px';
            const shown = bb ? w : w + p * 2 + b * 2;
            g('bxOut').innerHTML = bb
                ? `border-box → 화면 너비 = width 그대로 <b>${shown}px</b> (content는 ${Math.max(0, w - p * 2 - b * 2)}px로 자동 조정)`
                : `content-box → 화면 너비 = ${w} + ${p}×2 + ${b}×2 = <b>${shown}px</b>`;
        };
        ['bxW', 'bxP', 'bxB', 'bxS'].forEach(id => g(id).addEventListener('input', run)); run();
    }
})();
