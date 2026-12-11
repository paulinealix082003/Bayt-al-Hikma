from playwright.sync_api import sync_playwright
import collections
with sync_playwright() as p:
    b=p.chromium.launch(); base=(__import__("pathlib").Path(__file__).resolve().parent.parent/"index.html").as_uri()+"#/"
    for n,w,h in (("d",1366,850),("m",375,780)):
        pg=b.new_page(viewport={"width":w,"height":h}); errs=[]
        pg.on("pageerror",lambda e:errs.append(str(e))); pg.on("console",lambda m:errs.append(m.text) if m.type=="error" else None)
        pg.goto(base); pg.wait_for_timeout(1200)
        books=pg.evaluate("WORKS.map(w=>w.id)"); people=pg.evaluate("AUTHORS.map(a=>a.id)")
        if n=="d":
            print(pg.evaluate("Object.keys(CATEGORIES).map(k=>WORKS.filter(w=>w.cat===k).length)"),len(books),len(people),"sans livre:",pg.evaluate("AUTHORS.filter(a=>!worksOf(a.id).length).map(a=>a.id)"),"lieux inconnus:",pg.evaluate("AUTHORS.flatMap(a=>a.places).filter(p=>!PLACES[p])"))
        bad=[]
        for r in ["", "catalogue","parcours","savants","constellation","chronologie","atlas","a-propos","favoris","panier"]+["livre/"+x for x in books]+["savant/"+x for x in people]:
            pg.evaluate("r=>location.hash='#/'+r",r); pg.wait_for_timeout(90)
            o=pg.evaluate("[document.documentElement.scrollWidth-innerWidth, document.querySelector('main').innerText.includes('undefined')||document.querySelector('main').innerText.includes('NaN'), document.querySelector('main').innerText.length]")
            if o[0]>0 or o[1] or o[2]<80: bad.append((r,o))
        print(n,"problèmes",bad[:10],"erreurs",errs[:4])
        if n=="d":
            for q,exp in (("boukhari",None),("taymiyya",None),("mutanabbi",None),("ghazali",None)):
                pg.goto(base+"catalogue?q="+q); pg.wait_for_timeout(300); print(q,pg.inner_text("#count"))
        for tag,r in (("home",""),("cat","catalogue"),("chron","chronologie"),("const","constellation"),("book","livre/zad"),("atlas","atlas")):
            pg.goto(base+r); pg.wait_for_timeout(2500)
            pg.evaluate("async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,50))}scrollTo(0,0)}"); pg.wait_for_timeout(1500)
            pg.screenshot(path=f"v7_{n}_{tag}.png",full_page=tag in("home","book"))
    b.close()
