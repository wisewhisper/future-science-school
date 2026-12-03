from pathlib import Path
from collections import Counter
from html.parser import HTMLParser
import json, re, subprocess
from urllib.parse import urlsplit
root = Path(__file__).resolve().parents[1]
js = (root/'integration/lab-bridge.js').read_text(encoding='utf-8')
items = json.loads(re.search(r'const SNAPSHOT=(\[.*?\]);',js,re.S).group(1))
assert len(items)==109==len({x['id'] for x in items})
assert Counter(x['kind'] for x in items)=={'실험':79,'공식':5,'전시관':9,'어플':15,'안전교육':1}
assert all(urlsplit(x['url']).scheme=='https' and urlsplit(x['url']).netloc=='wisewhisper.github.io' for x in items)
class LocalReferences(HTMLParser):
    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if name in {'href', 'src'} and value:
                url = urlsplit(value)
                if not url.scheme and not url.netloc and url.path:
                    target = self.file.parent / url.path
                    assert target.is_file() or (target / 'index.html').is_file(), (self.file, value)

for page in ['index.html', 'overview.html', 'classroom/index.html', 'classroom/examples/index.html', 'classroom/examples/standing-wave-notes.html', 'classroom/examples/student.html', 'notes/index.html', 'student/index.html', 'textbooks/index.html']:
    parser = LocalReferences()
    parser.file = root / page
    parser.feed(parser.file.read_text(encoding='utf-8'))
    parser.close()
subprocess.run(['node','--check',str(root/'integration/lab-bridge.js')],check=True)
print('PASS: 109 unique items, counts, source origin, relative paths, JavaScript syntax')
