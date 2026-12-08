import React, { useEffect, useState } from 'react';
import QRCode from 'qrcode';
import {
  ChevronLeft,
  MoreVertical,
  Copy,
  Check,
  PlusCircle,
  QrCode,
  ArrowUpRight,
  ChevronRight,
  Landmark,
  Gauge,
  SlidersHorizontal,
  AudioLines,
  MessageSquareMore,
  Bot,
  Info,
  Settings,
  Send,
  X,
} from 'lucide-react';
import { buildUpiUri } from '../api';

export default function ProfileModal({ account, onClose, onCheckBalance, onOpenCreditScore }) {
  const [copied, setCopied] = useState(false);
  const [showQrSheet, setShowQrSheet] = useState(false);
  const [qrUrl, setQrUrl] = useState('');
  const [activated, setActivated] = useState(false);

  const displayName = 'Kajal Kumari';
  const upiId = '8360711541@superupi';

  useEffect(() => {
    const uri = buildUpiUri({ upiId, name: displayName });
    QRCode.toDataURL(uri, { width: 210, margin: 2 }).then(setQrUrl).catch(() => {});
  }, [upiId]);

  const copyUpi = () => {
    navigator.clipboard?.writeText(upiId);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const settingsItems = [
    { label: 'UPI options', icon: SlidersHorizontal, onClick: () => setShowQrSheet(true) },
    { label: 'superBeats', icon: AudioLines, onClick: () => {} },
    { label: 'Help and feedback', icon: MessageSquareMore, onClick: () => {} },
    { label: 'superAgents', icon: Bot, onClick: () => {} },
    { label: 'About super.money', icon: Info, onClick: () => {} },
    { label: 'App settings', icon: Settings, onClick: () => {} },
    { label: 'MyUPI', icon: Send, onClick: () => setShowQrSheet(true) },
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#F5F6FB] flex justify-center animate-fade-in">
      <div className="w-full max-w-[430px] h-full overflow-y-auto no-scrollbar bg-[#F5F6FB] px-4 pt-3 pb-8">
        {/* Top Bar */}
        <header className="flex items-center justify-between mb-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Back"
            className="w-8 h-8 -ml-1 rounded-full flex items-center justify-center text-gray-800 hover:bg-gray-200/60 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="More options"
            className="w-8 h-8 rounded-full flex items-center justify-center text-gray-700 hover:bg-gray-200/60 cursor-pointer"
          >
            <MoreVertical className="w-4 h-4" />
          </button>
        </header>

        <h1 className="text-[26px] font-extrabold tracking-tight text-gray-950 mb-4">
          Profile
        </h1>

        {/* User Info Row */}
        <div className="flex items-center gap-3.5 mb-5">
          <button
            type="button"
            onClick={() => setShowQrSheet(true)}
            className="relative w-14 h-14 rounded-2xl bg-[#E9E6FF] text-[#3B308B] font-extrabold text-xl flex items-center justify-center shrink-0 cursor-pointer"
          >
            K
            <span className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-white border border-gray-200 flex items-center justify-center text-[#3B308B] shadow-2xs">
              <QrCode className="w-3.5 h-3.5" />
            </span>
          </button>

          <div className="min-w-0 flex-1">
            <div className="text-[16px] font-extrabold text-gray-900">{displayName}</div>
            <div className="flex items-center gap-1.5 text-[12px] text-gray-500 mt-0.5">
              <span className="truncate">UPI ID: {upiId}</span>
              <button type="button" onClick={copyUpi} className="text-[#4338CA] cursor-pointer shrink-0">
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              <button type="button" onClick={() => setShowQrSheet(true)} className="text-[#4338CA] cursor-pointer shrink-0">
                <PlusCircle className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Complete your profile */}
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-2.5">
            <h2 className="text-[15.5px] font-extrabold text-gray-900">Complete your profile</h2>
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF3B30] ring-2 ring-red-100" />
          </div>

          <div className="relative rounded-2xl bg-white p-3.5 border border-gray-100 shadow-2xs flex items-center gap-3">
            <span className="absolute top-2.5 right-2.5 w-2.5 h-2.5 rounded-full bg-[#FF3B30] ring-2 ring-red-100" />
            <div className="w-16 h-16 rounded-2xl bg-[#EEF0FF] flex items-center justify-center shrink-0">
              <div className="w-9 h-12 rounded-lg bg-[#4346FA] text-white flex items-center justify-center font-black text-xs shadow-sm">
                S
              </div>
            </div>
            <div>
              <p className="text-[12px] text-gray-600 leading-snug pr-4">
                Receive money on your mobile no. from any UPI app
              </p>
              <button
                type="button"
                onClick={() => setActivated(true)}
                className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-gray-900 cursor-pointer"
              >
                <span>{activated ? 'Activated ✓' : 'Activate now'}</span>
                {!activated && (
                  <span className="w-5 h-5 rounded-md bg-[#4346FA] text-white flex items-center justify-center">
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bank Accounts Row */}
        <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-2 mb-5">
          <div className="min-w-[270px] rounded-2xl bg-gradient-to-br from-[#4346FA] to-[#362FE0] p-4 text-white shadow-md flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-gray-800 relative">
                <Landmark className="w-5 h-5" />
                <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-[#00A8E8] border-2 border-white" />
              </div>
              <ChevronRight className="w-4 h-4 text-white/80" />
            </div>

            <div className="mt-3">
              <div className="text-[13px] font-bold">SBI 0927</div>
              <div className="mt-1.5 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onCheckBalance();
                  }}
                  className="text-[12px] font-extrabold underline underline-offset-2 cursor-pointer"
                >
                  Check balance
                </button>
                <span className="px-2.5 py-0.5 rounded-md bg-[#C8FAD6] text-[#166534] text-[10.5px] font-extrabold">
                  Primary
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowQrSheet(true)}
            className="min-w-[140px] rounded-2xl bg-white border border-dashed border-gray-300 p-4 flex items-center justify-center text-xs font-bold text-gray-700 cursor-pointer"
          >
            Add payment method
          </button>
        </div>

        {/* Credit centre */}
        <section className="mb-5">
          <h2 className="text-[15.5px] font-extrabold text-gray-900 mb-2.5">Credit centre</h2>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCreditScore();
            }}
            className="w-full py-2 flex items-center justify-between cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#9FE855] text-white flex items-center justify-center">
                <Gauge className="w-5 h-5" />
              </div>
              <span className="text-[14px] font-semibold text-gray-900">My credit score</span>
            </div>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </button>
        </section>

        {/* Settings and help */}
        <section>
          <h2 className="text-[15.5px] font-extrabold text-gray-900 mb-2">Settings and help</h2>
          <div className="space-y-2">
            {settingsItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.onClick}
                  className="w-full py-2 flex items-center justify-between cursor-pointer hover:bg-white/60 rounded-xl px-1 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#9FE855] text-white flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[14px] font-semibold text-gray-900">{item.label}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-gray-400" />
                </button>
              );
            })}
          </div>
        </section>
      </div>

      {/* My QR Code Modal */}
      {showQrSheet && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-end sm:items-center justify-center animate-fade-in">
          <div className="w-full max-w-[430px] bg-white rounded-t-[28px] sm:rounded-[28px] p-5 text-center space-y-3 animate-slide-up">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-gray-900">My superUPI QR</h3>
              <button
                type="button"
                onClick={() => setShowQrSheet(false)}
                className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="text-sm font-bold text-gray-800">{displayName}</div>
            {qrUrl && <img src={qrUrl} alt="My UPI QR" className="mx-auto rounded-2xl border p-2" />}
            <div className="text-xs font-mono text-gray-500">{upiId}</div>
            <button
              type="button"
              onClick={() => setShowQrSheet(false)}
              className="w-full h-11 rounded-2xl bg-[#4346FA] text-white text-sm font-bold cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
