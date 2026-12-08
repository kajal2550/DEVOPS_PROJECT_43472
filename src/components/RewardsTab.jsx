import React, { useState } from 'react';
import {
  ChevronLeft,
  MessageSquareMore,
  ChevronRight,
  ArrowUpRight,
  Info,
  Sparkles,
} from 'lucide-react';

const EXACT_CASHBACK_HISTORY = [
  { id: 'cb-1', letter: 'J', bg: 'bg-[#DCEBFB] text-[#1E40AF]', name: 'Jagtar Singh', date: "8 Dec '26", amount: '₹0.06' },
  { id: 'cb-2', letter: 'A', bg: 'bg-[#D6F5E3] text-[#166534]', name: 'Amrik Singh', date: "7 Dec '26", amount: '₹0.02' },
  { id: 'cb-3', letter: 'S', bg: 'bg-[#FBE4D2] text-[#9A3412]', name: 'Sudesh Refreshment', date: "7 Dec '26", amount: '₹0.48' },
  { id: 'cb-4', letter: 'S', bg: 'bg-[#FBE4D2] text-[#9A3412]', name: 'Satnam Rai So Mohinder Pal', date: "7 Dec '26", amount: '₹0.15' },
  { id: 'cb-5', letter: 'D', bg: 'bg-[#E6E4FA] text-[#3730A3]', name: 'Dinesh Kumar Pasman', date: "4 Dec '26", amount: '₹0.05' },
  { id: 'cb-6', letter: 'G', bg: 'bg-[#FADDDD] text-[#991B1B]', name: 'Gajendra', date: "4 Dec '26", amount: '₹0.19' },
  { id: 'cb-7', letter: 'G', bg: 'bg-[#FADDDD] text-[#991B1B]', name: 'Gajendra', date: "4 Dec '26", amount: '₹0.30' },
  { id: 'cb-8', letter: 'S', bg: 'bg-[#FBE4D2] text-[#9A3412]', name: 'S Sudhir Sweets', date: "3 Dec '26", amount: '₹3.00' },
  { id: 'cb-9', letter: 'A', bg: 'bg-[#D6F5E3] text-[#166534]', name: 'Adarsh Gupta', date: "3 Dec '26", amount: '₹0.03' },
  { id: 'cb-10', letter: 'M', bg: 'bg-[#F8ECCB] text-[#92400E]', name: 'Monika Rani', date: "1 Dec '26", amount: '₹0.04' },
  { id: 'cb-11', letter: 'S', bg: 'bg-[#FBE4D2] text-[#9A3412]', name: 'Satpal Singh', date: "1 Dec '26", amount: '₹0.06' },
  { id: 'cb-12', letter: 'A', bg: 'bg-[#D6F5E3] text-[#166534]', name: 'Anil Stationary', date: "30 Nov '26", amount: '₹0.04' },
  { id: 'cb-13', letter: 'A', bg: 'bg-[#D6F5E3] text-[#166534]', name: 'Anil Stationary', date: "30 Nov '26", amount: '₹0.05' },
  { id: 'cb-14', letter: 'B', bg: 'bg-[#DCEBFB] text-[#1E40AF]', name: 'Bhawani Cafe', date: "30 Nov '26", amount: '₹0.14' },
  { id: 'cb-15', letter: 'S', bg: 'bg-[#FBE4D2] text-[#9A3412]', name: 'Satnam Singh', date: "30 Nov '26", amount: '₹0.15' },
  { id: 'cb-16', letter: 'M', bg: 'bg-[#F8ECCB] text-[#92400E]', name: 'Mr Rajneesh Kumar', date: "28 Nov '26", amount: '₹0.03' },
  { id: 'cb-17', letter: 'K', bg: 'bg-[#FBE4D2] text-[#9A3412]', name: 'Kulvir Singh', date: "28 Nov '26", amount: '₹0.05' },
];

