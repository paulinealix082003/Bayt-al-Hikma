"""Compare le HTML rendu de chaque page entre deux versions du site : python3 compare.py ancien/ nouveau/"""
import sys, pathlib, re
from playwright.sync_api import sync_playwright
def render(folder):
    out={}; errors=[]
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page(viewport={"width":1280,"height":900}, reduced_motion="reduce")
        pg.on("pageerror", lambda e: errors.append(str(e)))
        pg.goto((pathlib.Path(folder).resolve()/"index.html").as_uri()+"#/"); pg.wait_for_timeout(800)
        routes=pg.evaluate("""['', 'catalogue', 'parcours', 'savants', 'cites', 'atlas', 'constellation', 'chronologie', 'panier', 'trouver', 'etagere', 'commande', 'a-propos', 'inconnue',
          ...WORKS.map(w=>'livre/'+w.id), ...AUTHORS.map(a=>'savant/'+a.id), ...CITIES.map(c=>'cites/'+c.id), ...PATHS.map(p=>'parcours/'+p.id)]""")
        for r in routes:
            pg.evaluate("r=>location.hash='#/'+r", r); pg.wait_for_timeout(60)
            html=pg.evaluate("document.title+document.querySelector('header').outerHTML+document.querySelector('#main').innerHTML")
            html=html.replace(' seen','')
            out[r]=re.sub(r'(src|href)="(assets/)?img/', r'\1="img/', html)
        b.close()
    return out, errors
a,ea=render(sys.argv[1]); b,eb=render(sys.argv[2])
diff=[r for r in a if a[r]!=b.get(r)]
print(len(a),"pages comparées ;",len(diff),"différentes :",diff[:8]); print("erreurs :",ea[:3],eb[:3])
for r in diff[:2]:
    x,y=a[r],b[r]; i=next((i for i,(c,d) in enumerate(zip(x,y)) if c!=d),min(len(x),len(y))); print(r,"\n ",x[i-60:i+80],"\n ",y[i-60:i+80])
