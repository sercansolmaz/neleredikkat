import {quick,library} from './catalog';
import {departments} from '@/data/departments';
import {GIFT_GROUPS,giftId} from '@/data/giftGuide';
import { POSTS, postUrl } from '@/data/posts';
import { Guide } from '@/types/guide';
import { GUIDES } from '@/data/guides';
import { DECISION_HUBS } from '@/data/hubs';
import { DECISION_JOURNEYS } from '@/data/journeys';

export type DecisionSearchType = 'guide' | 'tool' | 'hub' | 'journey' | 'post';

export interface DecisionSearchResult {
  type: DecisionSearchType;
  title: string;
  description: string;
  href: string;
  aliases: string[];
  category?: string;
  guide?: Guide;
  score: number;
}

export interface SearchResult {
  guide: Guide;
  score?: number;
}

const TOOLS: Omit<DecisionSearchResult, 'score'>[] = [
  { type: 'tool', title: 'Klima BTU Hesaplama Aracı', description: 'Odanın büyüklüğüne ve koşullarına göre klima kapasitesi hesapla.', href: '/araclar/klima-btu-hesaplama/', aliases: ['btu hesaplama', 'klima kapasitesi', 'oda klima hesabı'] },
  { type: 'tool', title: 'Ev Kira Maliyeti Hesaplama Aracı', description: 'Kira, aidat, depozito ve komisyonla gerçek maliyeti hesapla.', href: '/araclar/ev-kira-maliyeti/', aliases: ['kira maliyeti', 'ev kiralama bütçesi', 'depozito komisyon hesabı'] },
  { type: 'tool', title: 'Podcast Mikrofonu Seçici', description: 'Oda ve kullanım biçimine göre mikrofon tipini belirle.', href: '/araclar/podcast-mikrofonu-secici/', aliases: ['podcast mikrofonu', 'usb xlr', 'dinamik kondenser'] },
  { type: 'tool', title: 'Araç Sahip Olma Maliyeti Hesaplama', description: 'Yakıt, vergi, sigorta, bakım ve değer kaybıyla aylık maliyeti hesapla.', href: '/araclar/arac-sahip-olma-maliyeti/', aliases: ['araç maliyeti', 'araba aylık gider', 'otomobil sahip olma maliyeti'] },
  { type: 'tool', title: 'TV Ekran Boyutu Hesaplama', description: 'Oturma mesafene göre kaç inç televizyon alman gerektiğini hesapla.', href: '/araclar/tv-ekran-boyutu-hesaplama/', aliases: ['kaç inç tv', 'tv ekran boyutu', 'izleme mesafesi', 'televizyon boyutu'] },
  { type: 'tool', title: 'Bulaşık Makinesi Kapasite Hesaplama', description: 'Hane büyüklüğüne göre kaç kurset ve hangi genişlik gerektiğini bul.', href: '/araclar/bulasik-makinesi-kapasite-hesaplama/', aliases: ['kaç kurset', 'bulaşık makinesi kapasitesi', '45 cm 60 cm'] },
  { type: 'tool', title: 'Espresso Makinesi Seçici', description: 'Kahve alışkanlığına göre tam otomatik, yarı otomatik, kapsüllü ya da manuel makine yönünü belirle.', href: '/araclar/espresso-makinesi-secici/', aliases: ['espresso makinesi', 'kahve makinesi seçimi', 'kaç bar'] },
  { type: 'tool', title: 'Ne Almalıyım? Karar Asistanı', description: '3 soruda ihtiyacına uygun rehberi ve kontrol listesini bul.', href: '/ne-almaliyim/', aliases: ['ne almalıyım', 'hangi rehber', 'karar asistanı'] },
  { type: 'tool', title: 'Yılbaşı Hediye Rehberi', description: 'Kime ne alınır ve hediyeyi alırken nelere dikkat edilir?', href: '/yilbasi-hediye-rehberi/', aliases: ['yılbaşı hediyesi', 'hediye fikirleri', 'yeni yıl hediyesi'] }
];

