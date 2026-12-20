import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseSync } from "node:sqlite";
import { Store } from "../worker.mjs";
import { paymentLink } from "../payments.mjs";

// Exercise the same SQLite statements and transaction boundaries as the Worker.
function fixture(env = {}) {
  const db = new DatabaseSync(":memory:");
  let alarm;
  const storage = {
    sql: { exec(sql, ...args) { return { toArray: () => db.prepare(sql).all(...args) }; } },
    transactionSync(fn) {
      db.exec("BEGIN");
      try { const value = fn(); db.exec("COMMIT"); return value; }
      catch (error) { db.exec("ROLLBACK"); throw error; }
    },
    getAlarm: () => alarm,
    setAlarm: time => { alarm = time; },
  };
  return new Store({ storage }, env);
}
const cart = () => ({ demo: true, token: crypto.randomUUID(), method: "cod", total: 199,
  items: [{ id: "creatine", o: "", price: 199, q: 1 }] });
const api = (store, path, data) => store.fetch(new Request("https://example.com/api/" + path,
  data ? { method: "POST", body: JSON.stringify(data) } : {}));
test("catalogue is public without exact counts and sandbox never saves customer data", async () => {
  const store = fixture();
  const catalog = await (await api(store, "catalog")).json();
  assert.equal(catalog.products.length, 22);
  assert.equal(catalog.products[0].stock, undefined);
  const order = await store.checkout({ ...cart(), customer: { name: "Private" } });
  assert.equal(order.customer, undefined);
  assert.equal(store.order(order.id).customer.name, "Test customer");
  assert.equal((await api(store, "receipt", { token: order.id })).status, 404);
});
test("duplicate checkout and cancellation cannot double adjust stock", async () => {
  const store = fixture(), input = cart();
  const [a,b] = await Promise.all([store.checkout(input), store.checkout(input)]);
  assert.equal(a.id,b.id);
  assert.equal(store.product("creatine").stock[0],24);
  store.updateOrder({ id:a.id, status:"cancelled" });
  assert.throws(() => store.updateOrder({ id:a.id, status:"cancelled" }));
  assert.equal(store.product("creatine").stock[0],25);
});
test("invalid flavour, zero stock, bad price or invalid quantity roll back the entire bag", async () => {
  const store = fixture();
  for (const changes of [{o:"invalid"}, {o:"Rocky Road"}, {price:1}, {q:-1}, {q:1.5}, {q:21}]) {
    const b = cart();
    const line = { id:"premium-gold-whey", o:"Cafe Latte", q:1, price:1699, ...changes };
    b.total += line.q * line.price;
    b.items.push(line);
    await assert.rejects(store.checkout(b));
    assert.equal(store.product("creatine").stock[0],25);
  }
  await assert.rejects(store.checkout({ ...cart(), total:1 }));
  assert.equal(store.product("creatine").stock[0],25);
});
test("only one order wins the last unit and stale admin edits fail", async () => {
  const store = fixture();
  const p = store.product("creatine");
  assert.equal((await api(store,"admin/products",{ ...p, stock:[1] })).status,200);
  const results = await Promise.allSettled([store.checkout(cart()),store.checkout(cart())]);
  assert.equal(results.filter(r => r.status === "fulfilled").length,1);
  assert.equal((await api(store,"admin/products",p)).status,409);
  assert.equal(store.product(p.id).stock[0],0);
});
test("test payments expire and cannot be revived, COD follows fulfilment steps", async () => {
  const store = fixture();
  const pending = await store.checkout({ ...cart(), method:"test" });
  store.saveOrder({ ...store.order(pending.id), created:0 });
  await store.alarm();
  assert.equal((await store.reconcile(pending.id,"pay")).status,"cancelled");
  assert.equal(store.product("creatine").stock[0],25);
  const { id } = await store.checkout(cart());
  assert.throws(() => store.updateOrder({ id, status:"delivered" }));
  for (const status of ["packed","shipped","delivered"])
    store.updateOrder({ id, status, tracking:"Courier 001" });
  assert.equal(store.order(id).payment,"test collected");
});
test("live COD starts with zero inventory and rejects test payment actions", async () => {
  const store = fixture({ STORE_MODE:"live", SELLER:"Example", STORE_ORIGIN:"https://example.com",
    SUPPORT_EMAIL:"orders@example.com", DELIVERY_TERMS:"India", RETURNS:"Example", SHIPPING_INR:"50",
    ADMIN_TOKEN:"x".repeat(40), COD:"enabled" });
  const b = { ...cart(), total:249, demo:false, customer:{ name:"Test Buyer", street:"Sample street",
    city:"Mumbai", state:"Maharashtra", email:"buyer@example.com", phone:"9000000000", pin:"400001" } };
  await assert.rejects(store.checkout(b));
  store.saveProduct({ ...store.product("creatine"), stock:[1] });
  await assert.rejects(store.checkout({ ...b, method:"test" }));
  await assert.rejects(store.checkout({ ...b, customer:{} }));
  const order = await store.checkout(b);
  assert.equal((await store.reconcile(order.id,"pay")).payment,"due on delivery");
});
test("provider payment must match link, order, amount paid and currency", async t => {
  const good = { id:"plink_test", reference_id:"abc", currency:"INR", amount:19900, amount_paid:19900, status:"paid" };
  let data;
  t.mock.method(globalThis,"fetch",async () => Response.json(data));
  const verify = () => paymentLink({}, { total:199, id:"abc" },good.id);
  for (const wrong of [{id:"plink_other"},{reference_id:"wrong"},{currency:"USD"},{amount:1},{amount_paid:0}]) {
    data = { ...good,...wrong };
    await assert.rejects(verify());
  }
  data = good;
  assert.equal((await verify()).status,"paid");
});
