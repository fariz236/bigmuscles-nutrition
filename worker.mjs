import "./catalog.js";
import { paymentLink } from "./payments.mjs";

const seed = globalThis.BM_SEED;
const images = [...new Set(seed.flatMap(p => p.img))];
const categories = [...new Set(seed.flatMap(p => p.c))];
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const reply = (body, status = 200) => Response.json(body, {
  status, headers: { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
});
class Problem extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}
function requireValid(valid, message = "Invalid request.", status) {
  if (!valid) throw new Problem(message, status);
}
function field(value, label, min, max) {
  requireValid(typeof value === "string" && value.trim().length >= min && value.trim().length <= max &&
    !/[\x00-\x1f<>]/.test(value), "Check " + label + ".");
  return value.trim();
}
function settings(env) {
  const demo = env.STORE_MODE !== "live";
  if (demo) return { demo, shipping: 0, methods: ["cod", "test"], seller: "Demo store" };
  const shipping = Number(env.SHIPPING_INR);
  const methods = [];
  if (env.COD === "enabled") methods.push("cod");
  if (env.RAZORPAY_KEY_ID?.startsWith("rzp_live_") && env.RAZORPAY_KEY_SECRET) methods.push("razorpay");
  requireValid(env.SELLER && env.SUPPORT_EMAIL && env.DELIVERY_TERMS && env.RETURNS &&
    /^https:\/\//.test(env.STORE_ORIGIN) && Number.isSafeInteger(shipping) && shipping >= 0 &&
    shipping <= 10000 && methods.length && env.ADMIN_TOKEN?.length >= 32, "Store setup incomplete.", 503);
  return { demo, shipping, methods, seller: env.SELLER, support: env.SUPPORT_EMAIL,
    delivery: env.DELIVERY_TERMS, returns: env.RETURNS };
}
function address(input, demo) {
  if (demo) return { name: "Test customer", street: "Sample address", city: "Mumbai", state: "Maharashtra", pin: "400001" };
  requireValid(input && /^[6-9]\d{9}$/.test(input.phone) && /^[1-9]\d{5}$/.test(input.pin),
    "Enter an Indian mobile number and PIN code.");
  const email = field(input.email, "email", 5, 160);
  requireValid(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Check email.");
  return { name: field(input.name, "name", 2, 80), street: field(input.street, "address", 6, 200),
    city: field(input.city, "city", 2, 80), state: field(input.state, "state", 2, 80),
    phone: String(input.phone), pin: String(input.pin), email };
}
async function authorized(request, env) {
  const token = env.ADMIN_TOKEN;
  if (!token || token.length < 32) return false;
  const raw = new TextEncoder();
  const digest = str => crypto.subtle.digest("SHA-256", raw.encode(str));
  const [a, b] = await Promise.all([digest(request.headers.get("Authorization") || ""), digest("Bearer " + token)]);
  return crypto.subtle.timingSafeEqual(a, b);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== "GET") {
      if (request.headers.get("Origin") !== url.origin || !request.headers.get("Content-Type")?.startsWith("application/json"))
        return reply({ error: "Same-origin JSON required." }, 403);
      const key = request.headers.get("CF-Connecting-IP") || "local";
      if (!(await env.WRITES.limit({ key })).success) return reply({ error: "Wait a minute and retry." }, 429);
      if (!(Number(request.headers.get("Content-Length") ?? Infinity) <= 16384))
        return reply({ error: "Request too large." }, 413);
    }
    if (url.pathname.startsWith("/api/admin/") && !await authorized(request, env))
      return reply({ error: "Check your admin key." }, 401);
    if (env.STORE_MODE === "live" && url.origin !== env.STORE_ORIGIN)
      return reply({ error: "Open the main storefront." }, 403);
    const id = env.STORE.idFromName(env.STORE_MODE === "live" ? "production" : "sandbox");
    return env.STORE.get(id).fetch(request);
  },
};

function visible({ stock, version, paused, ...p }) {
  return { ...p, so: paused || stock.every(n => !n), flx: p.fl?.filter((_, i) => !stock[i]) || [] };
}
function productInput(b, current) {
  requireValid(typeof b.id === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(b.id) && b.id.length <= 60 &&
    !(b.id in Object.prototype), "Use a short lowercase product slug.");
  requireValid((current?.version || 0) === b.version, "Stock or product changed. Refresh and retry.", 409);
  requireValid(Number.isInteger(b.p) && b.p > 0 && b.p <= 100000 &&
    Number.isInteger(b.m) && (b.m === 0 || b.m >= b.p && b.m <= 500000), "Check selling price and MRP.");
  let p = current;
  if (!p) {
    requireValid(categories.includes(b.category) && images.includes(b.img), "Choose a category and image.");
    requireValid(Array.isArray(b.fl) && b.fl.length <= 20, "Check flavours.");
    const fl = b.fl.map(f => field(f, "flavour", 1, 48));
    requireValid(new Set(fl.map(f => f.toLowerCase())).size === fl.length &&
      fl.every(f => !f.includes("|")), "Use distinct flavours.");
    p = { id: b.id, c: [b.category], img: b.img, custom: true, ...(fl.length ? { fl } : {}) };
  }
  requireValid(Array.isArray(b.stock) && b.stock.length === (p.fl?.length || 1) &&
    b.stock.every(n => Number.isInteger(n) && n >= 0 && n <= 1000000), "Check stock for each variant.");
  const n = field(b.n, "name", 2, 90);
  return { ...p, n, t: n, d: field(b.d, "summary", 2, 140), lead: field(b.lead, "description", 2, 900),
    p: b.p, m: b.m, emi: undefined, stock: b.stock, paused: b.paused === true, version: b.version + 1 };
}
function receipt(order) {
  const { id, lines, total, shipping, method, payment, status, demo, url, tracking, created } = order;
  return { id, lines, total, shipping, method, payment, status, demo, tracking, created,
    url: status === "pending" ? url : undefined };
}

