import written from '@/data/written.json';
const summaries:Record<string,string>=written;
import FieldGuide,{guides} from '@/components/FieldGuide';
import {notFound} from 'next/navigation';
import {POSTS,postUrl} from '@/data/posts';
import {quick,quickBySlug} from '@/lib/catalog';
type Props={params:Promise<{slug:string}>};
const reading:[RegExp,string][]=[
 [/yedek|parca|aksesuar|refil/,'yedek-parca-'],
 [/mikrofon/,'masa-mikrofonu-'],[/podcast|kayit-mikseri/,'iki-kisilik-podcast'],
 [/tripod|kamera-kafesi/,'tripod-'],[/gitar/,'ikinci-el-gitar-'],[/piyano|midi/,'midi-klavye-'],
 [/kamera|fotograf/,'gezi-cantasinda-'],[/yazici/,'yazici-sayfa-'],[/kahve/,'kahve-kosesi-'],
 [/katlanir/,'katlanir-'],[/kablosuz/,'kablosuz-aksesuarin-'],[/pantolon/,'internetten-pantolon-'],
 [/valiz|bavul/,'kabin-valizi-'],[/filtre/,'yedek-filtre-'],[/koltuk|minder/,'kumas-ve-dolgu-'],
 [/oyun|spor|kamp|kayak|bisiklet|davul|hobi/,'kullanim-basina-'],
 [/adaptoru|pil-|sarj|kablo|ekran/,'model-kodu-']
];
export function generateStaticParams(){return quick.map(({slug})=>({slug}))}
async function read({params}:Props){return quickBySlug.get((await params).slug)??notFound()}
export async function generateMetadata(p:Props){
 const q=await read(p);
 const title=q.name+' seçim rehberi';
 return {title,description:summaries[q.slug]??q.name+' seçimi · '+guides[q.slug].focus+'. '+guides[q.slug].trial,alternates:{canonical:q.href},robots:{index:q.expanded||q.written,follow:true},openGraph:{title,url:q.href,images:['/og/kategoriler.png']}};
}
export default async function Page(p:Props){
 const q=await read(p);
 const prefix=reading.find(([pattern])=>pattern.test(q.slug))?.[1]||'urun-yorumlari-';
 const post=POSTS.find(p=>p.slug.startsWith(prefix));
 return <FieldGuide q={q} post={post??POSTS[7]}/>;
}
