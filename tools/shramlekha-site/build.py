#!/usr/bin/env python3
"""Builds the Shramlekha website into public/ShramlekhaApp/.

Run from the repository root:  python3 tools/shramlekha-site/build.py
Every page is plain HTML (fast, readable by search engines and AI assistants without running scripts).
Content lives in content_home.py (home page in English, Hindi, Gujarati) and content_pages.py (landing pages, guides).
"""
import html
import hashlib
import json
import os
import re
import sys
from datetime import date

sys.path.insert(0, os.path.dirname(__file__))
from content_home import HOME  # noqa: E402
from content_pages import LANDINGS, GUIDES, SUPPORT, GUIDES_INDEX, TEMPLATES  # noqa: E402
from content_motion import MOTION  # noqa: E402
from content_growth import GROWTH  # noqa: E402
from content_markets import US, GB, GLOBAL, TOPICS  # noqa: E402
import content_india  # noqa: E402
import content_us_uk  # noqa: E402
from store import APP_LIVE, APP_STORE_ID, APP_STORE_URL, LIVE_TEXT  # noqa: E402

HOME = {**HOME, **content_us_uk.HOME}
MOTION = {**MOTION, **content_us_uk.MOTION}
GROWTH = {**GROWTH, **content_us_uk.GROWTH}
for region, guide in content_us_uk.GUIDES:
    TOPICS[region].append(guide)

LANDINGS = LANDINGS + content_india.LANDINGS
GUIDES = GUIDES + content_india.GUIDES
MARKETS = {"us": US, "uk": GB}

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
OUT = os.path.join(ROOT_DIR, "public", "ShramlekhaApp")
SITE = "https://abhaykorat.com"
BASE = "/ShramlekhaApp"
TODAY = date.today().isoformat()
EMAIL = "sahastrastack@gmail.com"
SHOTS = ["01_home", "02_workers", "03_attendance", "04_worker", "05_worker_calendar",
         "06_pay", "07_entries", "08_money", "09_payroll", "10_history"]

ICONS = {
    "calendar": '<rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18M8 15l2.5 2.5L16 13"/>',
    "wallet": '<path d="M20 7H5a2 2 0 0 1 0-4h13v4"/><path d="M3 5v14a2 2 0 0 0 2 2h15V7"/><circle cx="16" cy="14" r="1.6"/>',
    "clock": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    "whatsapp": '<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/><path d="M9 9.5c.4 2.2 2.3 4.1 4.5 4.5l1.2-1.1 1.8.8-.4 1.6c-3.6.2-7.3-3.5-7.1-7.1l1.6-.4.8 1.8z"/>',
    "chart": '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
    "lang": '<path d="M4 5h9M8.5 3v2M6 5c0 4 3 7 6 8M11 5c0 3-3 7-7 8"/><path d="M13 21l4.5-10 4.5 10M14.5 18h6"/>',
    "scan": '<path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 12h10"/>',
    "helmet": '<path d="M3 17h18M5 17v-3a7 7 0 0 1 14 0v3"/><path d="M10 7V5h4v2"/>',
    "factory": '<path d="M3 21V10l6 3V10l6 3V6l6 3v12z"/><path d="M7 17h2M12 17h2M17 17h2"/>',
    "leaf": '<path d="M5 21c0-9 6-15 15-16-1 9-7 15-15 16z"/><path d="M5 21l8-8"/>',
    "shop": '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5 11v10h14V11M10 21v-5h4v5"/>',
    "home": '<path d="M3 11l9-7 9 7"/><path d="M5 10v11h14V10"/><path d="M10 21v-6h4v6"/>',
    "truck": '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    "mic": '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    "widget": '<rect x="3" y="3" width="8" height="8" rx="2"/><rect x="13" y="3" width="8" height="8" rx="2"/><rect x="3" y="13" width="8" height="8" rx="2"/><rect x="13" y="13" width="8" height="8" rx="2"/>',
    "watch": '<rect x="6" y="6" width="12" height="12" rx="3"/><path d="M9 6l1-4h4l1 4M9 18l1 4h4l1-4M12 10v2l1.5 1"/>',
    "team": '<circle cx="9" cy="8" r="3.2"/><path d="M3 20a6 6 0 0 1 12 0"/><circle cx="17" cy="9" r="2.5"/><path d="M15.5 14.2A5 5 0 0 1 21 19"/>',
    "lock": '<rect x="4" y="10" width="16" height="11" rx="3"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    "offline": '<path d="M2 8.8a15 15 0 0 1 4.2-2.6M10.7 5.1A15 15 0 0 1 22 8.8M5 12.5a10 10 0 0 1 5.2-2.7M16.9 10.6A10 10 0 0 1 19 12.5M8.5 16a5 5 0 0 1 7 0"/><path d="M12 20h.01M3 3l18 18"/>',
    "history": '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/>',
    "backup": '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>',
    "noads": '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    "apple": '<path d="M16.4 12.6c0-2.6 2.1-3.8 2.2-3.9-1.2-1.8-3.1-2-3.7-2-1.6-.2-3.1.9-3.9.9-.8 0-2-.9-3.4-.9-1.7 0-3.3 1-4.2 2.6-1.8 3.1-.5 7.7 1.3 10.2.8 1.2 1.8 2.6 3.1 2.5 1.3-.1 1.7-.8 3.2-.8s1.9.8 3.2.8c1.3 0 2.2-1.2 3-2.4.9-1.4 1.3-2.7 1.3-2.8 0 0-2.6-1-3.1-4.2zM14 4.9c.7-.8 1.2-2 1-3.1-1 0-2.2.7-2.9 1.5-.6.7-1.2 1.9-1 3 1.1.1 2.2-.6 2.9-1.4z" fill="currentColor" stroke="none"/>',
    "play": '<path d="M4 3.5v17l9.5-8.5z" fill="#34D399" stroke="none"/><path d="M4 3.5l12.5 7-3 3z" fill="#60A5FA" stroke="none"/><path d="M4 20.5l12.5-7-3-3z" fill="#F87171" stroke="none"/><path d="M16.5 10.5L20 12.5l-3.5 2-3-2z" fill="#FBBF24" stroke="none"/>',
}


def icon(name, cls=""):
    return (f'<span class="ic {cls}" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" '
            f'stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">{ICONS[name]}</svg></span>')


def raw_icon_svg(paths, size=28):
    return (f'<svg viewBox="0 0 24 24" width="{size}" height="{size}" fill="none" stroke="currentColor" stroke-width="2" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{paths}</svg>')


def raw_icon(name, size=28):
    return (f'<svg viewBox="0 0 24 24" width="{size}" height="{size}" fill="none" stroke="currentColor" stroke-width="1.9" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{ICONS[name]}</svg>')


def esc(s):
    return html.escape(s, quote=True)


def shot(name, alt, eager=False, folder="shots"):
    load = 'fetchpriority="high"' if eager else 'loading="lazy"'
    return (f'<div class="phone"><img src="{BASE}/assets/{folder}/{name}.jpg" width="600" height="1304" '
            f'alt="{esc(alt)}" decoding="async" {load}></div>')


# ---------- shared page frame ----------

