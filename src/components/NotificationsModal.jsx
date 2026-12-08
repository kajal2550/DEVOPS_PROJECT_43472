import React, { useState } from 'react';
import {
  ChevronLeft,
  Fingerprint,
  AudioLines,
  Gift,
  ShoppingBag,
  MoreVertical,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';

export default function NotificationsModal({ onClose, onOpenRewards, onOpenStore }) {
  const [biometricActive, setBiometricActive] = useState(false);
  const [toneSelected, setToneSelected] = useState('');

  return (
    <div className="fixed inset-0 z-50 bg-[#F5F6FB] flex justify-center animate-fade-in">
      <div className="w-full max-w-[430px] h-full overflow-y-auto no-scrollbar bg-[#F5F6FB] px-4 pt-3 pb-8">
        {/* Back Arrow */}
        <header className="mb-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className="w-8 h-8 -ml-1 rounded-full flex items-center justify-center text-gray-800 hover:bg-gray-200/60 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </header>

        {/* Heading: Pending Requests (4) */}
        <div className="flex items-center gap-2.5 mb-5">
          <h1 className="text-[26px] font-extrabold tracking-tight text-gray-950">
            Pending Requests
          </h1>
          <span className="w-6 h-6 rounded-full bg-[#FF3B30] text-white text-xs font-extrabold flex items-center justify-center">
            4
          </span>
        </div>

        {/* NEEDS ATTENTION (4) */}
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[11px] font-extrabold tracking-wider uppercase text-gray-500">
            NEEDS ATTENTION
          </span>
          <span className="w-5 h-5 rounded-full bg-[#1E2433] text-white text-[10px] font-extrabold flex items-center justify-center">
            4
          </span>
        </div>

        <div className="space-y-3">
          {/* Card 1: Secure your UPI payments */}
          <div className="rounded-2xl bg-white p-4 border border-gray-100 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F5F6FB] border border-gray-200/70 flex items-center justify-center text-gray-700 shrink-0">
                  <Fingerprint className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[15px] font-bold text-gray-900">
                    Secure your UPI payments
                  </h2>
                  <p className="text-[12.5px] text-gray-500 mt-1 leading-snug">
                    Enable fingerprint/FaceID for faster &amp; more secure transactions.
                  </p>
                </div>
              </div>
              <MoreVertical className="w-4 h-4 text-gray-400 shrink-0" />
            </div>

            {biometricActive ? (
              <div className="mt-3.5 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-extrabold flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Fingerprint / FaceID Activated</span>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setBiometricActive(true)}
                className="mt-3.5 w-full h-11 rounded-xl bg-[#B3F566] hover:bg-[#a3ea52] active:scale-[0.99] transition text-[13.5px] font-extrabold text-gray-950 cursor-pointer"
              >
                Activate now
              </button>
            )}
          </div>

          {/* Card 2: Customize your payment tone */}
          <div className="rounded-2xl bg-white p-4 border border-gray-100 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F5F6FB] border border-gray-200/70 flex items-center justify-center text-gray-700 shrink-0">
                  <AudioLines className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[15px] font-bold text-gray-900">
                    Customize your payment tone
                  </h2>
                  <p className="text-[12.5px] text-gray-500 mt-1 leading-snug">
                    From memes to water drops, pick what plays after every payment.
                  </p>
                  {toneSelected ? (
                    <div className="mt-2.5 text-xs font-bold text-emerald-600">
                      Selected: {toneSelected}
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setToneSelected('Water Drop Chime')}
                      className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-extrabold text-[#3B38F5] hover:underline cursor-pointer"
                    >
                      <span>Choose now</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
              <MoreVertical className="w-4 h-4 text-gray-400 shrink-0" />
            </div>
          </div>

          {/* Card 3: Reveal gifts & unlock rewards */}
          <div className="rounded-2xl bg-white p-4 border border-gray-100 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F5F6FB] border border-gray-200/70 flex items-center justify-center text-gray-700 shrink-0">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[15px] font-bold text-gray-900">
                    Reveal gifts &amp; unlock rewards
                  </h2>
                  <p className="text-[12.5px] text-gray-500 mt-1 leading-snug">
                    You can win cashbacks, exciting offers and more
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenRewards();
                    }}
                    className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-extrabold text-[#3B38F5] hover:underline cursor-pointer"
                  >
                    <span>Reveal gifts</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <MoreVertical className="w-4 h-4 text-gray-400 shrink-0" />
            </div>
          </div>

          {/* Card 4: Sale is live now */}
          <div className="rounded-2xl bg-white p-4 border border-gray-100 shadow-[0_2px_10px_rgba(17,24,39,0.03)]">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#F5F6FB] border border-gray-200/70 flex items-center justify-center text-gray-700 shrink-0">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[15px] font-bold text-gray-900">
                    Sale is live now
                  </h2>
                  <p className="text-[12.5px] text-gray-500 mt-1 leading-snug">
                    Get up to INR 3000 cashback on Supershopping Days !
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenStore();
                    }}
                    className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-extrabold text-[#3B38F5] hover:underline cursor-pointer"
                  >
                    <span>Shop Now</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <MoreVertical className="w-4 h-4 text-gray-400 shrink-0" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
