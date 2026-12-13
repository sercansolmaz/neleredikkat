'use client';

import ToolSearch from '@/components/ToolSearch';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { Calculator, RotateCcw, CheckCircle2, AlertTriangle, ShieldCheck, FileText } from 'lucide-react';

/**
 * Espresso makinesi tipi seçici — günlük tüketim, süt kullanımı, öğütme/ayar isteği
 * ve bütçeye göre makine TİPİ yönlendirmesi. Marka/model önermez.
 */

interface State {
  cups: 'low' | 'mid' | 'high';
  milk: 'rare' | 'often';
  effort: 'none' | 'some' | 'full';
  budget: 'low' | 'mid' | 'high';
}

const DEFAULTS: State = {
  cups: 'mid',
  milk: 'often',
  effort: 'none',
  budget: 'mid'
};

type MachineType = 'auto' | 'semi' | 'pod' | 'manual';

interface Recommendation {
  type: MachineType;
  headline: string;
  reasons: string[];
  warnings: string[];
  checks: string[];
}

const HEADLINES: Record<MachineType, string> = {
  auto: 'Tam otomatik (öğütücülü)',
  semi: 'Yarı otomatik + ayrı öğütücü',
  pod: 'Kapsüllü/pod sistem',
  manual: 'Manuel/kol tipi (giriş)'
};

const CHECKS: Record<MachineType, string[]> = {
  auto: [
    '9 bar yeterli; 15–20 bar yazısı pazarlamadır, kaliteyi bar sayısı belirlemez.',
    'Demleme ünitesi çıkarılıp yıkanabiliyor mu? Çıkarılamayan ünite zamanla kokar ve tıkanır.',
    'Öğütücü ayarı kademeli mi ve su haznesi/telve kutusu kolay erişilir mi?'
  ],
  semi: [
    '9 bar yeterli; 15–20 bar pazarlamadır. Asıl fark basınç stabilitesi ve sıcaklık kararlılığıdır.',
    'Buhar ve espresso aynı anda için çift ısıtıcı ya da termoblok var mı? Tek ısıtıcıda süt köpürtmek için beklersin.',
    'Ayrı öğütücü kademesiz/ince ayarlı mı? Espresso kalitesinin büyük kısmı öğütücüden gelir; makineye ayırdığın bütçeyi öğütücüyle dengele.'
  ],
  pod: [
    'Kapsül başı maliyet: günlük tüketimle çarpıp aylık tutara bak; uzun vadede en pahalı yöntemdir.',
    'Kapsül ekosistemi açık mı, yoksa tek markaya mı bağlısın? Kapsül bulunabilirliği ve fiyat riskini kontrol et.',
    'Süt köpürtücü dahil mi, yoksa ayrı mı alınıyor? Dahil değilse süt içecekleri ek yatırım ister.'
  ],
  manual: [
    '9 bar yeterli; kol tipinde basıncı sen oluşturursun, 15–20 bar iddiası anlamsızdır.',
    'Kapsül ya da hazır öğütülmüş kahveyle mi, taze çekirdekle mi çalışacak? Taze çekirdek için ayrı bir öğütücü bütçesi gerekir.',
    'Buhar çubuğu (süt köpürtme) var mı ve ısınma süresi ne kadar? Giriş modellerde sıcaklık dalgalanabilir.'
  ]
};

function recommend(s: State): Recommendation {
  let type: MachineType;
  const reasons: string[] = [];
  const warnings: string[] = [];

  if (s.effort === 'none') {
    if (s.budget === 'low' || (s.cups === 'low' && s.milk === 'rare')) {
      type = 'pod';
      reasons.push('Tek tuşla çalışsın istiyorsun; bütçen sınırlıysa ya da az kahve içiyorsan kapsüllü sistem pratik bir seçenek olabilir. Kapsül başına maliyeti de karşılaştır.');
    } else {
      type = 'auto';
      reasons.push('Tek tuş istiyorsun ve bütçen uygun: tam otomatik makine öğütme, tamplama ve demlemeyi kendisi yapar.');
    }
  } else if (s.effort === 'some') {
    if (s.budget === 'low') {
      type = 'manual';
      reasons.push('Biraz uğraşmaya hazırsın ama bütçen düşük: giriş seviyesi manuel modelleri karşılaştır. Öğütücü masrafını da hesaba kat.');
    } else if (s.cups === 'high') {
      type = 'auto';
      reasons.push('Günde 6+ kahvede her seferinde elle öğütüp tamplamak yorar; tam otomatik makine hız ve tutarlılık sağlar.');
    } else {
      type = 'semi';
      reasons.push('Biraz uğraşmaya hazırsın ve bütçen yeterli: yarı otomatik makine + ayrı öğütücü kontrolü sende bırakır, ödülünü fincanda alırsın.');
    }
  } else {
    if (s.budget === 'low') {
      type = 'manual';
      reasons.push('Tam kontrol istiyorsun ama bütçen düşük: manuel makinelerde öğütücü dahil toplam maliyeti karşılaştır.');
    } else {
      type = 'semi';
      reasons.push('Tam kontrol istiyorsun: yarı otomatik makine + ayrı öğütücü, öğütme inceliğini, dozu ve süreyi senin belirlemene izin verir.');
    }
  }

  // Tüketim notları
  if (s.cups === 'high') {
    reasons.push('Günde 6+ kahve: makinenin ısınma/yenileme hızı ve su haznesi kapasitesi önemlidir.');
    if (type === 'pod') warnings.push('Günde 6+ kapsül ciddi aylık maliyet demektir; bütçeni artırıp tam otomatiğe bakmak uzun vadede daha ucuz olabilir.');
    if (type === 'manual') warnings.push('Günde 6+ kahveyi kol tipiyle hazırlamak yavaş ve yorucudur; kullanım yoğunsa bütçe artırmayı düşün.');
  }
  if (s.cups === 'low' && type === 'auto') {
    warnings.push('Günde 1–2 kahvede tam otomatik makine seyrek kullanılırsa temizlik ve bakım yükü kahve başına yüksek kalır; kapsüllü sistem de alternatif.');
  }

  // Süt notları
  if (s.milk === 'often') {
    if (type === 'auto') reasons.push('Süt içecekleri sık: otomatik süt sistemi ya da buhar çubuğu olsun; süt devresinin temizlenmesi kolay olmalı.');
    if (type === 'semi') reasons.push('Süt içecekleri sık: buhar çubuğu güçlü olmalı; latte ve cappuccino için buhar ve espresso aynı anda hazırlanabilmesi büyük kolaylıktır.');
    if (type === 'pod') warnings.push('Süt içecekleri sık: kapsüllü sistemde süt köpürtücü çoğu zaman ayrı bir cihaz ya da ek parçadır; toplam maliyete ekle.');
    if (type === 'manual') warnings.push('Süt içecekleri sık: giriş seviyesi manuel makinelerde buhar gücü zayıf kalabilir; köpük kalitesini incele.');
  }

  return { type, headline: HEADLINES[type], reasons, warnings, checks: CHECKS[type] };
}

