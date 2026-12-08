import React, { useState } from 'react';
import { PiggyBank, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { apiRequest, formatINR } from '../api';
import PinModal from './PinModal';

const FD_PARTNERS = [
  { bank: 'Utkarsh Small Finance Bank', rate: 9.25, tenure: 12 },
  { bank: 'Shivalik Small Finance Bank', rate: 9.0, tenure: 18 },
  { bank: 'Suryoday Small Finance Bank', rate: 9.5, tenure: 24 },
];

export default function FdTab({ fds = [], onCreated }) {
  const [selected, setSelected] = useState(FD_PARTNERS[0]);
  const [amount, setAmount] = useState('5000');
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const numAmount = Math.max(0, Number(amount) || 0);
  const estMaturity = Math.round(
    numAmount * Math.pow(1 + selected.rate / 400, 4 * (selected.tenure / 12))
  );

  const handleCreate = async (pin) => {
    setPinError('');
    try {
      await apiRequest('/api/fd/create', {
        method: 'POST',
        body: JSON.stringify({
          bankName: selected.bank,
          amount: numAmount,
          rate: selected.rate,
          tenureMonths: selected.tenure,
          pin,
        }),
      });
      setShowPin(false);
      setSuccessMsg(`Created ${formatINR(numAmount)} superFD with ${selected.bank}!`);
      onCreated();
    } catch (err) {
      setPinError(err.message);
    }
  };

  return (
    <div className="px-4 pt-4 pb-8 space-y-4 bg-[#F6F7FB] min-h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-extrabold text-gray-900">
            super<span className="text-[#4338CA]">FD</span>
          </h1>
          <p className="text-xs text-gray-500">DICGC Insured up to ₹5 Lakh • Instant Withdrawal</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-fuchsia-100 text-fuchsia-700 text-[11px] font-extrabold">
          Up to 9.5% p.a.
        </span>
      </div>

      {/* Calculator Card */}
      <div className="rounded-3xl bg-white p-4 border border-gray-100 shadow-xs space-y-4">
        <div>
          <label className="text-xs font-bold text-gray-500 block mb-1">Investment Amount</label>
          <div className="flex items-center gap-2">
            <input
              type="number"
              min="100"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="flex-1 h-11 px-3.5 rounded-2xl bg-[#F6F7FB] font-extrabold text-lg text-gray-900 focus:outline-none"
            />
            {[1000, 5000, 10000].map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setAmount(String(preset))}
                className="px-2.5 h-9 rounded-xl bg-indigo-50 text-[#4338CA] text-xs font-bold cursor-pointer"
              >
                ₹{preset / 1000}k
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <div className="text-xs font-bold text-gray-500">Choose RBI-Licensed Partner Bank</div>
          {FD_PARTNERS.map((p) => {
            const active = selected.bank === p.bank;
            return (
              <button
                key={p.bank}
                type="button"
                onClick={() => setSelected(p)}
                className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between cursor-pointer ${
                  active ? 'border-[#4338CA] bg-[#EEF0FF]/60' : 'border-gray-200'
                }`}
              >
                <div>
                  <div className="text-xs font-extrabold text-gray-900">{p.bank}</div>
                  <div className="text-[11px] text-gray-500">{p.tenure} Months Tenure</div>
                </div>
                <div className="text-sm font-extrabold text-emerald-600">{p.rate}% p.a.</div>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl bg-[#F6F7FB] p-3 flex items-center justify-between text-xs">
          <span className="text-gray-500 font-medium">Estimated Maturity Value</span>
          <span className="text-base font-extrabold text-gray-900">{formatINR(estMaturity)}</span>
        </div>

        {successMsg && (
          <div className="text-xs font-bold text-emerald-700 bg-emerald-50 p-2.5 rounded-xl flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            <span>{successMsg}</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setPinError('');
            setShowPin(true);
          }}
          disabled={numAmount < 100}
          className="w-full h-12 rounded-2xl bg-[#B4FA5C] hover:bg-[#a6f446] disabled:opacity-50 text-gray-950 text-sm font-extrabold cursor-pointer"
        >
          Book superFD ({formatINR(numAmount)})
        </button>
      </div>

      {/* Active FDs */}
      <div className="space-y-2">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-gray-400">
          Your Active FDs ({fds.length})
        </h3>
        {fds.map((fd) => (
          <div key={fd.id} className="rounded-2xl bg-white p-3.5 border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-indigo-50 text-[#4338CA] flex items-center justify-center">
                <PiggyBank className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-gray-900">{fd.bank_name}</div>
                <div className="text-[11px] text-gray-500">
                  {fd.tenure_months}m @ {fd.rate}% p.a. • Matures at {formatINR(fd.maturity_amount)}
                </div>
              </div>
            </div>
            <div className="text-sm font-extrabold text-gray-900">{formatINR(fd.amount)}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400">
        <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
        <span>Zero penalty on premature withdrawal after 7 days</span>
      </div>

      {showPin && (
        <PinModal
          title="Confirm superFD Investment"
          amountText={formatINR(numAmount)}
          error={pinError}
          onClose={() => setShowPin(false)}
          onSubmit={handleCreate}
        />
      )}
    </div>
  );
}
