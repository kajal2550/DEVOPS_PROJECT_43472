import { DatabaseSync } from 'node:sqlite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dbPath = path.join(__dirname, 'supermoney.db');

export const db = new DatabaseSync(dbPath);

export function initDb() {
  db.exec(`
    PRAGMA journal_mode = WAL;

    CREATE TABLE IF NOT EXISTS user_account (
      id INTEGER PRIMARY KEY CHECK (id = 1),
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      upi_id TEXT NOT NULL,
      bank_name TEXT NOT NULL,
      bank_last4 TEXT NOT NULL,
      balance REAL NOT NULL,
      cashback_total REAL NOT NULL,
      upi_pin TEXT NOT NULL,
      credit_score INTEGER NOT NULL,
      travel_unlocked INTEGER NOT NULL DEFAULT 0,
      card_frozen INTEGER NOT NULL DEFAULT 0,
      card_limit REAL NOT NULL DEFAULT 50000,
      card_spent REAL NOT NULL DEFAULT 4280
    );

    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      utr TEXT NOT NULL,
      type TEXT NOT NULL,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL,
      upi_id TEXT,
      amount REAL NOT NULL,
      cashback_earned REAL NOT NULL DEFAULT 0,
      mode TEXT NOT NULL DEFAULT 'superUPI',
      status TEXT NOT NULL DEFAULT 'success',
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS fds (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      bank_name TEXT NOT NULL,
      amount REAL NOT NULL,
      rate REAL NOT NULL,
      tenure_months INTEGER NOT NULL,
      maturity_amount REAL NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS flight_bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pnr TEXT NOT NULL,
      airline TEXT NOT NULL,
      flight_no TEXT NOT NULL,
      from_code TEXT NOT NULL,
      from_city TEXT NOT NULL,
      to_code TEXT NOT NULL,
      to_city TEXT NOT NULL,
      departure_date TEXT NOT NULL,
      departure_time TEXT NOT NULL,
      arrival_time TEXT NOT NULL,
      fare_type TEXT NOT NULL,
      travellers TEXT NOT NULL,
      amount_paid REAL NOT NULL,
      discount_saved REAL NOT NULL,
      created_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS notifications (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      body TEXT NOT NULL,
      read INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL
    );
  `);

  const existing = db.prepare('SELECT id FROM user_account WHERE id = 1').get();
  if (!existing) {
    db.prepare(`
      INSERT INTO user_account (
        id, name, phone, upi_id, bank_name, bank_last4,
        balance, cashback_total, upi_pin, credit_score,
        travel_unlocked, card_frozen, card_limit, card_spent
      ) VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, 0, 50000, 4280)
    `).run('Aarav Mehta', '+91 98765 43210', 'aarav.mehta@superupi', 'HDFC Bank', '4821', 24850.0, 642.5, '998877', 782);

    const seedTx = db.prepare(`
      INSERT INTO transactions (utr, type, title, subtitle, upi_id, amount, cashback_earned, mode, status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'success', ?)
    `);

    const now = Date.now();
    const samples = [
      ['434298112001', 'sent', 'Zomato Order', 'Scan & Pay • 5% Cashback', 'zomato@icici', 460, 23, 'superUPI', new Date(now - 3600 * 1000 * 3).toISOString()],
      ['434298112002', 'cashback', 'superCashback Credited', 'Instant reward for Zomato', 'rewards@superupi', 23, 0, 'superUPI', new Date(now - 3600 * 1000 * 3).toISOString()],
      ['434298112003', 'bill', 'Airtel Prepaid Recharge', '9876543210 • 10% Cashback', 'airtel@axisbank', 299, 29.9, 'superUPI', new Date(now - 3600 * 1000 * 26).toISOString()],
      ['434298112004', 'received', 'Rohan Verma', 'Dinner split', 'rohan.verma@okhdfcbank', 1250, 0, 'superUPI', new Date(now - 3600 * 1000 * 50).toISOString()],
      ['434298112005', 'sent', 'Third Wave Coffee', 'Paid via superCard', 'thirdwave@ybl', 340, 17, 'superCard', new Date(now - 3600 * 1000 * 75).toISOString()],
    ];
    for (const s of samples) {
      seedTx.run(...s);
    }

    db.prepare(`
      INSERT INTO fds (bank_name, amount, rate, tenure_months, maturity_amount, created_at)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run('Utkarsh Small Finance Bank', 10000, 9.25, 12, 10957, new Date(now - 86400000 * 12).toISOString());

    const seedNotif = db.prepare(`
      INSERT INTO notifications (title, body, read, created_at) VALUES (?, ?, ?, ?)
    `);
    seedNotif.run('Travel superBenefits unlocked soon!', 'Enjoy Flat 5% Off + Upto 25% coupon discount on superUPI flights.', 0, new Date(now - 1800 * 1000).toISOString());
    seedNotif.run('₹23.00 superCashback credited', 'Earned 5% cashback on your Zomato Scan & Pay transaction.', 0, new Date(now - 3600 * 1000 * 3).toISOString());
    seedNotif.run('superCard statement ready', 'Your RuPay superCard spent ₹4,280 this cycle with ₹214 cashback.', 1, new Date(now - 86400000).toISOString());
  }
}

export function generateUtr() {
  return '4343' + Math.floor(10000000 + Math.random() * 90000000).toString();
}
