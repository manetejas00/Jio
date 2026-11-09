#!/usr/bin/env python3
"""Generate a square favicon from the complete original logo, without cropping/stretching."""
from PIL import Image
from pathlib import Path
import json
source=Image.open('public/brand/jio-marketing-logo-transparent.png').convert('RGBA')
original=Image.open('src/app/icon.png').size
source.thumbnail((176,176),Image.Resampling.LANCZOS)
canvas=Image.new('RGBA',(192,192),'#04050c')
canvas.alpha_composite(source,((192-source.width)//2,(192-source.height)//2))
canvas.save('src/app/icon.png',optimize=True)
report={'beforeDimensions':original,'afterDimensions':[192,192],'bytes':Path('src/app/icon.png').stat().st_size,'originalLogoUnchanged':True,'method':'Full-logo aspect-preserving resize, centered on the existing dark brand color'}
Path('docs/audit-data/after/favicon-optimization.json').write_text(json.dumps(report,indent=2))
print(json.dumps(report,indent=2))
