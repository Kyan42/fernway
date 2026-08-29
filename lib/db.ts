import fs from "fs";
import path from "path";
import type { CartItem } from "./totals";
import type { PromoCode } from "./promo";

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

export function writeDb(db: Db): void {
  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2));
}
