from pathlib import Path
from collections import Counter
import json, re, subprocess
from urllib.parse import urlsplit
root = Path(__file__).resolve().parents[1]
js = (root/'integration/lab-bridge.js').read_text(encoding='utf-8')
items = json.loads(re.search(r'const SNAPSHOT=(\[.*?\]);',js,re.S).group(1))
assert len(items)==109==len({x['id'] for x in items})
assert Counter(x['kind'] for x in items)=={'실험':79,'공식':5,'전시관':9,'어플':15,'안전교육':1}
assert all(urlsplit(x['url']).scheme=='https' and urlsplit(x['url']).netloc=='wisewhisper.github.io' for x in items)
for file in [root/'index.html',root/'classroom/index.html']:
    for ref in re.findall(r'(?:href|src)="([^"]+)"',file.read_text(encoding='utf-8')):
        if not ref.startswith(('https://','#','http://')): assert (file.parent/ref).is_file(),ref
subprocess.run(['node','--check',str(root/'integration/lab-bridge.js')],check=True)
print('PASS: 109 unique items, counts, source origin, relative paths, JavaScript syntax')
