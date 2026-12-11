from playwright.sync_api import sync_playwright
base=(__import__("pathlib").Path(__file__).resolve().parent.parent/"index.html").as_uri()+"#/"
with sync_playwright() as p:
    b=p.chromium.launch()
    for n,w,h in (("d",1366,850),("m",390,844),("s",340,700)):
        pg=b.new_page(viewport={"width":w,"height":h}); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e)))
        pg.goto(base); pg.evaluate("localStorage.clear()")
        pg.goto(base+"parcours/sciences-coran"); pg.wait_for_timeout(700)
        print(n,pg.inner_text("#resume"),"|",pg.inner_text(".ring span"))
        pg.click("[data-work=saadi][data-state=done]"); pg.click("[data-work=asbab][data-state=doing]")
        print(n,pg.inner_text("#resume"),"|",pg.inner_text(".ring span"),"|",pg.inner_text("#end"))
        pg.click("#resume"); pg.wait_for_timeout(900); pg.click("[data-go='4']"); pg.wait_for_timeout(900); print(n,"scroll",pg.evaluate("Math.round(scrollY)"))
        for tag,r in (("pd","parcours/sciences-coran"),("par","parcours"),("hm","")):
            pg.goto(base+r); pg.wait_for_timeout(700)
            H=pg.evaluate("document.body.scrollHeight")
            for y in range(0,H,500): pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(80)
            pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(900)
            o=pg.evaluate("document.documentElement.scrollWidth-innerWidth")
            if o>0: print(n,"DEBORDE",tag,o)
            if n!="s":
                if tag=="hm": pg.locator(".teasers").screenshot(path=f"{n}_{tag}2.png")
                else: pg.screenshot(path=f"{n}_{tag}2.png",full_page=True)
        print(n,errs)
    b.close()
