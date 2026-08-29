import fs from "fs";
import path from "path";
import { computeTotals, type CartItem } from "./totals";
import { discountFor, findPromo, type PromoCode } from "./promo";

export interface Order {
  id: string;
  items: CartItem[];
  name: string;
  address: string;
  subtotalCents: number;
  totalCents: number;
  placedAt: string;
}

export interface Db {
  cart: CartItem[];
  orders: Order[];
  appliedPromo: string | null;
  promos: PromoCode[];
  expiredCodes: string[];
}

const DB_PATH = path.join(process.cwd(), "data", "db.json");

const EMPTY: Db = {
  cart: [],
  orders: [],
  appliedPromo: null,
  promos: [],
  expiredCodes: [],
};

export function readDb(): Db {
  try {
    const raw = fs.readFileSync(DB_PATH, "utf-8");
    return { ...EMPTY, ...JSON.parse(raw) };
  } catch {
    return { ...EMPTY };
  }
}

/** Discount for the promo currently applied to the cart, in cents. */
export function appliedDiscountCents(db: Db): number {
  if (!db.appliedPromo) return 0;
  const promo = findPromo(db.appliedPromo, db.promos, db.expiredCodes);
  if (!promo) return 0;
  const { subtotalCents } = computeTotals(db.cart);
  return discountFor(promo, subtotalCents);
}

export function writeDb(db: Db): void {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}
