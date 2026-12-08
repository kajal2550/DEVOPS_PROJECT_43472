import React, { useState } from 'react';
import {
  User,
  MessageSquareMore,
  Zap,
  CalendarCheck,
  Percent,
  Users,
  SquarePen,
  CheckCircle2,
} from 'lucide-react';
import { formatINR } from '../api';

export default function LoansTab({ onOpenProfile }) {
  const [panName, setPanName] = useState('');
  const [consent, setConsent] = useState(false);
  const [showMoreConsent, setShowMoreConsent] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [loanAmount, setLoanAmount] = useState(300000);
  const [months, setMonths] = useState(12);

  const canUnlock = panName.trim().length >= 2 && consent;
  const monthlyRate = 0.0083; // ~9.99% p.a.
  const emi = Math.round(
    (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1)
  );

  return (
    <div className="min-h-full bg-[#F5F6FB] px-4 pt-3 pb-8 flex flex-col">
      {/* Top Header */}
      <header className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenProfile}
            aria-label="Open Profile"
            className="w-8 h-8 rounded-full border-[1.75px] border-gray-800 bg-white flex items-center justify-center text-gray-800 cursor-pointer"
          >
            <User className="w-4 h-4" />
          </button>
          <span className="text-[19px] font-extrabold tracking-tight text-gray-950">
            superLoans
          </span>
        </div>
        <button
          type="button"
          aria-label="Help & Support"
          className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-800 hover:bg-gray-200/60 cursor-pointer"
        >
          <MessageSquareMore className="w-5 h-5" />
        </button>
      </header>

      {/* Hero Blue-Purple Card */}
      <section className="rounded-[24px] bg-gradient-to-b from-[#4346FA] via-[#4C3DF2] to-[#3B2EE6] p-4 pt-5 text-white text-center shadow-[0_14px_30px_-8px_rgba(59,46,230,0.42)]">
        {/* Envelope with green cash graphic */}
        <div className="relative w-20 h-16 mx-auto mb-3 flex items-center justify-center">
          <span className="absolute -top-1 left-1 w-2 h-2 rounded-full bg-pink-400" />
          <span className="absolute top-2 -right-1 w-2 h-2 rounded-full bg-rose-300" />
          <span className="absolute bottom-0 left-0 w-1.5 h-1.5 rounded-full bg-purple-300" />
          <div className="w-16 h-12 rounded-xl bg-gradient-to-b from-indigo-100 to-purple-200 border border-white/60 shadow-md relative flex items-center justify-center">
            <div className="w-10 h-6 -mt-4 rounded-md bg-gradient-to-r from-emerald-400 to-green-500 border border-emerald-200 shadow-xs flex items-center justify-center text-[10px] font-black text-white">
              ₹₹
            </div>
          </div>
        </div>

        <div className="text-[13px] font-medium text-indigo-100">Instant cash of up to</div>
        <div className="text-[36px] font-black leading-tight tracking-tight mt-0.5">
          ₹15 lakh
        </div>
        <div className="text-[13px] font-medium text-indigo-100">is reserved for you</div>

        {/* 3-Column Feature Strip */}
        <div className="mt-4 rounded-2xl bg-white/10 border border-white/15 py-3 px-2 grid grid-cols-3 gap-1">
          <div className="flex flex-col items-center">
            <Zap className="w-4 h-4 text-white mb-1 fill-white" />
            <div className="text-[11px] font-extrabold leading-tight">Instant cash</div>
            <div className="text-[10px] text-indigo-200 mt-0.5">in 2 mins</div>
          </div>
          <div className="flex flex-col items-center border-x border-white/15 px-1">
            <CalendarCheck className="w-4 h-4 text-white mb-1" />
            <div className="text-[11px] font-extrabold leading-tight">Easy EMI</div>
            <div className="text-[10px] text-indigo-200 mt-0.5">starts at ₹1,000</div>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-4 h-4 rounded-full bg-white text-[#4338CA] flex items-center justify-center mb-1">
              <Percent className="w-2.5 h-2.5 stroke-[3]" />
            </div>
            <div className="text-[11px] font-extrabold leading-tight">Lowest ROI</div>
            <div className="text-[10px] text-indigo-200 mt-0.5">from 9.99%</div>
          </div>
        </div>

        <div className="mt-3.5 flex items-center justify-center gap-1.5 text-[11.5px] font-semibold text-indigo-100">
          <Users className="w-3.5 h-3.5" />
          <span>Join 10 Lakh+ happy customers</span>
        </div>
      </section>

      {!unlocked ? (
        <div className="mt-5 space-y-4">
          {/* PAN Name Input */}
          <div>
            <label className="block text-[13px] font-semibold text-gray-800 mb-1.5">
              Your name (as per PAN)
            </label>
            <div className="relative">
              <input
                type="text"
                value={panName}
                onChange={(e) => setPanName(e.target.value)}
                placeholder="Enter your name"
                className="w-full h-12 pl-3.5 pr-10 rounded-xl bg-white border border-gray-200 text-sm font-medium text-gray-900 placeholder:text-gray-400 focus:border-[#4346FA] focus:outline-none"
              />
              <SquarePen className="w-4 h-4 text-gray-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Consent Checkbox */}
          <label className="flex items-start gap-2.5 cursor-pointer pt-2">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-0.5 w-4 h-4 rounded border-gray-300 accent-[#4346FA] shrink-0"
            />
            <span className="text-[11.5px] text-gray-500 leading-relaxed">
              I hereby grant express consent and authorize Scapic Innovations Pvt. Ltd (SIPL) to
              collect{showMoreConsent ? ' my credit bureau report, PAN details, and KYC information from RBI-licensed lending partners to generate personalized loan offers.' : '... '}
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowMoreConsent((s) => !s);
                }}
                className="font-bold text-[#4346FA] hover:underline ml-1 cursor-pointer"
              >
                {showMoreConsent ? 'Show less' : 'Show more'}
              </button>
            </span>
          </label>

          {/* Unlock Offer Button */}
          <button
            type="button"
            disabled={!canUnlock}
            onClick={() => setUnlocked(true)}
            className={`w-full h-12 rounded-xl text-[14.5px] font-extrabold transition ${
              canUnlock
                ? 'bg-[#AEF658] hover:bg-[#9ee947] text-gray-950 shadow-sm cursor-pointer'
                : 'bg-[#E5E7EB] text-gray-400 cursor-not-allowed'
            }`}
          >
            Unlock offer now
          </button>
        </div>
      ) : (
        <div className="mt-4 rounded-2xl bg-white p-4 border border-gray-100 space-y-4 animate-fade-in">
          <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-700 bg-emerald-50 p-2.5 rounded-xl">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Congratulations {panName}! Pre-approved up to ₹15,00,000</span>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold mb-1">
              <span className="text-gray-500">Select Loan Amount</span>
              <span className="text-gray-900">{formatINR(loanAmount)}</span>
            </div>
            <input
              type="range"
              min="25000"
              max="1500000"
              step="25000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full accent-[#4346FA]"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[6, 12, 24].map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMonths(m)}
                className={`py-2 rounded-xl text-xs font-extrabold border cursor-pointer ${
                  months === m ? 'bg-[#4346FA] text-white border-[#4346FA]' : 'bg-gray-50 border-gray-200 text-gray-700'
                }`}
              >
                {m} Months
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-[#F5F6FB] p-3 flex items-center justify-between">
            <span className="text-xs text-gray-500 font-medium">Estimated EMI (9.99% p.a.)</span>
            <span className="text-base font-extrabold text-gray-900">{formatINR(emi)}/mo</span>
          </div>
        </div>
      )}
    </div>
  );
}
