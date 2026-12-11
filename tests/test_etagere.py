from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); base=(__import__("pathlib").Path(__file__).resolve().parent.parent/"index.html").as_uri()+"#/"
    for n,w,h in (("d",1366,850),("m",375,780)):
        pg=b.new_page(viewport={"width":w,"height":h}); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
        ov=lambda: pg.evaluate("document.documentElement.scrollWidth-innerWidth")
        pg.goto(base+"etagere"); pg.wait_for_timeout(1000)
        pg.fill("#add-book","boukhari"); pg.locator("#found button").first.click(); pg.click("#sheet [data-status=done]"); pg.click("#sheet [data-rate='4']")
        pg.fill("#sheet textarea","<img src=x onerror=alert(1)> très utile"); pg.fill("#sheet .new-list input","Été"); pg.click("#sheet .new-list button"); pg.screenshot(path=f"v14_{n}_sheet.png")
        pg.click("#sheet .btn[data-close]"); pg.wait_for_timeout(500)
        print(n,"étagère",pg.locator(".shelf-grid li").count(),pg.inner_text(".meter span"),pg.locator("#shelf img").count(),ov()); pg.screenshot(path=f"v14_{n}_shelf.png",full_page=True)
        pg.locator(".shelf-grid [data-sheet]").click(); pg.keyboard.press("Escape"); pg.reload(); pg.wait_for_timeout(700)
        pg.locator(".shelf-grid [data-sheet]").click(); print(" relu",pg.input_value("#sheet textarea")[-10:],pg.is_checked("#sheet [data-in]")); pg.click("#sheet [data-remove]"); pg.wait_for_timeout(300); print(" retiré",pg.locator(".shelf-grid li").count())
        pg.goto(base+"catalogue"); pg.wait_for_timeout(900); pg.locator(".shelf-add").first.click(); print(" catalogue panneau",pg.is_visible("#sheet")); pg.goto(base+"cites"); pg.wait_for_timeout(1500); print(" fermé au changement de page",not pg.is_visible("#sheet"),ov())
        for y in range(0,5000,400): pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(120)
        pg.wait_for_timeout(900); pg.evaluate("scrollTo(0,0)"); pg.screenshot(path=f"v14_{n}_cities.png",full_page=True)
        for c in pg.evaluate("CITIES.map(c=>c.id)"):
            pg.goto(base+"cites/"+c); pg.wait_for_timeout(250)
            if ov()>0: print(" PB",c,ov())
            for k,good in enumerate(pg.evaluate(f"CITIES.find(c=>c.id==='{c}').quiz.map(q=>q[2])")): pg.click(f"fieldset[data-q='{k}'] [data-answer='{good}']")
        pg.goto(base+"cites"); pg.wait_for_timeout(500); print(" tampons",pg.locator(".passport a.got").count())
        pg.goto(base+"cites/cordoue"); pg.wait_for_timeout(1200); pg.click("[data-time='3']"); pg.locator(".flip").first.click(); pg.wait_for_timeout(800); pg.screenshot(path=f"v14_{n}_city.png",full_page=True)
        print(" ",pg.inner_text("#event"))
        pg.goto(base+"cites/caire"); pg.wait_for_timeout(300); pg.click("fieldset[data-q='0'] [data-answer='1']"); print(" mauvaise:",pg.inner_text("fieldset[data-q='0'] .verdict"))
        pg.evaluate("localStorage.setItem('bayt-al-hikma:v1',JSON.stringify({ratings:{tawq:9},stamps:['x',5,'__proto__']}))"); pg.goto(base+"cites"); pg.reload(); pg.wait_for_timeout(500); print(" nettoyé",pg.locator(".passport a.got").count()," erreurs",errs)
    b.close()
