import React from 'react';
import { Sparkles, Play } from 'lucide-react';

export default function TravelBenefitsSheet({ onUnlock, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-[2px] flex items-end justify-center animate-fade-in">
      {/* Backdrop click closes */}
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-[430px] bg-white rounded-t-[28px] px-5 pt-3 pb-6 shadow-2xl animate-slide-up">
        {/* Handle bar */}
        <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-5" />

        <h2 className="text-[22px] font-extrabold tracking-tight text-gray-900">
          Travel <span className="text-[#4338CA]">superBenefits</span>
        </h2>
        <p className="text-[13px] text-gray-500 mt-1 leading-relaxed">
          This feature is available for a selected set of users
        </p>

        {/* Dual Offer Cards matching exact screenshot */}
        <div className="mt-5 flex items-center gap-2">
          <div className="flex-1 rounded-2xl bg-gradient-to-br from-[#FFF0F7] to-[#FCE7F3] border border-pink-100 p-3 flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-500 text-white flex items-center justify-center shrink-0 shadow-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-[13px] font-extrabold text-gray-900 leading-tight">
                Flat 5% Off
              </div>
              <div className="text-[10px] font-medium text-gray-500 mt-0.5">
                on superUPI
              </div>
            </div>
          </div>

          <span className="text-gray-400 font-bold text-sm">+</span>

          <div className="flex-1 rounded-2xl bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] border border-emerald-100 p-3 flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 text-white flex items-center justify-center shrink-0 shadow-sm font-extrabold text-xs">
              %
            </div>
            <div>
              <div className="text-[13px] font-extrabold text-gray-900 leading-tight">
                Upto 25% discount
              </div>
              <div className="text-[10px] font-medium text-gray-500 mt-0.5">
                via coupons
              </div>
            </div>
          </div>
        </div>

        {/* Lime Green Unlock CTA */}
        <button
          type="button"
          onClick={onUnlock}
          className="mt-6 w-full h-12 rounded-2xl bg-[#B4FA5C] hover:bg-[#a6f446] active:scale-[0.99] transition flex items-center justify-center gap-2 text-[15px] font-extrabold text-gray-950 shadow-sm cursor-pointer"
        >
          <span>Unlock now</span>
          <span className="w-5 h-5 rounded-md border border-gray-900/40 flex items-center justify-center">
            <Play className="w-2.5 h-2.5 fill-gray-900" />
          </span>
        </button>
      </div>
    </div>
  );
}
