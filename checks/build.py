"""Compile the maintained workbench into the same standalone file used by Pages."""
import json
import os
import re
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
data=lambda name: json.loads((ROOT/'data'/name).read_text())
knowledge=data('knowledge.json')
assets=data('assets.json')
ids=set()
for item in assets:
    keys={field[0] for field in item['fields']}
    if item['id'] in ids or item['source'] not in knowledge['docs'] or keys!=set(re.findall(r'\{\{(\w+)\}\}',item['template'])):
        raise ValueError(f'Invalid catalog asset: {item["id"]}')
    ids.add(item['id'])
def script(value):
    return '<script>\n'+value.replace('</script','<\\/script')+'\n</script>\n'
def literal(value):
    return json.dumps(value,ensure_ascii=False).replace('<','\\u003c')
vendor=''.join(path.read_text() for path in sorted((ROOT/'vendor').glob('runtime-*.txt')))
base=(ROOT/'src/index.html').read_text()
assert base.count('<!-- ZHIYAN_SCRIPTS -->')==1
embedded=script(f'const ZH_KB={literal(knowledge)};\nconst ZH_ASSETS={literal(assets)};')
app=script('\n'.join((ROOT/'src'/name).read_text() for name in ('workbench.js','connections.js')))
directory=ROOT/'_site'
directory.mkdir(exist_ok=True)
(directory/'index.html').write_text(base.replace('<!-- ZHIYAN_SCRIPTS -->',vendor+embedded+app))
(directory/'.nojekyll').touch()
print(f'{len(knowledge["docs"])} documents indexed, {len(assets)} templates; Pages/offline output ready')