function ChipGroup<T extends string>({ label, value, onChange, options }: {
  label: string; value: T; onChange: (v: T) => void; options: { v: T; l: string; d?: string }[];
}) {
  return (
    <div className="space-y-2">
      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</span>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {options.map(o => (
          <button key={o.v} type="button" onClick={() => onChange(o.v)}
            className={`text-left text-xs font-semibold px-3.5 py-2.5 rounded-xl border transition-colors ${
              value === o.v
                ? 'bg-emerald-600 text-white border-emerald-600'
                : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-emerald-400'
            }`}
          >
            <div>{o.l}</div>
            {o.d && <div className={`text-[10px] font-normal mt-0.5 ${value === o.v ? 'text-emerald-50/80' : 'text-slate-400'}`}>{o.d}</div>}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function EspressoSelector({ affiliateEnabled = false }: { affiliateEnabled?: boolean }) {
  const [s, setS] = useState<State>(DEFAULTS);
  const r = useMemo(() => recommend(s), [s]);

  return (
    <div className="bg-white dark:bg-slate-800/90 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 sm:p-7 space-y-7 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Calculator className="w-5 h-5 text-emerald-600" />
            Makine Tipini 4 Soruda Belirle
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Günlük tüketimini, süt kullanımını, uğraşma isteğini ve bütçeni seç — sistem sana aranacak makine tipini ve kontrol maddelerini versin.
          </p>
        </div>
        <button onClick={() => setS(DEFAULTS)}
          className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-xl transition-colors flex-shrink-0"
          title="Sıfırla">
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      <ChipGroup label="Günde kaç kahve?" value={s.cups} onChange={cups => setS({ ...s, cups })}
        options={[
          { v: 'low', l: '1–2 kahve' },
          { v: 'mid', l: '3–5 kahve' },
          { v: 'high', l: '6+ kahve' }
        ]} />

      <ChipGroup label="Sütlü içecek içiyor musun?" value={s.milk} onChange={milk => setS({ ...s, milk })}
        options={[
          { v: 'rare', l: 'Nadiren', d: 'Çoğunlukla sade espresso/americano' },
          { v: 'often', l: 'Sık', d: 'Latte, cappuccino' }
        ]} />

      <ChipGroup label="Öğütme ve ayarla uğraşmak?" value={s.effort} onChange={effort => setS({ ...s, effort })}
        options={[
          { v: 'none', l: 'Hayır, tek tuş' },
          { v: 'some', l: 'Biraz' },
          { v: 'full', l: 'Evet, tam kontrol' }
        ]} />

      <ChipGroup label="Bütçe" value={s.budget} onChange={budget => setS({ ...s, budget })}
        options={[
          { v: 'low', l: 'Düşük' },
          { v: 'mid', l: 'Orta' },
          { v: 'high', l: 'Yüksek' }
        ]} />

      {/* Sonuç */}
      <div className="rounded-2xl border-2 border-emerald-500/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 sm:p-6 space-y-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Aradığın tip</div>
          <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">{r.headline}</div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Neden bu yön?</div>
          <ul className="space-y-1.5">
            {r.reasons.map(t => (
              <li key={t} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />{t}
              </li>
            ))}
          </ul>
        </div>

        {r.warnings.length > 0 && (
          <div className="space-y-2">
            <div className="text-xs font-bold text-amber-700 dark:text-amber-300 uppercase tracking-wider">Dikkat</div>
            <ul className="space-y-1.5">
              {r.warnings.map(t => (
                <li key={t} className="flex items-start gap-2 text-sm text-amber-900 dark:text-amber-200">
                  <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />{t}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-2">
          <div className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">Kontrol edilecek 3 madde</div>
          <ul className="space-y-1.5">
            {r.checks.map(t => (
              <li key={t} className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />{t}
              </li>
            ))}
          </ul>
        </div>

        <Link
          href="/ev-yasam/espresso-makinesi-alirken/"
          className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 hover:underline"
        >
          <FileText className="w-4 h-4" />
          Espresso Makinesi Alırken rehberine git
        </Link>

        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          Bu yönlendirme makine <strong>tipi</strong> kararındır; belirli marka ya da model önerisi değildir. Kural tabanlıdır ve ortalama kullanım için tavsiye üretir.
        </p>
        {affiliateEnabled && (
          <ToolSearch guide="espresso-makinesi-alirken" option={r.type} />
        )}
      </div>
    </div>
  );
}
