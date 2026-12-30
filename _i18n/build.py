#!/usr/bin/env python3
"""VlaamsGoTaxi – meertalige pagina's maken (NL -> FR en EN).

De Nederlandse pagina's in de hoofdmap zijn de bron. Dit script maakt er
vertaalde kopieën van in fr/ en en/. Wijzig dus altijd de NL-pagina en draai
daarna opnieuw:   python3 _i18n/build.py

Mappen die met "_" beginnen publiceert GitHub Pages niet, dus dit script en
de vertalingen staan niet op vlaamsgotaxi.be.

Elke vertaling is een rij (NL, FR, EN). Elke NL-tekst MOET in de bron staan;
anders stopt het script met een foutmelding (zo merken we het als een tekst
in de NL-pagina veranderd is en de vertaling bijgewerkt moet worden).
"""
import os, re, sys
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from vertalingen import PAGES, LANG_META, OPTIONAL   # noqa: E402
USED = set()   # optionele rijen die ergens gebruikt zijn

LOCAL = ("index.html", "bestel-rit-online.html", "rezervatie-wijzigen.html", "account.html", "account.js", "account-page.js", "account.css",
         "favicon.ico", "favicon.svg", "apple-touch-icon.png", "site.webmanifest",
         "config.js", "images/")
# Pagina's die al vertaald bestaan; links daarnaar blijven binnen de taalmap.
TRANSLATED = {name for name in PAGES}


def fr_typo(s):
    """Franse typografie: vaste spatie voor ? ! : ;"""
    return re.sub(r" ([?!:;])", " \\1", s)


def rewrite_paths(s):
    """Lokale paden vanuit een submap (fr/, en/): ../ ervoor, behalve voor
    pagina's die in dezelfde taalmap bestaan."""
    def fix(path):
        if path.split("?")[0].split("#")[0] in TRANSLATED:
            return path
        return "../" + path

    def attr(m):
        val = m.group(2)
        if val.startswith(LOCAL):
            return f'{m.group(1)}="{fix(val)}"'
        return m.group(0)
    s = re.sub(r'\b(href|src)="([^"]+)"', attr, s)
    s = s.replace("url('images/", "url('../images/")
    s = re.sub(r'"images/', '"../images/', s)
    return s


def switcher(lang, page):
    """Taalkeuze in header en footer voor deze taal."""
    out = {}
    for L in ("nl", "fr", "en"):
        if lang == "nl":
            href = page if L == "nl" else f"{L}/{page}"
        elif L == lang:
            href = page
        elif L == "nl":
            href = f"../{page}"
        else:
            href = f"../{L}/{page}"
        out[L] = href
    lab = LANG_META[lang]["taal"]
    cur = lambda L: ' aria-current="true"' if L == lang else ""
    hdr = (f'<nav class="lang" aria-label="{lab}">'
           + "".join(f'<a href="{out[L]}" lang="{L}" hreflang="{L}"{cur(L)}>{L.upper()}</a>' for L in ("nl", "fr", "en"))
           + "</nav>")
    names = {"nl": "Nederlands", "fr": "Français", "en": "English"}
    ftr = (f'<nav class="fnav flang" aria-label="{lab}">'
           + "".join(f'<a href="{out[L]}" lang="{L}"{cur(L)}>{names[L]}</a>' for L in ("nl", "fr", "en"))
           + "</nav>")
    return hdr, ftr


def build(page, lang):
    spec = PAGES[page]
    src = open(os.path.join(ROOT, page), encoding="utf-8").read()
    s = src
    col = {"fr": 1, "en": 2}[lang]
    missing = [r[0] for r in spec["rows"] if r[0] not in src]
    if missing:
        sys.exit(f"{page}: deze NL-teksten staan niet (meer) in de bron:\n  - " + "\n  - ".join(missing))
    byk = {}
    for r in OPTIONAL.get(page, []):
        if r[0] in src:
            byk[r[0]] = r
            USED.add(r[0])
    for r in spec["rows"]:
        byk[r[0]] = r
    rows = sorted(byk.values(), key=lambda r: -len(r[0]))
    # Eerst alles door tokens vervangen, zodat een vertaling nooit opnieuw vertaald wordt.
    tokens = {}
    for i, r in enumerate(rows):
        t = f"\x00{i}\x00"
        new = r[col]
        if lang == "fr":
            new = fr_typo(new) if not r[0].startswith(("http", "%")) else new
        tokens[t] = new
        s = s.replace(r[0], t)
    for t, new in tokens.items():
        s = s.replace(t, new)
    for a, b in spec.get("only_" + lang, []):
        s = s.replace(a, b)
    # WhatsApp-tekst
    if "wa_text" in spec:
        nl_enc = quote(spec["wa_text"]["nl"], safe="")
        if nl_enc not in s:
            sys.exit(f"{page}: WhatsApp-tekst in de bron is veranderd")
        txt = spec["wa_text"][lang]
        if lang == "fr":
            txt = fr_typo(txt)
        s = s.replace(nl_enc, quote(txt, safe=""))
    if lang == "en":   # Engelse notatie: €3.00 in plaats van €3,00
        s = re.sub(r"€(\d+),(\d\d)", r"€\1.\2", s)
    m = LANG_META[lang]
    url = f"https://vlaamsgotaxi.be/{lang}/{spec['slug']}"
    s = s.replace('<html lang="nl-BE"', f'<html lang="{m["html"]}"')
    s = s.replace('content="nl_BE"', f'content="{m["og"]}"')
    s = re.sub(r'(<link rel="canonical" href=")[^"]+(")', lambda x: x.group(1) + url + x.group(2), s)
    s = re.sub(r'(<meta property="og:url" content=")[^"]+(")', lambda x: x.group(1) + url + x.group(2), s)
    s = rewrite_paths(s)
    hdr, ftr = switcher(lang, page)
    s, n1 = re.subn(r'<nav class="lang".*?</nav>', lambda _: hdr, s, flags=re.S)
    s, n2 = re.subn(r'<nav class="fnav flang".*?</nav>', lambda _: ftr, s, flags=re.S)
    if n1 != 1 or n2 != 1:
        sys.exit(f"{page}: taalkeuze niet gevonden in de bron")
    vis = re.sub(r"<(script|style)[^>]*>.*?</\1>|<!--.*?-->", "", s, flags=re.S)
    left = [w for w in spec.get("check_nl", []) if w in vis]
    if left:
        sys.exit(f"{page} [{lang}]: nog Nederlandse tekst over: {left}")
    os.makedirs(os.path.join(ROOT, lang), exist_ok=True)
    out = os.path.join(ROOT, lang, page)
    open(out, "w", encoding="utf-8").write(s)
    print("ok", os.path.relpath(out, ROOT))


if __name__ == "__main__":
    for page in PAGES:
        for lang in ("fr", "en"):
            build(page, lang)
    unused = sorted({r[0] for rows in OPTIONAL.values() for r in rows} - USED)
    if unused:
        sys.exit("Deze vertaalde NL-teksten staan op geen enkele pagina (meer):\n  - " + "\n  - ".join(unused))
