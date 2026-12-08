import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';
import { db, initDb, generateUtr } from './db.js';

initDb();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

function getPublicAccount() {
  const row = db.prepare(`
    SELECT id, name, phone, upi_id, bank_name, bank_last4,
           cashback_total, credit_score, travel_unlocked,
           card_frozen, card_limit, card_spent
    FROM user_account WHERE id = 1
  `).get();
  return row;
}

function verifyPin(pin) {
  const row = db.prepare('SELECT upi_pin FROM user_account WHERE id = 1').get();
  return row && String(pin) === String(row.upi_pin);
}

app.get('/api/bootstrap', (_req, res) => {
  const account = getPublicAccount();
  const transactions = db.prepare('SELECT * FROM transactions ORDER BY id DESC LIMIT 50').all();
  const fds = db.prepare('SELECT * FROM fds ORDER BY id DESC').all();
  const bookings = db.prepare('SELECT * FROM flight_bookings ORDER BY id DESC').all();
  const notifications = db.prepare('SELECT * FROM notifications ORDER BY id DESC').all();
  res.json({ account, transactions, fds, bookings, notifications });
});

app.post('/api/balance/check', (req, res) => {
  const { pin } = req.body || {};
  if (!verifyPin(pin)) {
    return res.status(401).json({ error: 'Incorrect UPI PIN. (Demo PIN: 1234)' });
  }
  const row = db.prepare('SELECT balance, bank_name, bank_last4, upi_id FROM user_account WHERE id = 1').get();
  return res.json(row);
});

app.post('/api/wallet/topup', (req, res) => {
  const amount = Number(req.body?.amount);
  if (!Number.isFinite(amount) || amount <= 0 || amount > 100000) {
    return res.status(400).json({ error: 'Enter a valid amount between ₹1 and ₹1,00,000' });
  }
  const utr = generateUtr();
  const now = new Date().toISOString();

  db.exec('BEGIN');
  try {
    db.prepare('UPDATE user_account SET balance = ROUND(balance + ?, 2) WHERE id = 1').run(amount);
    db.prepare(`
      INSERT INTO transactions (utr, type, title, subtitle, upi_id, amount, cashback_earned, mode, status, created_at)
      VALUES (?, 'received', 'Added to superUPI Bank', 'Self Top-up (Sandbox)', 'self@superupi', ?, 0, 'superUPI', 'success', ?)
    `).run(utr, amount, now);
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    return res.status(500).json({ error: err.message });
  }

  const row = db.prepare('SELECT balance FROM user_account WHERE id = 1').get();
  res.json({ success: true, balance: row.balance, utr });
});

