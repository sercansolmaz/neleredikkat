'use client';
import {useState} from 'react';

const inputs = [
  ['Kuru çamaşır ağırlığı (kg)', '8'],
  ['Asarak kurutacağın kısım (kg)', '1,5'],
  ['Seçtiğin programın sınırı (kg)', '4']
];
const kg=(n:number)=>(n/100).toLocaleString('tr-TR',{maximumFractionDigits:2})+' kg';

export default function DryerLoad(){
  const [values,set]=useState(inputs.map(x=>x[1]));
  // Compare hundredths to avoid an extra cycle at decimal boundaries.
  const [total,hang,limit]=values.map(x=>Math.round(Number(x.replace(',','.'))*100));
  const valid=values.every(x=>/^\d{1,2}([.,]\d{1,2})?$/.test(x))&&total>0&&limit>0&&hang<=total;
  const weight=total-hang;
  const cycles=valid?Math.ceil(weight/limit):0;
  return <section id="hesap" className="mt-7 rounded-3xl bg-teal-950 text-white p-5 sm:p-7 space-y-4">
    <h2 className="text-2xl font-bold">Kurutma makinem kaç kg olmalı?</h2>
    <p>Birlikte kurutulabilen parçaları yıkamadan önce tart. Kılavuzdaki program sınırını gir. Sentetik programı, makinenin üzerinde yazan kapasiteden daha az yük alabilir.</p>
    <div className="grid sm:grid-cols-3 gap-3">{inputs.map(([label],i)=><label key={label} className="flex flex-col justify-end gap-2 text-sm">{label}
      <input inputMode="decimal" maxLength={5} className="bg-white text-slate-950 rounded-xl p-3 w-full text-base" value={values[i]} onChange={e=>set(values.map((v,j)=>i===j?e.target.value:v))}/>
    </label>)}</div>
    <output className="block rounded-2xl p-4 bg-teal-100 text-teal-950" aria-live="polite">
      {!valid?'Toplam ve program sınırı sıfırdan büyük olmalı. Asılan miktar toplamı geçemez. En fazla iki ondalık basamak kullan.':
      !weight?'Hepsini asıyorsun. Bu yük için makine gerekmiyor.':
      <><strong className="text-lg">{kg(weight)} çamaşır için en az {cycles} tur</strong>
      <span className="block mt-1">{cycles===1?'Programda kalan pay '+kg(limit-weight)+'.':'Tek tur için bu programda en az '+kg(weight)+' kapasite gerekir. '+(cycles===2?'Örnek dağılım '+kg(limit)+' ve '+kg(weight-limit)+'.':'')}</span></>}
    </output>
    <p className="text-sm text-teal-100">Bu hesap yükün bölünebildiğini varsayar. Yorgan gibi tek parçalarda ürün etiketini ve programın hacim sınırını ayrıca kontrol et.</p>
    <button type="button" className="underline py-2" onClick={()=>set(inputs.map(x=>x[1]))}>Örneğe dön</button>
  </section>
}
