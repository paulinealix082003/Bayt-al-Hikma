from playwright.sync_api import sync_playwright
U = (__import__("pathlib").Path(__file__).resolve().parent.parent/"index.html").as_uri()
with sync_playwright() as p:
    b = p.chromium.launch()
    for name, vp in [("d", {"width": 1366, "height": 820}), ("t", {"width": 820, "height": 1000}), ("m", {"width": 375, "height": 760})]:
        ctx = b.new_context(viewport=vp); pg = ctx.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: m.type == "error" and errs.append(m.text))
        def go(h, wait=900):
            pg.goto(U + h); pg.wait_for_timeout(wait)
        def shot(n, full=False): pg.screenshot(path=f"{name}-{n}.png", full_page=full)
        def over(n): print(name, n, "overflow", pg.evaluate("document.documentElement.scrollWidth - innerWidth"))
        for r, n in [("#/", "home"), ("#/catalogue", "cat"), ("#/livre/tafsir-ibnkathir", "book"), ("#/savants", "sav"), ("#/savant/ghazali", "one"),
                     ("#/panier", "empty"), ("#/favoris", "fav"), ("#/constellation", "sky"), ("#/atlas", "atlas"), ("#/chronologie", "time")]:
            go(r, 1400); shot(n); over(n)
        for h in ["#/livre/muqaddima", "#/livre/tafsir-ibnkathir", "#/livre/risala"]:
            go(h, 400); pg.click("#add"); pg.wait_for_timeout(200)
        pg.click('aside [data-sheet]'); pg.click('[data-heart]'); pg.click('#sheet .btn[data-close]')
        go("#/panier"); shot("cart", True); over("cart")
        pg.locator(".niche [data-d='1']").first.click(); print(name, "count", pg.inner_text("#cart-count"))
        pg.locator(".niche .trash").first.click(); print(name, "after trash", pg.inner_text("#cart-count"))
        go("#/livre/muqaddima"); pg.click("#open"); pg.wait_for_timeout(700); pg.click("#next"); pg.wait_for_timeout(700); shot("reader"); pg.click("#close")
        pg.eval_on_selector(".travel-map","e=>e.scrollIntoView()"); pg.wait_for_timeout(700); pg.click(".travel-map .play"); pg.wait_for_timeout(2600)
        shot("bookfull", True); over("bookfold")
        go("#/savant/ibnsina", 1500); shot("onefull", True)
        for q in ["boukhari", "chafii", "averroes", "<img src=x onerror=alert(1)>"]:
            go("#/catalogue?q=" + q, 200); print(name, q, pg.inner_text("#count"))
        go("#/catalogue", 300); pg.click('[data-lang="ar"]'); pg.click('[data-cat="histoire"]'); print(name, "ar+histoire", pg.inner_text("#count"))
        pg.click("#reset"); print(name, "reset", pg.inner_text("#count"))
        go("#/", 300)
        if name == "d":
            pg.click(".menu summary"); pg.wait_for_timeout(200); shot("menu"); pg.click("#books-menu a:nth-child(2)"); pg.wait_for_timeout(500); print("menu", pg.url.split("#")[1], pg.inner_text("#count"))
        go("#/", 300); shot("homefull", True)
        print(name, "errors", errs[:6])
        ctx.close()
    b.close()
