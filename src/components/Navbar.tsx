'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Moon, Sun, House, Sparkles, Search, Compass, Layers, Menu, X, ShieldCheck, Calculator, Newspaper } from 'lucide-react';
import { departments, groupCount } from '@/data/departments';
import { ReadingList } from './ReadingList';
import { GUIDES } from '@/data/guides';
import QuickSearchOverlay from '@/components/QuickSearchOverlay';

function ThemeButton() {
  return <button aria-label="Gece modunu değiştir" className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800" onClick={()=>{
    const root=document.documentElement;
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
    try {localStorage.setItem('nd-theme',root.dataset.theme)}catch{}
  }}><Moon className="dark:hidden" size={19}/><Sun className="hidden dark:block" size={19}/></button>
}

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);
  const [quickSearchOpen, setQuickSearchOpen] = useState(false);

  // ⌘K / Ctrl+K ile aç/kapat
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setQuickSearchOpen(o => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <><header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <Link href="/" className="flex items-center gap-1.5 sm:gap-2.5 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-teal-500 flex items-center justify-center text-white shadow-md shadow-emerald-500/20 group-hover:scale-105 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-lg sm:text-xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
                Nelere <span className="text-emerald-600 dark:text-emerald-400">Dikkat</span>
              </span>

            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-4 text-sm font-medium">
            <div className="relative" onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setCatDropdownOpen(false); }}
              onKeyDown={e => { if (e.key === 'Escape') setCatDropdownOpen(false); }}>
              <button
                onClick={() => setCatDropdownOpen(!catDropdownOpen)}
                aria-expanded={catDropdownOpen}
                className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 py-2 transition-colors"
              >
                <Layers className="w-4 h-4 text-emerald-600" />
                <span>Kategoriler</span>
              </button>

              {/* Categories Dropdown */}
              {catDropdownOpen && (
                <div className="absolute top-full -left-16 w-[520px] max-h-[75dvh] overflow-y-auto mt-1 bg-white dark:bg-slate-900 rounded-xl shadow-xl border border-slate-200 dark:border-slate-800 p-2 grid grid-cols-2 gap-1 z-50 animate-in fade-in slide-in-from-top-2">
                  <Link href="/kategoriler/" onClick={()=>setCatDropdownOpen(false)} className="col-span-2 rounded-xl bg-emerald-100 text-emerald-950 px-3 py-3 font-bold">Tüm kategoriler ({groupCount}) →</Link>
                  {departments.map(cat => (
                    <Link
                      key={cat.id}
                      onClick={() => setCatDropdownOpen(false)}
                      href={'/kategoriler/#'+cat.id}
                      className="flex items-center justify-between px-3 py-2 rounded-lg text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <span>{cat.name}</span>
                      <span className="text-xs text-slate-400 font-normal">{cat.groups.length}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/#urunler"
              className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 py-2 transition-colors"
            >
              <Compass className="w-4 h-4 text-emerald-600" />
              <span>Ürünler</span>
            </Link>

            <Link
              href="/araclar/"
              className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 py-2 transition-colors"
            >
              <Calculator className="w-4 h-4 text-emerald-600" />
              <span>Araçlar</span>
            </Link>

            <Link
              href="/blog/"
              className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 py-2 transition-colors"
            >
              <Newspaper aria-hidden="true" className="w-4 h-4 text-emerald-600" />
              <span>Blog</span>
            </Link>
            <Link
              href="/yolculuklar"
              className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 py-2 transition-colors"
            >
              <Compass className="w-4 h-4 text-emerald-600" />
              <span>Yolculuklar</span>
            </Link>

            <Link
              href="/ne-almaliyim/"
              className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200 hover:text-emerald-600 dark:hover:text-emerald-400 py-2 transition-colors"
            >
              <Compass className="w-4 h-4 text-emerald-600" />
              <span>Ne almalıyım?</span>
            </Link>

            <button
              onClick={() => setQuickSearchOpen(true)}
              className="flex items-center gap-2 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 px-3.5 py-1.5 rounded-lg text-xs font-medium border border-slate-200 dark:border-slate-700 transition-all"
              aria-label="Hızlı Arama"
            >
              <Search className="w-3.5 h-3.5 text-slate-400" />
              <span>Hızlı Arama...</span>
              <kbd className="hidden lg:inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-400 dark:text-slate-500 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded px-1.5 py-0.5">
                ⌘K
              </kbd>
            </button>
            <ThemeButton/><ReadingList guides={GUIDES}/>
          </nav>

          {/* Mobile Search & Hamburger */}
          <div className="flex xl:hidden items-center gap-0.5 sm:gap-2">
            <ThemeButton/><div className="hidden sm:block"><ReadingList guides={GUIDES} mobile/></div>
            <button
              onClick={() => setQuickSearchOpen(true)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              aria-label="Arama Yap"
            >
              <Search className="w-5 h-5 text-emerald-600" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
              aria-label="Menü"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="xl:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 pt-2 pb-6 space-y-3">
          <button
            onClick={() => { setMobileMenuOpen(false); setQuickSearchOpen(true); }}
            className="w-full flex items-center gap-3 p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-800 dark:text-slate-200 font-medium"
          >
            <Search className="w-5 h-5 text-emerald-600" />
            <span>Neye dikkat etmelisin? Arama Yap</span>
          </button>

          <Link
            href="/#urunler"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-medium"
          >
            <Compass className="w-5 h-5 text-emerald-600" />
            <span>Ürün rehberleri</span>
          </Link>

          <Link
            href="/araclar/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-medium"
          >
            <Calculator className="w-5 h-5 text-emerald-600" />
            <span>Karar Araçları</span>
          </Link>

          <Link
            href="/blog/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-medium"
          >
            <Newspaper aria-hidden="true" className="w-5 h-5 text-emerald-600" />
            <span>Alışveriş blogu</span>
          </Link>
          <Link
            href="/yolculuklar"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-medium"
          >
            <Compass className="w-5 h-5 text-emerald-600" />
            <span>Yolculuklar</span>
          </Link>

          <Link
            href="/ne-almaliyim/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center gap-3 p-3 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl font-medium"
          >
            <Compass className="w-5 h-5 text-emerald-600" />
            <span>Ne almalıyım?</span>
          </Link>

          <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2 px-3">
              Kategoriler
            </span>
            <div className="grid grid-cols-2 gap-1">
              <Link href="/kategoriler/" onClick={()=>setMobileMenuOpen(false)} className="col-span-2 text-sm font-bold py-3 px-3">Tüm kategoriler ({groupCount}) →</Link>
              {departments.map(cat => (
                <Link
                  key={cat.id}
                  href={'/kategoriler/#'+cat.id}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Hızlı Arama Overlay */}
      <QuickSearchOverlay open={quickSearchOpen} onClose={() => setQuickSearchOpen(false)} />
    </header>
    {!mobileMenuOpen && !quickSearchOpen && <nav className="nd-dock sm:hidden print:hidden" aria-label="Mobil gezinme">
      <Link href="/"><House/>Ana sayfa</Link>
      <button onClick={()=>setQuickSearchOpen(true)}><Search/>Ara</button>
      <Link href="/#kesfet"><Sparkles/>Keşfet</Link>
      <ReadingList guides={GUIDES}/>
    </nav>}</>
  );
}
