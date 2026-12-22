import Link from 'next/link';
import { Smartphone, Laptop, Tv, BookOpen, Gamepad2, WashingMachine, CookingPot, Sofa, Sparkles, PawPrint, Baby, Shirt, Tent, Music, Camera, Car, Bike, Hammer, Plane, Briefcase } from 'lucide-react';
import { departments } from '@/data/departments';

const icons=[Smartphone,Laptop,Tv,BookOpen,Gamepad2,WashingMachine,CookingPot,Sofa,Sparkles,PawPrint,Baby,Shirt,Tent,Music,Camera,Car,Bike,Hammer,Plane,Briefcase];
const tones=['bg-emerald-100 text-emerald-900','bg-blue-100 text-blue-900','bg-violet-100 text-violet-900','bg-amber-100 text-amber-900','bg-rose-100 text-rose-900'];

export default function DepartmentGrid(){
  return <nav aria-label="Alışveriş bölümleri" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
    {departments.map((d,i)=>{
      const Icon=icons[i]??Briefcase;
      return <Link key={d.id} href={'/kategoriler/#'+d.id} prefetch={false}
        className="flex gap-2 items-center rounded-2xl p-2 sm:p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-emerald-600">
        <span className={'rounded-xl shrink-0 p-2 '+tones[i%tones.length]}><Icon size={19}/></span>
        <span className="font-bold text-xs sm:text-sm">{d.name}<small className="block font-normal text-slate-600 dark:text-slate-300">{d.groups.length} kategori</small></span>
      </Link>
    })}
  </nav>;
}
