#!/usr/bin/env python3
"""Inventory active source entry points and likely dormant modules without deleting them."""
from pathlib import Path
from collections import Counter,deque
import json,re
source=Path('src');files={p.resolve():p for p in source.rglob('*') if p.is_file()}
roots=[p for p in source.rglob('*') if p.is_file() and (p.name in ['page.tsx','layout.tsx','route.ts','error.tsx','not-found.tsx','loading.tsx','robots.ts','sitemap.ts'])]
def resolve(owner,name):
    if name.startswith('@/'):base=source/name[2:]
    elif name.startswith('.'):base=owner.parent/name
    else:return None
    for p in [base,*[Path(str(base)+ext) for ext in ['.ts','.tsx','.js','.jsx','.css']],base/'index.ts',base/'index.tsx']:
        if p.is_file():return p.resolve()
    return None
seen=set();queue=deque(p.resolve() for p in roots)
while queue:
    path=queue.popleft()
    if path in seen:continue
    seen.add(path)
    if path.suffix not in ['.ts','.tsx','.js','.jsx','.css']:continue
    text=path.read_text()
    names=re.findall(r'(?:from\s+|import\s*\(\s*|import\s+)[\"\']([^\"\']+)',text)
    for name in names:
        dependency=resolve(path,name)
        if dependency:queue.append(dependency)
dormant=[str(p) for absolute,p in files.items() if p.suffix in ['.ts','.tsx','.js','.jsx','.css'] and absolute not in seen]
report={'method':'Static import/dynamic import graph, all app routes/layouts/resource handlers as roots; source review aid, not a bundler coverage proof','entryPoints':[str(p) for p in roots],'sourceFileCount':len(files),'extensions':dict(Counter(p.suffix for p in files.values())),'reachableModules':len(seen),'likelyDormantModules':sorted(dormant),'directProductionDependencies':json.loads(Path('package.json').read_text())['dependencies'],'deletionPolicy':'Dormant modules and original assets are retained; absence from this graph alone is not permission to delete.'}
Path('docs/audit-data/after/source-inventory.json').write_text(json.dumps(report,indent=2))
print(json.dumps({'sourceFiles':len(files),'likelyDormantModules':sorted(dormant)},indent=2))
