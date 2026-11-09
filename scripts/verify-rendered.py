#!/usr/bin/env python3
"""Check saved rendered HTML semantics without executing browser JavaScript."""
from pathlib import Path
from html.parser import HTMLParser
import json

class Semantics(HTMLParser):
    def __init__(self):
        super().__init__();self.ids=set();self.tabs=[];self.panels=[];self.fields=[];self.labels=set();self.headings=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if a.get('id'):self.ids.add(a['id'])
        if a.get('role')=='tab':self.tabs.append({'tag':tag,**a})
        if a.get('role')=='tabpanel':self.panels.append(a)
        if tag in ['input','select','textarea'] and a.get('type')!='hidden':self.fields.append(a)
        if tag=='label' and a.get('for'):self.labels.add(a['for'])
        if tag in ['h1','h2','h3','h4','h5','h6']:self.headings.append(int(tag[1]))

results=[]
for file in sorted(Path('docs/audit-data/after/html').glob('*.html')):
    p=Semantics();p.feed(file.read_text());errors=[]
    for tab in p.tabs:
        if tab['tag']!='button':errors.append('Tab is not a native button')
        if tab.get('aria-controls') not in p.ids:errors.append('Unresolved tab panel')
    for panel in p.panels:
        if panel.get('aria-labelledby') not in p.ids:errors.append('Unresolved panel label')
    for field in p.fields:
        if field.get('id') not in p.labels:errors.append('Missing explicit field label')
    previous=0
    for level in p.headings:
        if previous and level>previous+1:errors.append(f'Heading skip: {previous} to {level}')
        previous=level
    assert not errors,(str(file),errors)
    results.append({'file':str(file),'tabs':len(p.tabs),'fields':len(p.fields),'headingHierarchy':True,'errors':errors})
Path('docs/audit-data/after/rendered-semantics.json').write_text(json.dumps(results,indent=2))
print(f'Rendered semantics passed for {len(results)} routes')

# Contrast of shared solid text/background tokens; not a pixel or composite-background audit.
def luminance(color):
    v=[int(color[i:i+2],16)/255 for i in (1,3,5)]
    linear=[c/12.92 if c<=0.04045 else ((c+0.055)/1.055)**2.4 for c in v]
    return sum(c*w for c,w in zip(linear,[.2126,.7152,.0722]))
pairs=[('body','#b9becf','#04050c'),('headings','#eef0f6','#04050c'),('muted','#9ba2b6','#0d1019'),('accent','#95afff','#04050c'),('primary button','#2f2f33','#ffffff')]
contrast=[]
for name,foreground,background in pairs:
    a,b=sorted([luminance(foreground),luminance(background)]);ratio=(b+.05)/(a+.05)
    contrast.append({'name':name,'foreground':foreground,'background':background,'ratio':round(ratio,2),'AA_normal_text':ratio>=4.5})
assert all(pair['AA_normal_text'] for pair in contrast)
Path('docs/audit-data/after/token-contrast.json').write_text(json.dumps(contrast,indent=2))
print('Five shared solid-color contrast checks passed')
