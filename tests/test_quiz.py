from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(); base=(__import__("pathlib").Path(__file__).resolve().parent.parent/"index.html").as_uri()+"#/"
    for n,w,h in (("d",1366,850),("t",820,1100),("m",375,780)):
        pg=b.new_page(viewport={"width":w,"height":h}); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
        ov=lambda: pg.evaluate("document.documentElement.scrollWidth-innerWidth")
        pg.goto(base); pg.wait_for_timeout(1200)
        if n=="d":
            print(pg.evaluate("""()=>{let c=0,bad=[];for(const t in THEMES)for(const k in KINDS)for(const p in PERIODS)for(const a of ['',...AUTHORS.map(x=>x.id)]){c++;const r=recommend({t,k,p,a});
              if(r.length!==3||r.some(x=>!x)||new Set(r.map(x=>x.id)).size!==3||(a&&r[0].authorId!==a))bad.push([t,k,p,a])}return [c,bad.slice(0,5),bad.length]}"""))
        pg.locator(".finder").scroll_into_view_if_needed(); pg.wait_for_timeout(900); pg.locator(".finder").screenshot(path=f"v10_{n}_banner.png")
        pg.click("text=Trouver ma prochaine lecture"); pg.wait_for_timeout(400)
        assert pg.is_disabled("#next")
        pg.click("text=Littérature et poésie"); pg.click("#next")
        pg.click("text=Une lecture courte et agréable"); pg.click("#back"); assert pg.is_checked("input[value=lettres]"); pg.click("#next")
        assert pg.is_checked("input[value=courte]"); pg.click("#next")
        pg.click("text=Peu importe"); pg.click("#next")
        pg.click("text=Oui, je souhaite"); pg.select_option("select[name=who]","ibnhazm"); pg.screenshot(path=f"v10_{n}_quiz.png"); o=ov(); pg.click("#next"); pg.wait_for_timeout(1000)
        print(n,"quiz",o,ov(),pg.locator(".suggestion h3").all_inner_texts()); pg.screenshot(path=f"v10_{n}_res.png",full_page=True)
        pg.locator('.suggestion [data-sheet]').first.click(); pg.click('#sheet [data-heart]'); pg.click('#sheet .btn[data-close]'); pg.goto(base+"favoris"); pg.wait_for_timeout(400); print(" étagère",pg.locator('.shelf-grid li').count())
        pg.goto(base+"surprise"); pg.wait_for_timeout(500); a=pg.inner_text(".suggestion h3"); pg.click("#again"); pg.wait_for_timeout(500); print(" surprise",a,"|",pg.inner_text(".suggestion h3"),ov())
        pg.goto(base+"parcours/sciences-coran"); pg.wait_for_timeout(600)
        pg.click("[data-work=saadi][data-state=done]"); pg.click("[data-work=asbab][data-state=doing]"); pg.reload(); pg.wait_for_timeout(900)
        print(" suivi",pg.inner_text("#meter"),pg.inner_text("#save"),pg.get_attribute("[data-work=asbab][data-state=doing]","aria-pressed"),ov())
        pg.screenshot(path=f"v10_{n}_path.png",full_page=True)
        pg.goto(base+"parcours"); pg.wait_for_timeout(900); print(" cartes",pg.locator(".teaser").count(),ov())
        for r in ["parcours/"+x for x in pg.evaluate("PATHS.map(p=>p.id)")]+["parcours/zzz","trouver?t=<img src=x onerror=alert(1)>&k=a&p=b","trouver?t=bio&k=dense&p=tard&a=__proto__"]:
            pg.goto(base+r); pg.wait_for_timeout(150)
            if ov()>0 or "undefined" in pg.inner_text("main"): print(" PB",r,ov())
        pg.evaluate("localStorage.setItem('bayt-al-hikma:v1',JSON.stringify({paths:['x'],status:{saadi:'<b>',zz:'done'}}))"); pg.reload(); pg.wait_for_timeout(500)
        print(" erreurs",errs)
    b.close()
