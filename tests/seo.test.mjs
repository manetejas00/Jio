import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {site, pageInfo, indexablePaths, pageMetadata} from '../src/lib/site.ts';

test('every page has a unique official canonical and share metadata', () => {
  const titles = new Set();
  const descriptions = new Set();
  for (const path of Object.keys(pageInfo)) {
    const metadata = pageMetadata(path);
    const canonical = site.url + (path === '/' ? '' : path);
    assert.equal(metadata.alternates.canonical, canonical);
    assert.equal(metadata.openGraph.url, canonical);
    assert.equal(metadata.openGraph.title, metadata.title.absolute);
    assert.equal(metadata.twitter.description, metadata.description);
    assert.match(metadata.openGraph.images[0].url, /^https:\/\/jiomarketing\.in\//);
    assert.ok(metadata.description.length > 60);
    titles.add(metadata.title.absolute); descriptions.add(metadata.description);
  }
  assert.equal(titles.size, Object.keys(pageInfo).length);
  assert.equal(descriptions.size, Object.keys(pageInfo).length);
});

test('placeholder, cart and account previews remain noindex and out of the sitemap', () => {
  for (const [path, page] of Object.entries(pageInfo)) {
    assert.equal(pageMetadata(path).robots.index, page.index);
    assert.equal(indexablePaths.includes(path), page.index);
  }
  assert.equal(indexablePaths.length, 8);
  assert.ok(!indexablePaths.includes('/detail'));
});

test('staging configuration disables indexing for every page', () => {
  const child = spawnSync(process.execPath, ['--input-type=module', '-e', `
    const {pageInfo,pageMetadata,indexingEnabled} = await import('./src/lib/site.ts');
    if(indexingEnabled || Object.keys(pageInfo).some(path=>pageMetadata(path).robots.index)) process.exit(1);
  `], {cwd: process.cwd(), env: {...process.env, SITE_INDEXABLE: 'false'}, encoding: 'utf8'});
  assert.equal(child.status, 0, child.stderr);
});
