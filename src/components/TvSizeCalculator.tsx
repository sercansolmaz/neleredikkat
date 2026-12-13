'use client';

import ToolSearch from '@/components/ToolSearch';

import React, { useMemo, useState } from 'react';
import { Calculator, RotateCcw, AlertTriangle, CheckCircle2, Info } from 'lucide-react';

/**
 * TV ekran boyutu hesaplama — görüş açısı yaklaşımı (THX 40°, SMPTE 30°).
 * 16:9 ekran: köşegen = genişlik / 0.8716, genişlik = 2 · mesafe · tan(açı / 2).
 * Bu araç TAVSİYE üretir; oda ışığı ve kişisel tercih sonucu değiştirir.
 */

type Resolution = '4k' | 'fhd';
type Usage = 'cinema' | 'mixed' | 'gaming';

interface Params {
  distance: number;
  resolution: Resolution;
  usage: Usage;
}

const DEFAULTS: Params = {
  distance: 2.5,
  resolution: '4k',
  usage: 'mixed'
};

const STANDARD_SIZES = [32, 40, 43, 50, 55, 65, 75, 85, 98];
const WIDTH_RATIO = 0.8716; // 16:9 için genişlik / köşegen
const HEIGHT_RATIO = 0.4903; // 16:9 için yükseklik / köşegen
const INCH_M = 0.0254;

interface Result {
  angle: number;
  exactInch: number;
  inch: number;
  lower: number;
  upper: number | null;
  downgraded: boolean;
  fullDetailInch: number;
  visibleDetailInch: number;
}

function diagonalInch(distanceM: number, angleDeg: number): number {
  const widthM = 2 * distanceM * Math.tan((angleDeg * Math.PI) / 180 / 2);
  return widthM / WIDTH_RATIO / INCH_M;
}

