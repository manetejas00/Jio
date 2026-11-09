#!/usr/bin/env python3
"""Losslessly package existing fonts as WOFF2. Requires fonttools[woff]."""
from pathlib import Path
from fontTools.ttLib import TTFont
import json

pairs=[
 ('src/assets/fonts/fraunces/Fraunces-VariableFont_SOFTWONKopszwght.ttf','src/assets/fonts/fraunces/Fraunces-Variable.woff2'),
 ('src/assets/fonts/onest/onest-400.ttf','public/fonts/onest-400.woff2'),
 ('src/assets/fonts/onest/onest-500.ttf','public/fonts/onest-500.woff2'),
]
report=[]
for source,destination in pairs:
 font=TTFont(source); original_glyphs=font.getGlyphOrder(); font.flavor='woff2';font.save(destination)
 assert TTFont(destination).getGlyphOrder()==original_glyphs
 report.append({'source':source,'output':destination,'sourceBytes':Path(source).stat().st_size,'outputBytes':Path(destination).stat().st_size,'glyphsPreserved':len(original_glyphs)})
Path('docs/audit-data/after/font-optimization.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