UI = {
    "en": {"features": "Features", "who": "Who it's for", "guides": "Guides", "faq": "FAQ", "support": "Support",
           "get": "Get the app", "menu": "Menu", "skip": "Skip to content", "tag": "Majdoor Khata · Labour Payroll",
           "f_app": "App", "f_for": "Made for", "f_guides": "Free guides", "f_help": "Help",
           "privacy": "Privacy Policy", "terms": "Terms of Use", "made": "Made in India by SAHASTRASTACK"},
    "hi": {"features": "फ़ीचर", "who": "किसके लिए", "guides": "गाइड", "faq": "सवाल", "support": "सहायता",
           "get": "ऐप लें", "menu": "मेन्यू", "skip": "सीधे पढ़ें", "tag": "मजदूर खाता · हाजिरी व पगार",
           "f_app": "ऐप", "f_for": "किसके लिए", "f_guides": "मुफ़्त गाइड", "f_help": "मदद",
           "privacy": "प्राइवेसी पॉलिसी", "terms": "उपयोग की शर्तें", "made": "भारत में बना · SAHASTRASTACK"},
    "gu": {"features": "ફીચર્સ", "who": "કોના માટે", "guides": "ગાઇડ", "faq": "પ્રશ્નો", "support": "મદદ",
           "get": "એપ મેળવો", "menu": "મેનુ", "skip": "સીધું વાંચો", "tag": "મજૂર ખાતું · હાજરી અને પગાર",
           "f_app": "એપ", "f_for": "કોના માટે", "f_guides": "મફત ગાઇડ", "f_help": "મદદ",
           "privacy": "પ્રાઇવસી પોલિસી", "terms": "ઉપયોગની શરતો", "made": "ભારતમાં બનેલું · SAHASTRASTACK"},
}
HOME_PATH = {"en": f"{BASE}/", "hi": f"{BASE}/hi/", "gu": f"{BASE}/gu/"}
LOCALE = {"en": "en_IN", "hi": "hi_IN", "gu": "gu_IN", "en-us": "en_US", "en-gb": "en_GB", "global": "en_US"}
HREFLANG = {"en": "en-IN", "hi": "hi-IN", "gu": "gu-IN", "en-us": "en-US", "en-gb": "en-GB", "global": "en"}
# Every home page in every market, so each one can point to all the others.
HOME_CLUSTER = {"en-IN": f"{BASE}/", "hi-IN": f"{BASE}/hi/", "gu-IN": f"{BASE}/gu/", "en-US": f"{BASE}/en-us/",
                "en-GB": f"{BASE}/en-gb/", "en": f"{BASE}/en/", "x-default": f"{BASE}/en/"}
COUNTRIES = [("en-IN", "India", f"{BASE}/"), ("en-US", "United States", f"{BASE}/en-us/"),
             ("en-GB", "United Kingdom", f"{BASE}/en-gb/"), ("en", "International", f"{BASE}/en/")]
ALTERNATES = {}  # path -> {hreflang: path}, filled while building and reused by the sitemap


def topic_cluster(pair):
    """The same topic in the other markets, so search engines show each country its own page."""
    c = {}
    for p in content_india.LANDINGS:
        if p.get("pair") == pair:
            c["en-IN"] = f"{BASE}/{p['slug']}/"
    for region, code in (("us", "en-US"), ("uk", "en-GB")):
        for p in TOPICS[region]:
            if p["pair"] == pair:
                c[code] = f"{BASE}/{region}/{p['slug']}/"
    return c if len(c) > 1 else {}


def head(lang, title, desc, path, jsonld, og_image=None, alternates=None, extra=""):
    og_image = og_image or f"{SITE}{BASE}/assets/og-{lang if lang in ('hi', 'gu') else 'en'}.jpg"
    alt = ""
    if alternates:
        ALTERNATES[path] = alternates
        for code, p in alternates.items():
            alt += f'<link rel="alternate" hreflang="{code}" href="{SITE}{p}">\n'
    ld = "\n".join(f'<script type="application/ld+json">{json.dumps(j, ensure_ascii=False, separators=(",", ":"))}</script>'
                   for j in jsonld)
    return f"""<!doctype html>
<html lang="{HREFLANG[lang]}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{SITE}{path}">
{alt}<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta name="theme-color" content="#5B3DF5">{f'{chr(10)}<meta name="apple-itunes-app" content="app-id={APP_STORE_ID}">' if APP_LIVE else ''}
<meta name="author" content="SAHASTRASTACK">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Shramlekha">
<meta property="og:locale" content="{LOCALE[lang]}">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{SITE}{path}">
<meta property="og:image" content="{og_image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{esc(title)}">
<meta name="twitter:description" content="{esc(desc)}">
<meta name="twitter:image" content="{og_image}">
<link rel="icon" href="{BASE}/assets/icon-64.png" sizes="64x64" type="image/png">
<link rel="apple-touch-icon" href="{BASE}/assets/icon-180.png">
<link rel="manifest" href="{BASE}/manifest.webmanifest">
<link rel="stylesheet" href="{asset('site.css')}">
{ld}
{extra}</head>
<body>
"""


def switch_bar(language_label, country_label, current_lang, current_market):
    """A slim bar above the header: every language and country written in full."""
    def group(label, items, current, market=False):
        links = "".join(f'<a href="{u}" hreflang="{c}"{" data-market" if market else f' lang="{c}"'}'
                        f'{" aria-current=\"true\"" if c == current else ""}>{n}</a>' for c, n, u in items)
        return f'<div class="pick"><span>{label}</span><span class="langs">{links}</span></div>'
    languages = [("en-IN", "English", HOME_PATH["en"]), ("hi-IN", "हिन्दी", HOME_PATH["hi"]), ("gu-IN", "ગુજરાતી", HOME_PATH["gu"])]
    countries = [("en-IN", "India", f"{BASE}/"), ("en-US", "United States", f"{BASE}/en-us/"), ("en-GB", "United Kingdom", f"{BASE}/en-gb/")]
    parts = group(language_label, languages, current_lang) if current_lang else ""
    parts += group(country_label, countries, current_market, market=True)
    return f'<div class="switch"><div class="wrap">{parts}</div></div>'


def asset(name):
    """A style or script address that changes with its content, so browsers never show an old copy."""
    with open(os.path.join(OUT, "assets", name), "rb") as f:
        return f"{BASE}/assets/{name}?v={hashlib.sha1(f.read()).hexdigest()[:8]}"


def header(lang, current=""):
    u = UI[lang]
    home = HOME_PATH[lang]
    n = GROWTH[lang]["nav"]
    links = [("how", f"{home}#how"), ("who", f"{home}#who"), ("features", f"{home}#features"), ("safety", f"{home}#safety"),
             ("plans", f"{home}#plans"), ("faq", f"{home}#faq")]
    nav = "".join(f'<a href="{h}">{n[k]}</a>' for k, h in links)
    bar = switch_bar({"hi": "भाषा", "gu": "ભાષા"}.get(lang, "Language"), GROWTH[lang]["countries"], HREFLANG[lang], "en-IN")
    return f"""<a class="skip" href="#main">{u['skip']}</a>
{bar}
<header class="top"><div class="wrap">
  <a class="brand" href="{home}"><img src="{BASE}/assets/icon-180.png" alt="" width="36" height="36"><span>Shramlekha<small>{u['tag']}</small></span></a>
  <button class="navtoggle" aria-expanded="false" aria-controls="menu">{u['menu']}</button>
  <nav class="menu" id="menu" aria-label="Shramlekha">{nav}
    <a class="btn btn-primary btn-sm btn-get" data-cta="header" href="{home}#download">{u['get']}</a></nav>
</div></header>
"""


def country_links(current="en-IN"):
    return " · ".join(f'<a href="{u}" hreflang="{c}" data-market="{c}"{" aria-current=\"true\"" if c == current else ""}>{n}</a>'
                      for c, n, u in COUNTRIES)