app.post('/api/pay', (req, res) => {
  const { recipientName, upiId, amount: rawAmount, note, pin, mode = 'superUPI', isScanPay = false } = req.body || {};
  const amount = Number(rawAmount);

  if (!upiId || typeof upiId !== 'string' || !upiId.includes('@')) {
    return res.status(400).json({ error: 'Please enter a valid UPI ID (e.g. name@okaxis)' });
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ error: 'Enter a valid payment amount' });
  }

  // For real UPI Intent external apps, we log the initiated intent without PIN check if externalIntent=true
  const externalIntent = Boolean(req.body?.externalIntent);

  if (!externalIntent && !verifyPin(pin)) {
    return res.status(401).json({ error: 'Incorrect UPI PIN. (Demo PIN: 1234)' });
  }

  const account = db.prepare('SELECT balance, card_frozen, card_limit, card_spent FROM user_account WHERE id = 1').get();

  if (mode === 'superCard') {
    if (account.card_frozen) {
      return res.status(400).json({ error: 'Your superCard is currently frozen. Unfreeze it in Card tab.' });
    }
    if (account.card_spent + amount > account.card_limit) {
      return res.status(400).json({ error: 'Exceeds superCard credit limit.' });
    }
  } else if (!externalIntent && account.balance < amount) {
    return res.status(400).json({ error: 'Insufficient bank balance. Top up in Check Balance or use UPI Intent.' });
  }

  const cashbackRate = mode === 'superCard' || isScanPay ? 0.05 : 0.02;
  const cashback = externalIntent ? 0 : Math.min(50, Math.round(amount * cashbackRate * 100) / 100);
  const utr = generateUtr();
  const now = new Date().toISOString();
  const displayName = recipientName?.trim() || upiId.split('@')[0];
  const subtitle = externalIntent
    ? `Paid via External UPI App • ${upiId}`
    : `${note?.trim() || (isScanPay ? 'Scan & Pay' : 'Money Transfer')} • ${cashback > 0 ? `₹${cashback} cashback` : upiId}`;

  db.exec('BEGIN');
  try {
    if (!externalIntent) {
      if (mode === 'superCard') {
        db.prepare('UPDATE user_account SET card_spent = ROUND(card_spent + ?, 2), cashback_total = ROUND(cashback_total + ?, 2) WHERE id = 1').run(amount, cashback);
      } else {
        db.prepare('UPDATE user_account SET balance = ROUND(balance - ? + ?, 2), cashback_total = ROUND(cashback_total + ?, 2) WHERE id = 1').run(amount, cashback, cashback);
      }
    }

    const txInfo = db.prepare(`
      INSERT INTO transactions (utr, type, title, subtitle, upi_id, amount, cashback_earned, mode, status, created_at)
      VALUES (?, 'sent', ?, ?, ?, ?, ?, ?, 'success', ?)
    `).run(utr, displayName, subtitle, upiId, amount, cashback, externalIntent ? 'UPI Intent' : mode, now);

    if (cashback > 0) {
      db.prepare(`
        INSERT INTO transactions (utr, type, title, subtitle, upi_id, amount, cashback_earned, mode, status, created_at)
        VALUES (?, 'cashback', 'superCashback Credited', ?, 'rewards@superupi', ?, 0, 'superUPI', 'success', ?)
      `).run(generateUtr(), `Earned on payment to ${displayName}`, cashback, now);

      db.prepare(`
        INSERT INTO notifications (title, body, read, created_at) VALUES (?, ?, 0, ?)
      `).run(`₹${cashback} superCashback earned!`, `Credited instantly for paying ₹${amount} to ${displayName}.`, now);
    }

    db.exec('COMMIT');
    const createdTx = db.prepare('SELECT * FROM transactions WHERE id = ?').get(txInfo.lastInsertRowid);
    res.json({ success: true, transaction: createdTx, cashback, utr });
  } catch (err) {
    db.exec('ROLLBACK');
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/bills/pay', (req, res) => {
  const { operator, mobileNumber, planName, amount: rawAmount, pin } = req.body || {};
  const amount = Number(rawAmount);
  if (!mobileNumber || !/^\d{10}$/.test(String(mobileNumber).trim())) {
    return res.status(400).json({ error: 'Enter a valid 10-digit mobile number' });
  }
  if (!Number.isFinite(amount) || amount <= 0) {
    return res.status(400).json({ error: 'Select a valid recharge plan' });
  }
  if (!verifyPin(pin)) {
    return res.status(401).json({ error: 'Incorrect UPI PIN. (Demo PIN: 1234)' });
  }

  const account = db.prepare('SELECT balance FROM user_account WHERE id = 1').get();
  if (account.balance < amount) {
    return res.status(400).json({ error: 'Insufficient balance for recharge' });
  }

  const discountRate = operator === 'Airtel' ? 0.1 : 0.05;
  const cashback = Math.min(75, Math.round(amount * discountRate * 100) / 100);
  const utr = generateUtr();
  const now = new Date().toISOString();

  db.exec('BEGIN');
  try {
    db.prepare('UPDATE user_account SET balance = ROUND(balance - ? + ?, 2), cashback_total = ROUND(cashback_total + ?, 2) WHERE id = 1').run(amount, cashback, cashback);
    const txInfo = db.prepare(`
      INSERT INTO transactions (utr, type, title, subtitle, upi_id, amount, cashback_earned, mode, status, created_at)
      VALUES (?, 'bill', ?, ?, ?, ?, ?, 'superUPI', 'success', ?)
    `).run(utr, `${operator} Recharge`, `${mobileNumber} • ${planName || 'Prepaid Plan'}`, `${operator.toLowerCase()}@axisbank`, amount, cashback, now);

    db.prepare(`
      INSERT INTO notifications (title, body, read, created_at) VALUES (?, ?, 0, ?)
    `).run(`${operator} recharge successful`, `₹${amount} paid for ${mobileNumber}. ₹${cashback} cashback added!`, now);

    db.exec('COMMIT');
    const createdTx = db.prepare('SELECT * FROM transactions WHERE id = ?').get(txInfo.lastInsertRowid);
    res.json({ success: true, transaction: createdTx, cashback, utr });
  } catch (err) {
    db.exec('ROLLBACK');
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/flights/unlock', (_req, res) => {
  db.prepare('UPDATE user_account SET travel_unlocked = 1 WHERE id = 1').run();
  res.json({ success: true, travel_unlocked: 1 });
});

