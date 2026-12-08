import React, { useState } from 'react';
import {
  User,
  BadgePercent,
  MessageSquareMore,
  Fuel,
  CreditCard,
  Eye,
  EyeOff,
  Snowflake,
  CheckCircle2,
  X,
} from 'lucide-react';
import { apiRequest, formatINR } from '../api';

const BANK_CARDS = [
  {
    id: 'utkarsh',
    bank: 'Utkarsh Bank',
    partnerLabel: 'UTKARSH SFB',
    headline: 'Flat 5% cashback',
    subhead: 'on Myntra, Flipkart & Cleartrip',
    cardBg: 'from-[#283593] via-[#3F51B5] to-[#1A237E]',
    glowBg: 'from-cyan-400/30 via-indigo-400/20 to-transparent',
    joiningOrig: '₹499',
    renewalOrig: '₹499',
    productName: 'superCard FD-Backed',
  },
  {
    id: 'axis',
    bank: 'Axis Bank',
    partnerLabel: 'AXIS BANK',
    headline: 'Flat 3% cashback',
    subhead: 'on superUPI',
    cardBg: 'from-[#141132] via-[#1C1438] to-[#0C0B20]',
    glowBg: 'from-rose-600/45 via-fuchsia-600/25 to-transparent',
    joiningOrig: '₹899',
    renewalOrig: '₹899',
    productName: 'superCard Pro',
  },
  {
    id: 'kotak',
    bank: 'Kotak Bank',
    partnerLabel: 'KOTAK811',
    headline: 'Flat 2% cashback',
    subhead: 'on every UPI scan & pay',
    cardBg: 'from-[#3A0CA3] via-[#7209B7] to-[#4361EE]',
    glowBg: 'from-pink-400/40 via-purple-400/20 to-transparent',
    joiningOrig: '₹599',
    renewalOrig: '₹599',
    productName: 'superCard Lite',
  },
];

