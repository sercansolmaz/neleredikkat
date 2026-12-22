import DryerLoad from '@/components/DryerLoad';
import paths from '@/data/readingPaths.json';
import {quickBySlug} from '@/lib/catalog';
import Correction from '@/components/Correction';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ClipboardCheck, ArrowRight } from 'lucide-react';
import { POSTS, postUrl } from '@/data/posts';
import ArticleMath from '@/components/ArticleMath';
import { articleMath } from '@/data/articleMath';
import { bodies } from '@/data/postBodies';
import { GUIDES } from '@/data/guides';
import { Cards, Topic } from '@/components/BlogCards';

import stories from '@/data/stories.json';
import AffiliateLink from '@/components/AffiliateLink';
import { AMAZON_DISCLOSURE } from '@/lib/amazon';
import { getAmazonSearches } from '@/data/amazonSearches';
const examples:Record<string,string[]>=stories;
const words=(s:string)=>s.toLocaleLowerCase('tr').split(/[^a-zçğıöşü0-9]+/).filter(w=>w.length>3).map(w=>w.slice(0,5));
const sources:Record<string,string>={
  "acik-mutfak-buzdolabi-kac-db": "fridges-and-freezers",
  "kurutma-makinesi-mi-askida-kurutma-mi": "tumble-dryers",
  "kurutucuda-havlu-ve-gomlek": "tumble-dryers",
  "kurutmali-makine-mi-ayri-cihaz-mi": "tumble-dryers",
  "kurutucu-su-haznesi-mi-gider-mi": "tumble-dryers",
  "buzdolabi-net-hacim-raf-duzeni": "fridges-and-freezers",
  "derin-dondurucu-cekmeceli-mi-sandik-mi": "fridges-and-freezers",
  "buzdolabi-yillik-elektrik-farki": "fridges-and-freezers",
  "bulasik-makinesi-eco-programi": "dishwashers",
  "bulasik-makinesi-cekmeceli-mi-sepetli-mi": "dishwashers",
  "bulasik-makinesi-su-tuketimi": "dishwashers",
  "ankastre-mi-solo-bulasik-makinesi-mi": "dishwashers"
};
const site = 'https://neleredikkat.com';
type Props = {params:Promise<{slug:string}>};
export function generateStaticParams(){return POSTS.map(({slug})=>({slug}));}

async function readPost({params}:Props) {
  const {slug}=await params;
  const post=POSTS.find(p=>p.slug===slug);
  if(!post) notFound();
  return {...post,url:site+postUrl(post),image:site+'/og/blog/'+slug+'.png'};
}

const searchTitles: Record<string, string> = {
  'buzdolabi-kapidan-gecer-mi': 'Buzdolabı Kapıdan Geçer mi? Ölçü Nasıl Alınır?',
  'mutfak-planinda-bulasik-makinesini-nereye-koymali': 'Bulaşık Makinesi Nereye Konur? Kapak Açılma Alanı',
};

export async function generateMetadata(props:Props):Promise<Metadata>{
  const {slug,title:headline,description,url,topic,image,updated}=await readPost(props);
  const title=searchTitles[slug] ?? headline;
  return {
    title,description,alternates:{canonical:url},authors:[{name:'Nelere Dikkat',url:site+'/hakkimizda/'}],
    openGraph:{title,description,url,type:'article',locale:'tr_TR',siteName:'Nelere Dikkat',section:topic,
      modifiedTime:updated,images:[{url:image,width:1200,height:630,alt:title}]},
    twitter:{card:'summary_large_image',title,description,images:[image]}
  };
}

