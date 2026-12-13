'use client';

import ToolSearch from '@/components/ToolSearch';

import React, { useMemo, useState } from 'react';
import { Calculator, RotateCcw, CheckCircle2, Info } from 'lucide-react';

/**
 * Bulaşık makinesi kapasite hesaplama.
 * 1 kurset ≈ bir kişinin bir öğünlük tabak-bardak-çatal takımı.
 * Günlük ihtiyaç = kişi × öğün (× 1,3 tencere-tava) (× 2 iki günde bir çalıştırma).
 * Bu araç TAVSİYE üretir; marka/model önermez.
 */

interface Params {
  people: number;
  meals: 1 | 2 | 3;
  pots: boolean;
  everyOtherDay: boolean;
}

const DEFAULTS: Params = {
  people: 4,
  meals: 2,
  pots: false,
  everyOtherDay: false
};

interface Result {
  need: number;
  needText: number;
  title: string;
  detail: string;
}

function calcCapacity(p: Params): Result {
  let need = p.people * p.meals;
  if (p.pots) need *= 1.3;
  if (p.everyOtherDay) need *= 2;

  // Kayan nokta artığı (ör. 7.800000000000001) yüzünden yukarı yuvarlamayı bozma.
  const needText = Math.ceil(need - 1e-9);

  let title: string;
  let detail: string;
  if (need <= 6) {
    title = 'Kompakt / 6 kurset tezgah üstü';
    detail = 'Küçük ihtiyaç için tezgah üstü ya da dar 6 kurset model yeterli; mutfakta yer sorunu varsa en mantıklı seçenek.';
  } else if (need <= 10) {
    title = needText === 10 ? '45 cm, 10 kurset' : '45 cm, 9–10 kurset';
    detail = 'Dar (45 cm) bir model ihtiyacını karşılar ve mutfakta daha az yer kaplar.';
  } else if (need <= 14) {
    title = needText > 12 ? `60 cm, en az ${needText} kurset` : '60 cm, 12–14 kurset';
    detail = 'Standart genişlikte (60 cm) bir model ihtiyacını rahat karşılar.';
  } else {
    const cycles = Math.ceil(needText / 16);
    title = cycles === 1 ? '60 cm, en az ' + needText + ' kurset' : '60 cm, 16 kurset';
    detail = cycles === 1
      ? 'Tek seferde yıkamak için modelin kapasitesini ve sepet düzenini kontrol et.'
      : `16 kursetlik bir makinede ${p.everyOtherDay ? 'iki günde' : 'günde'} en az ${cycles} yıkama planla. Büyük tencereler ek yer kaplayabilir.`;
  }

  return { need, needText, title, detail };
}

function Label({ children }: { children: React.ReactNode }) {
  return <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{children}</span>;
}

function Choice<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { v: T; l: string }[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map(o => (
        <button
          key={o.v}
          type="button"
          onClick={() => onChange(o.v)}
          className={`text-xs font-semibold px-3.5 py-2 rounded-xl border transition-colors ${
            value === o.v
              ? 'bg-emerald-600 text-white border-emerald-600'
              : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
          }`}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

export default function DishwasherCapacityCalculator({ affiliateEnabled = false }: { affiliateEnabled?: boolean }) {
  const [p, setP] = useState<Params>(DEFAULTS);
  const r = useMemo(() => calcCapacity(p), [p]);

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-7 space-y-7 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-emerald-600" />
            Hanene Göre Kapasite Hesapla
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Kişi sayını ve yemek alışkanlığını seç — sistem sana uygun genişlik ve kurset bandını önersin.
          </p>
        </div>
        <button
          onClick={() => setP(DEFAULTS)}
          className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors flex-shrink-0"
          title="Sıfırla"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Kişi */}
      <div className="space-y-2">
        <Label>Hane kişi sayısı</Label>
        <Choice
          value={String(p.people) as '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8'}
          onChange={v => setP({ ...p, people: Number(v) })}
          options={[
            { v: '1', l: '1' }, { v: '2', l: '2' }, { v: '3', l: '3' }, { v: '4', l: '4' },
            { v: '5', l: '5' }, { v: '6', l: '6' }, { v: '7', l: '7' }, { v: '8', l: '8' }
          ]}
        />
      </div>

      {/* Öğün */}
      <div className="space-y-2">
        <Label>Evde günlük yemek</Label>
        <Choice
          value={String(p.meals) as '1' | '2' | '3'}
          onChange={v => setP({ ...p, meals: Number(v) as 1 | 2 | 3 })}
          options={[{ v: '1', l: 'Az (1 öğün)' }, { v: '2', l: 'Orta (2 öğün)' }, { v: '3', l: 'Çok (3 öğün)' }]}
        />
      </div>

      {/* Tencere */}
      <div className="space-y-2">
        <Label>Tencere-tava makinede yıkanacak mı?</Label>
        <Choice
          value={p.pots ? 'yes' : 'no'}
          onChange={v => setP({ ...p, pots: v === 'yes' })}
          options={[{ v: 'no', l: 'Hayır' }, { v: 'yes', l: 'Evet' }]}
        />
      </div>

      {/* Çalıştırma sıklığı */}
      <div className="space-y-2">
        <Label>Makineyi ne sıklıkla çalıştırmak istiyorsun?</Label>
        <Choice
          value={p.everyOtherDay ? 'two' : 'one'}
          onChange={v => setP({ ...p, everyOtherDay: v === 'two' })}
          options={[{ v: 'one', l: 'Günde 1' }, { v: 'two', l: 'İki günde 1' }]}
        />
      </div>

      {/* Sonuç */}
      <div className="rounded-2xl border-2 border-emerald-500/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Seçilen dönemde ihtiyaç</div>
            <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tabular-nums">
              ≈ {r.needText} <span className="text-base font-bold text-slate-500">kurset</span>
            </div>
          </div>
          <div className="sm:border-l-2 sm:border-emerald-200 dark:sm:border-emerald-800 sm:pl-8">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Önerilen tip</div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-600 dark:text-emerald-400">
              {r.title}
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2 text-xs text-emerald-800 dark:text-emerald-300 bg-white/70 dark:bg-slate-800/70 border border-emerald-200 dark:border-emerald-800 rounded-xl p-3">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <span>{r.detail}</span>
        </div>

        <div className="text-xs text-slate-600 dark:text-slate-300">
          Yarım yük programı, makineyi doldurmayı beklemeden çalıştırman gereken (misafir sonrası ya da az kirlenen) günlerde işe yarar; tam dolu yük kurset başına su ve enerjiyi en aza indirir.
        </div>

        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-start gap-1.5">
          <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
          Formül: {p.people} kişi × {p.meals} öğün{p.pots ? ' × 1,3 (tencere-tava)' : ''}{p.everyOtherDay ? ' × 2 (iki günde 1)' : ''} = {r.need.toLocaleString('tr-TR', { maximumFractionDigits: 1 })} kurset. 1 kurset, bir kişinin bir öğünlük tabak-bardak-çatal takımıdır; sonuç tavsiye niteliğindedir.
        </div>
        {affiliateEnabled && (
          <ToolSearch guide="bulasik-makinesi-alirken" option={r.needText <= 6 ? 'compact' : r.needText <= 10 ? 'slim' : r.needText <= 14 ? 'standard' : 'large'} />
        )}
      </div>
    </div>
  );
}
