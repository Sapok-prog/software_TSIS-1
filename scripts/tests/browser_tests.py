"""Automated browser tests (Playwright/Chromium). Usage: browser_tests.py <site_dir> <label>"""
import sys, json, threading, http.server, socketserver, functools, os
from playwright.sync_api import sync_playwright
site, label = sys.argv[1], sys.argv[2]
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=site)
H.log_message = lambda *a, **k: None
srv = socketserver.TCPServer(("127.0.0.1", 0), H); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{port}/index.html"
results = []
def rec(id_, desc, ok, detail=""):
    results.append(dict(id=id_, desc=desc, result="PASS" if ok else "FAIL", detail=detail))

with sync_playwright() as p:
    b = p.chromium.launch()
    ctx = b.new_context(viewport={"width":1280,"height":900}); pg = ctx.new_page()
    errs, bad = [], []
    pg.on("console", lambda m: errs.append(m.text) if m.type=="error" else None)
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.on("response", lambda r: bad.append(f"{r.status} {r.url}") if r.status>=400 and "127.0.0.1" in r.url else None)
    pg.goto(URL, wait_until="domcontentloaded"); pg.wait_for_timeout(800)

    # T01 CSS design tokens applied (conflict markers can invalidate :root)
    paper = pg.evaluate("getComputedStyle(document.documentElement).getPropertyValue('--paper').trim()")
    rec("T01","CSS custom properties (:root) are applied", bool(paper), f"--paper='{paper}'")
    # T02 page background really painted from design tokens
    bg = pg.evaluate("getComputedStyle(document.body).backgroundColor")
    rec("T02","Body background colour resolved", bg not in ("rgba(0, 0, 0, 0)",""), bg)
    # T03 no JS errors
    real = [e for e in errs if "ERR_NAME_NOT_RESOLVED" not in e and "ERR_INTERNET_DISCONNECTED" not in e]  # sandbox has no internet -> Google Fonts unreachable
    rec("T03","No JavaScript/CSP console or page errors (offline font fetch ignored)", not real, "; ".join(real)[:200] or "none")
    # T04 local assets load
    rec("T04","No failed local requests (404 etc.)", not bad, "; ".join(bad) or "none")
    # T05 images decode
    imgs = pg.evaluate("[...document.images].map(i=>[i.getAttribute('src'),i.naturalWidth])")
    rec("T05","All <img> decode (naturalWidth>0)", all(w>0 for _,w in imgs), str(imgs))
    # T06 DOM structure: every section is a direct child of <main>
    nest = pg.evaluate("""[...document.querySelectorAll('section')].filter(s=>s.parentElement.tagName!=='MAIN').map(s=>s.id||s.className)""")
    rec("T06","All <section> elements are direct children of <main> (well-formed HTML)", not nest, f"misnested: {nest}")
    # T07 anchors resolve
    miss = pg.evaluate("""[...document.querySelectorAll('a[href^="#"]')].map(a=>a.getAttribute('href').slice(1)).filter(id=>id&&!document.getElementById(id))""")
    rec("T07","All in-page anchors have targets", not miss, str(miss))
    # T08 external links safe
    unsafe = pg.evaluate("""[...document.querySelectorAll('a[target=_blank]')].filter(a=>!/noopener/.test(a.rel)||!/noreferrer/.test(a.rel)).map(a=>a.href)""")
    n_ext = pg.evaluate("document.querySelectorAll('a[target=_blank]').length")
    rec("T08",f"All {n_ext} target=_blank links have rel=noopener noreferrer", not unsafe, str(unsafe))
    # T09 workflow filter
    btns = pg.query_selector_all("[data-workflow-filter]")
    ok = True; det=[]
    for bt in btns:
        k = bt.get_attribute("data-workflow-filter"); bt.scroll_into_view_if_needed(); bt.click()
        vis = pg.evaluate("[...document.querySelectorAll('[data-workflow-category]')].filter(g=>!g.hidden).map(g=>g.dataset.workflowCategory)")
        pressed = bt.get_attribute("aria-pressed")
        good = (pressed=="true") and ((k=="all" and len(vis)==5) or (k!="all" and vis==[k]))
        ok &= good; det.append(f"{k}:{vis}")
    rec("T09","Requirement filters show correct category + aria-pressed", ok, " | ".join(det))
    # T10 details expand/collapse via keyboard
    d = pg.query_selector("#workflow .stage-list details:not([open])"); 
    d.scroll_into_view_if_needed(); s = d.query_selector("summary"); s.focus(); pg.keyboard.press("Enter")
    o1 = d.evaluate("e=>e.open"); pg.keyboard.press("Enter"); o2 = d.evaluate("e=>e.open")
    rec("T10","Workflow stage expands/collapses with keyboard", o1 and not o2, f"after Enter={o1}, after 2nd Enter={o2}")
    # T11 back to top
    pg.evaluate("window.scrollTo(0,2500)"); pg.wait_for_timeout(300)
    vis = pg.evaluate("getComputedStyle(document.querySelector('.back-to-top')).opacity")
    pg.click(".back-to-top"); pg.wait_for_timeout(1200)
    y = pg.evaluate("window.scrollY")
    rec("T11","Back-to-top appears after scroll and returns to top", float(vis)>0 and y<5, f"opacity={vis}, scrollY after={y}")
    # T12 language switch + persistence
    pg.click("[data-lang=ru]"); pg.wait_for_timeout(300)
    lang = pg.evaluate("document.documentElement.lang"); h = pg.inner_text("#home h1")[:30]
    pg.reload(wait_until="domcontentloaded"); pg.wait_for_timeout(500)
    lang2 = pg.evaluate("document.documentElement.lang")
    rec("T12","Language switch to RU works and persists after reload", lang=="ru" and lang2=="ru", f"lang={lang}/{lang2}, h1='{h}'")
    pg.click("[data-lang=en]")
    # T13 widths: overflow
    for w in (360,768,1280):
        pg.set_viewport_size({"width":w,"height":800}); pg.wait_for_timeout(300)
        sw = pg.evaluate("document.documentElement.scrollWidth")
        rec(f"T13-{w}",f"No horizontal overflow at {w}px", sw<=w+1, f"scrollWidth={sw}")
    # T14 mobile menu
    pg.set_viewport_size({"width":360,"height":800}); pg.goto(URL); pg.wait_for_timeout(500)
    mt = pg.query_selector(".menu-toggle"); mt.click()
    open1 = pg.evaluate("document.querySelector('.primary-nav').classList.contains('open')") and mt.get_attribute("aria-expanded")=="true"
    pg.click(".primary-nav a[href='#about']"); pg.wait_for_timeout(400)
    closed = not pg.evaluate("document.querySelector('.primary-nav').classList.contains('open')")
    mt.click(); pg.keyboard.press("Escape")
    esc = not pg.evaluate("document.querySelector('.primary-nav').classList.contains('open')")
    rec("T14","Mobile menu opens, closes on link select and on Escape", open1 and closed and esc, f"open={open1}, closeOnLink={closed}, closeOnEsc={esc}")
    # T15 reduced motion
    ctx2 = b.new_context(viewport={"width":1280,"height":800}, reduced_motion="reduce"); p2 = ctx2.new_page(); p2.goto(URL)
    sb = p2.evaluate("getComputedStyle(document.documentElement).scrollBehavior")
    rec("T15","prefers-reduced-motion disables smooth scrolling", sb in ("auto",), f"scroll-behavior={sb}")
    # T16 offline-font fallback: block fonts host, page must still render text
    ctx3 = b.new_context(viewport={"width":1280,"height":800}); p3 = ctx3.new_page()
    p3.route("**/*fonts.g*", lambda r: r.abort()); p3.goto(URL, wait_until="domcontentloaded"); p3.wait_for_timeout(600)
    rec("T16","Graceful failure: page readable when Google Fonts blocked", len(p3.inner_text("h1"))>5, p3.inner_text("h1").replace("\n"," ")[:40])
    # T17 missing photo fallback
    ctx4 = b.new_context(viewport={"width":1280,"height":800}); p4 = ctx4.new_page()
    p4.route("**/photo.jpg", lambda r: r.abort()); p4.goto(URL); p4.wait_for_timeout(600)
    fb = p4.evaluate("getComputedStyle(document.querySelector('.portrait-fallback')).display")
    rec("T17","Graceful failure: portrait fallback shows if photo missing", fb!="none", f"fallback display={fb}")
    # T18 XSS probe: hash / query must not be reflected into DOM
    p4.goto(URL+"?q=<img src=x onerror=window.__x=1>#<script>window.__x=1</script>"); p4.wait_for_timeout(500)
    rec("T18","XSS probe via URL query/hash not executed", p4.evaluate("window.__x")is None, "window.__x undefined")
    # T19: public Telegram handle copy control + localized success feedback.
    pg.evaluate("Object.defineProperty(navigator, 'clipboard', {configurable:true, value:{writeText: async value => {window.__copiedHandle=value;}}})")
    pg.click("#copy-contact-btn"); pg.wait_for_timeout(100)
    copied = pg.evaluate("window.__copiedHandle")
    feedback = pg.inner_text("#copy-status")
    rec("T19", "Copy Telegram handle writes the public handle and confirms success", copied == "@amigos030" and "Copied!" in feedback, f"copied={copied}, feedback={feedback}")

    # T20: audit the formerly untranslated UI headers and captions in KK/RU.
    pg.click("[data-lang=kk]"); pg.wait_for_timeout(100)
    def untranslated_nodes():
        return pg.evaluate(r"""() => {
          const allow = /^(?:US|FR|NFR|AC|BL)-\d|^(?:RESIDENT|EVIL|SILENT|HILL|RED DEAD|REDEMPTION II|LIFE IS|STRANGE|TWICE|Java|Spring Framework|SPRING|BACKEND|K-pop|YouTube|Instagram|Telegram|LinkedIn|SITE|KBTU|TSIS|HTML5|CSS3|JavaScript|README|OOP|SQL|DOM|CSS|localStorage|Clipboard|Unicode|Public|Private|Omitted|NewJeans|LE SSERAFIM|Feel Special|Cool With You|CHAPA|Twinkle|@|in$|320–480 \/ 768 \/ 1280\+ px|FR \/ NFR)/i;
          const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); const gaps=[];
          while(w.nextNode()){const n=w.currentNode;if(n.parentElement.closest('script,style,.language-switch')) continue;
            const original=(n.__originalText||n.nodeValue).replace(/\s+/g,' ').trim();
            const current=n.nodeValue.replace(/\s+/g,' ').trim();
            if(original && current===original && /[A-Za-z]{2,}/.test(original) && !allow.test(original)) gaps.push(original);
          }
          return [...new Set(gaps)];
        }""")
    kk_text = pg.locator("body").inner_text()
    kk_gaps = untranslated_nodes()
    kk_ok = all(x in kk_text for x in ("БАҒДАРЛАМАЛЫҚ ИНЖЕНЕРИЯ", "14 ТАЛАП", "Сеанс күйі", "Компьютер және телефон", "Құжаттама", "Қолдауға ыңғайлылық", "Міндетті", "Тексеру жолы:", "Өмірлік цикл", "Баршаға қолайлы өзара әрекет", "Деректерді барынша аз жинау", "Қауіпсіз сілтемелер мен енгізу", "Жылдам жауап", "Модульдік құрылым", "Telegram никін көшіру")) and not kk_gaps
    pg.click("[data-lang=ru]"); pg.wait_for_timeout(100)
    ru_text = pg.locator("body").inner_text()
    ru_gaps = untranslated_nodes()
    ru_ok = all(x in ru_text for x in ("ПРОГРАММНАЯ ИНЖЕНЕРИЯ", "14 ТРЕБОВАНИЙ", "Состояние сеанса", "Компьютер и телефон", "Документация", "Сопровождаемость", "Конфиденциальность", "Безопасность", "Производительность", "Аудитория и цели", "Охваченные требования:", "Безопасные ссылки", "Проверка доступности", "Обязательно", "Проверяется по:", "Жизненный цикл", "Инклюзивное взаимодействие", "Минимизация данных", "Модульная структура", "Скопировать Telegram-ник")) and not ru_gaps
    rec("T20", "All visible UI text is translated in KK/RU (brand names and IDs allow-listed)", kk_ok and ru_ok, f"kk_gaps={kk_gaps}; ru_gaps={ru_gaps}")
    pg.click("[data-lang=en]")

    pg.screenshot(path=f"/home/claude/evidence/{label}_360.png", full_page=False)
    pg.set_viewport_size({"width":1280,"height":900}); pg.goto(URL); pg.wait_for_timeout(600)
    pg.screenshot(path=f"/home/claude/evidence/{label}_1280.png", full_page=False)
    b.close()
srv.shutdown()
json.dump(results, open(f"/home/claude/evidence/results_{label}.json","w"), indent=1)
for r in results: print(f"{r['result']:4} {r['id']:7} {r['desc']}  -> {r['detail'][:110]}")
print(sum(r['result']=='PASS' for r in results), "/", len(results), "passed")
