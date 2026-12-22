import type { Metadata } from 'next';
import Link from 'next/link';
import { articleMath } from '@/data/articleMath';
import BlogIndex from '@/components/BlogIndex';
import { POSTS, postUrl } from '@/data/posts';

const title = 'Alışveriş blogu ve ürün karşılaştırmaları';
const description = 'İki ürün arasında kaldığında bütçeni, kullanım alışkanlıklarını ve evindeki alanı değerlendir. Örnek hesaplarla ürün karşılaştırmalarını keşfet.';
const url = 'https://neleredikkat.com/blog/';
export const metadata: Metadata = {
  title, description, alternates:{canonical:url},
  openGraph:{title, description, url, type:'website', locale:'tr_TR', siteName:'Nelere Dikkat', images:['/og/blog/index.png']},
  twitter:{card:'summary_large_image',title,description,images:['/og/blog/index.png']}
};

export default function Blog(){
  const schema={
    '@context':'https://schema.org','@type':'Blog',name:title,description,url,inLanguage:'tr-TR',
    blogPost:POSTS.map(p=>({'@type':'BlogPosting',headline:p.title,url:'https://neleredikkat.com'+postUrl(p)}))
  };
  return <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 space-y-8">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
    <header id="blog" className="rounded-3xl bg-gradient-to-br from-emerald-950 to-teal-800 text-white px-6 py-9 sm:p-12">
      <nav aria-label="İçerik yolu" className="text-emerald-100 text-sm"><Link href="/">Ana sayfa</Link> / Blog</nav>
      <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mt-5">Alışveriş blogu</h1>
      <p className="max-w-2xl mt-4 text-emerald-50 sm:text-lg leading-relaxed">{POSTS.length} yazı · {new Set(POSTS.map(p=>p.topic)).size} konu · {Object.keys(articleMath).length} etkileşimli hesaplama</p>
    </header>
    <BlogIndex tools={Object.keys(articleMath)}/>
  </div>;
}
