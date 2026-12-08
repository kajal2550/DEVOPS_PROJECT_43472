import React, { useState } from 'react';
import { Search, Sparkles, CheckCircle2, Star } from 'lucide-react';
import { apiRequest, formatINR } from '../api';
import { HOTTEST_DEALS } from '../data/storeProducts';
import ProductVisual from './ProductVisual';
import PinModal from './PinModal';

const CATEGORIES = ['All', 'Mobiles', 'Appliances', 'Fashion', 'Electronics'];

export default function StoreTab({ initialCategory = 'All', initialQuery = '', onOrderSuccess }) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [pinError, setPinError] = useState('');
  const [orderDone, setOrderDone] = useState(null);

  const filtered = HOTTEST_DEALS.filter((p) => {
    const matchCat = category === 'All' || p.category === category;
    const q = query.trim().toLowerCase();
    const matchQ =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const handleBuy = async (pin) => {
    if (!selectedProduct) return;
    setPinError('');
    try {
      const res = await apiRequest('/api/pay', {
        method: 'POST',
        body: JSON.stringify({
          recipientName: `Splitstore (${selectedProduct.brand})`,
          upiId: 'splitstore@superupi',
          amount: selectedProduct.price,
          note: selectedProduct.title,
          pin,
          mode: 'superUPI',
          isScanPay: true,
        }),
      });
      setSelectedProduct(null);
      setOrderDone({ product: selectedProduct, res });
      onOrderSuccess();
    } catch (err) {
      setPinError(err.message);
    }
  };

  return (
    <div className="px-4 pt-4 pb-8 space-y-4 bg-[#F5F6FB] min-h-full">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-gray-900">
            split<span className="text-[#4B3DE3]">Store</span>
          </h1>
          <p className="text-xs text-gray-500">Super Shopping Days • No Cost Payment Plans</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-[#B4FA5C] text-[11px] font-extrabold text-gray-900">
          Sale Live
        </span>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search anything, pay in parts"
          className="w-full h-10 pl-10 pr-4 rounded-2xl bg-white border border-[#5CE08B] text-xs font-medium focus:outline-none"
        />
      </div>

      <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap cursor-pointer ${
              category === c ? 'bg-[#4B3DE3] text-white' : 'bg-white text-gray-600 border border-gray-200'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {orderDone && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 flex items-center gap-2.5 text-xs text-emerald-900">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <div>
            <div className="font-extrabold">Order Confirmed: {orderDone.product.title}</div>
            <div>
              Paid {formatINR(orderDone.product.price)} • Earned {formatINR(orderDone.res.cashback)} cashback!
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-3 gap-2">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setPinError('');
              setSelectedProduct(item);
            }}
            className="rounded-2xl bg-white border border-gray-100 p-2 text-left shadow-xs hover:border-indigo-200 transition flex flex-col justify-between cursor-pointer"
          >
            <div>
              <div className="relative h-20 rounded-xl bg-[#F8F9FC] flex items-center justify-center">
                <ProductVisual type={item.visual} />
                {item.buyAt99 && (
                  <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-[#8CF238] text-[7.5px] font-black leading-tight text-gray-950 text-center">
                    BUY AT ₹99
                  </span>
                )}
              </div>
              <div className="mt-1.5 flex items-center gap-1 text-[9px] font-bold text-gray-500">
                <Star className="w-2.5 h-2.5 text-emerald-500 fill-emerald-500" />
                <span className="text-gray-800">{item.rating}</span>
              </div>
              <div className="text-[11px] font-extrabold text-gray-900 mt-0.5">{item.emi}</div>
              {item.discount && (
                <span className="inline-block mt-0.5 px-1 py-[1px] rounded bg-emerald-100 text-emerald-700 text-[8px] font-extrabold">
                  {item.discount}
                </span>
              )}
              <div className="mt-1 text-[8px] font-bold uppercase text-gray-400 truncate">
                {item.brand}
              </div>
              <div className="text-[9.5px] font-semibold text-gray-800 leading-tight line-clamp-2">
                {item.title}
              </div>
            </div>
            <div className="mt-1.5 text-[10px] font-extrabold text-[#4B3DE3]">
              {formatINR(item.price)}
            </div>
          </button>
        ))}
      </div>

      <div className="rounded-2xl bg-indigo-50 p-3 flex items-center gap-2 text-xs text-indigo-900">
        <Sparkles className="w-4 h-4 text-[#4B3DE3] shrink-0" />
        <span>Tip: Add test funds in Check Balance if purchasing high-value items!</span>
      </div>

      {selectedProduct && (
        <PinModal
          title={selectedProduct.title}
          amountText={formatINR(selectedProduct.price)}
          error={pinError}
          onClose={() => setSelectedProduct(null)}
          onSubmit={handleBuy}
        />
      )}
    </div>
  );
}