export default async function Article(props:Props){
  const post=await readPost(props);
  const {slug,title,topic,url,updated,image,description}=post;
  const body=bodies[slug];
  const guides=post.guides.map(id=>{
    const g=GUIDES.find(g=>g.status==='published'&&g.slug===id);
    if(!g) throw new Error('Eksik rehber '+id);
    return g;
  });
  const [headline,story,question]=examples[slug];
  const keywords=new Set(words([title,description,story,question,...body.table.rows.flat()].join(' ')));
  function score(s:string){return [...new Set(words(s))].filter(w=>keywords.has(w)).length}
  const panels=guides.slice(0,3).map(g=>{
    const points=[...g.importanceItems].sort((a,b)=>score(b.title+' '+b.description)-score(a.title+' '+a.description)).slice(0,2);
    const prompt=[...(g.questions??[])].sort((a,b)=>score(b.question)-score(a.question))[0];
    return {g,points,prompt,item:getAmazonSearches(g.slug)[0]};
  });
  const overlap=(p:typeof POSTS[number])=>p.guides.filter(g=>post.guides.includes(g)).length;
  const related=POSTS.filter(p=>p.slug!==slug&&(p.topic===topic||overlap(p)>0))
    .sort((a,b)=>overlap(b)-overlap(a)||Number(b.topic===topic)-Number(a.topic===topic)).slice(0,3);
  const path=paths[slug as keyof typeof paths];
  const calculation=articleMath[slug];
  const org={'@type':'Organization',name:'Nelere Dikkat',url:site+'/hakkimizda/'};
  const schema={'@context':'https://schema.org','@graph':[
    {'@type':'BlogPosting',url,mainEntityOfPage:url,headline:title,articleSection:topic,description,
     inLanguage:'tr-TR',dateModified:updated,author:org,publisher:org,image:[image],isPartOf:{'@type':'Blog',url:site+'/blog/'}},
    {'@type':'BreadcrumbList',itemListElement:['Ana sayfa','Alışveriş blogu',title].map((name,i)=>({
      '@type':'ListItem',position:i+1,name,item:[site+'/',site+'/blog/',url][i]
    }))}
  ]};
  return <div className="max-w-6xl px-4 sm:px-8 mx-auto py-9">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <nav aria-label="İçerik yolu" className="text-sm mb-7 flex gap-2"><Link href="/">Ana sayfa</Link> / <Link className="underline" href="/blog/">Alışveriş blogu</Link></nav>
    <div className="grid lg:grid-cols-[minmax(0,1fr)_280px] gap-8 lg:gap-14">
      <article>
        <Topic topic={topic}/>
        <h1 className="mt-4 font-extrabold text-3xl sm:text-5xl leading-[1.12] tracking-tight text-balance">{title}</h1>
        <p className="my-5 text-sm text-slate-600 dark:text-slate-300"><Link href="/hakkimizda/" className="font-semibold underline">Nelere Dikkat</Link> · Güncelleme <time dateTime={updated}>{new Date(updated).toLocaleDateString('tr-TR',{dateStyle:'long',timeZone:'UTC'})}</time></p>
        <p className="text-lg sm:text-xl leading-relaxed">{body.intro}</p>
        {slug==='camasir-kurutma-makinesi-kapasitesi'&&<DryerLoad/>}
        {body.sections.map(s=><section key={s.title} className="mt-8 space-y-4">
          <h2 className="font-bold text-2xl tracking-tight">{s.title}</h2>
          {s.paragraphs.map(p=><p key={p} className="sm:text-lg leading-8 text-slate-700 dark:text-slate-200">{p}</p>)}
        </section>)}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-700">
          <table className="w-full table-fixed text-left text-xs sm:text-base [overflow-wrap:anywhere]">
            <caption className="text-left p-4 font-bold text-lg">Yan yana karşılaştır</caption>
            <thead className="bg-slate-900 text-white dark:bg-slate-700">
              <tr>{['Ölçüt',...body.table.head].map(h=><th key={h} scope="col" className="px-2 py-3 sm:p-4">{h}</th>)}</tr>
            </thead>
            <tbody>{body.table.rows.map(([k,a,b])=><tr key={k} className="odd:bg-white dark:odd:bg-slate-800">
              <th scope="row" className="px-2 py-3 sm:p-4">{k}</th>
              <td className="px-2 py-3 sm:p-4">{a}</td><td className="px-2 py-3 sm:p-4">{b}</td>
            </tr>)}</tbody>
          </table>
        </div>
        <section className="mt-8 space-y-4 border-l-4 border-emerald-600 pl-5">
          <h2 className="text-2xl font-bold">{headline}</h2>
          <p className="leading-8 sm:text-lg">{story}</p>
          <label className="block font-semibold">{question}
            <textarea key={slug} autoComplete="off" rows={2} className="nd-input font-normal mt-2" placeholder="Buraya not alabilirsin. Sayfadan ayrıldığında not silinir."/>
          </label>
        </section>
        <aside className="nd-panel mt-6 space-y-3">
          <h2 className="text-xl font-bold">Kararını sınamak için</h2>
          <p>{path.tip}</p>
          {path.slugs.map(id=>{const g=quickBySlug.get(id)!;return <Link key={id} href={g.href} className="inline-block underline mr-4 font-semibold text-emerald-700 dark:text-emerald-300">{g.name} →</Link>})}
        </aside>
        {calculation&&slug!=='camasir-kurutma-makinesi-kapasitesi'&&<ArticleMath key={slug} config={calculation}/>}
        <div className="bg-emerald-100 text-emerald-950 mt-8 rounded-2xl p-6">
          <h2 className="font-bold flex items-center gap-2 mb-2"><ClipboardCheck size={20}/>Şimdi sen dene</h2>
          <p className="leading-7">{body.task}</p>
        </div>
        <section className="mt-9 space-y-6">
          <h2 className="text-2xl font-bold">Seçimi etkileyen ayrıntılar</h2>
          {panels.map(({g,points,prompt})=><div key={g.slug} className="space-y-3 leading-7">
            <h3 className="text-xl font-bold"><Link className="underline decoration-emerald-500 underline-offset-4" href={'/'+g.categorySlug+'/'+g.slug+'/'}>{g.shortTitle} ↗</Link></h3>
            {points.map(p=><p key={p.id}><strong>{p.title}</strong> — {p.description}</p>)}
            {prompt&&<div className="nd-note"><strong>{prompt.question}</strong><p>{prompt.whyItMatters}</p></div>}
          </div>)}
        </section>
        {panels.some(p=>p.item)&&<section className="mt-8 border-t pt-5 text-sm space-y-2">
          <h2 className="font-bold text-lg">Amazon’da seçenekleri incele</h2>
          <p>{AMAZON_DISCLOSURE}</p>
          {panels.map(({g,item})=>item&&<AffiliateLink key={g.slug} placement="blog" guide={g.slug} item={item} className="inline-block mr-4 underline py-2">{item.query} ↗</AffiliateLink>)}
        </section>}
      {sources[slug]&&<p className="mt-6 text-sm"><a className="underline" href={'https://energy-efficient-products.ec.europa.eu/product-list/'+sources[slug]+'_en'}>Avrupa Komisyonu · Ürün ve enerji etiketi bilgileri</a></p>}
      <Correction title={title} url={url}/>
      </article>
      <aside className="self-start lg:sticky lg:top-24 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-3xl p-5">
        <h2 className="text-xl font-bold mb-2">Kontrol listeleri</h2>
        {guides.map(g=><Link key={g.slug} className="py-4 flex items-center gap-3 justify-between border-b border-slate-200 dark:border-slate-600 last:border-0 hover:underline" href={'/'+g.categorySlug+'/'+g.slug+'/#checklist'}>
          <span className="text-sm font-semibold">{g.shortTitle}<small className="block mt-1 text-emerald-700 dark:text-emerald-300">{g.checklistItems.length} madde</small></span><ArrowRight size={17}/>
        </Link>)}
      </aside>
    </div>
    <section className="mt-14 space-y-5"><h2 className="font-bold text-2xl">İlgili yazılar</h2><Cards posts={related}/></section>
  </div>;
}