const STOP_WORDS = new Set([
  'alirken', 'secerken', 'kiralarken', 'yaptirirken', 'yaparken', 'nelere', 'dikkat',
  'edilmeli', 'etmeliyim', 'rehberi', 'rehber', 'araci', 'hesaplama', 'karar'
]);

export function normalizeTurkish(text: string): string {
  return text
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const SYNONYM_GROUPS = [
  ['ev', 'konut', 'daire'], ['araba', 'otomobil', 'arac'], ['mikrofon', 'mic'],
  ['gunes', 'solar'], ['gozlugu', 'gozluk'], ['podcast', 'yayin'], ['kira', 'kiralama']
].map(group => group.map(normalizeTurkish));

function tokenize(text: string): string[] {
  return normalizeTurkish(text).split(/\s+/).filter(Boolean).filter(token => !STOP_WORDS.has(token));
}

function alternatives(token: string): string[] {
  return SYNONYM_GROUPS.find(items => items.includes(token)) || [token];
}

const SEARCH_ENTITIES: Omit<DecisionSearchResult, 'score'>[] = [
  ...POSTS.map(p=>({
    type:'post' as const,title:p.title,description:p.description,href:postUrl(p),
    aliases:['blog',p.topic,p.slug.replaceAll('-',' ')]
  })),
  ...GUIDES.filter(g=>g.status==='published').map(guide => ({
    type: 'guide' as const,
    title: guide.shortTitle,
    description: guide.description,
    href: `/${guide.categorySlug}/${guide.slug}/`,
    aliases: [...guide.aliases, ...guide.keywords],
    category: guide.categorySlug,
    guide
  })),
  ...DECISION_HUBS.map(hub => ({
    type: 'hub' as const,
    title: hub.title,
    description: hub.description,
    href: `/konu/${hub.slug}/`,
    aliases: [hub.slug.replaceAll('-', ' '), hub.h1, ...hub.stages.map(stage => stage.label)]
  })),
  ...DECISION_JOURNEYS.map(journey => ({
    type: 'journey' as const,
    title: journey.title,
    description: journey.description,
    href: `/yolculuklar/${journey.slug}/`,
    aliases: [journey.slug.replaceAll('-', ' ')]
  })),
  ...TOOLS
];

type Entry=Omit<DecisionSearchResult,'score'>;
const pathFor=(slug:string)=> {
 const guide=GUIDES.find(g=>g.status==='published'&&g.slug===slug);
 return guide ? '/'+guide.categorySlug+'/'+guide.slug+'/' : '';
};
const extra:Entry[]=[
 ...library.map(([slug,title,description]):Entry=>({type:'tool',title,description,href:'/'+slug+'/',aliases:[slug]})),
 ...departments.flatMap(d=>[d.name,...d.groups.map(g=>g.title)].map((title):Entry=>({
   type:'hub',title,description:d.name+' bölümündeki rehberleri incele.',href:'/kategoriler/#'+d.id,aliases:[title.replace(/ ve /g,' ')]
 }))),
 ...GIFT_GROUPS.flatMap(d=>d.ideas.map((i):Entry=>({
  type:i.guideSlug?'guide':'tool', title:i.name,description:i.checkTip,
  aliases:[i.name.replace('Masa tipi ',''),i.name.replace('Klipli ',''),i.name.replace('Katlanır ',''),i.name.replace('Dijital ',''),i.name.replace('Gitar ','')],
  href:i.guideSlug ? pathFor(i.guideSlug) : '/hediye-rehberi/#'+giftId(i.name)
 }))),
 ...quick.map((q):Entry=>({title:q.name,description:q.topic+(q.expanded||q.written?' · Ayrıntılı seçim rehberi':' · Uygulamalı seçim rehberi'),href:q.href,type:'guide',aliases:[]})),
 ...Array.from(new Set(quick.map(q=>q.topic)),(title):Entry=>({title,type:'hub',href:'/rehberler/?konu='+encodeURIComponent(title),description:'Seçim rehberleri',aliases:[]})),
];
const lexicon:Record<string,string[]>={
 'gitar':['Klasik gitar','Akustik gitar','Elektro gitar'], 'piyano':['Dijital piyano'],
 'gimbal':['Telefon gimbalı','Kamera gimbalı'],'sd kart':['Video hafıza kartı','Hafıza kartı'],
 'sarj aleti':['Telefon şarj adaptörü'],'matkap':['Şarjlı matkap'],'tuner':['Klipli akort cihazı'],
 'mikrofon standi':['Bom kollu mikrofon sehpası'],'oyuncu mouse':['Oyuncu faresi'],'mouse':['Kablosuz fare','Oyuncu faresi'],'synthesizer':['Müzik prodüksiyon klavyesi'],
 'sac sekillendirici':['Saç düzleştirici'],'akilli ev':['Akıllı priz','Akıllı ampul'],
 'gunluk':['Ajanda'],'blender':['Blender seti'],'wireless mikrofon':['Kablosuz mikrofon']
};
const prepared=[...SEARCH_ENTITIES,...extra].map(entity=>{
 const title=normalizeTurkish(entity.title);
 const bare=title.replace(/ (alirken|secerken|kiralarken|yaptirirken)$/,'');
 const aliases=[...entity.aliases.map(normalizeTurkish),...Object.keys(lexicon).filter(k=>lexicon[k].some(n=>normalizeTurkish(n)===bare))];
 return {entity,title,bare,aliases,hay:[title,...aliases,normalizeTurkish(entity.description),normalizeTurkish(entity.category||'')].join(' ')};
});
const exact=new Map<string,typeof prepared>();
for(const item of prepared){
 for(const value of new Set([item.title,item.bare,...item.aliases])){
  if(!value)continue;
  if(!exact.has(value))exact.set(value,[]);
  exact.get(value)!.push(item)
 }
}
export function searchDecisionContent(query:string,limit=12):DecisionSearchResult[]{
 const q=normalizeTurkish(query);
 if(!q)return [];
 const tokens=tokenize(q).filter(w=>!['ve','ile','icin'].includes(w)).map(alternatives);
 const hits=new Map<string,DecisionSearchResult>();
 function consider(item:typeof prepared[number],match:boolean){
   const {entity,title,bare,aliases,hay}=item;
   if(!match&&(!tokens.length||!tokens.every(variants=>variants.some(v=>hay.includes(v)))))return;
   let score=bare===q||title===q?200:aliases.includes(q)?155:title.startsWith(q)?115:title.includes(q)?85:0;
   if(entity.guide)score+=12;
   if(entity.type==='hub'&&title===q)score+=25;
   if(entity.href.startsWith('/rehberler/')&&bare===q)score+=4;
   for(const variants of tokens)if(variants.some(t=>title.split(' ').includes(t)))score+=9;
   if((hits.get(entity.href)?.score??-1)<score)hits.set(entity.href,{...entity,score})
 }
 for(const e of exact.get(q)??[])consider(e,true);
 for(const e of prepared)consider(e,false);
 return [...hits.values()].sort((a,b)=>b.score-a.score||a.title.localeCompare(b.title,'tr')).slice(0,limit);
}

export function recordChoice(href:string){
 const route=href.split('#')[0];
 if(!/^\/[a-z0-9-]+\/[a-z0-9-]+\/$/.test(route)||route.startsWith('/blog/'))return;
 fetch('/api/popular',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({route}),keepalive:true}).catch(()=>{});
}
/** Geriye dönük rehber arama API'si. */
export function searchGuides(query: string): SearchResult[] {
  return searchDecisionContent(query)
    .filter((result): result is DecisionSearchResult & { guide: Guide } => result.type === 'guide' && Boolean(result.guide))
    .map(result => ({ guide: result.guide, score: result.score }));
}