def footer(lang):
    u = UI[lang]
    land = "".join(f'<li><a href="{BASE}/{p["slug"]}/">{esc(p["nav"])}</a></li>' for p in LANDINGS)
    guides = "".join(f'<li><a href="{BASE}/guides/{g["slug"]}/">{esc(g["nav"])}</a></li>' for g in GUIDES)
    return f"""<footer><div class="wrap">
  <div class="cols">
    <div><a class="brand" href="{HOME_PATH[lang]}"><img src="{BASE}/assets/icon-180.png" alt="" width="36" height="36"><span>Shramlekha<small>{u['tag']}</small></span></a>
      <p style="margin-top:14px">{esc(HOME[lang]['footer_about'])}</p>
      <p><a href="{HOME_PATH['en']}" lang="en-IN">English</a> · <a href="{HOME_PATH['hi']}" lang="hi-IN">हिन्दी</a> · <a href="{HOME_PATH['gu']}" lang="gu-IN">ગુજરાતી</a></p>
      <p>{esc(GROWTH[lang]['countries'])}: {country_links()}</p></div>
    <div><h4>{u['f_for']}</h4><ul>{land}</ul></div>
    <div><h4>{u['f_guides']}</h4><ul>{guides}</ul></div>
    <div><h4>{u['f_help']}</h4><ul>
      <li><a href="{BASE}/support/">{u['support']}</a></li>
      <li><a href="mailto:{EMAIL}?subject=Shramlekha">{EMAIL}</a></li>
      <li><a href="{BASE}/privacy/">{u['privacy']}</a></li>
      <li><a href="{BASE}/terms/">{u['terms']}</a></li></ul></div>
  </div>
  <div class="legal"><span>© {date.today().year} SAHASTRASTACK · {u['made']}</span><span><a href="{SITE}/">abhaykorat.com</a></span></div>
</div></footer>
<div class="installbar" data-installbar hidden>
  <img src="{BASE}/assets/icon-180.png" alt="" width="40" height="40"><span><b>Shramlekha</b><small>{esc(MOTION[lang]['bar_s'])}</small></span>
  <a class="btn btn-primary btn-sm" data-install data-cta="bar" href="{HOME_PATH[lang]}#download">{u['get']}</a>
</div>
<script src="{asset('site.js')}" defer></script>
</body>
</html>
"""


def stores(t):
    ios_href = APP_STORE_URL if APP_LIVE else f"{BASE}/#download"
    ios_off = "" if APP_LIVE else ' aria-disabled="true"'
    ios_soon = "" if APP_LIVE else f"<small data-soon>{esc(t['soon'])}</small>"
    return f"""<div class="stores">
  <a class="store" data-store="ios" data-cta="download" href="{ios_href}"{ios_off}>{raw_icon('apple')}<span><small>{esc(t['store_ios_small'])}</small><b>App Store</b>{ios_soon}</span></a>
  <a class="store" data-store="android" data-cta="download" href="{BASE}/#download" aria-disabled="true">{raw_icon('play')}<span><small>{esc(t['store_play_small'])}</small><b>Google Play</b><small data-soon>{esc(t['soon'])}</small></span></a>
</div>"""


ORG = {"@type": "Organization", "@id": f"{SITE}{BASE}/#org", "name": "SAHASTRASTACK", "url": f"{SITE}{BASE}/",
       "logo": f"{SITE}{BASE}/assets/icon-512.png", "email": EMAIL, "founder": {"@type": "Person", "name": "Abhay Korat"},
       "address": {"@type": "PostalAddress", "addressCountry": "IN"}}


def app_ld(t):
    return {
        "@context": "https://schema.org", "@type": "SoftwareApplication", "@id": f"{SITE}{BASE}/#app",
        "name": "Shramlekha – Majdoor Khata",
        "alternateName": ["Majdoor Khata: Labour Payroll", "Shramlekha", "श्रमलेखा", "मजदूर खाता", "મજૂર ખાતું", "Mazdoor Hajri App"],
        "applicationCategory": "BusinessApplication", "applicationSubCategory": "Payroll and labour attendance",
        "operatingSystem": "iOS, watchOS",
        "description": t["app_ld_desc"],
        "url": f"{SITE}{BASE}/", "image": f"{SITE}{BASE}/assets/icon-512.png",
        "screenshot": [f"{SITE}{BASE}/assets/shots/{s}.jpg" for s in SHOTS[:5]],
        "inLanguage": ["en-IN", "hi-IN", "gu-IN"],
        "featureList": t["features_ld"],
        "offers": [{"@type": "Offer", "name": "Free", "price": "0", "priceCurrency": "INR", "description": t["offer_ld"]},
                   {"@type": "Offer", "name": "Pro, monthly", "price": "699", "priceCurrency": "INR"},
                   {"@type": "Offer", "name": "Business, monthly", "price": "999", "priceCurrency": "INR"}],
        "publisher": {"@id": f"{SITE}{BASE}/#org"}, "author": {"@id": f"{SITE}{BASE}/#org"},
        **store_ld(),
    }


def store_ld():
    return {"downloadUrl": APP_STORE_URL, "installUrl": APP_STORE_URL} if APP_LIVE else {}


def faq_ld(faqs):
    return {"@context": "https://schema.org", "@type": "FAQPage",
            "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": strip_tags(a)}}
                           for q, a in faqs]}


def crumbs_ld(items):
    return {"@context": "https://schema.org", "@type": "BreadcrumbList",
            "itemListElement": [{"@type": "ListItem", "position": i + 1, "name": n, "item": f"{SITE}{p}"}
                                for i, (n, p) in enumerate(items)]}


def strip_tags(s):
    import re
    return re.sub(r"<[^>]+>", "", s)


def faq_html(faqs, open_first=True):
    return "".join(f'<details{" open" if (i == 0 and open_first) else ""}><summary>{esc(q)}</summary><p>{a}</p></details>'
                   for i, (q, a) in enumerate(faqs))


def released(text):
    """The wording for a released app; unchanged while APP_LIVE is off."""
    if APP_LIVE:
        for old, new in LIVE_TEXT:
            text = text.replace(old, new)
    return text


def write(path, content):
    content = released(content)
    full = os.path.join(OUT, path.replace(BASE + "/", "", 1).lstrip("/"), "index.html")
    os.makedirs(os.path.dirname(full), exist_ok=True)
    with open(full, "w", encoding="utf-8") as f:
        f.write(content)


# ---------- home page (en, hi, gu) ----------

MIC = '<path d="M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3z"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'


def demo_files(lang):
    """The demo video is shown only once assets/demo/demo.mp4 exists (see README)."""
    d = os.path.join(OUT, "assets", "demo")
    if not os.path.exists(os.path.join(d, "demo.mp4")):
        return None
    vtt = next((f for f in (f"demo-{lang}.vtt", "demo-en.vtt") if os.path.exists(os.path.join(d, f))), None)
    return {"mp4": f"{BASE}/assets/demo/demo.mp4", "poster": f"{BASE}/assets/demo/demo.jpg" if os.path.exists(os.path.join(d, "demo.jpg")) else "",
            "vtt": f"{BASE}/assets/demo/{vtt}" if vtt else "", "vtt_lang": (vtt or "demo-en")[5:7]}


def voice_phone(m):
    name, kind, amt = m["row"]
    bars = "".join(f'<i style="--d:{(i * 7) % 11 / 10}s"></i>' for i in range(13))
    return f"""<div class="phone front vphone" data-voice>
      <div class="vscreen">
        <div class="vtop"><span>{esc(m['voice_title'])}</span><span class="pro">{esc(m['pro'])}</span></div>
        <div class="vmic"><span class="ring"></span><span class="ring r2"></span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">{MIC}</svg></div>
        <div class="vwave">{bars}</div>
        <div class="vstatus">{esc(m['listening'])}</div>
        <div class="vsaid" data-said="{esc(m['said'])}">“{esc(m['said'])}”</div>
        <div class="vrow"><span class="av">{esc(name[:1])}</span><span class="nm">{esc(name)}<small>{esc(kind)}</small></span><b>{esc(amt)}</b><span class="tick">✓</span></div>
        <div class="vsaved">✓ {esc(m['saved'])}</div>
      </div>
    </div>"""


