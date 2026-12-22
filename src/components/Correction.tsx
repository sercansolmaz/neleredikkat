'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { MessageSquare, ChevronDown, Send, CheckCircle2 } from 'lucide-react';
import { SUPPORT_EMAIL, sendContact } from './contact';

export default function Correction({title,url}:{title:string;url:string}) {
  const [status,setStatus] = useState<'idle'|'sending'|'done'>('idle');
  const [error,setError] = useState('');
  const [note,setNote] = useState('');
  const subject = '[Düzeltme] '+title;
  const context = title+'\n'+url+'\n\n';
  const mail = 'mailto:'+SUPPORT_EMAIL+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(context+note.trim());

  async function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(status==='sending') return;
    if(note.trim().length<10) {
      setError('Lütfen önerini en az 10 karakterle anlat.');
      return;
    }
    const fields=new FormData(event.currentTarget);
    setStatus('sending');
    setError('');
    const result=await sendContact({
      name:'Okur', email:String(fields.get('email')).trim(), topic:subject.slice(0,120),
      message:context+note.trim(), website:String(fields.get('website') || '')
    });
    setError(result);
    setStatus(result?'idle':'done');
    if(!result) setNote('');
  }

  return <details className="group mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 text-slate-900 dark:border-emerald-900 dark:bg-emerald-950/30 dark:text-white print:hidden">
    <summary className="flex cursor-pointer list-none gap-3 items-start p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
      <MessageSquare aria-hidden className="mt-0.5 shrink-0 text-emerald-700 dark:text-emerald-400" size={21}/>
      <span className="flex-1">
        <strong className="block">Bir hata mı fark ettin?</strong>
        <span className="block mt-1 text-sm leading-6 text-slate-600 dark:text-slate-300">Yanlış, eksik ya da güncelliğini yitirmiş bir bilgi varsa lütfen bize bildir. En kısa sürede kontrol edip gerekli düzeltmeyi yapalım.</span>
        <span className="mt-2 inline-block text-sm font-bold text-emerald-800 dark:text-emerald-300 group-open:hidden">Düzeltme öner</span>
      </span>
      <ChevronDown aria-hidden size={19} className="shrink-0 mt-1 group-open:rotate-180"/>
    </summary>
    {status==='done' ? <p role="status" className="flex items-center gap-2 px-5 pb-5 text-sm font-semibold">
      <CheckCircle2 aria-hidden size={20}/> Önerin bize ulaştı. Katkın için teşekkür ederiz!
    </p> :
    <form onSubmit={submit} method="post" className="space-y-4 px-4 sm:px-5 pb-5 text-sm">
      <label className="block font-semibold">Neyi düzeltelim?
        <textarea name="message" required minLength={10} maxLength={1200} rows={3} value={note}
          onChange={e=>{setNote(e.target.value);setError('')}}
          placeholder="Hangi bilgiyi kontrol etmemizi istediğini kısaca yaz."
          className="block w-full mt-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 p-3 font-normal focus:outline-emerald-600"/>
      </label>
      <p className="text-xs text-slate-600 dark:text-slate-300">Sayfanın başlığını ve bağlantısını otomatik ekliyoruz.</p>
      <input hidden name="website" tabIndex={-1} autoComplete="off"/>
      <div className="flex flex-wrap gap-3 items-end">
        <label className="font-semibold grow min-w-0">Yanıt için e-posta adresin
          <input type="email" name="email" required autoComplete="email" maxLength={160}
            className="block w-full mt-2 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 p-3 font-normal focus:outline-emerald-600"/>
        </label>
        <button type="submit" disabled={status==='sending'} className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-700 hover:bg-emerald-800 disabled:opacity-60 text-white font-bold">
          <Send aria-hidden size={16}/>{status==='sending'?'Gönderiliyor…':'Öneriyi gönder'}
        </button>
      </div>
      {error && <p role="alert" className="text-red-700 dark:text-red-300">{error}</p>}
      <p>Dilersen <a href={mail} className="font-semibold underline text-emerald-800 dark:text-emerald-300">{SUPPORT_EMAIL}</a> adresine de yazabilirsin.</p>
    <p className="text-xs">Hassas bilgi paylaşma. <Link className="underline" href="/gizlilik/">Gizlilik ve kişisel veriler</Link></p>
    </form>}
  </details>;
}