function calcTv(p: Params): Result {
  let usage: Usage = p.usage;
  let downgraded = false;
  if (usage === 'cinema' && p.resolution === 'fhd') {
    usage = 'mixed';
    downgraded = true;
  }

  let angle = 30;
  if (usage === 'cinema') angle = 40;
  else if (usage === 'gaming') angle = p.resolution === '4k' ? 45 : 30;

  const exactInch = diagonalInch(p.distance, angle);
  const inch = Math.round(exactInch);

  // Hesaplanan değerin altındaki ve üstündeki standart boy.
  const below = STANDARD_SIZES.filter(s => s <= inch);
  const above = STANDARD_SIZES.filter(s => s >= inch);
  const lower = below.length ? below[below.length - 1] : STANDARD_SIZES[0];
  const upper = above.length ? above[0] : null;

  // 1 ark dakikası kuralı: 4K pikselleri mesafe ≤ 1,5 × ekran yüksekliğinde tam ayırt edilir;
  // Full HD'nin sınırı yaklaşık 3 × yüksekliktir, 4K farkı bu mesafeden yakında görünmeye başlar.
  const distanceInch = p.distance / INCH_M;
  const fullDetailInch = Math.ceil(distanceInch / (1.5 * HEIGHT_RATIO));
  const visibleDetailInch = Math.ceil(distanceInch / (3 * HEIGHT_RATIO));

  return { angle, exactInch, inch, lower, upper, downgraded, fullDetailInch, visibleDetailInch };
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

export default function TvSizeCalculator({ affiliateEnabled = false }: { affiliateEnabled?: boolean }) {
  const [p, setP] = useState<Params>(DEFAULTS);
  const r = useMemo(() => calcTv(p), [p]);

  const rangeText = r.upper === null
    ? `${r.lower} inç ve üzeri`
    : r.lower === r.upper
      ? `${r.lower} inç`
      : `${r.lower}–${r.upper} inç`;

  const fmt = (n: number) => n.toLocaleString('tr-TR');

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-7 space-y-7 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-emerald-600" />
            Mesafene Göre TV Boyutu Hesapla
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Oturma mesafeni, çözünürlüğü ve kullanımını seç — sistem sana uygun ekran boyutunu önersin.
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

      {/* Mesafe */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <Label>Oturma mesafesi</Label>
          <span className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400">{p.distance.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} m</span>
        </div>
        <input
          type="range" min={1} max={6} step={0.1} value={p.distance}
          onChange={e => setP({ ...p, distance: Math.round(Number(e.target.value) * 10) / 10 })}
          className="w-full accent-emerald-600"
          aria-label="Oturma mesafesi (metre)"
        />
        <div className="flex justify-between text-[10px] text-slate-400 font-medium">
          <span>1 m</span><span>6 m</span>
        </div>
      </div>

      {/* Çözünürlük */}
      <div className="space-y-2">
        <Label>Çözünürlük</Label>
        <Choice
          value={p.resolution}
          onChange={resolution => setP({ ...p, resolution })}
          options={[{ v: '4k', l: '4K (Ultra HD)' }, { v: 'fhd', l: 'Full HD' }]}
        />
      </div>

      {/* Kullanım */}
      <div className="space-y-2">
        <Label>Kullanım</Label>
        <Choice
          value={p.usage}
          onChange={usage => setP({ ...p, usage })}
          options={[
            { v: 'cinema', l: 'Film-dizi (sinematik)' },
            { v: 'mixed', l: 'Karışık TV' },
            { v: 'gaming', l: 'Oyun / masa başı' }
          ]}
        />
      </div>

      {/* Sonuç */}
      <div className="rounded-2xl border-2 border-emerald-500/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-8">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Hesaplanan köşegen</div>
            <div className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tabular-nums">
              {fmt(r.inch)} <span className="text-base font-bold text-slate-500">inç</span>
            </div>
          </div>
          <div className="sm:border-l-2 sm:border-emerald-200 dark:sm:border-emerald-800 sm:pl-8">
            <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Önerilen aralık</div>
            <div className="text-3xl sm:text-4xl font-black text-emerald-600 dark:text-emerald-400 tabular-nums">
              {rangeText}
            </div>
          </div>
        </div>

        {r.downgraded && (
          <div className="flex items-start gap-2 text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl p-3">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>Sinematik görüş açısı (40°) yalnızca 4K&apos;da önerilir; Full HD&apos;de bu boyutta pikseller seçilir. Hesap karışık kullanım açısına (30°) göre yapıldı.</span>
          </div>
        )}

        {r.upper === null && (
          <div className="flex items-start gap-2 text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl p-3">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>Hesap {fmt(r.inch)} inç çıktı; piyasadaki en büyük standart boy 98 inç. Bu mesafede projeksiyon ya da biraz daha yakın oturmak da düşünülebilir.</span>
          </div>
        )}

        {p.resolution === '4k' && (
          <div className="flex items-start gap-2 text-xs text-emerald-800 dark:text-emerald-300 bg-white/70 dark:bg-slate-800/70 border border-emerald-200 dark:border-emerald-800 rounded-xl p-3">
            <CheckCircle2 className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <span>
              Bu mesafede 4K&apos;nın Full HD&apos;ye göre farkı yaklaşık <strong>{fmt(r.visibleDetailInch)} inç</strong> ve üzerinde görünmeye başlar;
              4K piksel detayının tamamı ise yaklaşık <strong>{fmt(r.fullDetailInch)} inç</strong> ve üzerinde ayırt edilir
              {r.fullDetailInch > 98 ? ' (piyasadaki boylarda bu sınır aşılmaz; yine de 4K içerik ve görüntü işleme avantajı sürer).' : '.'}
            </span>
          </div>
        )}

        <div className="text-xs text-slate-600 dark:text-slate-300">
          <span className="font-bold">Kullanılan görüş açısı: </span>
          {r.angle}° · yatay genişlik ≈ {fmt(Math.round(2 * p.distance * Math.tan((r.angle * Math.PI) / 360) * 100))} cm
        </div>
        <div className="text-[11px] text-slate-500 dark:text-slate-400 flex items-start gap-1.5">
          <Info className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
          Hesap THX (40°) ve SMPTE (30°) görüş açısı önerilerine dayanır. Oda ışığı, duvar yerleşimi ve kişisel tercih sonucu değiştirebilir; bu çıktı tavsiye niteliğindedir.
        </div>
        {affiliateEnabled && r.upper !== null && r.inch >= 32 && (
          <ToolSearch guide="televizyon-alirken" option={r.inch - r.lower <= r.upper - r.inch ? r.lower : r.upper} />
        )}
      </div>
    </div>
  );
}
