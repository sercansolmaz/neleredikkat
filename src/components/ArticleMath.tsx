'use client';
import { useState } from 'react';

export type Calculation = {
  operation: 'books'|'sum'|'difference'|'product'|'rate'|'projection'|'split'|'area'|'pages'|'distance'|'packs'|'excess';
  inputs: [string,number][];
  label:string;
  unit:string;
};

export default function ArticleMath({config}:{config:Calculation}){
  const initial=config.inputs.map(([,n])=>String(n));
  const [values,setValues]=useState(initial);
  const numbers=values.map(v=>Number(v.replace(',','.')));
  const [a,b,c,d]=numbers;
  function calculate(){
    switch(config.operation){
      case 'sum':return numbers.reduce((s,n)=>s+n,0);
      case 'difference':return numbers.slice(1).reduce((s,n)=>s-n,a);
      case 'product':return numbers.reduce((s,n)=>s*n,1);
      case 'books':return Math.ceil(Math.round(a*100)/Math.round(b*100));
      case 'rate':return a/b;
      case 'projection':return a+b*c;
      case 'split':return a/(b*c);
      case 'area':return 2*(a+b)*c;
      case 'pages':return a+Math.ceil(Math.max(0,b-c)/d)*numbers[4];
      case 'distance':return a*b+c*d;
      case 'packs':return Math.ceil(a/b)*c;
      case 'excess':return Math.max(0,a-b)*c;
    }
  }
  const result=calculate();
  const valid=values.every((v,i)=>/^\d+([.,]\d+)?$/.test(v)&&numbers[i]<=1e9)&&Number.isFinite(result);
  return <section id="hesap" className="mt-7 rounded-3xl p-5 sm:p-6 bg-teal-950 text-white">
    <div className="flex flex-wrap justify-between gap-2 items-center">
      <h2 className="font-bold text-xl">Kendi hesabını yap</h2>
      <button className="text-teal-200 text-sm underline" onClick={()=>setValues(initial)}>Örneğe dön</button>
    </div>
    <p className="text-sm text-teal-100 mt-2">Örnek değerleri kendi rakamlarınla değiştir.</p>
    <div className="grid sm:grid-cols-2 gap-4 my-5">
      {config.inputs.map(([label],i)=><label key={label} className="text-sm flex flex-col justify-end gap-1.5">
        {label}
        <input value={values[i]} inputMode="decimal" maxLength={14}
          className="w-full bg-white rounded-xl px-3 py-2.5 text-slate-900 text-base"
          onChange={e=>setValues(values.map((v,j)=>i===j?e.target.value:v))}/>
      </label>)}
    </div>
    <output aria-live="polite" className="block text-lg font-semibold text-teal-100">
      {valid ? config.label+' · '+result.toLocaleString('tr-TR',{maximumFractionDigits:2})+' '+config.unit :
      'Alanlara geçerli bir sayı gir. Bölen sıfır olamaz.'}
    </output>
  </section>;
}
