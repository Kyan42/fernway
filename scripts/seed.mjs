import fs from "fs";
import path from "path";

const reset = process.argv.includes("--reset");
const dbPath = path.join(process.cwd(), "data", "db.json");

let db = { cart: [], orders: [] };

if (!reset && fs.existsSync(dbPath)) {
  try {
    const existing = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
    db.orders = existing.orders ?? [];
  } catch {
    // corrupted db — start fresh
  }
}

fs.mkdirSync(path.dirname(dbPath), { recursive: true });
fs.writeFileSync(dbPath, JSON.stringify(db, null, 2));

console.log(
  reset
    ? `Reset ${path.relative(process.cwd(), dbPath)} (cart and orders cleared)`
    : `Seeded ${path.relative(process.cwd(), dbPath)} (cart cleared, orders kept)`,
);