def problem_section(m):
    pts = "".join(f"<li>{esc(x)}</li>" for x in m["prob_pts"])
    diary = "".join(f'<div class="pr"><span>{esc(a)}</span><span>{esc(b)}{f" <s>{esc(c)}</s>" if c else ""}</span></div>' for a, b, c in m["diary"])
    app = "".join(f'<div class="ar"><span class="av">{esc(a[:1])}</span><span class="nm">{esc(a)}<small>{esc(b)}</small></span><b>{esc(c)}</b></div>' for a, b, c in m["app"])
    return f"""<section id="problem" class="alt"><div class="wrap split2">
  <div class="reveal"><span class="kicker">{esc(m['prob_k'])}</span><h2>{esc(m['prob_h'])}</h2><p class="sub">{esc(m['prob_p'])}</p>
    <ul class="xlist">{pts}</ul><p class="after">{esc(m['prob_after'])}</p></div>
  <div class="swap reveal" aria-hidden="true">
    <div class="paper">{diary}<div class="scribble"></div><div class="bubble">{esc(m['bubble'])}</div></div>
    <div class="appc"><div class="ah"><img src="{BASE}/assets/icon-64.png" alt="" width="22" height="22"> Shramlekha</div>{app}
      <div class="at"><span>{esc(m['app_total'][0])}</span><b>{esc(m['app_total'][1])}</b></div></div>
  </div>
</div></section>
"""


def offline_visual(m):
    return f"""<div class="offline reveal">
    <svg class="offsvg" viewBox="0 0 200 160" aria-hidden="true">
      <path class="shield" d="M100 8 L150 26 V78 C150 112 128 136 100 152 C72 136 50 112 50 78 V26 Z"/>
      <rect class="ph" x="76" y="38" width="48" height="84" rx="10"/>
      <g class="lock"><path class="shackle" d="M92 78v-8a8 8 0 0 1 16 0v8"/><rect x="88" y="78" width="24" height="18" rx="4"/></g>
      <g class="wifi"><path d="M160 46a18 18 0 0 1 24 0M164 52a11 11 0 0 1 16 0"/><circle cx="172" cy="58" r="2.4"/><path class="cut" d="M158 32 L188 64"/></g>
    </svg>
    <div><p class="offline-line">{esc(m['off_line'])}</p><p>{esc(m['off_sub'])}</p></div>
  </div>"""


def mid_cta(m):
    return f"""<section class="midcta"><div class="wrap"><div class="midbox reveal">
  <div><h2>{esc(m['mid_h'])}</h2><p>{esc(m['mid_p'])}</p></div>
  <div class="cta"><a class="btn btn-primary" data-install data-cta="mid" href="#download">{esc(m['mid_btn'])}</a><a class="btn btn-ghost" href="#plans">{esc(m['mid_btn2'])}</a></div>
</div></div></section>
"""


def demo_section(m, d, lang):
    track = f'<track kind="captions" src="{d["vtt"]}" srclang="{d["vtt_lang"]}" label="Captions" default>' if d["vtt"] else ""
    poster = f' poster="{d["poster"]}"' if d["poster"] else ""
    return f"""<section id="demo"><div class="wrap narrow center">
  <span class="kicker">{esc(m['demo_k'])}</span><h2>{esc(m['demo_h'])}</h2><p class="sub" style="margin:0 auto">{esc(m['demo_p'])}</p>
  <div class="video reveal"><video data-demo controls playsinline muted preload="none"{poster} width="720" height="1280"><source src="{d['mp4']}" type="video/mp4">{track}</video></div>
</div></section>
"""


def pain_section(g):
    cards = "".join(f'<div class="card reveal"><h3>{esc(h)}</h3><p>{esc(p)}</p></div>' for h, p in g["pains"])
    return f"""<section id="pains"><div class="wrap">
  <div class="center"><h2>{esc(g['pain_h'])}</h2><p class="sub">{esc(g['pain_p'])}</p></div>
  <div class="grid g3" style="margin-top:30px">{cards}</div>
</div></section>
"""


def month_section(g):
    flow = "".join(f"<li>{esc(x)}</li>" for x in g["month_flow"])
    rows = "".join(f'<div class="exrow"><span>{esc(a)}</span><b>{esc(b)}</b></div>' for a, b in g["month_ex"])
    return f"""<section id="month" class="alt"><div class="wrap split2">
  <div class="reveal"><span class="kicker">{esc(g['month_k'])}</span><h2>{esc(g['month_h'])}</h2><p class="sub">{esc(g['month_p'])}</p>
    <ol class="flow">{flow}</ol></div>
  <div class="card example reveal"><h3>{esc(g['month_ex_h'])}</h3>{rows}<p>{esc(g['month_note'])}</p>
    <a class="btn btn-primary" data-install data-cta="month" href="#download">{esc(g['month_cta'])}</a></div>
</div></section>
"""


def money_section(g):
    cards = "".join(f'<div class="card reveal">{icon(i, c)}<h3>{esc(h)}</h3><p>{esc(p)}</p></div>' for i, c, h, p in g["money"])
    return f"""<section id="money"><div class="wrap">
  <div class="center"><span class="kicker">{esc(g['money_k'])}</span><h2>{esc(g['money_h'])}</h2><p class="sub">{esc(g['money_p'])}</p></div>
  <div class="grid g4" style="margin-top:36px">{cards}</div>
  <p class="center fine">{esc(g['money_note'])}</p>
</div></section>
"""


def startup_section(st):
    cards_ = "".join(f'<div class="card reveal"><h3>{esc(h)}</h3><p>{esc(p)}</p></div>' for h, p in st["stages"])
    return f"""<section id="startups" class="alt"><div class="wrap">
  <div class="center"><span class="kicker">{esc(st['k'])}</span><h2>{esc(st['h'])}</h2><p class="sub">{esc(st['p'])}</p></div>
  <div class="grid g4" style="margin-top:36px">{cards_}</div>
</div></section>
"""


def topics_section(region):
    items = "".join(f'<a class="card reveal" href="{BASE}/{region}/{p["slug"]}/"><h3>{esc(p["nav"])}</h3><p>{esc(p["lead"])}</p></a>' for p in TOPICS[region])
    return f"""<section id="topics"><div class="wrap"><div class="center"><h2>Calculators and guides</h2></div>
  <div class="grid g3" style="margin-top:30px">{items}</div></div></section>
"""