export default function CardTab({ account, onUpdated, onPayWithCard, onOpenProfile }) {
  const [selectedIdx, setSelectedIdx] = useState(1); // Axis Bank centered by default
  const [showManageModal, setShowManageModal] = useState(false);
  const [appliedSuccess, setAppliedSuccess] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [toggling, setToggling] = useState(false);
  const [infoToast, setInfoToast] = useState('');

  const activeBank = BANK_CARDS[selectedIdx];
  const prevBank = BANK_CARDS[(selectedIdx + 2) % 3];
  const nextBank = BANK_CARDS[(selectedIdx + 1) % 3];

  const toggleFreeze = async () => {
    setToggling(true);
    try {
      await apiRequest('/api/card/toggle-freeze', { method: 'POST' });
      onUpdated();
    } finally {
      setToggling(false);
    }
  };

  const limit = account?.card_limit || 50000;
  const spent = account?.card_spent || 0;

  return (
    <div className="min-h-full bg-[#F5F6FB] flex flex-col relative">
      {/* Scrollable Body */}
      <div className="flex-1 pb-24">
        {/* Top Violet-Indigo Header + Bank Carousel + Hero Card */}
        <div className="bg-gradient-to-b from-[#5547FF] via-[#7A75FF] to-[#F5F6FB] pt-3 pb-4 overflow-hidden">
          {/* Top Bar */}
          <header className="px-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenProfile}
                aria-label="Open Profile"
                className="w-9 h-9 rounded-xl bg-white/25 backdrop-blur-md border border-white/30 flex items-center justify-center text-white cursor-pointer"
              >
                <User className="w-4 h-4 fill-white/80" />
              </button>
              <span className="text-[19px] font-extrabold tracking-tight text-white">
                superCard
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInfoToast('Lifetime Free ₹0 Joining & Renewal offer active!')}
                aria-label="Card Offers"
                className="w-9 h-9 rounded-xl bg-white/25 backdrop-blur-md border border-white/30 flex items-center justify-center text-white cursor-pointer"
              >
                <BadgePercent className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setShowManageModal(true)}
                aria-label="Manage Active Card"
                className="w-9 h-9 rounded-xl bg-white/25 backdrop-blur-md border border-white/30 flex items-center justify-center text-white cursor-pointer"
              >
                <MessageSquareMore className="w-4 h-4" />
              </button>
            </div>
          </header>

          {infoToast && (
            <div className="mx-4 mt-2 px-3 py-1.5 rounded-xl bg-black/25 text-white text-[11px] font-bold flex items-center justify-between">
              <span>{infoToast}</span>
              <button type="button" onClick={() => setInfoToast('')} className="cursor-pointer">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Bank Switcher Row */}
          <div className="mt-4 px-2 flex items-center justify-between gap-2 text-center select-none">
            <button
              type="button"
              onClick={() => setSelectedIdx((selectedIdx + 2) % 3)}
              className="flex-1 text-[13px] font-bold text-white/65 hover:text-white/90 truncate cursor-pointer"
            >
              {prevBank.bank}
            </button>
            <button
              type="button"
              className="flex-1 text-[17px] font-extrabold text-white tracking-tight truncate cursor-pointer"
            >
              {activeBank.bank}
            </button>
            <button
              type="button"
              onClick={() => setSelectedIdx((selectedIdx + 1) % 3)}
              className="flex-1 text-[13px] font-bold text-white/65 hover:text-white/90 truncate cursor-pointer"
            >
              {nextBank.bank}
            </button>
          </div>

          {/* 3-Card Carousel with Centered Hero & Peeking Side Cards */}
          <div className="mt-4 relative flex items-center justify-center">
            {/* Left Peeking Card */}
            <button
              type="button"
              onClick={() => setSelectedIdx((selectedIdx + 2) % 3)}
              aria-label={`Select ${prevBank.bank}`}
              className={`-ml-14 w-20 h-32 rounded-2xl bg-gradient-to-br ${prevBank.cardBg} opacity-90 shadow-lg shrink-0 cursor-pointer`}
            />

            {/* Main Centered Hero Card */}
            <div
              onClick={() => setShowManageModal(true)}
              className={`mx-3 w-[258px] h-[160px] rounded-[18px] bg-gradient-to-br ${activeBank.cardBg} p-4 text-white shadow-[0_18px_36px_-10px_rgba(15,12,41,0.55)] border border-white/15 relative overflow-hidden flex flex-col justify-between shrink-0 cursor-pointer transition-all`}
            >
              {/* Warm horizontal ambient glow */}
              <div
                className={`pointer-events-none absolute inset-x-0 top-1/3 h-16 bg-gradient-to-r ${activeBank.glowBg} blur-xl`}
              />

              {/* Top logos */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <span className="tracking-tight">super.money</span>
                  <span className="text-white/30">|</span>
                  <span className="text-[9px] font-extrabold tracking-wide text-rose-300">
                    {activeBank.partnerLabel}
                  </span>
                </div>
                <span className="text-[11px] font-black italic tracking-tight">
                  RuPay<span className="text-[#B4FA5C]">▸</span>
                </span>
              </div>

              {/* EMV Gold Chip */}
              <div className="relative z-10 my-auto">
                <div className="w-8 h-6 rounded-md bg-gradient-to-br from-amber-200 via-yellow-300 to-amber-500 border border-amber-100/60 grid grid-cols-3 gap-[1px] p-[2px]">
                  <span className="border border-amber-700/30 rounded-[1px]" />
                  <span className="border border-amber-700/30 rounded-[1px]" />
                  <span className="border border-amber-700/30 rounded-[1px]" />
                </div>
              </div>

              {/* Embossed SUPER Watermark */}
              <div className="pointer-events-none select-none absolute -bottom-2 left-3 right-3 text-[44px] font-black tracking-widest text-white/[0.08] leading-none">
                SUPER
              </div>
            </div>

            {/* Right Peeking Card */}
            <button
              type="button"
              onClick={() => setSelectedIdx((selectedIdx + 1) % 3)}
              aria-label={`Select ${nextBank.bank}`}
              className={`-mr-14 w-20 h-32 rounded-2xl bg-gradient-to-br ${nextBank.cardBg} opacity-90 shadow-lg shrink-0 cursor-pointer`}
            />
          </div>
        </div>

        {/* Cashback Headline */}
        <div className="text-center px-4 mt-1">
          <h1 className="text-[22px] font-extrabold tracking-tight bg-gradient-to-r from-[#4B3DE3] via-[#9333EA] to-[#EC4899] bg-clip-text text-transparent">
            {activeBank.headline}
          </h1>
          <p className="text-[13.5px] font-medium text-gray-600 mt-0.5">{activeBank.subhead}</p>
        </div>

        {/* White Benefits Card */}
        <div className="px-4 mt-4">
          <div className="rounded-[24px] bg-white p-4 shadow-[0_6px_24px_rgba(17,24,39,0.05)] border border-gray-100 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center shrink-0 font-black text-xs border border-pink-100">
                1%
              </div>
              <div>
                <div className="text-[14px] font-extrabold text-gray-900">FLAT 1% cashback</div>
                <div className="text-[12px] text-gray-500">On all other spends</div>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-500 flex items-center justify-center shrink-0 border border-rose-100">
                <Fuel className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[14px] font-extrabold text-gray-900">No fuel surcharge</div>
                <div className="text-[12px] text-gray-500">Wherever you go</div>
              </div>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-slate-800 flex items-center justify-center shrink-0 border border-slate-200">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[14px] font-extrabold text-gray-900">Free physical card</div>
                <div className="text-[12px] text-gray-500">Delivered at your doorstep</div>
              </div>
            </div>

            <div className="pt-1 text-[10px] text-gray-400">
              *Subject to banking partner&apos;s terms
            </div>
          </div>
        </div>

        {/* "and there's more!" Divider (Screenshot 2) */}
        <div className="px-4 my-5 flex items-center gap-3">
          <div className="h-[1px] flex-1 bg-gray-200" />
          <span className="text-[12.5px] font-semibold text-gray-500">and there&apos;s more!</span>
          <div className="h-[1px] flex-1 bg-gray-200" />
        </div>

        {/* Lifetime Free Dark Banner Card (Screenshot 2) */}
        <div className="px-4">
          <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#1B1F42] via-[#141630] to-[#0B0D1F] p-5 text-center text-white shadow-lg">
            {/* Confetti dots */}
            <span className="absolute top-3 left-10 w-2 h-2 rounded-full bg-emerald-400" />
            <span className="absolute top-10 left-5 w-1.5 h-1.5 rounded-full bg-pink-400" />
            <span className="absolute top-4 right-10 w-2 h-2 rounded-xs bg-indigo-400 rotate-12" />
            <span className="absolute top-12 right-6 w-1.5 h-1.5 rounded-full bg-yellow-300" />

            <h2 className="text-[24px] font-extrabold tracking-tight text-indigo-100">
              Lifetime Free
            </h2>
            <p className="text-[12px] text-gray-300 mt-0.5">Limited offer, Just for you!</p>

            <div className="mt-4 rounded-2xl bg-white/[0.06] border border-white/10 py-3 px-4 grid grid-cols-2 divide-x divide-indigo-400/30">
              <div className="pr-3">
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-xs text-gray-400 line-through">{activeBank.joiningOrig}</span>
                  <span className="text-lg font-extrabold text-white">₹0</span>
                </div>
                <div className="text-[11px] text-gray-300 mt-0.5">Joining fee</div>
              </div>
              <div className="pl-3">
                <div className="flex items-center justify-center gap-1.5">
                  <span className="text-xs text-gray-400 line-through">{activeBank.renewalOrig}</span>
                  <span className="text-lg font-extrabold text-white">₹0</span>
                </div>
                <div className="text-[11px] text-gray-300 mt-0.5">Renewal fee</div>
              </div>
            </div>
          </div>
        </div>

        {/* Partnership Footer (Screenshot 2) */}
        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-gray-500">
          <span>In partnership with</span>
          <span className="font-extrabold tracking-wide text-[#97144D] flex items-center gap-1">
            <span className="inline-block w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] border-b-[#97144D]" />
            {activeBank.partnerLabel}
          </span>
        </div>

        {/* Large Faded Watermark Motto (Screenshot 2) */}
        <div className="px-6 mt-5 mb-3 text-center select-none">
          <div className="text-[22px] font-semibold text-gray-300 leading-tight">
            Grow your <span className="font-black text-gray-400/75">cashback</span> with
          </div>
          <div className="text-[24px] font-black text-gray-400/75 leading-tight mt-0.5">
            {activeBank.productName}
          </div>
        </div>
      </div>

      {/* Sticky Floating Apply Now Button (Matches Screenshot 1 & 2) */}
      <div className="sticky bottom-2 z-20 px-4 pb-2 pointer-events-none">
        <button
          type="button"
          onClick={() => setShowManageModal(true)}
          className="pointer-events-auto w-full h-12 rounded-2xl bg-[#AEF658] hover:bg-[#9ee947] active:scale-[0.99] transition text-[15px] font-extrabold text-gray-950 shadow-[0_8px_20px_rgba(174,246,88,0.45)] cursor-pointer"
        >
          Apply Now
        </button>
      </div>

      {/* Apply / Manage Virtual Card Sheet */}
      {showManageModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center animate-fade-in">
          <div className="w-full max-w-[430px] bg-white rounded-t-[28px] sm:rounded-[28px] p-5 space-y-4 animate-slide-up">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-extrabold text-gray-900">
                  {activeBank.productName} ({activeBank.bank})
                </h3>
                <p className="text-xs text-gray-500">Virtual RuPay Credit Card • Ready to use</p>
              </div>
              <button
                type="button"
                onClick={() => setShowManageModal(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {appliedSuccess && (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3 flex items-center gap-2 text-xs font-bold text-emerald-700">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Application approved! Your {activeBank.bank} virtual card is active.</span>
              </div>
            )}

            <div className="rounded-2xl bg-[#161436] p-4 text-white space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#B4FA5C]">{activeBank.partnerLabel}</span>
                <span>{reveal ? 'CVV 418 • 09/29' : 'RuPay SELECT'}</span>
              </div>
              <div className="font-mono text-base font-bold tracking-widest">
                {reveal ? '6521  8400  3319  9024' : '6521  ••••  ••••  9024'}
              </div>
              <div className="flex justify-between text-[11px] text-gray-300">
                <span>Spent: {formatINR(spent)}</span>
                <span>Limit: {formatINR(limit)}</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setReveal((r) => !r)}
                className="h-10 rounded-xl bg-gray-100 hover:bg-gray-200 text-xs font-bold text-gray-800 flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {reveal ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                <span>{reveal ? 'Hide' : 'Show Card'}</span>
              </button>
              <button
                type="button"
                onClick={toggleFreeze}
                disabled={toggling}
                className={`h-10 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                  account?.card_frozen ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-800'
                }`}
              >
                <Snowflake className="w-4 h-4" />
                <span>{account?.card_frozen ? 'Unfreeze' : 'Freeze Card'}</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setAppliedSuccess(true)}
                className="h-11 rounded-2xl bg-[#4338CA] text-white text-xs font-extrabold cursor-pointer"
              >
                Confirm ₹0 Lifetime Free
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowManageModal(false);
                  onPayWithCard();
                }}
                className="h-11 rounded-2xl bg-[#AEF658] text-gray-950 text-xs font-extrabold cursor-pointer"
              >
                Scan &amp; Pay with Card
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
