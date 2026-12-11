#!/usr/bin/env python3
"""Main menu change, December 11, 2026 (Brad's request).

- The "Coaches" tab in the main menu becomes "Magazine", linked to the most recent
  Golf Achievement Magazine issue (opens in a new tab).
- "Coaches" moves into the More menu, at the end of the Coaching column.

Safe to run more than once: pages already changed are left alone. When a new issue
comes out, change MAG below and run it again; the Magazine tab follows.
Run build-sri.py afterwards, then commit and push.

    python3 bradpluthgolf-site/tools/menu-magazine.py
"""
import glob, os, re

MAG = 'https://claude.ai/artifact/7YrQXWGGW7vkmGepxnCRia'  # Issue No. 2, November 2026
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PAGES = sorted(glob.glob(os.path.join(HERE, 'site', 'pages', '*.html')))

TAB_OLD = re.compile(r'<a class="ga-link" href="/coaches"( style="[^"]*")>Coaches</a>')
TAB_MAG = re.compile(r'<a class="ga-link" href="[^"]*" target="_blank" rel="noopener" data-ga="magazine"( style="[^"]*")>Magazine</a>')
MORE = re.compile(r'(<details class="ga-more">.*?</details>)', re.S)

changed = 0
for path in PAGES:
    src = open(path, encoding='utf-8').read()
    new = TAB_OLD.sub(lambda m: f'<a class="ga-link" href="{MAG}" target="_blank" rel="noopener" data-ga="magazine"{m.group(1)}>Magazine</a>', src, count=1)
    new = TAB_MAG.sub(lambda m: f'<a class="ga-link" href="{MAG}" target="_blank" rel="noopener" data-ga="magazine"{m.group(1)}>Magazine</a>', new, count=1)

    def add_coaches(m):
        block = m.group(1)
        if 'href="/coaches"' in block:
            return block
        return block.replace('<a href="/golf-schools">Golf schools</a></div>',
                             '<a href="/golf-schools">Golf schools</a><a href="/coaches">Coaches</a></div>', 1)
    new = MORE.sub(add_coaches, new, count=1)

    if new != src:
        open(path, 'w', encoding='utf-8').write(new)
        changed += 1

# Check every page that has the main menu
problems = []
for path in PAGES:
    s = open(path, encoding='utf-8').read()
    if 'aria-label="Main"' not in s:
        continue
    nav = re.search(r'<nav aria-label="Main".*?</nav>', s, re.S).group(0)
    more = MORE.search(nav)
    top = nav[:more.start()] if more else nav
    if 'href="/coaches"' in top or '>Magazine</a>' not in top or not more or 'href="/coaches"' not in more.group(1):
        problems.append(os.path.basename(path))
print(f'{changed} page files changed; {len(PAGES)} checked; problems: {problems or "none"}')
