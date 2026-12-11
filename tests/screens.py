"""Compare des captures d'écran (pages sans animation) : python3 screens.py ancien/ nouveau/"""
import sys, pathlib, io
from playwright.sync_api import sync_playwright
from PIL import Image, ImageChops
R=['catalogue','parcours','parcours/hadith','savants','livre/riyad','etagere','a-propos','panier','chronologie','trouver']
def shots(folder,w,dark):
    out={}
    with sync_playwright() as p:
        b=p.chromium.launch(); pg=b.new_page(viewport={"width":w,"height":900}, reduced_motion="reduce")
        pg.goto((pathlib.Path(folder).resolve()/"index.html").as_uri()+"#/"); pg.wait_for_timeout(600)
        if dark: pg.click("#theme")
        for r in R:
            pg.evaluate("r=>location.hash='#/'+r",r); pg.wait_for_timeout(700)
            out[r]=Image.open(io.BytesIO(pg.screenshot(full_page=True,animations="disabled"))).convert("RGB")
        b.close()
    return out
bad=[]
for w,dark in [(1280,False),(390,False),(1280,True)]:
    a=shots(sys.argv[1],w,dark); b=shots(sys.argv[2],w,dark)
    bad+=[(r,w,dark) for r in R if a[r].size!=b[r].size or ImageChops.difference(a[r],b[r]).getbbox()]
print(len(R)*3,"captures comparées ; différentes :",bad)
