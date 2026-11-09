#!/usr/bin/env python3
"""Verify release-specific headers and legacy redirects against a running build."""
import argparse,json
from pathlib import Path
from urllib.request import Request,build_opener,HTTPRedirectHandler
from urllib.error import HTTPError
class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self,*args,**kwargs):return None
ap=argparse.ArgumentParser();ap.add_argument('--base-url',default='http://127.0.0.1:4101');args=ap.parse_args();base=args.base_url.rstrip('/')
opener=build_opener(NoRedirect());checks=[]
for path,destination in [('/detail?study=seo','/work?study=seo'),('/opengraph-image','/social/jio-marketing-social.png')]:
    try:response=opener.open(base+path)
    except HTTPError as error:response=error
    assert response.code==308,(path,response.code)
    assert response.headers['Location'].endswith(destination),(path,response.headers['Location'])
    checks.append({'path':path,'status':response.code,'location':response.headers['Location']})
with build_opener().open(Request(base+'/',headers={'Host':'test2.avinyacarefoundation.org'})) as response:
    headers={k.lower():v for k,v in response.headers.items()}
assert headers.get('x-robots-tag')=='noindex, nofollow',headers
checks.append({'stagingHost':'test2.avinyacarefoundation.org','xRobotsTag':headers['x-robots-tag']})
Path('docs/audit-data/after/release-checks.json').write_text(json.dumps(checks,indent=2))
print(json.dumps(checks,indent=2))