def home(lang):
    t = HOME[lang]
    m = MOTION[lang]
    g = GROWTH[lang]
    market = {"en-us": US, "en-gb": GB}.get(lang)
    region = {"en-us": "us", "en-gb": "uk"}.get(lang)
    folder = f"shots-{region}" if region else "shots"
    demo = None if market else demo_files(lang)
    path = f"{BASE}/{lang}/" if market else HOME_PATH[lang]
    ld = [{"@context": "https://schema.org", "@graph": [ORG, {"@type": "WebSite", "@id": f"{SITE}{BASE}/#site", "url": f"{SITE}{BASE}/",
                                                           "name": "Shramlekha", "inLanguage": HREFLANG[lang], "publisher": {"@id": f"{SITE}{BASE}/#org"}}]},
          market_app_ld(market) if market else app_ld(t), faq_ld(t["faq"])]
    if demo:
        ld.append({"@context": "https://schema.org", "@type": "VideoObject", "name": m["demo_h"], "description": t["desc"],
                   "thumbnailUrl": f"{SITE}{demo['poster'] or BASE + '/assets/og-' + lang + '.jpg'}", "uploadDate": TODAY,
                   "contentUrl": f"{SITE}{demo['mp4']}", "inLanguage": HREFLANG[lang]})
    cta2 = (f'<a class="btn btn-ghost" href="#demo">▶ {esc(m["demo_cta"])}</a>' if demo
            else f'<a class="btn btn-ghost" href="#how">{esc(t["cta2"])}</a>')
    feats = "".join(f'<div class="card reveal">{icon(i, c)}<h3>{esc(h)}</h3><p>{esc(p)}</p></div>' for i, c, h, p in t["features"])
    who = "".join(f'<a class="card reveal" href="{BASE}/{slug}/">{icon(i, c)}<h3>{esc(h)}</h3><p>{esc(p)}</p><span class="more">{esc(t["more"])} →</span></a>'
                  if slug else f'<div class="card reveal">{icon(i, c)}<h3>{esc(h)}</h3><p>{esc(p)}</p></div>'
                  for i, c, h, p, slug in t["who"])
    steps = "".join(f'<div class="card reveal"><h3>{esc(h)}</h3><p>{esc(p)}</p></div>' for h, p in t["steps"])
    gallery = "".join(f'<figure>{shot(s, cap, folder=folder)}<figcaption>{esc(cap)}</figcaption></figure>' for s, cap in zip(SHOTS, t["shots"]))
    langs = "".join(f'<div class="card reveal" lang="{HREFLANG[c]}"><span class="tag">{esc(n)}</span><div class="big">{esc(name)}</div><p>{esc(sub)}</p></div>'
                    for c, n, name, sub in t.get("langs", []))
    extras = "".join(f'<div class="card reveal">{icon(i, c)}<h3>{esc(h)}</h3><p>{esc(p)}</p></div>' for i, c, h, p in t["extras"])
    safe = "".join(f'<div class="card reveal">{icon(i, c)}<h3>{esc(h)}</h3><p>{esc(p)}</p></div>' for i, c, h, p in t["safe"])
    plans = ""
    for name, tagline, items, featured in t["plans"]:
        li = "".join(f"<li>{esc(x)}</li>" for x in items)
        plans += f'<div class="card plan reveal{" featured" if featured else ""}"><span class="tag">{esc(tagline)}</span><h3>{esc(name)}</h3><ul>{li}</ul></div>'
    floats = t["floats"]
    if market:
        hero_front = f'<div class="phone front"><img src="{BASE}/assets/{folder}/02_workers.jpg" width="600" height="1304" alt="" fetchpriority="high"></div>'
        hero_float = ""
        languages = ""
        qr = ""
        top, foot = market_chrome(market, region)
    else:
        hero_front = voice_phone(m)
        hero_float = f'<div class="float fv"><span class="mic">{raw_icon_svg(MIC, 18)}</span><b>{esc(m["voice_cap"])}</b></div>'
        languages = f"""<section class="alt"><div class="wrap">
  <div class="center"><span class="kicker">{esc(t['lang_k'])}</span><h2>{esc(t['lang_h'])}</h2><p class="sub">{esc(t['lang_sub'])}</p></div>
  <div class="grid g3 langcards" style="margin-top:36px">{langs}</div>
</div></section>"""
        qr = f'<div class="qr"><img src="{BASE}/assets/qr-get.svg" width="132" height="132" alt="QR code: {esc(m["qr"])}" loading="lazy"><span>{esc(m["qr"])}</span></div>'
        top, foot = header(lang), footer(lang)
    startup = startup_section(g["start"]) if g.get("start") else ""
    topics = topics_section(region) if market else ""
    page = head(lang, t["title"], t["desc"], path, ld, alternates=HOME_CLUSTER) + top + f"""<main id="main">
<section class="hero"><div class="wrap">
  <div>
    <span class="pill">{ {"en-us": "🇺🇸", "en-gb": "🇬🇧"}.get(lang, "🇮🇳") } <b>{esc(t['pill_b'])}</b> {esc(t['pill'])}</span>
    <h1>{t['h1']}</h1>
    <p class="lead">{esc(t['lead'])}</p>
    <div class="cta"><a class="btn btn-primary" data-install data-cta="hero" href="#download">{esc(t['cta1'])}</a>{cta2}</div>
    <ul class="chips">{''.join(f'<li>{esc(c)}</li>' for c in t['chips'])}</ul>
  </div>
  <div class="stage" role="img" aria-label="{esc(m['voice_alt'])}">
    <div class="phone back"><img src="{BASE}/assets/{folder}/03_attendance.jpg" width="600" height="1304" alt="" fetchpriority="high"></div>
    {hero_front}
    {hero_float}
    <div class="float f2">{esc(floats[1][0])}<b class="due">{esc(floats[1][1])}</b></div>
    <div class="float f3">{esc(floats[2][0])}<b>{esc(floats[2][1])}</b></div>
  </div>
</div></section>

<section style="padding-top:40px;padding-bottom:20px"><div class="wrap narrow">
  <div class="lead-box reveal"><span class="kicker">{esc(t['what_k'])}</span><h2 style="font-size:28px">{esc(t['what_h'])}</h2>{''.join(f'<p>{p}</p>' for p in t['what_p'])}</div>
</div></section>

""" + problem_section(m) + pain_section(g) + f"""
<section id="features"><div class="wrap">
  <div class="center"><span class="kicker">{esc(t['feat_k'])}</span><h2>{esc(t['feat_h'])}</h2><p class="sub">{esc(t['feat_sub'])}</p></div>
  <div class="grid g3" style="margin-top:36px">{feats}</div>
</div></section>
""" + month_section(g) + money_section(g) + mid_cta(m) + f"""
<section style="padding-top:20px"><div class="wrap">
  <div class="band reveal">
    <div><span class="kicker">{esc(t['ai_k'])}</span><h2>{esc(t['ai_h'])}</h2><p>{esc(t['ai_p'])}</p>
      <ul>{''.join(f'<li>{esc(x)}</li>' for x in t['ai_list'])}</ul>
      <div class="stat">{''.join(f'<div><b>{esc(a)}</b><span>{esc(b)}</span></div>' for a, b in t['ai_stats'])}</div>
      <p style="margin-top:16px;font-size:14px">{esc(t['ai_note'])}</p></div>
    <div style="display:flex;justify-content:center">{shot('09_payroll', t['ai_alt'], folder=folder)}</div>
  </div>
</div></section>

<section id="who" class="alt"><div class="wrap">
  <div class="center"><span class="kicker">{esc(t['who_k'])}</span><h2>{esc(t['who_h'])}</h2><p class="sub">{esc(t['who_sub'])}</p></div>
  <div class="grid g3" style="margin-top:36px">{who}</div>
</div></section>

<section id="how"><div class="wrap">
  <div class="center"><span class="kicker">{esc(t['how_k'])}</span><h2>{esc(t['how_h'])}</h2></div>
  <div class="grid g3 steps" style="margin-top:46px">{steps}</div>
  <div class="shots" tabindex="0" aria-label="{esc(t['shots_label'])}">{gallery}</div>
</div></section>
""" + (demo_section(m, demo, lang) if demo else "") + startup + topics + languages + f"""

<section><div class="wrap">
  <div class="center"><span class="kicker">{esc(t['extra_k'])}</span><h2>{esc(t['extra_h'])}</h2></div>
  <div class="grid g4" style="margin-top:36px">{extras}</div>
</div></section>

<section id="safety" class="alt"><div class="wrap">
  <div class="center"><span class="kicker">{esc(t['safe_k'])}</span><h2>{esc(t['safe_h'])}</h2><p class="sub">{esc(t['safe_sub'])}</p></div>
  {offline_visual(m)}
  <div class="grid g3" style="margin-top:36px">{safe}</div>
</div></section>

<section id="plans"><div class="wrap">
  <div class="center"><span class="kicker">{esc(t['plan_k'])}</span><h2>{esc(t['plan_h'])}</h2><p class="sub">{esc(t['plan_sub'])}</p></div>
  <div class="grid g3" style="margin-top:36px">{plans}</div>
</div></section>

<section id="faq" class="alt"><div class="wrap narrow faq">
  <div class="center"><span class="kicker">{esc(t['faq_k'])}</span><h2>{esc(t['faq_h'])}</h2></div>
  {faq_html(t['faq'])}
</div></section>

<section id="download" class="download"><div class="wrap narrow">
  <span class="kicker">{esc(t['dl_k'])}</span><h2>{esc(t['dl_h'])}</h2><p class="sub" style="margin:0 auto">{esc(t['dl_p'])}</p>
  <div class="dlrow">{stores(t)}{qr}</div>
  <p class="soon">{esc(t['dl_note'])}</p>
</div></section>
</main>
""" + foot
    write(path, page)
    return path


