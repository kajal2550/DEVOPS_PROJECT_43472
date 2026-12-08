import React, { useState } from 'react';
import { X, Delete, Info, UserRound } from 'lucide-react';

export default function PinModal({
  title = 'Kajal Kumari',
  subtitle = 'SAVINGS : SBI - 0927',
  amountText,
  onClose,
  onSubmit,
  loading = false,
  error = '',
}) {
  const [pin, setPin] = useState('');

  const handleDigit = (d) => {
    if (loading || pin.length >= 6) return;
    setPin((p) => p + d);
  };

  const handleDelete = () => {
    if (loading) return;
    setPin((p) => p.slice(0, -1));
  };

  const handlePayClick = () => {
    if (loading || pin.length < 4) return;
    onSubmit(pin);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#E9ECF4] flex justify-center sm:py-4 animate-fade-in">
      <div className="w-full max-w-[430px] h-full bg-[#F7F7F9] sm:rounded-[34px] sm:border-[6px] sm:border-gray-900/90 sm:shadow-[0_24px_60px_rgba(15,23,42,0.18)] flex flex-col justify-between overflow-hidden">
        {/* Top UPI Header */}
        <div className="px-4 pt-3 pb-2">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-[16px] font-black italic tracking-tight text-gray-800 leading-none">
                UPI<span className="text-orange-500">▸</span>
              </div>
              <div className="text-[11px] font-bold text-gray-600 mt-1 tracking-wide">
                {subtitle}
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="p-1.5 rounded-full hover:bg-gray-200/70 text-gray-600 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Peach/Amber Pay Banner */}
          <div className="mt-2.5 rounded-xl bg-[#FCE2C4] px-3.5 py-2.5 flex items-center justify-between">
            <div>
              <div className="text-[13px] font-extrabold text-gray-900">
                {amountText ? `Pay ${amountText}` : title}
              </div>
              <div className="text-[11.5px] font-medium text-gray-700">
                To {title.replace(/^Pay\s+/i, '')}
              </div>
            </div>
            <div className="flex items-center gap-1 text-gray-700 font-bold text-xs">
              <span>₹→</span>
              <span className="w-5 h-5 rounded bg-[#2563EB] text-white flex items-center justify-center">
                <UserRound className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>

        {/* Center Enter PIN + 6 Circles */}
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <h3 className="text-[15px] font-bold text-gray-800 mb-4">Enter your PIN</h3>

          <div className="flex items-center justify-center gap-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`w-6 h-6 rounded-full border-[1.5px] flex items-center justify-center transition-all ${
                  pin.length > i
                    ? 'border-[#1E2F6B] bg-[#1E2F6B]'
                    : 'border-gray-500 bg-transparent'
                }`}
              >
                {pin.length > i && <span className="w-2 h-2 rounded-full bg-white" />}
              </div>
            ))}
          </div>

          {error && (
            <p className="mt-4 text-center text-xs font-semibold text-red-600 bg-red-50 py-1.5 px-3 rounded-lg">
              {error}
            </p>
          )}
        </div>

        {/* Bottom Warning + Keypad */}
        <div>
          <div className="pb-2.5 flex items-center justify-center gap-1 text-[11px] font-medium text-gray-600">
            <Info className="w-3.5 h-3.5 text-orange-500" />
            <span>Never enter your UPI PIN to receive money</span>
          </div>

          <div className="bg-[#E5E7EB] p-2.5 grid grid-cols-3 gap-2">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => handleDigit(digit)}
                disabled={loading}
                className="h-12 rounded-full bg-white hover:bg-gray-50 active:scale-95 text-[20px] font-semibold text-gray-900 shadow-2xs transition cursor-pointer"
              >
                {digit}
              </button>
            ))}

            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              aria-label="Backspace"
              className="h-12 rounded-full bg-[#7484A6] hover:bg-[#647496] active:scale-95 flex items-center justify-center text-white shadow-2xs cursor-pointer"
            >
              <Delete className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={() => handleDigit('0')}
              disabled={loading}
              className="h-12 rounded-full bg-white hover:bg-gray-50 active:scale-95 text-[20px] font-semibold text-gray-900 shadow-2xs transition cursor-pointer"
            >
              0
            </button>

            <button
              type="button"
              onClick={handlePayClick}
              disabled={loading || pin.length < 4}
              className="h-12 rounded-full bg-[#1E2F6B] hover:bg-[#172554] disabled:opacity-60 active:scale-95 text-white text-[14px] font-bold shadow-2xs transition cursor-pointer"
            >
              {loading ? '...' : 'Pay'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
