import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';
const cards=[
  {
    "slug": "kisisel-bakim/_kategori",
    "topic": "Ürün rehberleri",
    "title": "Kişisel Bakım"
  },
  {
    "slug": "evcil-hayvan/_kategori",
    "topic": "Ürün rehberleri",
    "title": "Evcil Hayvan"
  },
  {
    "slug": "hobi/basili-kitap-alirken",
    "topic": "Alışveriş rehberi",
    "title": "Basılı Kitap Alırken Nelere Dikkat Edilmeli?"
  },
  {
    "slug": "hobi/kutu-oyunu-alirken",
    "topic": "Alışveriş rehberi",
    "title": "Kutu Oyunu Alırken Nelere Dikkat Edilmeli?"
  },
  {
    "slug": "hobi/yapboz-alirken",
    "topic": "Alışveriş rehberi",
    "title": "Yapboz Alırken Nelere Dikkat Edilmeli?"
  },
  {
    "slug": "hobi/ajanda-alirken",
    "topic": "Alışveriş rehberi",
    "title": "Ajanda Alırken Nelere Dikkat Edilmeli?"
  },
  {
    "slug": "teknoloji/oyun-konsolu-alirken",
    "topic": "Alışveriş rehberi",
    "title": "Oyun Konsolu Alırken Nelere Dikkat Edilmeli?"
  },
  {
    "slug": "kisisel-bakim/sac-kurutma-makinesi-alirken",
    "topic": "Alışveriş rehberi",
    "title": "Saç Kurutma Makinesi Alırken Nelere Dikkat Edilmeli?"
  },
  {
    "slug": "kisisel-bakim/tiras-makinesi-alirken",
    "topic": "Alışveriş rehberi",
    "title": "Tıraş Makinesi Alırken Nelere Dikkat Edilmeli?"
  },
  {
    "slug": "evcil-hayvan/kopek-yatagi-alirken",
    "topic": "Alışveriş rehberi",
    "title": "Köpek Yatağı Alırken Nelere Dikkat Edilmeli?"
  },
  {
    "slug": "evcil-hayvan/kedi-tirmalama-tahtasi-alirken",
    "topic": "Alışveriş rehberi",
    "title": "Kedi Tırmalama Tahtası Alırken Nelere Dikkat Edilmeli?"
  },
  {
    "slug": "ev-yasam/serit-metre-alirken",
    "topic": "Alışveriş rehberi",
    "title": "Şerit Metre Alırken Nelere Dikkat Edilmeli?"
  },
  {
    "slug": "kategoriler",
    "topic": "Nelere Dikkat",
    "title": "Tüm alışveriş kategorileri"
  }
];
for(const {slug,title,topic} of cards){
  await mkdir("public/og/"+slug.split("/")[0],{recursive:true});
  const lines=[''];
  for(const word of title.split(' ')){
    if(lines.at(-1).length+word.length>26) lines.push('');
    lines[lines.length-1]=(lines.at(-1)+' '+word).trim();
  }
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
  await sharp(Buffer.from(svg)).png({palette:true}).toFile('public/og/'+slug+'.png');
}