export class Store {
  constructor(ctx, env) {
    this.db = ctx.storage;
    this.env = env;
    this.exec = (sql, ...args) => this.db.sql.exec(sql, ...args).toArray();
    this.exec("CREATE TABLE IF NOT EXISTS products (id TEXT PRIMARY KEY, data TEXT NOT NULL)");
    this.exec("CREATE TABLE IF NOT EXISTS orders (id TEXT PRIMARY KEY, token TEXT UNIQUE, status TEXT, data TEXT)");
    this.exec("CREATE INDEX IF NOT EXISTS by_status ON orders(status)");
    if (!this.exec("SELECT id FROM products LIMIT 1").length) {
      this.db.transactionSync(() => {
        for (const p of seed) {
          const stock = (p.fl || [""]).map(f => env.STORE_MODE === "live" || p.so || p.flx?.includes(f) ? 0 : 25);
          this.saveProduct({ ...p, stock, version: 1, paused: false });
        }
      });
    }
  }
  products() {
    return this.exec("SELECT data FROM products ORDER BY rowid").map(row => JSON.parse(row.data));
  }
  product(id) {
    const row = this.exec("SELECT data FROM products WHERE id=?", id)[0];
    return row && JSON.parse(row.data);
  }
  saveProduct(p) {
    this.exec("INSERT INTO products VALUES(?,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data", p.id, JSON.stringify(p));
  }
  order(id) {
    const row = this.exec("SELECT data FROM orders WHERE id=?", id)[0];
    requireValid(row, "Order not found.", 404);
    return JSON.parse(row.data);
  }
  saveOrder(o) {
    this.exec("UPDATE orders SET status=?,data=? WHERE id=?", o.status, JSON.stringify(o), o.id);
    return o;
  }
  adjust(p, index, change) {
    requireValid(!p.paused || change > 0, p.n + " is unavailable.", 409);
    requireValid(p.stock[index] + change >= 0, "Not enough stock for " + p.n + ". Refresh your bag.", 409);
    p.stock[index] += change;
    p.version++;
    this.saveProduct(p);
  }
  cancel(o) {
    requireValid(["pending", "placed", "packed"].includes(o.status), "Order cannot be cancelled.", 409);
    for (const line of o.lines) this.adjust(this.product(line.id), line.index, line.q);
    o.status = "cancelled";
    o.payment = o.payment === "paid" ? "refund due" : "cancelled";
    return this.saveOrder(o);
  }
  reserve(b, config) {
    requireValid(typeof b.token === "string" && uuid.test(b.token), "Missing checkout reference.");
    const previous = this.exec("SELECT data FROM orders WHERE token=?", b.token)[0];
    if (previous) return { order: JSON.parse(previous.data), fresh: false };
    requireValid(config.methods.includes(b.method) && b.demo === config.demo, "Reload to see current payment options.");
    const customer = address(b.customer, config.demo);
    requireValid(Array.isArray(b.items) && b.items.length > 0 && b.items.length <= 40, "Check your bag.");
    const seen = new Set();
    let total = config.shipping;
    const lines = b.items.map(item => {
      requireValid(item && typeof item.id === "string" && typeof item.o === "string" &&
        Number.isInteger(item.q) && item.q >= 1 && item.q <= 20, "Check item and quantity.");
      const p = this.product(item.id);
      const index = (p?.fl || [""]).indexOf(item.o);
      requireValid(p && index >= 0 && !seen.has(p.id + "|" + index), "Check the product and flavour.");
      seen.add(p.id + "|" + index);
      requireValid(item.price === p.p, "Price changed. Refresh before placing the order.", 409);
      this.adjust(p, index, -item.q);
      total += item.q * p.p;
      return { id: p.id, name: p.n, option: item.o, index, q: item.q, price: p.p };
    });
    requireValid(total === b.total && total <= 500000, "Check the order total. Maximum ₹5,00,000.", 409);
    const cod = b.method === "cod";
    const order = { id: crypto.randomUUID(), created: Date.now(), lines, customer, method: b.method,
      total, shipping: config.shipping, demo: config.demo, status: cod ? "placed" : "pending",
      payment: cod ? "due on delivery" : "awaiting payment" };
    this.exec("INSERT INTO orders VALUES(?,?,?,?)", order.id, b.token, order.status, JSON.stringify(order));
    return { order, fresh: true };
  }
  async checkout(b) {
    const config = settings(this.env);
    if (b.method !== "cod" && !await this.db.getAlarm()) await this.db.setAlarm(Date.now() + 60000);
    const { order, fresh } = this.db.transactionSync(() => this.reserve(b, config));
    if (fresh && order.method === "razorpay") {
      try {
        const link = await paymentLink(this.env, order);
        this.saveOrder({ ...order, linkId: link.id, url: link.short_url });
      } catch {
        // No payment URL was exposed. An inaccessible link expires at the provider.
        this.db.transactionSync(() => this.cancel(order));
        throw new Problem("Payment could not start. Stock released. Please retry.", 502);
      }
    }
    return receipt(this.order(order.id));
  }
  async reconcile(id, action) {
    const order = this.order(id);
    if (order.status !== "pending") return order;
    let status;
    if (order.method === "test" && order.demo) {
      if (Date.now() - order.created > 1800000 || action === "cancel") status = "cancelled";
      else if (action === "pay") status = "paid";
    } else if (order.linkId) {
      try {
        status = (await paymentLink(this.env, order, order.linkId)).status;
      } catch {
        throw new Problem("Payment verification delayed. Check again shortly.", 503);
      }
    } else if (Date.now() - order.created > 1800000) status = "expired";
    return this.db.transactionSync(() => {
      const current = this.order(id);
      if (current.status !== "pending") return current;
      if (["expired", "cancelled"].includes(status)) return this.cancel(current);
      if (status === "paid") return this.saveOrder({ ...current, status: "placed", payment: current.demo ? "test paid" : "paid" });
      return current;
    });
  }
  async alarm() {
    const pending = this.exec("SELECT id FROM orders WHERE status='pending' ORDER BY rowid");
    if (!pending.length) return;
    await this.db.setAlarm(Date.now() + 60000);
    for (const { id } of pending) {
      try { await this.reconcile(id); } catch { /* retry on the next alarm */ }
    }
  }
  updateOrder(b) {
    requireValid(typeof b.id === "string" && uuid.test(b.id));
    const order = this.order(b.id);
    if (b.status === "cancelled" && order.status !== "pending") return this.cancel(order);
    if (b.status === "refunded" && order.payment === "refund due") {
      return this.saveOrder({ ...order, payment: "refunded externally" });
    }
    const next = { placed: "packed", packed: "shipped", shipped: "delivered" }[order.status];
    requireValid(next && b.status === next, "Invalid order transition. Refresh orders.", 409);
    if (next === "shipped") order.tracking = field(b.tracking, "courier and tracking number", 3, 100);
    if (next === "delivered" && order.method === "cod") order.payment = order.demo ? "test collected" : "collected";
    return this.saveOrder({ ...order, status: next });
  }
  async fetch(request) {
    try {
      const url = new URL(request.url);
      const route = request.method + " " + url.pathname;
      let b;
      if (request.method === "POST") {
        b = await request.json().catch(() => null);
        requireValid(b && typeof b === "object");
      }
      switch (route) {
        case "GET /api/catalog":
          return reply({ ...settings(this.env), products: this.products().map(visible) });
        case "POST /api/checkout":
          return reply(await this.checkout(b));
        case "POST /api/receipt": {
          requireValid(typeof b.token === "string" && uuid.test(b.token));
          const row = this.exec("SELECT id FROM orders WHERE token=?", b.token)[0];
          requireValid(row, "Order not found.", 404);
          return reply(receipt(await this.reconcile(row.id, b.action)));
        }
        case "GET /api/admin/products":
          return reply({ ...settings(this.env), products: this.products(), images, categories });
        case "POST /api/admin/products": {
          requireValid(typeof b.id === "string");
          const p = productInput(b, this.product(b.id));
          this.saveProduct(p);
          return reply(p);
        }
        case "GET /api/admin/orders": {
          const before = Number(url.searchParams.get("before")) || Number.MAX_SAFE_INTEGER;
          const orders = this.exec("SELECT rowid,data FROM orders WHERE rowid<? ORDER BY rowid DESC LIMIT 51", before);
          return reply({ orders: orders.slice(0, 50).map(r => JSON.parse(r.data)), next: orders.length > 50 ? orders[49].rowid : null });
        }
        case "POST /api/admin/orders":
          return reply(this.db.transactionSync(() => this.updateOrder(b)));
        default: return reply({ error: "Unknown route." }, 404);
      }
    } catch (e) {
      if (e instanceof Problem) return reply({ error: e.message }, e.status);
      console.error("Store request failed", e.name);
      return reply({ error: "Store unavailable. Please retry." }, 500);
    }
  }
}
