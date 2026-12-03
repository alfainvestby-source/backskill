"""Build spec.json and index.html from spec_data.py.  Run: python3 build.py"""
import json, pathlib, re
import spec_data as S

here = pathlib.Path(__file__).parent
keys = ["META", "POSITIONING", "LOCALES", "SLUGS", "SLUG_COLS", "PERSONAS", "QUESTIONS", "NAV", "NAV_TOP", "FOOTER", "FOOTER_BOTTOM",
        "COMPONENTS", "COMPONENT_MAP", "ASTRYX", "FAQ", "FACTS", "PAGES", "ROLES_TABLE", "GUIDES", "GLOSSARY", "LAUNCH", "HOME_I18N",
        "TECH", "CMS_MODEL", "ACCEPTANCE"]
spec = {k.lower(): getattr(S, k) for k in keys}
(here / "spec.json").write_text(json.dumps(spec, ensure_ascii=False, indent=1))

tpl = (here / "template.html").read_text()
data = json.dumps(spec, ensure_ascii=False).replace("</", "<\\/")
html = tpl.replace("/*SPEC*/null", data)
(here / "index.html").write_text(html)

# sanity checks the developer build should also enforce
titles = [(p["id"], l, t) for p in S.PAGES for l, t in p["title"].items() if "{" not in t]
long_titles = [(i, l, len(t)) for i, l, t in titles if len(t) > 60]
print("pages", len(S.PAGES), "| titles checked", len(titles), "| over 60 chars:", long_titles or "none")
print("spec.json", (here / "spec.json").stat().st_size, "bytes | index.html", (here / "index.html").stat().st_size, "bytes")
