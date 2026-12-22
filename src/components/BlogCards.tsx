import Link from 'next/link';
import { ArrowUpRight, Laptop, House, ShoppingBag, RefreshCw, Coffee, Plane, Mic, KeyRound, Calculator, Newspaper } from 'lucide-react';
import { POSTS, postUrl, type Post } from '@/data/posts';

export const themes = {
  'Seyahat': { Icon: Plane, color: 'bg-cyan-100 text-cyan-950' },
  'Ses ve görüntü': { Icon: Mic, color: 'bg-violet-100 text-violet-950' },
  'Taşınma ve ev': { Icon: KeyRound, color: 'bg-lime-100 text-lime-950' },
  'Teknoloji': { Icon: Laptop, color: 'bg-indigo-100 text-indigo-950' },
  'Ev düzeni': { Icon: House, color: 'bg-emerald-100 text-emerald-950' },
  'Alışveriş': { Icon: ShoppingBag, color: 'bg-amber-100 text-amber-950' },
  'İkinci el': { Icon: RefreshCw, color: 'bg-sky-100 text-sky-950' },
  'Günlük yaşam': { Icon: Coffee, color: 'bg-rose-100 text-rose-950' }
};

export function Topic({topic}:{topic:string}) {
  const { Icon,color }=themes[topic as keyof typeof themes];
  return <span className={'inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold '+color}><Icon size={15}/>{topic}</span>;
}

export function Cards({posts,tools=[]}:{posts:Post[];tools?:string[]}) {
  return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    {posts.map(p=><Link key={p.slug} href={postUrl(p)} prefetch={false}
      className="[content-visibility:auto] [contain-intrinsic-size:auto_230px] nd-tile group rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
      <div className="flex justify-between items-center"><Topic topic={p.topic}/><span className="inline-flex gap-2">{tools.includes(p.slug)&&<Calculator size={18} aria-label="Hesaplama"/>}<ArrowUpRight size={19}/></span></div>
      <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight group-hover:text-emerald-700 dark:group-hover:text-emerald-300">{p.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{p.description}</p>
    </Link>)}
  </div>;
}

export function BlogLinks({guide}:{guide?:string}) {
  const posts=guide ? POSTS.filter(p=>p.guides.includes(guide)) : [POSTS[20],POSTS[41],POSTS[75]];
  if(!posts.length) return null;
  return <section className="space-y-5">
    <div className="flex items-center justify-between flex-wrap gap-2">
      <h2 className="flex items-center gap-2 text-2xl font-extrabold tracking-tight"><Newspaper aria-hidden="true" className="shrink-0 text-emerald-600"/>{guide?'Bu konuda blog yazıları':'Alışveriş blogu'}</h2>
      <Link className="text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:underline" href="/blog/">Tüm yazılar ({POSTS.length}) →</Link>
    </div>
    <Cards posts={posts}/>
  </section>;
}
