import React, { useState } from 'react';
import {
  ChevronLeft,
  HelpCircle,
  ArrowLeftRight,
  Plus,
  Plane,
  CheckCircle2,
  Sparkles,
  Tag,
  X,
} from 'lucide-react';
import { apiRequest, formatINR } from '../api';
import PinModal from './PinModal';

const AIRPORTS = [
  { code: 'BLR', city: 'Bangalore' },
  { code: 'CCU', city: 'Kolkata' },
  { code: 'DEL', city: 'New Delhi' },
  { code: 'BOM', city: 'Mumbai' },
  { code: 'HYD', city: 'Hyderabad' },
  { code: 'GOI', city: 'Goa' },
];

const SAMPLE_FLIGHTS = [
  { airline: 'IndiGo', flightNo: '6E-214', dep: '06:40', arr: '09:15', duration: '2h 35m', price: 5490 },
  { airline: 'Air India', flightNo: 'AI-772', dep: '11:20', arr: '14:00', duration: '2h 40m', price: 6150 },
  { airline: 'Akasa Air', flightNo: 'QP-138', dep: '17:55', arr: '20:25', duration: '2h 30m', price: 4980 },
];

export default function FlightsScreen({ bookings = [], onBack, onBookingSuccess, onShowBenefits }) {
  const [from, setFrom] = useState(AIRPORTS[0]); // BLR Bangalore
  const [to, setTo] = useState(AIRPORTS[1]); // CCU Kolkata
  const [departure, setDeparture] = useState("16 Jan' 25");
  const [returnDate, setReturnDate] = useState('');
  const [travellers, setTravellers] = useState('1 Adults, Economy');
  const [specialFare, setSpecialFare] = useState('');
  const [step, setStep] = useState('search'); // 'search' | 'results' | 'trips' | 'confirmed'
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [couponApplied, setCouponApplied] = useState(true);
  const [showPin, setShowPin] = useState(false);
  const [pinError, setPinError] = useState('');
  const [bookingResult, setBookingResult] = useState(null);

  const swapCities = () => {
    const prevFrom = from;
    setFrom(to);
    setTo(prevFrom);
  };

  const cycleCity = (isFrom) => {
    const current = isFrom ? from : to;
    const idx = AIRPORTS.findIndex((a) => a.code === current.code);
    const next = AIRPORTS[(idx + 1) % AIRPORTS.length];
    if (isFrom) {
      if (next.code === to.code) setTo(from);
      setFrom(next);
    } else {
      if (next.code === from.code) setFrom(to);
      setTo(next);
    }
  };

  const handleBookConfirm = async (pin) => {
    if (!selectedFlight) return;
    setPinError('');
    try {
      const data = await apiRequest('/api/flights/book', {
        method: 'POST',
        body: JSON.stringify({
          airline: selectedFlight.airline,
          flightNo: selectedFlight.flightNo,
          fromCode: from.code,
          fromCity: from.city,
          toCode: to.code,
          toCity: to.city,
          departureDate: departure,
          departureTime: selectedFlight.dep,
          arrivalTime: selectedFlight.arr,
          fareType: specialFare || 'Regular',
          travellers,
          basePrice: selectedFlight.price,
          couponApplied,
          pin,
        }),
      });
      setShowPin(false);
      setBookingResult(data.booking);
      setStep('confirmed');
      onBookingSuccess();
    } catch (err) {
      setPinError(err.message);
    }
  };

  return (
    <div className="min-h-full bg-gradient-to-b from-[#EDF2FF] via-[#F7F9FF] to-white pb-6 flex flex-col">
      {/* Header matching middle screenshot */}
      <header className="px-4 pt-3 pb-2 flex items-center justify-between">
        <button
          type="button"
          onClick={() => {
            if (step === 'results' || step === 'trips' || step === 'confirmed') {
              setStep('search');
            } else {
              onBack();
            }
          }}
          className="w-9 h-9 rounded-full bg-white/80 hover:bg-white flex items-center justify-center text-gray-800 shadow-xs cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStep('trips')}
            className="px-3.5 py-1.5 rounded-full bg-white border border-gray-200 text-xs font-bold text-gray-800 hover:bg-gray-50 shadow-xs cursor-pointer"
          >
            View my trips {bookings.length > 0 ? `(${bookings.length})` : ''}
          </button>
          <button
            type="button"
            onClick={onShowBenefits}
            title="View Travel superBenefits"
            className="w-8 h-8 rounded-full bg-white/80 flex items-center justify-center text-gray-700 hover:bg-white cursor-pointer"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </div>
      </header>

      {step === 'search' && (
        <div className="px-4 pt-2 flex-1 flex flex-col justify-between">
          <div>
            {/* Heading */}
            <h1 className="text-[24px] font-extrabold leading-tight tracking-tight text-gray-900 mb-4">
              Book flights &amp; get
              <br />
              <span className="bg-gradient-to-r from-fuchsia-600 to-pink-500 bg-clip-text text-transparent">
                discounts
              </span>{' '}
              on superUPI
            </h1>

            {/* Booking Form Card */}
            <div className="rounded-[24px] bg-white border border-gray-100 shadow-[0_10px_28px_rgba(67,56,202,0.08)] p-4 space-y-3">
              {/* From / To row */}
              <div className="relative flex items-center justify-between bg-[#F7F8FC] rounded-2xl p-3 border border-gray-100">
                <button
                  type="button"
                  onClick={() => cycleCity(true)}
                  className="text-left flex-1 cursor-pointer"
                >
                  <div className="text-[10px] font-semibold text-gray-400">
                    From · <span className="text-gray-600">{from.code}</span>
                  </div>
                  <div className="text-[16px] font-extrabold text-gray-900 mt-0.5">
                    {from.city}
                  </div>
                </button>

                <button
                  type="button"
                  onClick={swapCities}
                  aria-label="Swap origin and destination"
                  className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#4338CA] shadow-xs mx-2 cursor-pointer active:rotate-180 transition-transform"
                >
                  <ArrowLeftRight className="w-3.5 h-3.5" />
                </button>

                <button
                  type="button"
                  onClick={() => cycleCity(false)}
                  className="text-right flex-1 cursor-pointer"
                >
                  <div className="text-[10px] font-semibold text-gray-400">
                    To · <span className="text-gray-600">{to.code}</span>
                  </div>
                  <div className="text-[16px] font-extrabold text-gray-900 mt-0.5">
                    {to.city}
                  </div>
                </button>
              </div>

              {/* Departure / Return */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-[#F7F8FC] rounded-2xl p-3 border border-gray-100">
                  <div className="text-[10px] font-semibold text-gray-400">Departure</div>
                  <select
                    value={departure}
                    onChange={(e) => setDeparture(e.target.value)}
                    className="w-full bg-transparent text-[14px] font-extrabold text-gray-900 mt-0.5 focus:outline-none cursor-pointer"
                  >
                    <option>16 Jan&apos; 25</option>
                    <option>18 Jan&apos; 25</option>
                    <option>22 Jan&apos; 25</option>
                    <option>01 Feb&apos; 25</option>
                  </select>
                </div>

                <div className="bg-[#F7F8FC] rounded-2xl p-3 border border-gray-100 flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-semibold text-gray-400">Return</div>
                    <div className="text-[13px] font-bold text-gray-700 mt-0.5">
                      {returnDate || 'Add date'}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setReturnDate((r) => (r ? '' : "20 Jan' 25"))}
                    className="w-7 h-7 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 cursor-pointer"
                  >
                    {returnDate ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Travellers and class */}
              <div className="bg-[#F7F8FC] rounded-2xl p-3 border border-gray-100">
                <div className="text-[10px] font-semibold text-gray-400">Travellers and class</div>
                <select
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="w-full bg-transparent text-[14px] font-extrabold text-gray-900 mt-0.5 focus:outline-none cursor-pointer"
                >
                  <option>1 Adults, Economy</option>
                  <option>2 Adults, Economy</option>
                  <option>1 Adults, Business</option>
                </select>
              </div>
            </div>

            {/* Special Fares */}
            <div className="mt-4">
              <div className="text-[12px] font-semibold text-gray-500 mb-2">
                Any special fares? <span className="text-gray-400 font-normal">(optional)</span>
              </div>
              <div className="flex items-center gap-2">
                {['Student', 'Senior citizen', 'Army'].map((fare) => {
                  const active = specialFare === fare;
                  return (
                    <button
                      key={fare}
                      type="button"
                      onClick={() => setSpecialFare(active ? '' : fare)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                        active
                          ? 'bg-[#4338CA] text-white border-[#4338CA]'
                          : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                      }`}
                    >
                      {fare}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Powered by cleartrip */}
            <div className="mt-4 text-center text-[11px] font-medium text-gray-400">
              Powered by <span className="font-extrabold text-orange-500">cleartrip</span>
            </div>

            {/* Offer Cards matching exact screenshot */}
            <div className="mt-3 flex items-center gap-2">
              <div className="flex-1 rounded-2xl bg-gradient-to-br from-[#FFF0F7] to-[#FCE7F3] border border-pink-100 p-3 flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-fuchsia-500 to-pink-500 text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[12px] font-extrabold text-gray-900 leading-tight">
                    Flat 5% Off
                  </div>
                  <div className="text-[10px] text-gray-500">on superUPI</div>
                </div>
              </div>

              <span className="text-gray-400 font-bold text-xs">+</span>

              <div className="flex-1 rounded-2xl bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] border border-emerald-100 p-3 flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <Tag className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[12px] font-extrabold text-gray-900 leading-tight">
                    Upto 25% discount
                  </div>
                  <div className="text-[10px] text-gray-500">via coupons</div>
                </div>
              </div>
            </div>
          </div>

          {/* Search flights lime button */}
          <button
            type="button"
            onClick={() => setStep('results')}
            className="mt-5 w-full h-12 rounded-2xl bg-[#B4FA5C] hover:bg-[#a6f446] active:scale-[0.99] transition text-[15px] font-extrabold text-gray-950 shadow-sm cursor-pointer"
          >
            Search flights
          </button>
        </div>
      )}

      {step === 'results' && (
        <div className="px-4 pt-2 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-gray-900">
                {from.code} → {to.code}
              </h2>
              <p className="text-xs text-gray-500">
                {departure} • {travellers} {specialFare ? `• ${specialFare}` : ''}
              </p>
            </div>
            <label className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-full cursor-pointer">
              <input
                type="checkbox"
                checked={couponApplied}
                onChange={(e) => setCouponApplied(e.target.checked)}
                className="accent-emerald-600"
              />
              SUPER25 Coupon
            </label>
          </div>

          {SAMPLE_FLIGHTS.map((f) => {
            const superDiscount = Math.round(f.price * 0.05);
            const couponDisc = couponApplied ? Math.min(1200, Math.round(f.price * 0.15)) : 0;
            const finalFare = Math.max(499, f.price - superDiscount - couponDisc);

            return (
              <div
                key={f.flightNo}
                className="rounded-2xl bg-white border border-gray-100 p-4 shadow-sm space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-indigo-50 text-[#4338CA] flex items-center justify-center">
                      <Plane className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-sm font-extrabold text-gray-900">{f.airline}</div>
                      <div className="text-[11px] text-gray-400">{f.flightNo} • Non-stop</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] text-gray-400 line-through">{formatINR(f.price)}</div>
                    <div className="text-base font-extrabold text-gray-900">{formatINR(finalFare)}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between bg-[#F7F8FC] rounded-xl px-3 py-2 text-xs">
                  <div>
                    <div className="font-extrabold text-gray-900 text-sm">{f.dep}</div>
                    <div className="text-gray-400">{from.code}</div>
                  </div>
                  <div className="text-center text-[11px] font-semibold text-gray-400">
                    {f.duration}
                    <div className="w-20 h-[1px] bg-gray-300 my-1" />
                  </div>
                  <div className="text-right">
                    <div className="font-extrabold text-gray-900 text-sm">{f.arr}</div>
                    <div className="text-gray-400">{to.code}</div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-emerald-600">
                    Saving {formatINR(superDiscount + couponDisc)} with superUPI
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedFlight({ ...f, finalFare });
                      setPinError('');
                      setShowPin(true);
                    }}
                    className="px-4 py-2 rounded-xl bg-[#B4FA5C] hover:bg-[#a6f446] text-xs font-extrabold text-gray-900 cursor-pointer"
                  >
                    Book &amp; Pay
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {step === 'confirmed' && bookingResult && (
        <div className="px-4 pt-6">
          <div className="rounded-3xl bg-white border border-gray-100 p-6 text-center shadow-md animate-pop">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto mb-3">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h2 className="text-xl font-extrabold text-gray-900">Flight Ticket Confirmed!</h2>
            <p className="text-xs text-gray-500 mt-1">
              PNR: <span className="font-bold text-gray-900">{bookingResult.pnr}</span>
            </p>
            <div className="mt-4 bg-[#F7F8FC] rounded-2xl p-4 text-left space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Route</span>
                <span className="font-bold text-gray-900">
                  {bookingResult.from_city} ({bookingResult.from_code}) → {bookingResult.to_city} ({bookingResult.to_code})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Flight</span>
                <span className="font-bold text-gray-900">
                  {bookingResult.airline} • {bookingResult.flight_no}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Paid via superUPI</span>
                <span className="font-extrabold text-gray-900">{formatINR(bookingResult.amount_paid)}</span>
              </div>
              <div className="flex justify-between text-emerald-600">
                <span>superUPI Savings</span>
                <span className="font-bold">{formatINR(bookingResult.discount_saved)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setStep('trips')}
              className="mt-5 w-full h-11 rounded-2xl bg-[#4338CA] text-white text-sm font-bold cursor-pointer"
            >
              View in My Trips
            </button>
          </div>
        </div>
      )}

      {step === 'trips' && (
        <div className="px-4 pt-2 space-y-3">
          <h2 className="text-lg font-extrabold text-gray-900">My Trips</h2>
          {bookings.length === 0 ? (
            <div className="rounded-2xl bg-white p-6 text-center text-sm text-gray-500 border border-gray-100">
              No flight bookings yet. Search and book a flight with 5% off!
            </div>
          ) : (
            bookings.map((b) => (
              <div key={b.id} className="rounded-2xl bg-white p-4 border border-gray-100 shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-indigo-50 text-[#4338CA]">
                    PNR {b.pnr}
                  </span>
                  <span className="text-xs font-bold text-emerald-600">Confirmed</span>
                </div>
                <div className="text-base font-extrabold text-gray-900">
                  {b.from_code} → {b.to_code} ({b.airline})
                </div>
                <div className="text-xs text-gray-500">
                  {b.departure_date} • {b.departure_time} - {b.arrival_time}
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs">
                  <span className="text-gray-500">Paid {formatINR(b.amount_paid)}</span>
                  <span className="font-bold text-emerald-600">Saved {formatINR(b.discount_saved)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {showPin && selectedFlight && (
        <PinModal
          title="Confirm Flight Payment"
          amountText={formatINR(selectedFlight.finalFare)}
          error={pinError}
          onClose={() => setShowPin(false)}
          onSubmit={handleBookConfirm}
        />
      )}
    </div>
  );
}
