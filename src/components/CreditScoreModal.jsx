import React from 'react';
import { X, ShieldCheck, TrendingUp } from 'lucide-react';

export default function CreditScoreModal({ score = 782, onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center animate-fade-in">
      <div className="w-full max-w-[430px] bg-white rounded-t-[28px] sm:rounded-[28px] p-5 shadow-2xl animate-slide-up space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-gray-900">Your Credit Score</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="rounded-3xl bg-[#F6F7FB] p-6 text-center">
          <svg viewBox="0 0 180 105" className="w-48 h-28 mx-auto">
            <path d="M 20 90 A 70 70 0 0 1 160 90" fill="none" stroke="#E5E7EB" strokeWidth="14" strokeLinecap="round" />
            <path d="M 20 90 A 70 70 0 0 1 60 32" fill="none" stroke="#FB7185" strokeWidth="14" strokeLinecap="round" />
            <path d="M 65 29 A 70 70 0 0 1 115 29" fill="none" stroke="#FACC15" strokeWidth="14" strokeLinecap="round" />
            <path d="M 120 32 A 70 70 0 0 1 160 90" fill="none" stroke="#22C55E" strokeWidth="14" strokeLinecap="round" />
            <text x="90" y="78" textAnchor="middle" className="fill-gray-900 text-3xl font-extrabold">
              {score}
            </text>
            <text x="90" y="96" textAnchor="middle" className="fill-emerald-600 text-[11px] font-bold">
              EXCELLENT (Out of 900)
            </text>
          </svg>
          <p className="text-xs text-gray-500 mt-2">
            Powered by Experian • Zero impact on your credit score
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100">
            <div className="font-bold text-emerald-700 flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              On-time payments
            </div>
            <div className="text-base font-extrabold text-gray-900 mt-1">100%</div>
          </div>
          <div className="p-3 rounded-2xl bg-indigo-50 border border-indigo-100">
            <div className="font-bold text-[#4338CA] flex items-center gap-1">
              <TrendingUp className="w-3.5 h-3.5" />
              Credit utilization
            </div>
            <div className="text-base font-extrabold text-gray-900 mt-1">9%</div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full h-11 rounded-2xl bg-[#B4FA5C] text-gray-950 text-sm font-extrabold cursor-pointer"
        >
          Back to superUPI
        </button>
      </div>
    </div>
  );
}