# ---------- landing pages and guides ----------

def article_page(p, kind):
    lang = p.get("lang", "en")
    t = HOME["en"]
    related_h, faq_h, get_btn = {"hi": ("और पढ़ें", "अक्सर पूछे जाने वाले सवाल", "ऐप लें, मुफ़्त")}.get(
        lang, ("Related", "Frequently asked questions", "Get the app free"))
    if kind == "landing":
        path = f"{BASE}/{p['slug']}/"
        crumbs = [("Shramlekha", f"{BASE}/"), (p["nav"], path)]
    elif kind == "guide":
        path = f"{BASE}/guides/{p['slug']}/"
        crumbs = [("Shramlekha", f"{BASE}/"), ("Guides", f"{BASE}/guides/"), (p["nav"], path)]
    else:
        path = f"{BASE}/{p['slug']}/"
        crumbs = [("Shramlekha", f"{BASE}/"), (p["nav"], path)]
    ld = [crumbs_ld(crumbs)]
    if p.get("faq"):
        ld.append(faq_ld(p["faq"]))
    if kind == "guide":
        ld.append({"@context": "https://schema.org", "@type": "Article", "headline": p["h1"], "description": p["desc"],
                   "inLanguage": HREFLANG[lang], "datePublished": p.get("published", "2026-12-07" if lang == "en" else TODAY), "dateModified": TODAY,
                   "author": {"@type": "Organization", "name": "SAHASTRASTACK", "url": f"{SITE}{BASE}/"},
                   "publisher": {"@type": "Organization", "name": "SAHASTRASTACK", "logo": {"@type": "ImageObject", "url": f"{SITE}{BASE}/assets/icon-512.png"}},
                   "mainEntityOfPage": f"{SITE}{path}", "image": f"{SITE}{BASE}/assets/og-en.jpg",
                   "about": {"@id": f"{SITE}{BASE}/#app"}})
    elif kind == "landing":
        ld.append({**app_ld(t), "@id": f"{SITE}{BASE}/#app"})
    if p.get("howto"):
        ld.append({"@context": "https://schema.org", "@type": "HowTo", "name": p["howto"]["name"],
                   "step": [{"@type": "HowToStep", "position": i + 1, "name": n, "text": x} for i, (n, x) in enumerate(p["howto"]["steps"])]})
    crumb_html = " › ".join(f'<a href="{u}">{esc(n)}</a>' for n, u in crumbs[:-1]) + f" › <span>{esc(crumbs[-1][0])}</span>"
    related = "".join(f'<li><a href="{u}">{esc(n)}</a></li>' for n, u in p.get("related", []))
    faq = f'<h2 id="faq">{faq_h}</h2><div class="faq">{faq_html(p["faq"], False)}</div>' if p.get("faq") else ""
    aside = ""
    if p.get("shot"):
        s, cap = p["shot"]
        aside = f"""<aside><div class="aside-card">{shot(s, cap)}<h3>{esc(p.get('aside_h', 'Try it in Shramlekha'))}</h3>
<p style="color:var(--muted);font-size:15.5px">{esc(p.get('aside_p', 'Labour attendance, upad and payroll in one free app. Works offline, in Hindi, Gujarati and English.'))}</p>
<a class="btn btn-primary" style="width:100%" href="{BASE}/#download">Get the app free</a></div></aside>"""
    cta = f"""<div class="cta-box"><h2 style="margin-top:0">{esc(p.get('cta_h', 'Keep your majdoor khata in Shramlekha'))}</h2>
<p>{esc(p.get('cta_p', 'Mark daily hajri, note upad, let overtime calculate itself and send salary slips on WhatsApp. Free for up to 2 projects and 10 workers each.'))}</p>
<a class="btn btn-primary" href="{HOME_PATH[lang]}#download">{get_btn}</a></div>"""
    body = f"""<main id="main">
<section class="page-hero"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb">{crumb_html}</nav>
  <span class="kicker">{esc(p['kicker'])}</span>
  <h1>{esc(p['h1'])}</h1>
  <p class="lead">{esc(p['lead'])}</p>
</div></section>
<div class="wrap article"><div class="{'split' if aside else 'narrow'}"><article>
  <div class="answer">{p['answer']}</div>
  {p['body']}
  {faq}
  {cta if kind != 'support' else ''}
  {f'<nav class="related"><h2>{related_h}</h2><ul>{related}</ul></nav>' if related else ''}
</article>{aside}</div></div>
</main>
"""
    current = "guides" if kind in ("guide", "guides") else ("support" if kind == "support" else "")
    write(path, head(lang, p["title"], p["desc"], path, ld, og_image=p.get("og"),
                     alternates=topic_cluster(p.get("pair")) or None) + header(lang, current) + body + footer(lang))
    return path


def guides_index():
    p = GUIDES_INDEX
    items = "".join(f'<a class="card reveal" href="{BASE}/guides/{g["slug"]}/">{icon(g["icon"], g.get("ic", ""))}<h3>{esc(g["h1"])}</h3>'
                    f'<p>{esc(g["desc"])}</p><span class="more">{"गाइड पढ़ें" if g.get("lang") == "hi" else "Read the guide"} →</span></a>' for g in GUIDES)
    path = f"{BASE}/guides/"
    ld = [crumbs_ld([("Shramlekha", f"{BASE}/"), ("Guides", path)]),
          {"@context": "https://schema.org", "@type": "CollectionPage", "name": p["h1"], "description": p["desc"], "inLanguage": "en-IN",
           "hasPart": [{"@type": "Article", "headline": g["h1"], "url": f"{SITE}{BASE}/guides/{g['slug']}/"} for g in GUIDES]}]
    body = f"""<main id="main">
<section class="page-hero"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="{BASE}/">Shramlekha</a> › <span>Guides</span></nav>
  <span class="kicker">{esc(p['kicker'])}</span><h1>{esc(p['h1'])}</h1><p class="lead">{esc(p['lead'])}</p>
</div></section>
<section style="padding-top:40px"><div class="wrap"><div class="grid g3">{items}</div></div></section>
</main>
"""
    write(path, head("en", p["title"], p["desc"], path, ld) + header("en", "guides") + body + footer("en"))
    return path


# ---------- United States, United Kingdom and international ----------

