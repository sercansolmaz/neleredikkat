import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
import { POSTS } from '../src/data/posts.ts';

await mkdir('public/og/blog',{recursive:true});
for(const {slug,title,topic} of [...POSTS,{slug:'index',title:'Alışveriş blogu ve ürün karşılaştırmaları',topic:'Blog'}]){
  const lines=[''];
  for(const word of title.split(' ')){
    if(lines.at(-1).length+word.length>26) lines.push('');
    lines[lines.length-1]=(lines.at(-1)+' '+word).trim();
  }
  if(lines.length>4)throw new Error(slug);
  const escape = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
    <rect width="1200" height="630" fill="#082f2c"/>
    <circle cx="1110" cy="474" r="240" fill="#09433b"/>
    <circle cx="1110" cy="474" r="186" fill="#0b5c4e"/>
    <path d="M1010 464l55 55 114-131" stroke="#6ee7b7" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <g font-family="Arial, sans-serif" font-weight="bold">
    <text x="76" y="96" font-size="39" fill="#6ee7b7">Nelere Dikkat</text>
    ${lines.map((l,i)=>`<text x="76" y="${220+i*78}" font-size="61" fill="#ffffff">${escape(l)}</text>`).join('')}
    <text x="76" y="564" fill="#b0e6d0" font-size="30">${escape(topic)}  /  neleredikkat.com</text>
    </g></svg>`;
  await sharp(Buffer.from(svg)).png({palette:true}).toFile('public/og/blog/'+slug+'.png');
}
