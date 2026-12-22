import type { Metadata } from 'next';
import Link from 'next/link';
import { departments,groupCount } from '@/data/departments';
import { GUIDES } from '@/data/guides';
import DepartmentGrid from '@/components/DepartmentGrid';
import Directory from './Directory';

const title='Tüm alışveriş kategorileri ve kontrol listeleri';
const description='Telefon, kitap, oyuncak, evcil hayvan, bakım ve mutfak ürünlerinden seyahate kadar tüm rehberlere konuya göre ulaş.';
const url='https://neleredikkat.com/kategoriler/';
export const metadata:Metadata={title,description,alternates:{canonical:url},openGraph:{
  title,description,url,locale:'tr_TR',type:'website',images:['/og/kategoriler.png']
}};

export default function Categories(){
  const guides=GUIDES.filter(g=>g.status==='published');
  const catalog=departments.map(d=>({...d,groups:d.groups.map(group=>({
    title:group.title,
    guides:group.guides.map(slug=>{
      const g=guides.find(g=>g.slug===slug);
      if(!g)throw new Error('Eksik kategori bağlantısı '+slug);
      return {slug,name:g.shortTitle,href:'/'+g.categorySlug+'/'+slug+'/',terms:g.aliases.join(' ')};
    })
  }))}));
  const sections=catalog.flatMap(d=>d.groups.flatMap(g=>g.guides));
  if(sections.length!==guides.length||new Set(sections.map(g=>g.slug)).size!==guides.length)
    throw new Error('Her rehber bir kategoride bulunmalı');
  const schema={'@context':'https://schema.org','@type':'CollectionPage',name:title,url,mainEntity:{
    '@type':'ItemList',numberOfItems:guides.length,itemListElement:sections.map((g,i)=>({
      '@type':'ListItem',position:i+1,name:g.name,url:'https://neleredikkat.com'+g.href
    }))
  }};
  return <div className="max-w-7xl mx-auto py-8 px-4 sm:px-8 space-y-7">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <header className="space-y-3">
      <Link href="/" className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">← Ana sayfa</Link>
      <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Alışveriş kategorileri</h1>
      <p>{departments.length} bölüm · {groupCount} kategori · {guides.length} rehber</p>
    </header>
    <Link className="nd-go" href="/rehberler/">5.000 rehberde ara →</Link>
    <Directory catalog={catalog}><DepartmentGrid/></Directory>
  </div>;
}
