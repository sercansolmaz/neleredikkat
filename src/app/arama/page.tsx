'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import SearchBar from '@/components/SearchBar';
import GuideCard from '@/components/GuideCard';
import { searchDecisionContent, DecisionSearchResult } from '@/lib/search';
import { getPopularGuides } from '@/data/guides';
import DecisionSearchCard from '@/components/DecisionSearchCard';
import Link from "next/link";
import { Search, Sparkles, Inbox } from 'lucide-react';

function SearchContent() {
  const searchParams = useSearchParams();
  const rawQuery = searchParams.get('q') || '';
  const query = rawQuery.trim();
  const results: DecisionSearchResult[] = React.useMemo(()=>query ? searchDecisionContent(query,Infinity) : [],[query]);
  const hasSearched = query.length > 0;
  const popularGuides = getPopularGuides(6);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      
      {/* Search Header */}
      <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200/80 dark:border-slate-700/80 p-6 sm:p-10 space-y-6 text-center max-w-4xl mx-auto">
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Nelere Dikkat Arama Motoru
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Aradığınız ürün veya kararla ilgili tüm kıstasları ve kontrol maddelerini bulun.
          </p>
        </div>

        <SearchBar placeholder="Örn: laptop alırken, ev kiralarken..." size="large" />
      </div>

      {/* Results Display */}
      {hasSearched ? (
        results.length > 0 ? (
          <Results key={query} results={results} query={query}/>
        ) : (
          /* Requirement #14: Bulunamayan Arama UI */
          <section className="space-y-10">
            <div className="bg-amber-50/70 dark:bg-amber-950/30 rounded-3xl border-2 border-amber-200 dark:border-amber-900/60 p-8 sm:p-12 text-center space-y-4 max-w-3xl mx-auto">
              <div className="w-14 h-14 rounded-2xl bg-amber-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-amber-500/30">
                <Inbox className="w-7 h-7" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Bu konuda henüz rehberimiz yok.
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto leading-relaxed">
                  “{query}” için daha kısa bir ifade dene veya aradığın konuyu bize gönder.
                </p>
              </div>
              <Link className="nd-go" href="/rehber-talep-et/">Rehber talep et →</Link>
            </div>

            {/* Yakın / Popüler Öneriler */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                İlginizi Çekebilecek Diğer Rehberler
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {popularGuides.map(guide => (
                  <GuideCard key={guide.id} guide={guide} />
                ))}
              </div>
            </div>
          </section>
        )
      ) : (
        /* Standby state when query is empty */
        <section className="space-y-6">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Öne Çıkan Rehberler
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {popularGuides.map(guide => (
              <GuideCard key={guide.id} guide={guide} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="p-12 text-center text-slate-500">Arama yükleniyor...</div>}>
      <SearchContent />
    </Suspense>
  );
}

function kind(r:DecisionSearchResult){
 if(r.href.startsWith('/hediye-rehberi/#'))return 'Hediye';
 if(r.href.startsWith('/rehberler/')&&r.type==='guide')return r.description.includes('Ayrıntılı seçim')?'Ayrıntılı rehber':'Kısa rehber';
 if(r.type==='tool'&&!r.href.startsWith('/araclar/'))return 'Sayfa';
 return {tool:'Araç',hub:'Konu',post:'Blog',journey:'Yolculuk',guide:'Ayrıntılı rehber'}[r.type];
}
function Results({results,query}:{results:DecisionSearchResult[];query:string}){
 const [filter,choose]=React.useState('Tümü');
 const [limit,more]=React.useState(24);
 const counts=new Map([['Tümü',results.length]]);
 for(const x of results)counts.set(kind(x),(counts.get(kind(x))||0)+1);
 const visible=filter==='Tümü'?results:results.filter(x=>kind(x)===filter);
 return <section className="space-y-6">
 <h2 role="status" className="text-xl font-bold flex gap-2 items-center [overflow-wrap:anywhere]"><Search size={19}/>“{query}” için {visible.length} sonuç</h2>
 <div className="flex flex-wrap gap-2">{[...counts].map(([label,count])=><button key={label} aria-pressed={filter===label} onClick={()=>{choose(label);more(24)}} className="rounded-full px-4 py-2 text-sm border aria-pressed:bg-emerald-800 aria-pressed:text-white">{label} · {count}</button>)}</div>
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">{visible.slice(0,limit).map(result=><DecisionSearchCard key={result.href} result={result}/>)}</div>
 {visible.length>limit&&<button className="nd-go" onClick={()=>more(limit+24)}>Daha fazla sonuç</button>}
 </section>
}
