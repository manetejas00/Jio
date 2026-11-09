#!/usr/bin/env python3
"""Dependency-free HTTP audit of an already running production build.
Usage: python3 scripts/audit.py --base-url http://127.0.0.1:4100 --stage before
"""
import argparse, concurrent.futures, gzip, hashlib, json, re, time
from html.parser import HTMLParser
from pathlib import Path
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError, URLError
from urllib.parse import urljoin, urlsplit, unquote, parse_qs
from xml.etree import ElementTree

ROUTES=['/','/about','/services','/work','/process','/contact','/privacy','/style','/shop','/cart','/account','/account/orders','/account/address','/account/password','/account/wishlist']
INDEXABLE=ROUTES[:8]
class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.meta={}; self.links=[]; self.images=[]; self.scripts=[]; self.schema=[]; self.headings=[]; self.title=''; self.lang=''; self.ids=[]; self.forms=[]
        self.hidden=0; self.capture=None; self.script=None; self.text=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if a.get('id'): self.ids.append(a['id'])
        if tag=='html': self.lang=a.get('lang','')
        if tag=='meta': self.meta.setdefault(a.get('name',a.get('property','')),[]).append(a.get('content',''))
        if tag=='link' and a.get('rel')=='canonical': self.canonical=a.get('href')
        if tag=='link' and a.get('rel') in ['stylesheet','preload','manifest','icon']: self.links.append({'tag':tag,**a})
        if tag=='a': self.links.append({'tag':tag,**a})
        if tag=='img': self.images.append(a)
        if tag in ['input','select','textarea','label']: self.forms.append({'tag':tag,**a})
        if tag=='title' or re.fullmatch(r'h[1-6]',tag): self.capture={'tag':tag,'text':''}
        if tag in ['script','style']: self.hidden+=1
        if tag=='script':
            self.script={'attrs':a,'text':''}
            if a.get('src'): self.scripts.append(a['src'])
    def handle_data(self,data):
        if self.script is not None: self.script['text']+=data
        if self.capture is not None: self.capture['text']+=data
        if not self.hidden: self.text.append(data)
    def handle_endtag(self,tag):
        if self.capture and self.capture['tag']==tag:
            value=' '.join(self.capture['text'].split())
            if tag=='title': self.title=value
            else: self.headings.append({'level':int(tag[1]),'text':value})
            self.capture=None
        if tag=='script' and self.script is not None:
            if self.script['attrs'].get('type')=='application/ld+json':
                try: self.schema.append(json.loads(self.script['text']))
                except json.JSONDecodeError: self.schema.append({'invalidJSON':True})
            self.script=None
        if tag in ['script','style']: self.hidden=max(0,self.hidden-1)

def fetch(url,method='GET'):
    started=time.perf_counter()
    try:
        response=build_opener().open(Request(url,method=method,headers={'User-Agent':'JIO-Local-Audit/1.0','Accept-Encoding':'gzip'}),timeout=30)
    except HTTPError as e: response=e
    except (URLError,TimeoutError,OSError) as e: return {'url':url,'status':0,'error':str(e),'headers':{},'body':b''}
    data=response.read() if method=='GET' else b''
    headers={k.lower():v for k,v in response.headers.items()}
    transfer=len(data)
    if headers.get('content-encoding')=='gzip': data=gzip.decompress(data)
    return {'url':response.url,'status':response.status,'headers':headers,'body':data,'transferBytes':transfer,'bodyBytes':len(data),'elapsedMs':round((time.perf_counter()-started)*1000,1)}

