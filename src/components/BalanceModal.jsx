import React, { useState } from 'react';
import { X, Landmark, PlusCircle, CheckCircle2 } from 'lucide-react';
import { apiRequest, formatINR } from '../api';
import PinModal from './PinModal';

export default function BalanceModal({ onClose, onBalanceUpdated }) {
  const [balanceData, setBalanceData] = useState(null);
  const [pinError, setPinError] = useState('');
  const [topupAmount, setTopupAmount] = useState('1000');
  const [topupDone, setTopupDone] = useState('');
  const [loadingTopup, setLoadingTopup] = useState(false);

  const handlePinVerify = async (pin) => {
    setPinError('');
    try {
      const data = await apiRequest('/api/balance/check', {
        method: 'POST',
        body: JSON.stringify({ pin }),
      });
      setBalanceData(data);
    } catch (err) {
      setPinError(err.message);
    }
  };

  const handleTopup = async (e) => {
    e.preventDefault();
    setLoadingTopup(true);
    setTopupDone('');
    try {
      const data = await apiRequest('/api/wallet/topup', {
        method: 'POST',
        body: JSON.stringify({ amount: Number(topupAmount) }),
      });
      setBalanceData((prev) => ({ ...prev, balance: data.balance }));
      setTopupDone(`Added ${formatINR(topupAmount)} to your balance!`);
      onBalanceUpdated();
    } catch (err) {
      setTopupDone(err.message);
    } finally {
      setLoadingTopup(false);
    }
  };

  if (!balanceData) {
    return (
      <PinModal
        title="Check Bank Balance"
        subtitle="HDFC Bank •••• 4821"
        error={pinError}
        onClose={onClose}
        onSubmit={handlePinVerify}
      />
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center animate-fade-in">
      <div className="w-full max-w-[430px] bg-white rounded-t-[28px] sm:rounded-[28px] p-5 shadow-2xl animate-slide-up space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-extrabold text-gray-900">Bank Balance</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#4F46E5] to-[#312E81] p-5 text-white shadow-lg">
          <div className="flex items-center gap-2 text-xs text-indigo-200 font-semibold">
            <Landmark className="w-4 h-4" />
            <span>
              {balanceData.bank_name} •••• {balanceData.bank_last4}
            </span>
          </div>
          <div className="text-3xl font-extrabold mt-2">{formatINR(balanceData.balance)}</div>
          <div className="text-[11px] text-indigo-200 mt-1">UPI ID: {balanceData.upi_id}</div>
        </div>

        <form onSubmit={handleTopup} className="rounded-2xl bg-[#F6F7FB] p-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-extrabold text-gray-800">
            <PlusCircle className="w-4 h-4 text-[#4338CA]" />
            <span>Add Test Funds (Sandbox Wallet)</span>
          </div>
          <div className="flex gap-2">
            <input
              type="number"
              min="1"
              max="100000"
              value={topupAmount}
              onChange={(e) => setTopupAmount(e.target.value)}
              className="flex-1 h-10 px-3 rounded-xl bg-white border border-gray-200 text-sm font-bold focus:outline-none"
            />
            <button
              type="submit"
              disabled={loadingTopup}
              className="px-4 h-10 rounded-xl bg-[#B4FA5C] hover:bg-[#a6f446] text-xs font-extrabold text-gray-900 cursor-pointer"
            >
              {loadingTopup ? 'Adding...' : '+ Add ₹'}
            </button>
          </div>
          {topupDone && (
            <div className="text-xs font-semibold text-emerald-700 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>{topupDone}</span>
            </div>
          )}
        </form>

        <button
          type="button"
          onClick={onClose}
          className="w-full h-11 rounded-2xl bg-gray-900 text-white text-sm font-bold cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
}
