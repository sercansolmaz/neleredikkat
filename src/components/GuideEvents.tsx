'use client';
import {useEffect} from 'react';
import {usePathname} from 'next/navigation';

export default function GuideEvents(){
  const path=usePathname();
  useEffect(()=>{
    if(!path||path.startsWith('/admin'))return;
    const seen=new Set<string>();
    function send(name:string,meta:Record<string,string>={}){
      if(name!=='affiliate_click'&&seen.has(name))return;
      seen.add(name);
      const client=window as Window & {sa_event?:(name:string,meta:Record<string,string>)=>void};
      try {client.sa_event?.(name,{...meta,layout:matchMedia('(max-width: 767px)').matches?'mobile':'wide'})}
      catch { /* Measurement must never interrupt navigation. */ }
    }
    function interact(e:Event){
      if(!(e.target instanceof Element))return;
      const el=e.target;
      if(e.type==='change'){
        if(el.matches('#checklist input[type=checkbox]:checked')){
          send('checklist_start');
          if(!document.querySelector('#checklist input[type=checkbox]:not(:checked)'))send('checklist_complete');
        }
        if(el.matches('#hesap input'))send('calculator_edit');
        return;
      }
      if(e.type==='auxclick'&&(e as MouseEvent).button!==1)return;
      const link=el.closest('a');
      if(link&&['amazon.com.tr','www.amazon.com.tr'].includes(link.hostname)){
        send('affiliate_click',{placement:link.dataset.affiliate||'discovery',guide:link.dataset.guide||'other',merchant:'amazon_tr'});
      }
      if(el.closest('#karar fieldset button'))send('decision_start');
      if(link?.hash==='#checklist')send('checklist_open');
    }
    const article=document.querySelector('main article,main #checklist,main #karar');
    function scroll(){
      if(!article||document.hidden||!window.scrollY)return;
      const box=article.getBoundingClientRect();
      if(box.height>0&&box.top+box.height*.75<=innerHeight){send('guide_depth_75');window.removeEventListener('scroll',scroll)}
    }
    const events=['click','auxclick','change'];
    events.forEach(name=>document.addEventListener(name,interact,true));
    if(article)window.addEventListener('scroll',scroll,{passive:true});
    return ()=>{events.forEach(name=>document.removeEventListener(name,interact,true));window.removeEventListener('scroll',scroll)};
  },[path]);
  return null;
}