export default function RewardsTab({ onBack, onOpenFreeGift }) {
  const [showCoupons, setShowCoupons] = useState(false);

  return (
    <div className="min-h-full bg-[#F5F6FB] pb-8">
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-20 bg-[#F5F6FB]/95 backdrop-blur-md px-4 pt-3 pb-2.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back"
            className="w-8 h-8 -ml-1 rounded-full flex items-center justify-center text-gray-800 hover:bg-gray-200/60 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-[18px] font-bold text-gray-900">Rewards</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCoupons((s) => !s)}
            className="px-3 py-1.5 rounded-xl bg-white border border-gray-200 text-xs font-bold text-gray-800 shadow-2xs cursor-pointer"
          >
            Coupons
          </button>
          <button
            type="button"
            aria-label="Help"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-700 hover:bg-gray-200/60 cursor-pointer"
          >
            <MessageSquareMore className="w-5 h-5" />
          </button>
        </div>
      </header>

      <div className="px-4 space-y-4">
        {showCoupons && (
          <div className="rounded-2xl bg-white p-3.5 border border-indigo-100 text-xs flex items-center justify-between animate-fade-in">
            <div>
              <div className="font-extrabold text-gray-900">SUPER25 • Flight &amp; Store Coupon</div>
              <div className="text-gray-500">Upto 25% off on Cleartrip &amp; Splitstore</div>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-[#AEF658] font-extrabold text-gray-950">ACTIVE</span>
          </div>
        )}

        {/* Hero Lifetime Cashback Card */}
        <div className="rounded-[24px] bg-white shadow-sm border border-gray-100 overflow-hidden">
          <div className="relative bg-gradient-to-b from-[#4346FA] via-[#4C3DF2] to-[#3B2EE6] p-5 text-white text-center">
            <Sparkles className="w-4 h-4 text-yellow-300 absolute top-5 left-10 opacity-80" />
            <Sparkles className="w-4 h-4 text-pink-300 absolute top-14 right-8 opacity-80" />

            <div className="text-[12.5px] font-medium text-indigo-100">Lifetime cashback</div>
            <div className="text-[40px] font-black tracking-tight leading-tight mt-0.5">
              ₹ 95.20
            </div>

            <div className="mt-3 space-y-1.5 text-[13px] px-2">
              <div className="flex items-center justify-between">
                <span className="text-indigo-100 font-medium">Redeemed/expired</span>
                <span className="font-extrabold">₹85.88</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-indigo-100 font-medium">Redeemable</span>
                <span className="font-extrabold">₹9.32</span>
              </div>
            </div>

            <button
              type="button"
              disabled
              className="mt-4 w-full h-11 rounded-xl bg-gray-300/90 text-gray-600 text-[13.5px] font-extrabold cursor-not-allowed"
            >
              Min ₹10.0 to redeem
            </button>
          </div>

          {/* Bottom Strip: Get extra cashback of ₹6000 > */}
          <button
            type="button"
            onClick={onOpenFreeGift}
            className="w-full px-4 py-2.5 bg-white flex items-center justify-between text-xs cursor-pointer hover:bg-gray-50"
          >
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-white text-[10px] font-black">₹</span>
              <span className="font-semibold text-gray-700">
                Get extra cashback of <span className="font-extrabold text-pink-600">₹6000</span>
              </span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* More rewards for you */}
        <section>
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-[15.5px] font-extrabold text-gray-900">More rewards for you</h2>
            <button
              type="button"
              onClick={onOpenFreeGift}
              className="inline-flex items-center gap-1 text-xs font-extrabold text-[#4346FA] cursor-pointer"
            >
              <span>View all</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
            <button
              type="button"
              onClick={onOpenFreeGift}
              className="min-w-[132px] rounded-2xl bg-white p-3 border border-gray-100 text-center shadow-2xs flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="text-[12px] font-extrabold text-gray-900">
                  Earn <span className="text-[#4346FA]">₹100</span>
                </div>
                <div className="text-[10px] text-gray-500 mt-0.5">When you refer your friends</div>
              </div>
              <div className="mt-3 h-14 rounded-xl bg-indigo-50 flex items-center justify-center text-[#4346FA] font-black text-xs">
                super.money
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenFreeGift}
              className="min-w-[132px] rounded-2xl bg-white p-3 border border-gray-100 text-center shadow-2xs flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="text-[12px] font-extrabold text-gray-900">Gift ₹21</div>
                <div className="text-[10px] text-gray-500 mt-0.5">free cash to your friends</div>
              </div>
              <div className="mt-3 h-14 rounded-xl bg-gradient-to-r from-[#34D86E] to-[#2BC55F] text-white flex flex-col items-center justify-center font-black">
                <span className="text-[8px]">FREE CASH</span>
                <span className="text-lg leading-none">₹21</span>
              </div>
            </button>

            <button
              type="button"
              onClick={onOpenFreeGift}
              className="min-w-[132px] rounded-2xl bg-white p-3 border border-gray-100 text-center shadow-2xs flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="text-[12px] font-extrabold text-gray-900">
                  Earn <span className="text-[#4346FA]">₹100</span>
                </div>
                <div className="text-[10px] text-gray-500 mt-0.5">on friend&apos;s 1st splitStore</div>
              </div>
              <div className="mt-3 h-14 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center font-extrabold text-xs">
                splitStore
              </div>
            </button>
          </div>
        </section>

        {/* Cashback history */}
        <section>
          <h2 className="text-[16px] font-extrabold text-gray-900">Cashback history</h2>
          <p className="text-[11.5px] text-gray-500 flex items-center gap-1 mt-0.5 mb-3">
            <span>Your cashback expires every 6 months</span>
            <Info className="w-3.5 h-3.5 text-gray-400" />
          </p>

          <div className="divide-y divide-gray-200/60">
            {EXACT_CASHBACK_HISTORY.map((item) => (
              <div key={item.id} className="py-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm shrink-0 ${item.bg}`}
                  >
                    {item.letter}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[14px] font-bold text-gray-900 leading-snug">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-gray-500 mt-0.5">{item.date}</div>
                  </div>
                </div>
                <div className="text-[14px] font-extrabold text-gray-900 shrink-0">
                  {item.amount}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
