#!/usr/bin/env python3
"""Write integrity hashes for the site files into ga-loader.js, then print the one-line Body tracking code.

Run after any change to site/css, site/js or site/pages, then commit, push, and use the printed line
(with the new commit) in GoHighLevel. The loader checks these hashes only when it is loaded from a URL
pinned to one 40-character commit, because a commit's files never change.

    python3 bradpluthgolf-site/build-sri.py [COMMIT]
"""
import base64, glob, hashlib, json, os, re, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, 'site')
LOADER = os.path.join(HERE, 'ga-loader.js')


def sri(path):
    with open(path, 'rb') as f:
        return 'sha384-' + base64.b64encode(hashlib.sha384(f.read()).digest()).decode()


files = ['css/fonts.css', 'css/site.css', 'css/old.css', 'js/site.js']
files += sorted('pages/' + os.path.basename(p) for p in glob.glob(os.path.join(SITE, 'pages', '*.html')))
table = {p: sri(os.path.join(SITE, p)) for p in files}

src = open(LOADER, encoding='utf-8').read()
new = re.sub(r'/\*SRI\*/.*?/\*/SRI\*/', '/*SRI*/' + json.dumps(table, separators=(',', ':')) + '/*/SRI*/', src, count=1, flags=re.S)
if new == src and '/*SRI*/' not in src:
    sys.exit('SRI marker not found in ga-loader.js')
open(LOADER, 'w', encoding='utf-8').write(new)
print(f'{len(table)} file hashes written to ga-loader.js')
print('ga-loader.js integrity:', sri(LOADER))
if len(sys.argv) > 1:
    c = sys.argv[1]
    print('\nBody tracking code line:')
    print(f'<script src="https://cdn.jsdelivr.net/gh/pluthb-tech/Pluth-AIMomentumLabs@{c}/bradpluthgolf-site/ga-loader.js" '
          f'integrity="{sri(LOADER)}" crossorigin="anonymous"></script>')