def main():
    ap=argparse.ArgumentParser(description=__doc__); ap.add_argument('--base-url',default='http://127.0.0.1:4100'); ap.add_argument('--expected-origin',default='https://jiomarketing.in'); ap.add_argument('--stage',default='after'); ap.add_argument('--output',default='docs/audit-data'); ap.add_argument('--assert-clean',action='store_true'); args=ap.parse_args()
    base=args.base_url.rstrip('/'); origin=args.expected_origin.rstrip('/'); out=Path(args.output)/args.stage; out.mkdir(parents=True,exist_ok=True)
    pages=[]; issues=[]; assets=set(); internal=set(); external=set(); parsers={}
    def issue(route,code,severity,detail): issues.append({'route':route,'code':code,'severity':severity,'detail':detail})
    for route in ROUTES:
        r=fetch(base+route); raw=r.pop('body'); text=raw.decode('utf8','replace'); p=Page(); p.feed(text); parsers[route]=p
        (out/'html').mkdir(exist_ok=True); (out/'html'/('index' if route=='/' else route.strip('/').replace('/','-'))).with_suffix('.html').write_text(text)
        meta={k:v[-1] for k,v in p.meta.items()}; canonical=getattr(p,'canonical',None); noindex='noindex' in meta.get('robots','').lower()
        item={'route':route,**r,'title':p.title,'meta':meta,'canonical':canonical,'lang':p.lang,'headings':p.headings,'schema':p.schema,'images':p.images,'wordCount':len(' '.join(p.text).split()),'formFields':p.forms,'scriptSources':p.scripts}
        pages.append(item)
        if r['status']!=200: issue(route,'route-status','high',str(r['status']))
        if route in INDEXABLE:
            expected=origin+('' if route=='/' else route)
            if canonical!=expected and not (route=='/' and canonical==origin+'/'): issue(route,'canonical','high',f'{canonical} != {expected}')
            if noindex: issue(route,'indexability','high','Public page is noindex')
            for name,value in [('title',p.title),('description',meta.get('description')),('robots',meta.get('robots')),('og:title',meta.get('og:title')),('og:description',meta.get('og:description')),('og:url',meta.get('og:url')),('og:image',meta.get('og:image')),('twitter:title',meta.get('twitter:title')),('twitter:description',meta.get('twitter:description')),('twitter:image',meta.get('twitter:image'))]:
                if not value: issue(route,'metadata-'+name,'medium','Missing '+name)
            if meta.get('og:url')!=expected and not (route=='/' and meta.get('og:url')==origin+'/'): issue(route,'social-url','high',str(meta.get('og:url')))
            if not p.schema: issue(route,'structured-data','medium','No JSON-LD in HTML')
            for schema in p.schema:
                graph=schema.get('@graph',[])
                if schema.get('invalidJSON') or schema.get('@context')!='https://schema.org' or not graph:
                    issue(route,'schema-json','high','Invalid or missing Schema.org graph');continue
                ids=[node.get('@id') for node in graph]
                if len(ids)!=len(set(ids)): issue(route,'schema-duplicate-id','medium','Duplicate node IDs')
                types={node.get('@type') for node in graph}
                if not {'Organization','WebSite'}.issubset(types) or not types.intersection({'WebPage','AboutPage','ContactPage'}): issue(route,'schema-entities','medium','Required business, website and page entities missing')
                if route!='/' and 'BreadcrumbList' not in types: issue(route,'schema-breadcrumb','medium','Missing breadcrumb graph')
                for node in graph:
                    if node.get('@type')=='Service':
                        if node.get('provider',{}).get('@id') not in ids: issue(route,'schema-provider','medium','Service provider is unresolved')
                        visible=' '.join(p.text)
                        if node.get('description','') not in visible: issue(route,'schema-visible-copy','medium',node.get('name',''))
                    for forbidden in ['aggregateRating','review','award','foundingDate','address','telephone','sameAs','areaServed']:
                        if forbidden in node: issue(route,'unverified-schema-detail','high',forbidden)
        elif not noindex: issue(route,'preview-indexable','high','Preview should be noindex')
        if len([h for h in p.headings if h['level']==1])!=1: issue(route,'h1','medium','Expected exactly one H1')
        if not p.lang.startswith('en'): issue(route,'language','medium',p.lang)
        if 'viewport' not in meta: issue(route,'viewport','medium','Missing viewport')
        if 'user-scalable=no' in meta.get('viewport',''): issue(route,'viewport-zoom','high','Zoom disabled')
        for img in p.images:
            if 'alt' not in img: issue(route,'image-alt','medium',img.get('src',''))
            if not img.get('width') or not img.get('height'): issue(route,'image-dimensions','medium',img.get('src',''))
            if img.get('src'): assets.add(urljoin(base,img['src']))
        ids=set(p.ids)
        if len(ids)!=len(p.ids): issue(route,'duplicate-ids','medium','Duplicate HTML IDs')
        for link in p.links:
            href=link.get('href','')
            if not href or href.startswith(('mailto:','tel:','javascript:','data:')): continue
            u=urlsplit(urljoin(base+route,href)); internal_host=u.netloc in [urlsplit(base).netloc,urlsplit(origin).netloc]
            if not internal_host: external.add(href); continue
            path=u.path or '/'
            if link['tag']=='a':
                internal.add(path)
                if u.fragment and '=' not in u.fragment and path==route and unquote(u.fragment) not in ids: issue(route,'broken-fragment','medium',href)
            elif link.get('rel') in ['stylesheet','preload','icon']: assets.add(base+path+('?' + u.query if u.query else ''))
        for script in p.scripts: assets.add(urljoin(base,script))
    # Check every distinct linked internal path, including redirects; exclude query/fragment variants.
    links=[]
    for route in sorted(internal):
        r=fetch(base+route,'HEAD'); r.pop('body'); links.append({'route':route,**r})
        if r['status']>=400 or not r['status']: issue(route,'broken-link','high',str(r['status']))
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        asset_results=list(pool.map(lambda u:fetch(u,'HEAD'),sorted(assets)))
    for item in asset_results:
        item.pop('body',None)
        if item['status']>=400 or not item['status']: issue(item['url'],'broken-asset','high',str(item['status']))
    files={}
    for path in ['/robots.txt','/sitemap.xml','/llms.txt','/manifest.webmanifest']:
        r=fetch(base+path); body=r.pop('body').decode('utf8','replace'); files[path]={**r,'text':body}
    if files['/sitemap.xml']['status']==200:
        locs=[x.text for x in ElementTree.fromstring(files['/sitemap.xml']['text']).iter() if x.tag.endswith('}loc')]
        for loc in locs:
            route=urlsplit(loc).path.rstrip('/') or '/'
            if not loc.startswith(origin+'/') and loc!=origin: issue('/sitemap.xml','sitemap-origin','high',loc)
            if route not in INDEXABLE: issue('/sitemap.xml','sitemap-noncanonical','high',loc)
        if len(locs)!=len(INDEXABLE): issue('/sitemap.xml','sitemap-coverage','medium',f'{len(locs)} versus {len(INDEXABLE)} expected')
    else: issue('/sitemap.xml','sitemap-missing','high','Sitemap is missing')
    if origin not in files['/robots.txt']['text']: issue('/robots.txt','robots-origin','high','Official sitemap origin absent')
    for field in ['title','description']:
        values=[(p['route'],p['title'] if field=='title' else p['meta'].get('description')) for p in pages if p['route'] in INDEXABLE]
        for value in {v for _,v in values}:
            routes=[r for r,v in values if v==value]
            if len(routes)>1: issue(','.join(routes),'duplicate-'+field,'medium',str(value))
    unknown=fetch(base+'/audit-not-a-real-page'); unknown.pop('body'); files['404']=unknown
    detail=fetch(base+'/detail?study=seo'); detail.pop('body'); files['legacyDetail']=detail
    for path in ['/.env','/.git/config']:
        probe=fetch(base+path,'HEAD');probe.pop('body');files[path]=probe
        if probe['status'] not in [403,404]: issue(path,'sensitive-path','high',str(probe['status']))
    social_path=urlsplit(pages[0]['meta'].get('og:image','/opengraph-image')).path
    social=fetch(base+social_path); image_bytes=social.pop('body'); files['socialImage']={**social,'sha256':hashlib.sha256(image_bytes).hexdigest()}
    if social['status']==200 and not social['headers'].get('content-type','').startswith('image/'): issue('/opengraph-image','social-image-type','medium','Not an image response')
    report={'stage' :args.stage,'baseUrl':base,'expectedOrigin':origin,'scope':'Local production HTTP audit; no field CWV or external account verification','pages':pages,'issues':issues,'internalLinks':links,'externalLinksNotFetched':sorted(external),'assets':asset_results,'files':files}
    (out/'http-audit.json').write_text(json.dumps(report,indent=2))
    print(json.dumps({'stage':args.stage,'pages':len(pages),'internalPaths':len(links),'assets':len(asset_results),'issues':len(issues),'issueCounts':{code:sum(i['code']==code for i in issues) for code in sorted({i['code'] for i in issues})}},indent=2))
    if args.assert_clean and issues: raise SystemExit(1)
if __name__=='__main__': main()
