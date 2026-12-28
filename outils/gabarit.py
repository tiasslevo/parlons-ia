#!/usr/bin/env python3
"""Pose l'en-tête, la fin de page, le pied de page et la charte (da.css, da.js) sur toutes les pages
de ressources, articles, skills et packs. À relancer après avoir ajouté une page ou changé un bloc ici :
    python3 outils/gabarit.py
L'accueil (index.html) et le Cercle (cercle-ia-business/) ont leur propre mise en page : non touchés.
"""
import glob, os, re, sys

RACINE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(RACINE)
V = "2"  # à augmenter quand da.css ou da.js change
CHAINE = "https://whatsapp.com/channel/0029VbCaX96EgGfOFW6Isc37"
POLICES = "https://fonts.googleapis.com/css2?family=Funnel+Display:wght@400;500;600&family=Funnel+Sans:wght@400;500;600;700&family=Montserrat:wght@400;700&display=swap"
PAGES = sorted(
    p for m in ("articles/*", "ressources", "ressources/*", "skills/*", "pack/*", "ateliers", "ateliers/*", "concours", "formation")
    for p in glob.glob(m + "/index.html")
)


def entete(r, page):
    ici = ' aria-current="page"' if page == "ressources/index.html" else ""
    return f"""<!-- entete -->
  <header class="tete"><nav>
    <a class="lg" href="{r}"><img src="{r}assets/brand/parlons-ia-icon.svg" alt=""><span>Parlons <b>IA</b></span></a>
    <div class="nl"><a href="{r}ressources/"{ici}>Ressources</a><a class="ma" href="{r}#agents">Un agent pour toi</a><a class="ma" href="{r}#chaine">La chaîne</a></div>
    <a class="bt" href="{r}cercle-ia-business/">Le Cercle</a>
  </nav></header>
  <!-- /entete -->"""


def fin(r, page):
    return f"""<!-- fin -->
  <aside class="suite">
    <div><h2>Reçois la prochaine ressource <em>dès sa sortie.</em></h2><p>La chaîne WhatsApp est gratuite. Un message par ressource, avec le lien.</p><a class="bt" href="{CHAINE}" target="_blank" rel="noopener">Suivre la chaîne</a></div>
    <div class="su2"><h2>Et si un agent IA <em>s’en occupait&nbsp;?</em></h2><p>Au Cercle, on crée l’agent de ton activité. Ou on t’apprend à le créer.</p><a class="bt" href="{r}cercle-ia-business/">Voir le Cercle</a></div>
  </aside>
  <footer class="pied"><div><span>© 2026 Parlons IA · Boris &amp; Kévin</span><nav aria-label="Pied de page"><a href="{r}">Accueil</a><a href="{r}ressources/">Ressources</a><a href="{r}cercle-ia-business/">Le Cercle</a><a href="{CHAINE}" target="_blank" rel="noopener">La chaîne</a></nav></div></footer>
  <!-- /fin -->"""


def bloc(t, nom, neuf, ancien):
    """Remplace le bloc déjà posé, sinon l'ancien morceau de page. Renvoie None s'il n'y a ni l'un ni l'autre."""
    for motif in (rf"<!-- {nom} -->.*?<!-- /{nom} -->", ancien):
        t2, n = re.subn(motif, lambda _: neuf, t, count=1, flags=re.S)
        if n:
            return t2
    return None


def ote_carte(t, repere):
    """Retire la carte (bloc div) qui contient le repère : invitations au groupe gratuit, encart du Cercle."""
    while (i := t.find(repere)) >= 0:
        a = i
        while True:  # remonte au div qui englobe le repère
            a = t.rfind("<div", 0, a)
            if a < 0:
                return t
            prof, j = 0, a
            for m in re.finditer(r"<div\b|</div>", t[a:]):
                prof += 1 if m.group(0) != "</div>" else -1
                if prof == 0:
                    j = a + m.end()
                    break
            if j > i and ("rounded" in t[a:a + 200] or "dc-cercle" in t[a:a + 60]):
                break
        t = t[:a].rstrip() + "\n" + t[j:].lstrip("\n")
    return t


def ote_pastilles(t):
    """Retire les petites pastilles posées au-dessus des titres (Pack, Ressource gratuite, Prompt…)."""
    motif = re.compile(r'<span class="(?:article-kicker|[^"]*rounded-full[^"]*uppercase)[^"]*"[^>]*>')
    while (m := motif.search(t)):
        prof = 0
        for s in re.finditer(r"<span\b|</span>", t[m.start():]):
            prof += 1 if s.group(0) != "</span>" else -1
            if prof == 0:
                t = t[:m.start()].rstrip() + "\n" + t[m.start() + s.end():].lstrip("\n")
                break
        else:
            return t
    return t


for page in PAGES:
    t = avant = open(page, encoding="utf-8").read()
    r = "../" * page.count("/")
    # police, couleurs, feuille commune
    if "da.js" not in t:
        t, n = re.subn(r"<script>\s*tailwind\.config\s*=.*?</script>", f'<script src="{r}da.js?v={V}"></script>', t, count=1, flags=re.S)
        assert n, page
    vieux = re.search(r'<link[^>]+fonts\.googleapis\.com/css2[^>]*>', t)
    neuf = f'<link href="{POLICES}" rel="stylesheet">'
    if neuf not in t:
        garde = "pack/branding-chatgpt" in page  # l'impression du PDF utilise encore les anciennes polices
        t = t.replace(vieux.group(0), (vieux.group(0) + "\n  " if garde else "") + neuf, 1)
    t = re.sub(r'\s*<link rel="stylesheet" href="[./]*da\.css[^>]*>', "", t)
    t = t.replace("</head>", f'  <link rel="stylesheet" href="{r}da.css?v={V}">\n</head>', 1)
    t = re.sub(r"(da\.js\?v=)\d+", rf"\g<1>{V}", t)
    t = re.sub(r'<meta name="theme-color" content="[^"]*">', '<meta name="theme-color" content="#ffffff">', t)
    b = re.search(r"<body[^>]*>", t).group(0)
    if not re.search(r'class="da\b', b):
        t = t.replace(b, b.replace('class="', 'class="da ', 1) if 'class="' in b else b.replace("<body", '<body class="da"'), 1)
    # bandeau de l'ancienne formation, en-tête, invitations au groupe gratuit, encart du Cercle
    t = re.sub(r'\s*<a[^>]*class="contest-banner.*?</a>', "", t, flags=re.S)
    t = re.sub(r'\s*<div[^>]*class="contest-banner.*?</div>', "", t, flags=re.S)
    u = bloc(t, "entete", entete(r, page), r"<header.*?</header>")
    assert u, f"{page} : pas d'en-tête"
    t = u
    a, z = t.index("<main"), t.index("</main>")
    corps = ote_carte(t[a:z], "data-community-url")
    corps = ote_carte(corps, 'class="dc-cercle"')
    corps = ote_pastilles(corps)
    t = t[:a] + corps + t[z:]
    u = bloc(t, "fin", fin(r, page), r"<footer.*?</footer>")
    t = u or t.replace("</main>", "</main>\n\n  " + fin(r, page), 1)
    if t != avant:
        open(page, "w", encoding="utf-8").write(t)
        print("mis à jour :", page)
    for reste in ("contest-banner", "data-community-url", "Playfair Display:"):
        if reste in t:
            print("  reste", reste, "dans", page, file=sys.stderr)
print(len(PAGES), "pages")
