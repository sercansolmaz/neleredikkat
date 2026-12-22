'use client';
import Link from 'next/link';
import {useState,useEffect} from 'react';
import {Calculator,ClipboardList,Printer,Share2} from 'lucide-react';
const money=(n:number)=>n.toLocaleString('tr-TR',{style:'currency',currency:'TRY'});
const empty=()=>({answers:['','','',''],prices:['','','','12',''],need:'',note:''});
type Draft=ReturnType<typeof empty>;
const storage='nd-plan-v1:';
const priceLabels=['İlk ödeme (TL)','Tek seferlik ek gider (TL)','Aylık ek gider (TL)','Kaç ay?','Bu sürede toplam kullanım'];
export default function DecisionPad({name,slug,focus,cost,questions}:{name:string;slug:string;focus:string;cost:string;questions:string[]}){
 const key=storage+slug;
 const [draft,change]=useState(empty);
 const [status,setStatus]=useState('');
 useEffect(()=>{try{const raw=localStorage.getItem(key);if(raw){const d=JSON.parse(raw);if(Array.isArray(d?.answers)&&d.answers.length===4&&d.answers.every((v:unknown)=>typeof v==='string')&&Array.isArray(d.prices)&&d.prices.length===5&&d.prices.every((v:unknown)=>typeof v==='string')&&typeof d.need==='string'&&typeof d.note==='string')queueMicrotask(()=>change(d))}}catch{}},[key]);
 const {answers,prices,need,note}=draft;
 function patch(obj:Partial<Draft>){change({...draft,...obj});setStatus('')}
 const prompts=['Yeni bir çözüm almaya gerçekten ihtiyacın var mı?',focus+' · Deneme beklentini karşıladı mı?','Ek giderlerle birlikte bütçene sığıyor mu?','Eksik bir bilgi kalmadan teklifin kapsamını doğruladın mı?'];
 const completed=answers.filter(Boolean).length;
 const weights=[30,35,25,10];
 const score=answers.reduce((n,a,i)=>n+(a==='Evet'?weights[i]:0),0);
 const [copied,copy]=useState(false);
 const msg='Merhaba, '+name+' için bilgi alabilir miyim?\n'+questions.map((q,i)=>(i+1)+'. '+q).join('\n');
 const result=answers[0]==='Hayır'?'Önce mevcut çözümünü dene.':answers[1]==='Hayır'||answers[2]==='Hayır'?'Bu seçeneği beklet. Deneme veya bütçe koşulun karşılanmadı.':completed<4?(4-completed)+' yanıt eksik.':answers[3]==='Hayır'?'Teklifte eksik kalan bilgiyi iste.':'Kendi ölçütlerin karşılandı. İkinci teklifle kıyaslayabilirsin.';
 return <section className="nd-panel space-y-5 nd-decision" id="karar">
 <h2 className="flex items-center gap-2"><ClipboardList/> Bana uygun mu?</h2>
 <label className="block">Hangi işi çözmek istiyorsun?<input className="nd-input" value={need} maxLength={180} onChange={e=>patch({need:e.target.value})}/></label>
 <Expense cost={cost} prices={prices} update={prices=>patch({prices})}/>
 {prompts.map((q,i)=><fieldset className="flex flex-wrap gap-2" key={i}><legend className="font-semibold mb-2">{q}</legend>
 {['Evet','Hayır',''].map(v=><button type="button" className="px-4 py-2 rounded-full border aria-pressed:bg-emerald-800 aria-pressed:text-white" key={v} aria-pressed={answers[i]===v} onClick={()=>patch({answers:answers.map((x,j)=>j===i?v:x)})}>{v||'Emin değilim'}</button>)}</fieldset>)}
 <div aria-live="polite" className="nd-note"><strong>{completed===4?'Uygunluk puanın '+score+'/100':'Yanıtlanan '+completed+'/4'} · {result}</strong>
 <p className="text-sm">Kendi yanıtlarınla hesaplanır. İhtiyaç 30, deneme 35, bütçe 25, teklif 10 puan. Her evet yanıtı ilgili puanı ekler.</p></div>
 <label className="block">Karar notum<textarea className="nd-input" rows={2} maxLength={500} value={note} onChange={e=>patch({note:e.target.value})}/></label>
 <div className="flex gap-4 flex-wrap items-center print:hidden">
 <button className="nd-go" onClick={()=>{try{localStorage.setItem(key,JSON.stringify(draft));setStatus('Bu tarayıcıya kaydedildi.')}catch{setStatus('Tarayıcı kayda izin vermedi.')}}}>Bu cihazda sakla</button>
 <button onClick={()=>window.print()}><Printer className="inline" size={17}/> Yazdır / PDF</button>
 <button className="underline" onClick={()=>{try{localStorage.removeItem(key);change(empty());setStatus('Karar notu temizlendi.')}catch{setStatus('Kayıt silinemedi.')}}}>Kaydı sil</button>
 <Link href="/ne-almaliyim/#gecmis" className="underline">Karar geçmişim</Link></div>
 <p role="status">{status}</p>
 <h2>Satıcıya sor</h2><ol className="list-decimal pl-5 space-y-2">{questions.map(q=><li key={q}>{q}</li>)}</ol>
 <div className="flex gap-4 flex-wrap print:hidden">
 <a target="_blank" rel="noopener noreferrer" className="nd-go" href={'https://wa.me/?text='+encodeURIComponent(msg)}><Share2 size={16} className="inline"/> WhatsApp’ta hazırla</a>
 <button className="underline" onClick={async()=>{try{await navigator.clipboard.writeText(msg);copy(true)}catch{setStatus('Soruları seçerek kopyalayabilirsin.')}}}>{copied?'Kopyalandı':'Soruları kopyala'}</button></div>
 <small>Yalnızca başlık ve sorular açılır. Alıcıyı seçip gönderimi sen yaparsın.</small>
 </section>
}

export function Expense({cost='teslimat, kurulum veya zorunlu aksesuar',prices:provided,update}:{cost?:string;prices?:string[];update?:(p:string[])=>void}){
 const [local,setLocal]=useState(empty().prices);
 const prices=provided??local;
 function patch({prices}:{prices:string[]}){if(update)update(prices);else setLocal(prices)}
 const valid=prices[0]!==''&&prices.every((v,i)=>Number.isFinite(+v)&&+v>=0&&+v<=1e9&&(i<3||Number.isInteger(+v)))&&+prices[3]>0&&+prices[3]<=600;
 const extras=+prices[1]+Number(prices[2])*+prices[3];
 const total=Number(prices[0])+extras;
 return ( <details open><summary><Calculator className="inline mr-2" size={18}/>Gizli maliyetleri hesapla</summary>
 <p className="my-3">Teklifte şu kalemi ara — <strong>{cost}</strong>. Dahilse yeniden ekleme. Boş ek giderler sıfır kabul edilir.</p>
 <div className="grid gap-3 sm:grid-cols-3">{priceLabels.map((label,i)=><label key={label}>{label}<input type="number" className="nd-input" step={i<3?'0.01':'1'} min={i===3?1:0} value={prices[i]} onChange={e=>patch({prices:prices.map((v,j)=>j===i?e.target.value:v)})}/></label>)}</div>
 <p role="status" className="nd-note mt-3">{valid?'Toplam '+money(total)+' · Ek gider '+money(extras)+(+prices[4]>0?' · Kullanım başına '+money(total/+prices[4]):''):'İlk ödemeyi gir. Giderler sıfır veya üzeri, süre 1–600 tam ay olmalı.'}</p></details>
)
}