def market_chrome(m, region):
    home = f"{BASE}/{m['code']}/"
    nav = ""
    if region:
        nav = "".join(f'<a href="{home}#{a}">{b}</a>' for a, b in (("how", "How it works"), ("who", "Who it's for"), ("features", "Features"), ("safety", "Data safety"),
                                                   ("plans", "Plans"), ("faq", "FAQ"), ("topics", "Guides")))
    topics = "".join(f'<li><a href="{BASE}/{region}/{p["slug"]}/">{esc(p["nav"])}</a></li>' for p in TOPICS.get(region, []))
    top = f"""<a class="skip" href="#main">Skip to content</a>
{switch_bar("", "Country", None, m["lang"])}
<header class="top"><div class="wrap">
  <a class="brand" href="{home}"><img src="{BASE}/assets/icon-180.png" alt="" width="36" height="36"><span>Shramlekha<small>{esc(m['country'])}</small></span></a>
  <button class="navtoggle" aria-expanded="false" aria-controls="menu">Menu</button>
  <nav class="menu" id="menu" aria-label="Shramlekha">{nav}
    <a class="btn btn-primary btn-sm btn-get" data-cta="header" href="{home}#download">Get the app</a></nav>
</div></header>
"""
    foot = f"""<footer><div class="wrap">
  <div class="cols">
    <div><a class="brand" href="{home}"><img src="{BASE}/assets/icon-180.png" alt="" width="36" height="36"><span>Shramlekha<small>{esc(m['country'])}</small></span></a>
      <p style="margin-top:14px">{esc(m['desc'])}</p><p>Country: {country_links(m['lang'])}</p></div>
    {f'<div><h4>{"Calculators and guides"}</h4><ul>{topics}</ul></div>' if topics else ''}
    <div><h4>Help</h4><ul><li><a href="{BASE}/support/">Support</a></li><li><a href="mailto:{EMAIL}?subject=Shramlekha">{EMAIL}</a></li>
      <li><a href="{BASE}/privacy/">Privacy Policy</a></li><li><a href="{BASE}/terms/">Terms of Use</a></li></ul></div>
  </div>
  <div class="legal"><span>© {date.today().year} SAHASTRASTACK · Made in India</span><span><a href="{SITE}/">abhaykorat.com</a></span></div>
</div></footer>
<div class="installbar" data-installbar hidden>
  <img src="{BASE}/assets/icon-180.png" alt="" width="40" height="40"><span><b>Shramlekha</b><small>Free worker records app</small></span>
  <a class="btn btn-primary btn-sm" data-install data-cta="bar" href="{home}#download">Get the app</a>
</div>
<script src="{asset('site.js')}" defer></script>
</body>
</html>
"""
    return top, foot


def market_frame(m, region, title, desc, path, ld, body, alternates=None):
    key = m["code"] if m["code"] != "en" else "global"
    top, foot = market_chrome(m, region)
    write(path, head(key, title, desc, path, ld, alternates=alternates) + top + body + foot)


def market_app_ld(m):
    cur = "GBP" if m["code"] == "en-gb" else "USD"
    return {"@context": "https://schema.org", "@type": "SoftwareApplication", "@id": f"{SITE}{BASE}/#app", "name": "Shramlekha",
            "applicationCategory": "BusinessApplication", "operatingSystem": "iOS, watchOS", "description": m["desc"],
            "url": f"{SITE}{BASE}/{m['code']}/", "image": f"{SITE}{BASE}/assets/icon-512.png", "inLanguage": m["lang"],
            "offers": {"@type": "Offer", "name": "Free", "price": "0", "priceCurrency": cur},
            "publisher": {"@id": f"{SITE}{BASE}/#org"}, **store_ld()}


def cards(items, cols="g3"):
    return f'<div class="grid {cols}" style="margin-top:30px">' + "".join(
        f'<div class="card reveal">{icon(i, c)}<h3>{esc(h)}</h3><p>{esc(p)}</p></div>' for i, c, h, p in items) + "</div>"


def download_block(m):
    t = {"store_ios_small": "Download on the", "store_play_small": "Get it on", "soon": "Coming soon"}
    return f"""<section id="download" class="download"><div class="wrap narrow">
  <h2>Get Shramlekha</h2><p class="sub" style="margin:0 auto">Free for up to 2 projects with 10 workers each.</p>
  <div class="dlrow">{stores(t)}</div><p class="soon">{esc(m['soon'])}</p>
</div></section>
"""


def market_home(m, region):
    """The international page: what the app records, and a choice of country."""
    path = f"{BASE}/{m['code']}/"
    ld = [{"@context": "https://schema.org", "@graph": [ORG, {"@type": "WebSite", "@id": f"{SITE}{BASE}/#site", "url": f"{SITE}{BASE}/", "name": "Shramlekha"}]},
          market_app_ld(m), crumbs_ld([("Shramlekha", f"{BASE}/"), (m["country"], path)])]
    links = "".join(f'<a class="card" href="{u}" data-market="{u}"><h3>{esc(n)}</h3><p>{esc(d)}</p></a>' for u, n, d in m["countries"])
    body = f"""<main id="main">
<section class="page-hero market-hero"><div class="wrap">
  <span class="kicker">{esc(m['pill'])}</span><h1>{esc(m['h1'])}</h1><p class="lead">{esc(m['lead'])}</p>
  <div class="cta"><a class="btn btn-primary" data-install data-cta="hero" href="#download">{esc(m['cta'])}</a><a class="btn btn-ghost" href="#countries">{esc(m['cta2'])}</a></div>
  <ul class="chips">{''.join(f'<li>{esc(c)}</li>' for c in m['chips'])}</ul>
</div></section>
<section style="padding-top:30px;padding-bottom:10px"><div class="wrap narrow"><div class="lead-box"><h2 style="font-size:28px">{esc(m['def_h'])}</h2><p>{esc(m['def_p'])}</p></div></div></section>
<section id="features"><div class="wrap"><div class="center"><h2>{esc(m['feat_h'])}</h2></div>{cards(m['features'], 'g4')}</div></section>
<section id="countries" class="alt"><div class="wrap"><div class="center"><h2>Choose your country</h2></div><div class="grid g3" style="margin-top:30px">{links}</div></div></section>
""" + download_block(m) + "</main>\n"
    market_frame(m, region, m["title"], m["desc"], path, ld, body, alternates=HOME_CLUSTER)
    return path


def topic_page(region, p):
    m = MARKETS[region]
    path = f"{BASE}/{region}/{p['slug']}/"
    ld = [crumbs_ld([("Shramlekha", f"{BASE}/"), (m["country"], f"{BASE}/{m['code']}/"), (p["nav"], path)]), market_app_ld(m), faq_ld(p["faq"])]
    related = "".join(f'<li><a href="{BASE}/{region}/{q["slug"]}/">{esc(q["nav"])}</a></li>' for q in TOPICS[region] if q is not p)
    body = f"""<main id="main">
<section class="page-hero"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="{BASE}/{m['code']}/">Shramlekha {esc(m['country'])}</a> › <span>{esc(p['nav'])}</span></nav>
  <h1>{esc(p['h1'])}</h1><p class="lead">{esc(p['lead'])}</p>
</div></section>
<div class="wrap article"><div class="narrow"><article>
  {p.get('calc', '')}
  {p['body']}
  <h2 id="faq">Frequently asked questions</h2><div class="faq">{faq_html(p['faq'], False)}</div>
  <div class="cta-box"><h2 style="margin-top:0">Keep these records in Shramlekha</h2><p>Attendance, day rates, advances and payments on your phone. Free for up to 2 projects with 10 workers each.</p>
    <a class="btn btn-primary" data-cta="topic" href="{BASE}/{m['code']}/#download">{esc(m['cta'])}</a></div>
  <nav class="related"><h2>Related</h2><ul>{related}</ul></nav>
</article></div></div>
</main>
"""
    market_frame(m, region, p["title"], p["desc"], path, ld, body, alternates=topic_cluster(p["pair"]) or None)
    return path


