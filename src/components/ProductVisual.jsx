import React from 'react';
import {
  Headphones,
  Laptop,
  Watch,
  Camera,
  Speaker,
  Shirt,
  Luggage,
  Sparkles,
  Coffee,
} from 'lucide-react';

export default function ProductVisual({ type }) {
  switch (type) {
    case 'phone-blue':
    case 'phone-moto':
      return (
        <div className="flex items-center justify-center gap-1.5">
          <div className="w-8 h-14 rounded-lg bg-slate-900 border-2 border-slate-700 p-1 flex flex-col justify-between shadow-xs">
            <div className="grid grid-cols-2 gap-0.5">
              <span className="h-2 rounded-xs bg-sky-200" />
              <span className="h-2 rounded-xs bg-white/80" />
            </div>
            <div className="h-4 rounded-xs bg-indigo-200/80" />
          </div>
          <div className="w-8 h-14 rounded-lg bg-gradient-to-b from-[#4B87E8] to-[#3465BD] border border-blue-300 p-1 shadow-xs">
            <div className="w-2.5 h-4 rounded-sm bg-blue-900/40" />
          </div>
        </div>
      );
    case 'phone-ultra':
      return (
        <div className="flex items-center justify-center gap-1">
          <div className="w-9 h-14 rounded-md bg-gradient-to-b from-slate-200 to-slate-400 border border-slate-300 p-1 shadow-xs">
            <div className="space-y-0.5">
              <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
              <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
              <div className="w-1.5 h-1.5 rounded-full bg-slate-800" />
            </div>
          </div>
          <div className="w-9 h-14 rounded-md bg-gradient-to-br from-amber-100 via-slate-100 to-indigo-200 border border-slate-300 flex items-center justify-center text-[6px] font-bold text-slate-700 shadow-xs">
            S25 Ultra
          </div>
        </div>
      );
    case 'smartwatch':
      return (
        <div className="flex flex-col items-center">
          <div className="w-5 h-2.5 bg-slate-800 rounded-t" />
          <div className="w-11 h-11 rounded-xl bg-slate-900 border-2 border-slate-700 flex items-center justify-center shadow-sm">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 via-rose-500 to-amber-400 flex items-center justify-center text-[7px] font-black text-white">
              10:09
            </div>
          </div>
          <div className="w-5 h-2.5 bg-slate-800 rounded-b" />
        </div>
      );
    case 'suitcase-black':
      return <Luggage className="w-12 h-12 text-slate-800" strokeWidth={1.6} />;
    case 'suitcase-blue':
      return <Luggage className="w-12 h-12 text-blue-600" strokeWidth={1.6} />;
    case 'headphones':
      return <Headphones className="w-12 h-12 text-slate-600" strokeWidth={1.7} />;
    case 'jacket':
      return <Shirt className="w-12 h-12 text-indigo-700 fill-indigo-100" strokeWidth={1.6} />;
    case 'blender':
      return (
        <div className="flex flex-col items-center">
          <div className="w-7 h-9 rounded-t-lg bg-rose-100 border border-rose-300 flex items-center justify-center">
            <div className="w-4 h-5 rounded-full bg-rose-400/70" />
          </div>
          <div className="w-9 h-5 rounded-b-lg bg-slate-800" />
        </div>
      );
    case 'airfryer':
      return (
        <div className="w-11 h-12 rounded-2xl bg-slate-900 border border-slate-700 p-1.5 flex flex-col items-center justify-between shadow-sm">
          <div className="w-3 h-3 rounded-full border border-slate-400" />
          <div className="px-1 py-0.5 rounded bg-sky-500 text-[6px] font-black text-white">
            No.1
          </div>
          <div className="w-6 h-2 rounded-sm bg-slate-700" />
        </div>
      );
    case 'laptop':
      return <Laptop className="w-12 h-12 text-slate-700" strokeWidth={1.6} />;
    case 'perfume':
      return (
        <div className="flex flex-col items-center">
          <div className="w-3 h-2 bg-slate-300 rounded-t-sm" />
          <div className="w-9 h-10 rounded-lg bg-gradient-to-b from-sky-200 to-blue-400 border border-blue-300 shadow-xs flex items-center justify-center text-[7px] font-bold text-blue-950">
            100ml
          </div>
        </div>
      );
    case 'gopro':
      return <Camera className="w-12 h-12 text-slate-800" strokeWidth={1.7} />;
    case 'marshall':
      return (
        <div className="w-14 h-9 rounded-lg bg-slate-900 border-2 border-amber-200/70 flex items-center justify-center shadow-sm">
          <span className="text-[7px] font-serif italic text-amber-200">Marshall</span>
        </div>
      );
    case 'jbl':
      return (
        <div className="w-11 h-12 rounded-2xl bg-slate-900 flex items-center justify-center shadow-sm">
          <div className="w-7 h-7 rounded-full border-2 border-pink-500 bg-gradient-to-tr from-fuchsia-500/30 to-orange-400/30 flex items-center justify-center text-[7px] font-black text-white">
            JBL
          </div>
        </div>
      );
    case 'lipstick':
      return (
        <div className="flex items-end gap-1.5">
          <div className="w-3 h-12 rounded-sm bg-rose-700 border-t-4 border-white shadow-xs" />
          <Sparkles className="w-5 h-5 text-rose-500" />
        </div>
      );
    case 'watch-rose':
      return <Watch className="w-11 h-11 text-rose-400" strokeWidth={1.7} />;
    case 'watch-gold':
      return <Watch className="w-11 h-11 text-amber-500" strokeWidth={1.7} />;
    case 'watch-leather':
      return <Watch className="w-11 h-11 text-amber-800" strokeWidth={1.7} />;
    case 'watch-silver':
    case 'watch-chrono':
      return <Watch className="w-11 h-11 text-slate-500" strokeWidth={1.7} />;
    default:
      return <Speaker className="w-11 h-11 text-indigo-500" />;
  }
}
