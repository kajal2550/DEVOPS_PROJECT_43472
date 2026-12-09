import React, { useEffect, useRef, useState } from 'react';
import jsQR from 'jsqr';
import QRCode from 'qrcode';
import {
  X,
  Camera,
  Send,
  CheckCircle2,
  ExternalLink,
  Upload,
  Smartphone,
  CreditCard,
  Landmark,
  Sparkles,
  ChevronLeft,
  Lightbulb,
  Gift,
  MessageSquareMore,
  Copy,
  MessageCircle,
} from 'lucide-react';
import { apiRequest, buildUpiUri, formatINR, parseUpiUri } from '../api';
import PinModal from './PinModal';

const QUICK_CONTACTS = [
  { name: 'Rohan Verma', upiId: 'rohan.verma@okhdfcbank', tag: 'Friend' },
  { name: 'Priya Sharma', upiId: 'priya.sharma@ybl', tag: 'Colleague' },
  { name: 'Chai Point', upiId: 'chaipoint@icici', tag: 'Merchant • 5% CB' },
  { name: 'Kirana Store', upiId: 'sharmakirana@paytm', tag: 'Merchant • 5% CB' },
];

export default function PayFlowModal({ initialMode = 'scan', onClose, onSuccess }) {
  // 'scan' | 'recipient' | 'checkout' | 'upi-intent' | 'processing' | 'success'
  const [step, setStep] = useState(initialMode === 'scan' ? 'scan' : 'recipient');
  const [isScanPay, setIsScanPay] = useState(initialMode === 'scan');

  const [recipientName, setRecipientName] = useState('');
  const [upiId, setUpiId] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [payMethod, setPayMethod] = useState('superUPI');

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [intentQrUrl, setIntentQrUrl] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState('');
  const [formError, setFormError] = useState('');
  const [receipt, setReceipt] = useState(null);

  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const rafRef = useRef(null);

  const stopCamera = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    if (step === 'scan') {
      startCamera();
    }
    return () => stopCamera();
  }, [step]);

  const handleParsedQr = (raw) => {
    const parsed = parseUpiUri(raw);
    if (!parsed || !parsed.upiId) {
      setCameraError('QR scanned, but it is not a valid UPI QR code.');
      return false;
    }
    stopCamera();
    setRecipientName(parsed.name || parsed.upiId.split('@')[0]);
    setUpiId(parsed.upiId);
    if (parsed.amount) setAmount(parsed.amount);
    if (parsed.note) setNote(parsed.note);
    setIsScanPay(true);
    setStep('checkout');
    return true;
  };

  const startCamera = async () => {
    setCameraError('');
    try {
      let stream;
      try {
        stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: 'environment' } },
        });
      } catch {
        stream = await navigator.mediaDevices.getUserMedia({ video: true });
      }
      streamRef.current = stream;
      setCameraActive(true);
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play().catch(() => {});
      }
      const scanFrame = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        if (video && canvas && video.readyState >= video.HAVE_CURRENT_DATA && video.videoWidth > 0) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'attemptBoth',
          });
          if (code?.data && handleParsedQr(code.data)) {
            return;
          }
        }
        rafRef.current = requestAnimationFrame(scanFrame);
      };
      rafRef.current = requestAnimationFrame(scanFrame);
    } catch {
      setCameraError('Camera permission unavailable. Upload a QR image.');
    }
  };

  const handleUploadQr = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setCameraError('');

    if ('BarcodeDetector' in window) {
      try {
        const detector = new window.BarcodeDetector({ formats: ['qr_code'] });
        const bitmap = await createImageBitmap(file);
        const results = await detector.detect(bitmap);
        if (results?.[0]?.rawValue && handleParsedQr(results[0].rawValue)) {
          return;
        }
      } catch {
        // fallback to jsQR
      }
    }

    const img = new Image();
    img.onload = () => {
      for (const maxDim of [1200, 700, 450]) {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const code = jsQR(imageData.data, imageData.width, imageData.height, {
          inversionAttempts: 'attemptBoth',
        });
        if (code?.data && handleParsedQr(code.data)) {
          return;
        }
      }
      setCameraError('Could not detect a valid UPI QR code in that image.');
    };
    img.src = URL.createObjectURL(file);
  };

  const handleContinueRecipient = (e) => {
    e.preventDefault();
    setFormError('');
    let clean = upiId.trim();
    if (/^\d{10}$/.test(clean)) {
      clean = `${clean}@superupi`;
      setUpiId(clean);
      if (!recipientName.trim()) setRecipientName(`+91 ${upiId.trim()}`);
    }
    if (!clean.includes('@')) {
      setFormError('Enter a valid UPI ID (e.g. name@okaxis) or 10-digit mobile number.');
      return;
    }
    if (!recipientName.trim()) {
      setRecipientName(clean.split('@')[0]);
    }
    setIsScanPay(false);
    setStep('checkout');
  };

  const handleCheckoutSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
    const amt = Number(amount);
    if (!Number.isFinite(amt) || amt <= 0) {
      setFormError('Enter an amount greater than ₹0');
      return;
    }
    if (payMethod === 'upiIntent') {
      const uri = buildUpiUri({ upiId, name: recipientName, amount: amt, note });
      const qr = await QRCode.toDataURL(uri, { width: 220, margin: 2 });
      setIntentQrUrl(qr);
      setStep('upi-intent');
      return;
    }
    setPinError('');
    setShowPin(true);
  };

  const submitPayment = async (pin, externalIntent = false) => {
    setPinError('');
    try {
      const data = await apiRequest('/api/pay', {
        method: 'POST',
        body: JSON.stringify({
          recipientName,
          upiId,
          amount: Number(amount),
          note,
          pin,
          mode: payMethod === 'superCard' ? 'superCard' : 'superUPI',
          isScanPay,
          externalIntent,
        }),
      });
      setShowPin(false);
      setReceipt(data);
      setStep('processing');
      onSuccess();
      setTimeout(() => {
        setStep('success');
      }, 2000);
    } catch (err) {
      if (externalIntent) {
        setFormError(err.message);
      } else {
        setPinError(err.message);
      }
    }
  };

  const upiUri = buildUpiUri({ upiId, name: recipientName, amount, note });

  if (step === 'scan') {
    return (
      <div className="fixed inset-0 z-50 bg-[#E9ECF4] flex justify-center md:py-4 animate-fade-in">
        <div className="w-full md:max-w-[430px] h-full md:rounded-[34px] md:border-[6px] md:border-gray-900/90 md:shadow-[0_24px_60px_rgba(15,23,42,0.18)] bg-gradient-to-b from-[#2B26D4] via-[#342EE2] to-[#3B35ED] text-white flex flex-col justify-between px-5 pt-4 pb-6 relative overflow-hidden">
          <header className="flex items-center justify-between z-10">
            <button
              type="button"
              onClick={() => {
                stopCamera();
                onClose();
              }}
              aria-label="Back"
              className="w-9 h-9 -ml-1 rounded-full flex items-center justify-center text-white hover:bg-white/15 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => (cameraActive ? stopCamera() : startCamera())}
                aria-label="Toggle Flashlight / Camera"
                className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/15 cursor-pointer"
              >
                <Lightbulb className="w-5 h-5" />
              </button>
              <label
                aria-label="Upload QR Image"
                className="w-9 h-9 rounded-full flex items-center justify-center text-white hover:bg-white/15 cursor-pointer"
              >
                <Upload className="w-5 h-5" />
                <input type="file" accept="image/*" onChange={handleUploadQr} className="hidden" />
              </label>
            </div>
          </header>

          <div className="my-auto flex flex-col items-center justify-center z-10">
            <div className="relative w-[290px] h-[290px] flex items-center justify-center">
              <span className="absolute -top-2 -left-2 w-12 h-12 border-t-[5px] border-l-[5px] border-[#AEFA5A] rounded-tl-[24px] z-20 pointer-events-none" />
              <span className="absolute -top-2 -right-2 w-12 h-12 border-t-[5px] border-r-[5px] border-[#AEFA5A] rounded-tr-[24px] z-20 pointer-events-none" />
              <span className="absolute -bottom-2 -left-2 w-12 h-12 border-b-[5px] border-l-[5px] border-[#AEFA5A] rounded-bl-[24px] z-20 pointer-events-none" />
              <span className="absolute -bottom-2 -right-2 w-12 h-12 border-b-[5px] border-r-[5px] border-[#AEFA5A] rounded-br-[24px] z-20 pointer-events-none" />

              <div
                onClick={() => !cameraActive && startCamera()}
                className="w-full h-full rounded-[22px] overflow-hidden bg-slate-900/90 flex flex-col items-center justify-center relative shadow-2xl cursor-pointer"
              >
                <video
                  ref={videoRef}
                  className={cameraActive ? 'w-full h-full object-cover' : 'hidden'}
                  muted
                  playsInline
                />
                <canvas ref={canvasRef} className="hidden" />
                {!cameraActive && (
                  <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center">
                    <Camera className="w-7 h-7 text-[#AEFA5A]" />
                  </div>
                )}
              </div>
            </div>
          </div>

          <footer className="text-center space-y-2 z-10">
            <div className="text-[12px] font-black italic tracking-wider text-white">
              BHIM<span className="text-[#AEFA5A]">▸</span> UPI
            </div>
            <div className="text-[11px] font-medium text-indigo-100/90">
              Scan any UPI QR code to pay
            </div>
            <div className="flex items-center justify-center gap-4 text-[11px] font-extrabold text-white/85 pt-0.5">
              <span>super.money</span>
              <span>Paytm</span>
              <span>Google Pay</span>
              <span>PhonePe</span>
            </div>
          </footer>
        </div>
      </div>
    );
  }

  if (step === 'checkout') {
    const validAmount = Number(amount) > 0;
    return (
      <div className="fixed inset-0 z-50 bg-[#E9ECF4] flex justify-center md:py-4 animate-fade-in">
        <form
          onSubmit={handleCheckoutSubmit}
          className="w-full md:max-w-[430px] h-full bg-white md:rounded-[34px] md:border-[6px] md:border-gray-900/90 md:shadow-[0_24px_60px_rgba(15,23,42,0.18)] flex flex-col justify-between px-5 pt-4 pb-6"
        >
          <div>
            <button
              type="button"
              onClick={() => (isScanPay ? setStep('scan') : setStep('recipient'))}
              aria-label="Back"
              className="w-9 h-9 -ml-2 rounded-full flex items-center justify-center text-gray-700 hover:bg-gray-100 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="mt-3">
              <h2 className="text-[22px] font-extrabold text-gray-900 tracking-tight">
                {recipientName || upiId.split('@')[0]}
              </h2>
              <p className="text-[13px] font-medium text-gray-500 mt-0.5">
                UPI ID: {upiId}
              </p>
            </div>

            <div className="mt-7 flex items-center gap-2">
              <span className="text-[28px] font-bold text-gray-700">₹</span>
              <input
                type="number"
                min="1"
                step="any"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                autoFocus
                className="w-full text-[48px] font-extrabold text-gray-900 placeholder:text-gray-300 focus:outline-none bg-transparent caret-[#4338CA]"
                required
              />
            </div>

            <div className="mt-4 flex items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-gray-200 bg-white">
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add a note"
                  className="w-28 text-[13px] font-medium text-gray-700 placeholder:text-gray-400 focus:outline-none"
                />
                <span className="w-5 h-5 rounded-full border border-gray-400 flex items-center justify-center text-gray-600 text-xs font-bold">
                  +
                </span>
              </div>
            </div>

            {formError && <p className="mt-3 text-xs font-semibold text-red-600">{formError}</p>}
          </div>

          <div className="space-y-3">
            {validAmount && (
              <button
                type="button"
                onClick={() =>
                  setPayMethod((m) =>
                    m === 'superUPI' ? 'superCard' : m === 'superCard' ? 'upiIntent' : 'superUPI'
                  )
                }
                className="w-full h-12 px-3.5 rounded-xl bg-[#F3F4F8] hover:bg-gray-200/70 flex items-center justify-between text-left transition cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center relative">
                    <Landmark className="w-3.5 h-3.5 text-gray-700" />
                    <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#00A8E8] border border-white" />
                  </div>
                  <span className="text-[13.5px] font-bold text-gray-900">
                    {payMethod === 'superUPI'
                      ? 'SBI 0927'
                      : payMethod === 'superCard'
                      ? 'superCard ••9024'
                      : 'Real UPI App (upi://pay)'}
                  </span>
                </div>
                <span className="text-gray-500 text-xs font-bold">⌄</span>
              </button>
            )}

            <button
              type="submit"
              disabled={!validAmount}
              className={`w-full h-12 rounded-xl text-[15px] font-extrabold transition ${
                validAmount
                  ? 'bg-[#AEFA5A] hover:bg-[#9ee947] text-gray-950 shadow-sm cursor-pointer'
                  : 'bg-[#F1F2F6] text-gray-400 cursor-not-allowed'
              }`}
            >
              Pay ₹{validAmount ? amount : '0'}
            </button>
          </div>
        </form>

        {showPin && (
          <PinModal
            title={`Pay ${recipientName || upiId}`}
            amountText={formatINR(amount)}
            error={pinError}
            onClose={() => setShowPin(false)}
            onSubmit={(pin) => submitPayment(pin, false)}
          />
        )}
      </div>
    );
  }

  if (step === 'processing') {
    return (
      <div className="fixed inset-0 z-50 bg-[#E9ECF4] flex justify-center md:py-4 animate-fade-in">
        <div className="w-full md:max-w-[430px] h-full bg-[#F5F5F7] md:rounded-[34px] md:border-[6px] md:border-gray-900/90 md:shadow-[0_24px_60px_rgba(15,23,42,0.18)] flex flex-col items-center justify-between px-6 py-10 text-center relative overflow-hidden">
          <div />
          <div className="flex flex-col items-center relative">
            {/* Subtle Gray QR Watermark behind logo */}
            <div className="absolute -top-24 w-44 h-44 opacity-[0.07] grid grid-cols-3 gap-2 pointer-events-none">
              <div className="rounded-md border-[6px] border-gray-900 p-1.5"><div className="w-full h-full bg-gray-900 rounded-xs" /></div>
              <div className="grid grid-cols-2 gap-1 p-1"><div className="bg-gray-900" /><div /><div /><div className="bg-gray-900" /></div>
              <div className="rounded-md border-[6px] border-gray-900 p-1.5"><div className="w-full h-full bg-gray-900 rounded-xs" /></div>
              <div className="rounded-md border-[6px] border-gray-900 p-1.5"><div className="w-full h-full bg-gray-900 rounded-xs" /></div>
              <div className="bg-gray-900 rounded-xs" />
              <div className="grid grid-cols-2 gap-1 p-1"><div className="bg-gray-900" /><div className="bg-gray-900" /><div /><div className="bg-gray-900" /></div>
            </div>

            {/* Exact super.money Blue S-Diamond Square Logo */}
            <div className="relative z-10 w-24 h-24 rounded-[6px] bg-[#0F28D9] p-1.5 shadow-lg flex items-center justify-center mb-6">
              <div className="w-full h-full rounded-[4px] bg-[#0C21BD] flex items-center justify-center">
                <svg viewBox="0 0 80 80" className="w-16 h-16">
                  {/* Top white shape: rounded left, flat right */}
                  <path
                    d="M32 16 H58 C60 16 62 18 62 20 V34 C62 36 60 38 58 38 H32 C24 38 18 33 18 27 C18 21 24 16 32 16 Z"
                    fill="#F8FAFC"
                  />
                  {/* Bottom white shape: flat left, rounded right */}
                  <path
                    d="M22 42 H48 C56 42 62 47 62 53 C62 59 56 64 48 64 H22 C20 64 18 62 18 60 V46 C18 44 20 42 22 42 Z"
                    fill="#F8FAFC"
                  />
                  {/* Center tilted blue diamond */}
                  <rect
                    x="30"
                    y="27"
                    width="20"
                    height="24"
                    rx="4"
                    transform="rotate(42 40 39)"
                    fill="#0F28D9"
                  />
                </svg>
              </div>
            </div>

            <div className="text-[16px] font-extrabold text-gray-900">Payment in process</div>
            <div className="text-[14px] font-medium text-gray-600 mt-1">
              to {recipientName || upiId.split('@')[0]}
            </div>
            <div className="text-[22px] font-black text-gray-900 mt-1.5">
              {formatINR(amount)}
            </div>
          </div>

          <div className="flex items-center gap-2 text-[11px] font-bold text-gray-500">
            <span>Powered by</span>
            <span className="font-black italic text-gray-700">UPI▸</span>
            <span className="text-gray-300">|</span>
            <span className="font-extrabold text-[#1E3A8A]">✓ YES BANK</span>
          </div>
        </div>
      </div>
    );
  }

  if (step === 'success' && receipt) {
    const nowText = new Date().toLocaleString('en-IN', {
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    });
    return (
      <div className="fixed inset-0 z-50 bg-[#E9ECF4] flex justify-center md:py-4 animate-fade-in">
        <div
          className="w-full md:max-w-[430px] h-full md:rounded-[34px] md:border-[6px] md:border-gray-900/90 md:shadow-[0_24px_60px_rgba(15,23,42,0.18)] flex flex-col justify-between overflow-y-auto no-scrollbar relative"
          style={{
            background:
              'radial-gradient(circle at 50% 68%, #BFCBFF 0%, #E8ECFF 48%, #F8FAFC 100%)',
          }}
        >
          {/* Top Blue Band */}
          <div className="bg-gradient-to-b from-[#0E2EC8] via-[#1A40E5] to-[#1A40E5]/0 px-4 pt-5 pb-56 text-white">
            <div className="flex items-center justify-between">
              <button
                type="button"
                onClick={onClose}
                aria-label="Back"
                className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-white/15 cursor-pointer"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-[5px] bg-[#0F28D9] flex items-center justify-center">
                  <svg viewBox="0 0 80 80" className="w-6 h-6">
                    <path
                      d="M32 16 H58 C60 16 62 18 62 20 V34 C62 36 60 38 58 38 H32 C24 38 18 33 18 27 C18 21 24 16 32 16 Z"
                      fill="#FFFFFF"
                    />
                    <path
                      d="M22 42 H48 C56 42 62 47 62 53 C62 59 56 64 48 64 H22 C20 64 18 62 18 60 V46 C18 44 20 42 22 42 Z"
                      fill="#FFFFFF"
                    />
                    <rect
                      x="30"
                      y="27"
                      width="20"
                      height="24"
                      rx="4"
                      transform="rotate(42 40 39)"
                      fill="#0E2EC8"
                    />
                  </svg>
                </div>
                <div className="text-[13px] font-extrabold leading-[1.05] text-left">
                  <div>super.</div>
                  <div>money</div>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <button type="button" onClick={onClose} aria-label="Rewards" className="p-1 rounded-lg hover:bg-white/15 cursor-pointer">
                  <Gift className="w-5 h-5 text-white" />
                </button>
                <button type="button" onClick={onClose} aria-label="Help" className="p-1 rounded-lg hover:bg-white/15 cursor-pointer">
                  <MessageSquareMore className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>

          {/* Overlapping White Receipt Card with soft top inner shadow */}
          <div className="px-4 -mt-48 relative z-10">
            <div className="rounded-t-md bg-white px-4 pt-4 pb-4 shadow-[inset_0_6px_10px_-4px_rgba(14,46,200,0.20),0_10px_28px_rgba(15,23,42,0.08)] text-center space-y-2">
              <div className="flex items-center justify-center gap-2">
                <span className="text-[28px] font-black text-gray-900">{formatINR(amount)}</span>
                <span className="w-6 h-6 rounded-[5px] bg-[#22C55E] text-white flex items-center justify-center font-black text-sm shadow-2xs">
                  ✓
                </span>
              </div>

              <div className="text-[16px] font-extrabold text-gray-900">
                {recipientName || upiId.split('@')[0]}
              </div>

              <div className="text-[11px] text-gray-500 flex items-center justify-center gap-1.5">
                <span>
                  {nowText} • Ref ID: <span className="font-mono font-semibold">{receipt.utr}</span>
                </span>
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(receipt.utr)}
                  aria-label="Copy Ref ID"
                  className="text-gray-500 hover:text-gray-800 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="inline-flex items-center gap-2 pr-8 pl-2 py-1 rounded-l-lg bg-gradient-to-r from-[#4ADE80]/80 via-[#86EFAC]/45 to-transparent text-[#14532D] text-[12px]">
                <span className="-rotate-12 inline-flex items-center justify-center w-5 h-6 rounded-[3px] bg-[#16A34A] text-white font-black text-[11px] shadow-xs">
                  ₹
                </span>
                <span>
                  <strong className="font-extrabold">1% cashback</strong> earned
                </span>
              </div>

              <div className="pt-2 grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAmount('');
                    setStep('checkout');
                  }}
                  className="h-9 rounded-lg bg-[#F1F3F9] hover:bg-gray-200 text-[11px] font-bold text-gray-800 cursor-pointer"
                >
                  Pay again
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="h-9 rounded-lg bg-[#F1F3F9] hover:bg-gray-200 text-[11px] font-bold text-gray-800 cursor-pointer"
                >
                  View details
                </button>
                <button
                  type="button"
                  onClick={() => navigator.clipboard?.writeText(`Paid ${formatINR(amount)} to ${recipientName} (Ref: ${receipt.utr})`)}
                  className="h-9 rounded-lg bg-[#F1F3F9] hover:bg-gray-200 text-[11px] font-bold text-gray-800 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 text-gray-700" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                  </svg>
                  <span>Share</span>
                </button>
              </div>
            </div>
            {/* Serrated Sawtooth Edge */}
            <div
              className="h-2.5 w-full"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 6px 0, #ffffff 6px, transparent 6.5px)',
                backgroundSize: '12px 10px',
              }}
            />
          </div>

          {/* Full-width Unlock Extra Rewards Image + Claim now Button */}
          <div className="flex-1 flex flex-col justify-between bg-[#F4F6FF]">
            <img
              src="/mystery-gift.jpg"
              alt="Unlock Extra Rewards Inside"
              className="w-full flex-1 object-cover object-center contrast-[1.06] saturate-[1.08] brightness-[1.02]"
            />

            <div className="px-5 py-4 bg-white/80">
              <button
                type="button"
                onClick={onClose}
                className="w-full h-11 rounded-xl bg-[#76C81D] hover:bg-[#66b614] text-gray-950 text-[14px] font-extrabold shadow-sm cursor-pointer"
              >
                Claim now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-40 bg-black/60 backdrop-blur-[2px] flex items-end sm:items-center justify-center animate-fade-in">
      <div className="w-full md:max-w-[430px] max-h-[92vh] overflow-y-auto bg-white rounded-t-[28px] md:rounded-[28px] p-5 shadow-2xl animate-slide-up">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-gray-900">
            {step === 'recipient' && 'Send Money via superUPI'}
            {step === 'upi-intent' && 'Pay via Real UPI App'}
          </h2>
          <button
            type="button"
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {step === 'recipient' && (
          <div className="space-y-4">
            <form onSubmit={handleContinueRecipient} className="space-y-3">
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  UPI ID or Mobile Number
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="e.g. rohan@okaxis or 9876543210"
                  className="w-full h-11 px-3.5 rounded-2xl border border-gray-200 focus:border-[#4338CA] focus:outline-none text-sm font-semibold"
                  required
                />
              </div>
              <div>
                <label className="text-xs font-bold text-gray-600 block mb-1">
                  Recipient Name (optional)
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  placeholder="e.g. Rohan Verma"
                  className="w-full h-11 px-3.5 rounded-2xl border border-gray-200 focus:border-[#4338CA] focus:outline-none text-sm"
                />
              </div>
              {formError && <p className="text-xs font-semibold text-red-600">{formError}</p>}
              <button
                type="submit"
                className="w-full h-11 rounded-2xl bg-[#4338CA] hover:bg-[#3730A3] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Proceed to Pay</span>
              </button>
            </form>

            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2">
                Quick Contacts
              </div>
              <div className="space-y-2">
                {QUICK_CONTACTS.map((c) => (
                  <button
                    key={c.upiId}
                    type="button"
                    onClick={() => {
                      setRecipientName(c.name);
                      setUpiId(c.upiId);
                      setIsScanPay(c.tag.includes('Merchant'));
                      setStep('checkout');
                    }}
                    className="w-full flex items-center justify-between p-3 rounded-2xl bg-[#F6F7FB] hover:bg-indigo-50/70 transition text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-indigo-100 text-[#4338CA] font-extrabold text-sm flex items-center justify-center">
                        {c.name[0]}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900">{c.name}</div>
                        <div className="text-[11px] text-gray-500">{c.upiId}</div>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-white text-gray-600 border border-gray-100">
                      {c.tag}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 'upi-intent' && (
          <div className="space-y-4 text-center">
            <div className="p-4 rounded-3xl bg-[#F6F7FB] border border-gray-100">
              <div className="text-xs font-bold text-gray-500">Scan from any UPI app on your phone</div>
              <div className="text-xl font-extrabold text-gray-900 mt-0.5">{formatINR(amount)}</div>
              <div className="text-xs text-gray-500 mb-3">to {recipientName} ({upiId})</div>
              {intentQrUrl && (
                <img
                  src={intentQrUrl}
                  alt="Real UPI Payment QR"
                  className="mx-auto rounded-2xl border border-gray-200 bg-white p-2 shadow-xs"
                />
              )}
              <div className="mt-3 p-2 rounded-xl bg-white text-[10px] font-mono text-gray-500 break-all border border-gray-100">
                {upiUri}
              </div>
            </div>

            <a
              href={upiUri}
              className="w-full h-12 rounded-2xl bg-[#4338CA] hover:bg-[#3730A3] text-white text-sm font-extrabold flex items-center justify-center gap-2"
            >
              <ExternalLink className="w-4 h-4" />
              <span>Open Installed UPI App</span>
            </a>

            <button
              type="button"
              onClick={() => submitPayment('', true)}
              className="w-full h-11 rounded-2xl bg-[#B4FA5C] hover:bg-[#a6f446] text-gray-950 text-xs font-extrabold cursor-pointer"
            >
              I Completed Payment in UPI App (Log to History)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