def not_found():
    """Site-wide 404 page for GitHub Pages."""
    with open(os.path.join(ROOT_DIR, "public", "404.html"), "w", encoding="utf-8") as f:
        f.write(f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found</title><meta name="robots" content="noindex">
<style>body{{font:17px/1.6 system-ui,sans-serif;max-width:560px;margin:12vh auto;padding:0 22px;color:#14122B}}a{{color:#5B3DF5}}</style></head>
<body><h1>Page not found</h1><p>This address does not exist.</p><ul>
<li><a href="/">Abhay Korat, portfolio</a></li><li><a href="{BASE}/">Shramlekha</a> · <a href="{BASE}/hi/" lang="hi">हिन्दी</a> · <a href="{BASE}/gu/" lang="gu">ગુજરાતી</a></li>
<li><a href="/SundarkandPath/">Sundarkand Path</a></li></ul></body></html>
""")


# ---------- machine-readable files ----------

def sitemap(paths):
    """Adds the Shramlekha pages to the site-wide sitemap, keeping every other entry as it is."""
    sm = os.path.join(ROOT_DIR, "public", "sitemap.xml")
    with open(sm, encoding="utf-8") as f:
        text = f.read()
    import re
    others = [u for u in re.findall(r"<url>.*?</url>", text, flags=re.S) if f"{SITE}{BASE}/" not in u]
    ours = []
    for p in paths:
        alt = "".join(f'<xhtml:link rel="alternate" hreflang="{c}" href="{SITE}{q}"/>' for c, q in ALTERNATES.get(p, {}).items())
        ours.append(f"  <url><loc>{SITE}{p}</loc><lastmod>{TODAY}</lastmod>{alt}</url>")
    for p in ("privacy/", "terms/"):  # hand-written pages
        ours.append(f"  <url><loc>{SITE}{BASE}/{p}</loc><lastmod>2026-12-11</lastmod></url>")
    body = "\n".join(["  " + u.strip() for u in others] + ours)
    with open(sm, "w", encoding="utf-8") as f:
        f.write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
                'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + body + "\n</urlset>\n")


def llms(paths_titles):
    t = HOME["en"]
    lines = [
        "# Shramlekha (Majdoor Khata: Labour Payroll)",
        "",
        "> " + t["app_ld_desc"],
        "",
        "Key facts:",
        "- Maker: SAHASTRASTACK (India). Support: " + EMAIL,
        "- Platforms: iPhone and Apple Watch (Pro plan), coming soon to the App Store; Android later.",
        "- Markets: India (English, Hindi, Gujarati), United States and United Kingdom pages.",
        "- Languages: English, Hindi (मजदूर खाता: हाजिरी व पगार), Gujarati (મજૂર ખાતું: હાજરી અને પગાર).",
        "- Free plan: up to 2 projects and 10 workers per project. Pro removes limits and adds factory projects, voice entry, the home-screen widget, the Apple Watch app and automatic backups. Business adds AI attendance-card scanning (50 AI credits every calendar month; extra packs of 30, 90 or 270 credits at INR 299, 899, 2599) and teams. India monthly prices: Pro INR 699, Business INR 999. Other countries: shown in the App Store.",
        "- Not a statutory payroll, tax, HR compliance or clock-in system.",
        "- Works offline. Records are encrypted on the phone; backups stay on the phone or wherever the user chooses. No ads.",
        "- For: labour contractors, construction sites, factories (including Surat textile and diamond units), farmers, shops, offices, home staff, transport and events.",
        "- Features: daily attendance (hajri: present, half day, absent), overtime and shifts, extra machine pay, piece rate, advances (upad) khata, payments, balances, month-end payroll sheet, PDF salary slips shared on WhatsApp, multi-site reports, client payments and expenses, Excel export, change history, voice entry, AI card scan.",
        "",
        "## Pages",
    ]
    for p, title in paths_titles:
        lines.append(f"- [{title}]({SITE}{p})")
    lines += ["", "## Optional", f"- [Privacy Policy]({SITE}{BASE}/privacy/)", f"- [Terms of Use]({SITE}{BASE}/terms/)", ""]
    with open(os.path.join(OUT, "llms.txt"), "w", encoding="utf-8") as f:
        f.write(released("\n".join(lines)))


def manifest():
    m = {"name": "Shramlekha – Majdoor Khata", "short_name": "Shramlekha", "start_url": f"{BASE}/", "display": "browser",
         "background_color": "#F7F6FD", "theme_color": "#5B3DF5",
         "icons": [{"src": f"{BASE}/assets/icon-180.png", "sizes": "180x180", "type": "image/png"},
                   {"src": f"{BASE}/assets/icon-512.png", "sizes": "512x512", "type": "image/png"}]}
    with open(os.path.join(OUT, "manifest.webmanifest"), "w", encoding="utf-8") as f:
        json.dump(m, f, ensure_ascii=False, indent=1)


def get_page():
    """/get/ sends a phone to its store (links set in site.js), or to the download section until the app is live."""
    write(f"{BASE}/get/", f"""<!doctype html>
<html lang="en-IN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Get Shramlekha</title><meta name="robots" content="noindex, follow"><link rel="canonical" href="{SITE}{BASE}/">
<link rel="icon" href="{BASE}/assets/icon-64.png"><link rel="stylesheet" href="{asset('site.css')}"></head>
<body data-get><main id="main" class="download" style="min-height:100vh;padding:80px 20px">
<div class="wrap narrow center"><img src="{BASE}/assets/icon-180.png" alt="" width="72" height="72" style="border-radius:18px">
<h1 style="font-size:28px">Shramlekha</h1><p>Opening your app store…</p>
<p><a href="{BASE}/#download">Shramlekha download</a> · <a href="{BASE}/hi/#download" lang="hi-IN">हिन्दी</a> · <a href="{BASE}/gu/#download" lang="gu-IN">ગુજરાતી</a></p></div>
</main><script src="{asset('site.js')}"></script></body></html>
""")


def store_script():
    """Keeps the store address in site.js in step with the switch in store.py."""
    p = os.path.join(OUT, "assets", "site.js")
    with open(p, encoding="utf-8") as f:
        js = f.read()
    url = APP_STORE_URL if APP_LIVE else ""
    js, n = re.subn(r'(?m)^(\s*ios: )"[^"]*"', lambda m: f'{m.group(1)}"{url}"', js, count=1)
    if n != 1:
        raise SystemExit("site.js: the iOS store line was not found")
    with open(p, "w", encoding="utf-8") as f:
        f.write(js)


def main():
    store_script()
    get_page()
    paths = []
    for lang in ("en", "hi", "gu"):
        home(lang)
        paths.append(HOME_PATH[lang])
    titles = [(HOME_PATH["en"], "Shramlekha home (English)"), (HOME_PATH["hi"], "होम (हिन्दी)"), (HOME_PATH["gu"], "હોમ (ગુજરાતી)")]
    for p in LANDINGS:
        q = article_page(p, "landing"); paths.append(q); titles.append((q, p["h1"]))
    q = guides_index(); paths.append(q); titles.append((q, "Guides for paying workers"))
    for g in GUIDES:
        q = article_page(g, "guide"); paths.append(q); titles.append((q, g["h1"]))
    q = article_page(SUPPORT, "support"); paths.append(q); titles.append((q, "Support and contact"))
    for code, name in (("en-us", "United States"), ("en-gb", "United Kingdom")):
        q = home(code); paths.append(q); titles.append((q, f"Shramlekha, {name}"))
    q = market_home(GLOBAL, None); paths.append(q); titles.append((q, "Shramlekha, International"))
    for region in TOPICS:
        for t in TOPICS[region]:
            q = topic_page(region, t); paths.append(q); titles.append((q, f"{t['h1']} ({MARKETS[region]['country']})"))
    not_found()
    sitemap(paths)
    llms(titles)
    manifest()
    os.makedirs(os.path.join(OUT, "assets", "templates"), exist_ok=True)
    for name, text in TEMPLATES.items():
        with open(os.path.join(OUT, "assets", "templates", name), "w", encoding="utf-8-sig") as f:
            f.write(text)
    print(f"Built {len(paths)} pages into {OUT}")


if __name__ == "__main__":
    main()
