import React, { useState } from 'react';
import { X, Smartphone, CheckCircle2, Sparkles } from 'lucide-react';
import { apiRequest, formatINR } from '../api';
import PinModal from './PinModal';

const OPERATORS = ['Airtel', 'Jio', 'Vi', 'BSNL'];

const PLANS = [
  { name: 'Unlimited 5G • 28 Days', data: '2GB/day', amount: 299 },
  { name: 'Bestseller • 56 Days', data: '2GB/day', amount: 579 },
  { name: 'Annual Value • 84 Days', data: '2.5GB/day', amount: 859 },
  { name: 'Data Add-on • 30 Days', data: '12GB', amount: 149 },
];

export default function BillsModal({ onClose, onSuccess }) {
  const [operator, setOperator] = useState('Airtel');
  const [mobileNumber, setMobileNumber] = useState('9876543210');
  const [selectedPlan, setSelectedPlan] = useState(PLANS[0]);
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState('');
  const [formError, setFormError] = useState('');
  const [doneData, setDoneData] = useState(null);

  const handleContinue = (e) => {
    e.preventDefault();
    setFormError('');
    if (!/^\d{10}$/.test(mobileNumber.trim())) {
      setFormError('Enter a valid 10-digit mobile number');
      return;
    }
    setPinError('');
    setShowPin(true);
  };

  const handlePay = async (pin) => {
    setPinError('');
    try {
      const res = await apiRequest('/api/bills/pay', {
        method: 'POST',
        body: JSON.stringify({
          operator,
          mobileNumber: mobileNumber.trim(),
          planName: selectedPlan.name,
          amount: selectedPlan.amount,
          pin,
        }),
      });
      setShowPin(false);
      setDoneData(res);
      onSuccess();
    } catch (err) {
      setPinError(err.message);
    }
  };

  return (
    <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center animate-fade-in">
      <div className="w-full max-w-[430px] max-h-[92vh] overflow-y-auto bg-white rounded-t-[28px] sm:rounded-[28px] p-5 shadow-2xl animate-slide-up space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-extrabold text-gray-900">Phone Bills &amp; Recharge</h2>
              <p className="text-[11px] font-semibold text-emerald-600">
                10% cashback on Airtel • 5% on others
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!doneData ? (
          <form onSubmit={handleContinue} className="space-y-4">
            <div className="flex gap-2">
              {OPERATORS.map((op) => (
                <button
                  key={op}
                  type="button"
                  onClick={() => setOperator(op)}
                  className={`flex-1 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    operator === op
                      ? 'bg-[#4338CA] text-white border-[#4338CA]'
                      : 'bg-gray-50 text-gray-700 border-gray-200'
                  }`}
                >
                  {op}
                </button>
              ))}
            </div>

            <div>
              <label className="text-xs font-bold text-gray-600 block mb-1">Mobile Number</label>
              <input
                type="tel"
                maxLength={10}
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, ''))}
                className="w-full h-11 px-3.5 rounded-2xl border border-gray-200 font-bold text-sm focus:border-[#4338CA] focus:outline-none"
                placeholder="10-digit mobile number"
              />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-gray-600">Select Recharge Plan</div>
              {PLANS.map((p) => {
                const active = selectedPlan.amount === p.amount;
                return (
                  <button
                    key={p.amount}
                    type="button"
                    onClick={() => setSelectedPlan(p)}
                    className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between cursor-pointer ${
                      active ? 'border-[#4338CA] bg-[#EEF0FF]/60' : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-extrabold text-gray-900">{p.name}</div>
                      <div className="text-[11px] text-gray-500">{p.data} • True 5G</div>
                    </div>
                    <div className="text-sm font-extrabold text-[#4338CA]">{formatINR(p.amount)}</div>
                  </button>
                );
              })}
            </div>

            {formError && <p className="text-xs font-semibold text-red-600">{formError}</p>}

            <button
              type="submit"
              className="w-full h-12 rounded-2xl bg-[#B4FA5C] hover:bg-[#a6f446] text-gray-950 text-sm font-extrabold cursor-pointer"
            >
              Recharge {formatINR(selectedPlan.amount)}
            </button>
          </form>
        ) : (
          <div className="text-center py-4 space-y-3 animate-pop">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-extrabold text-gray-900">Recharge Successful!</h3>
            <p className="text-xs text-gray-500">
              {operator} {formatINR(selectedPlan.amount)} for {mobileNumber}
            </p>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#B4FA5C] text-xs font-extrabold text-gray-900">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Earned {formatINR(doneData.cashback)} cashback</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="w-full h-11 rounded-2xl bg-[#4338CA] text-white text-sm font-bold mt-2 cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </div>

      {showPin && (
        <PinModal
          title={`${operator} Recharge`}
          amountText={formatINR(selectedPlan.amount)}
          error={pinError}
          onClose={() => setShowPin(false)}
          onSubmit={handlePay}
        />
      )}
    </div>
  );
}
