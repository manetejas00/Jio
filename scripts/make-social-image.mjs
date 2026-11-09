/** Generate the static share card using existing React/Next dependencies. Run with Node 24. */
import {createElement as h} from 'react';
import {ImageResponse} from 'next/og.js';
import {readFile,writeFile,mkdir} from 'node:fs/promises';
const logo=await readFile('public/brand/jio-marketing-logo-transparent.png');
const font=await readFile('src/assets/fonts/onest/onest-400.ttf');
const card=h('div',{style:{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between',padding:72,background:'#04050c',color:'#eef0f6',fontFamily:'Onest'}},
  h('img',{src:`data:image/png;base64,${logo.toString('base64')}`,width:174,height:97,alt:'JIO Marketing'}),
  h('div',{style:{display:'flex',flexDirection:'column',gap:20}},h('div',{style:{fontSize:66,letterSpacing:-3}},'Clear strategy. Purposeful content.'),h('div',{style:{fontSize:28,color:'#95afff'}},'SEO · Social media · Content · Paid campaigns')),
  h('div',{style:{display:'flex',fontSize:22,color:'#b9becf'}},'jiomarketing.in'));
const response=new ImageResponse(card,{width:1200,height:630,fonts:[{name:'Onest',data:font,style:'normal',weight:400}]});
await mkdir('public/social',{recursive:true});
await writeFile('public/social/jio-marketing-social.png',Buffer.from(await response.arrayBuffer()));
console.log('Generated public/social/jio-marketing-social.png (1200 × 630)');