app.post('/api/flights/book', (req, res) => {
  const {
    airline,
    flightNo,
    fromCode,
    fromCity,
    toCode,
    toCity,
    departureDate,
    departureTime,
    arrivalTime,
    fareType,
    travellers,
    basePrice,
    couponApplied,
    pin,
  } = req.body || {};

  const price = Number(basePrice);
  if (!Number.isFinite(price) || price <= 0) {
    return res.status(400).json({ error: 'Invalid flight price' });
  }
  if (!verifyPin(pin)) {
    return res.status(401).json({ error: 'Incorrect UPI PIN. (Demo PIN: 1234)' });
  }

  const superDiscount = Math.round(price * 0.05);
  const couponDiscount = couponApplied ? Math.min(1200, Math.round(price * 0.15)) : 0;
  const totalDiscount = superDiscount + couponDiscount;
  const finalAmount = Math.max(499, price - totalDiscount);

  const account = db.prepare('SELECT balance FROM user_account WHERE id = 1').get();
  if (account.balance < finalAmount) {
    return res.status(400).json({ error: `Insufficient balance. Needed ₹${finalAmount}` });
  }

  const pnr = 'SUP' + Math.random().toString(36).substring(2, 6).toUpperCase();
  const utr = generateUtr();
  const now = new Date().toISOString();

  db.exec('BEGIN');
  try {
    db.prepare('UPDATE user_account SET balance = ROUND(balance - ?, 2), travel_unlocked = 1 WHERE id = 1').run(finalAmount);
    const bInfo = db.prepare(`
      INSERT INTO flight_bookings (
        pnr, airline, flight_no, from_code, from_city, to_code, to_city,
        departure_date, departure_time, arrival_time, fare_type, travellers,
        amount_paid, discount_saved, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(pnr, airline, flightNo, fromCode, fromCity, toCode, toCity, departureDate, departureTime, arrivalTime, fareType || 'Regular', travellers || '1 Adults, Economy', finalAmount, totalDiscount, now);

    db.prepare(`
      INSERT INTO transactions (utr, type, title, subtitle, upi_id, amount, cashback_earned, mode, status, created_at)
      VALUES (?, 'flight', ?, ?, 'cleartrip@superupi', ?, ?, 'superUPI', 'success', ?)
    `).run(utr, `${fromCode} → ${toCode} (${airline})`, `PNR ${pnr} • Saved ₹${totalDiscount}`, finalAmount, totalDiscount, now);

    db.prepare(`
      INSERT INTO notifications (title, body, read, created_at) VALUES (?, ?, 0, ?)
    `).run(`Flight Confirmed: ${fromCode} → ${toCode}`, `PNR ${pnr} on ${airline} (${departureDate}). Saved ₹${totalDiscount}!`, now);

    db.exec('COMMIT');
    const booking = db.prepare('SELECT * FROM flight_bookings WHERE id = ?').get(bInfo.lastInsertRowid);
    res.json({ success: true, booking, utr });
  } catch (err) {
    db.exec('ROLLBACK');
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/fd/create', (req, res) => {
  const { bankName, amount: rawAmount, rate, tenureMonths, pin } = req.body || {};
  const amount = Number(rawAmount);
  const months = Number(tenureMonths);
  const interestRate = Number(rate);

  if (!Number.isFinite(amount) || amount < 100) {
    return res.status(400).json({ error: 'Minimum FD amount is ₹100' });
  }
  if (!verifyPin(pin)) {
    return res.status(401).json({ error: 'Incorrect UPI PIN. (Demo PIN: 1234)' });
  }

  const account = db.prepare('SELECT balance FROM user_account WHERE id = 1').get();
  if (account.balance < amount) {
    return res.status(400).json({ error: 'Insufficient bank balance for FD' });
  }

  const years = months / 12;
  const maturity = Math.round(amount * Math.pow(1 + interestRate / 400, 4 * years));
  const now = new Date().toISOString();
  const utr = generateUtr();

  db.exec('BEGIN');
  try {
    db.prepare('UPDATE user_account SET balance = ROUND(balance - ?, 2) WHERE id = 1').run(amount);
    const fdInfo = db.prepare(`
      INSERT INTO fds (bank_name, amount, rate, tenure_months, maturity_amount, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(bankName || 'Utkarsh Small Finance Bank', amount, interestRate, months, maturity, now);

    db.prepare(`
      INSERT INTO transactions (utr, type, title, subtitle, upi_id, amount, cashback_earned, mode, status, created_at)
      VALUES (?, 'fd', ?, ?, 'superfd@superupi', ?, 0, 'superUPI', 'success', ?)
    `).run(utr, `superFD • ${bankName || 'Utkarsh SFB'}`, `${months} mo @ ${interestRate}% p.a.`, amount, now);

    db.exec('COMMIT');
    const fd = db.prepare('SELECT * FROM fds WHERE id = ?').get(fdInfo.lastInsertRowid);
    res.json({ success: true, fd });
  } catch (err) {
    db.exec('ROLLBACK');
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/card/toggle-freeze', (_req, res) => {
  const row = db.prepare('SELECT card_frozen FROM user_account WHERE id = 1').get();
  const next = row.card_frozen ? 0 : 1;
  db.prepare('UPDATE user_account SET card_frozen = ? WHERE id = 1').run(next);
  res.json({ success: true, card_frozen: next });
});

app.post('/api/notifications/read-all', (_req, res) => {
  db.prepare('UPDATE notifications SET read = 1').run();
  res.json({ success: true });
});

app.post('/api/profile/update', (req, res) => {
  const { name, upiId, newPin } = req.body || {};
  if (name?.trim()) {
    db.prepare('UPDATE user_account SET name = ? WHERE id = 1').run(name.trim());
  }
  if (upiId?.trim() && upiId.includes('@')) {
    db.prepare('UPDATE user_account SET upi_id = ? WHERE id = 1').run(upiId.trim());
  }
  if (newPin && /^\d{4,6}$/.test(String(newPin))) {
    db.prepare('UPDATE user_account SET upi_pin = ? WHERE id = 1').run(String(newPin));
  }
  res.json({ success: true, account: getPublicAccount() });
});

const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('/{*splat}', (_req, res) => {
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`super.money backend running at http://localhost:${PORT}`);
});
