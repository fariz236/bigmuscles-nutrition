async function loadStore() {
  try {
    if (location.protocol !== "file:") {
      const response = await fetch("/api/catalog", { cache: "no-store", signal: AbortSignal.timeout(8000) });
      if (response.ok) return await response.json();
    }
  } catch {}
  return { offline: true, demo: true, products: globalThis.BM_SEED };
}

function createCheckout({ store, byId, esc, inr, plate, getBag, clearBag, show }) {
  const root = document.getElementById("coBody");
  const key = store.demo ? "bm-test-orders" : "bm-orders";
  let tokens = [], busy = false, draft;
  try { tokens = JSON.parse(localStorage.getItem(key) || "[]").filter(t => typeof t === "string"); } catch {}
  function remember(token) {
    tokens = [token, ...tokens.filter(t => t !== token)].slice(0, 20);
    try { localStorage.setItem(key, JSON.stringify(tokens)); } catch {}
  }
  const terms = document.getElementById("bagTerms");
  if (store.offline) {
    terms.textContent = "Offline preview. Checkout is unavailable.";
  } else if (store.demo) {
    terms.textContent = "Test store · No charges or deliveries";
    document.querySelector(".bag__note span").textContent = "Your test order will appear in My orders on this device.";
    document.querySelector("#checkout").textContent = "Test checkout";
  }
  const names = { cod: "Cash on delivery", test: "Simulate online payment", razorpay: "Pay online with Razorpay" };
  const heading = title => '<h2 class="co__t" id="coT" tabindex="-1">' + title +
    (store.demo ? " <small>Test store</small>" : "") + "</h2>";
  const message = '<p role="alert" class="co-error"></p>';
  function view(html) {
    root.innerHTML = html;
    root.querySelector("#coT")?.focus({ preventScroll: true });
  }
  function open() {
    if (store.offline || busy) return;
    const items = getBag().map(({ id, o, q }) => ({ id, o, q, price: byId[id].p }));
    const total = items.reduce((n, item) => n + item.q * item.price, store.shipping);
    const lines = items.map(({ id, o, q, price }) => {
      const p = byId[id];
      return `<li><span class="th">${plate(p, false, false)}</span>
        <span class="tx"><b>${esc(p.n)}</b><span class="s">${esc(o || p.d)} · Qty ${q}</span></span>
        <span class="p">${inr(price * q)}</span></li>`;
    }).join("");
    const fields = [
      ["name", "Full name", "name"], ["phone", "10-digit mobile", "tel-national", "tel"],
      ["email", "Email", "email", "email"], ["street", "House, street and locality", "street-address"],
      ["city", "City", "address-level2"], ["state", "State", "address-level1"], ["pin", "PIN code", "postal-code"],
    ].map(([name, title, autocomplete, type]) => `<label>${title}<input required name="${name}" type="${type || "text"}"
      autocomplete="${autocomplete}" ${name === "pin" ? 'inputmode="numeric" pattern="[1-9][0-9]{5}"' : ""}
      ${name === "phone" ? 'pattern="[6-9][0-9]{9}"' : ""}></label>`).join("");
    view(heading("Checkout") + `<form class="co__body">
      <div class="co__scroll">
        <ul class="co__list" aria-label="Your order">${lines}</ul>
        <dl class="co__tot"><div><dt>Shipping</dt><dd>${store.shipping ? inr(store.shipping) : "Free"}</dd></div>
        <div><dt>Total including tax</dt><dd>${inr(total)}</dd></div></dl>
        <div class="co-fields">
        ${store.demo ? "<strong>Test delivery</strong><p>Sample address, Mumbai 400001. No real payment or delivery. Test orders update demo inventory.</p>" :
          `<strong>Deliver within India</strong>${fields}<p>${esc(store.seller)} · ${esc(store.support)}<br>${esc(store.delivery)}<br>${esc(store.returns)}</p>`}
        <strong>Payment</strong>
        ${store.methods.map((m, i) => `<label class="co-radio"><input type="radio" name="method" value="${m}" ${i ? "" : "checked"}>${names[m]}</label>`).join("")}
        </div>
      </div><div class="co__acts">${message}<button class="btn" type="submit">
      ${store.demo ? "Place test order" : "Continue"} · ${inr(total)}</button></div></form>`);
    root.querySelector("form").onsubmit = event => {
      event.preventDefault();
      const { method, ...customer } = Object.fromEntries(new FormData(event.currentTarget));
      const body = { items, method, customer, demo: store.demo, total };
      const signature = JSON.stringify(body);
      if (draft?.signature !== signature) draft = { signature, token: crypto.randomUUID() };
      const { token } = draft;
      run(async () => {
        const order = await post("checkout", { ...body, token });
        draft = null;
        remember(token);
        if (order.status !== "cancelled" && JSON.stringify(getBag().map(({ id, o, q }) =>
          ({ id, o, q, price: byId[id].p }))) === JSON.stringify(items)) clearBag();
        receipt(order, token);
        if (order.url) location.assign(order.url);
      });
    };
  }
  async function post(path, body) {
    const response = await fetch("/api/" + path, { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body), signal: AbortSignal.timeout(20000) });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Please try again.");
    return data;
  }
  async function run(task) {
    if (busy) return;
    busy = true;
    const buttons = [...document.querySelectorAll("#bagCo button, #checkout")];
    buttons.forEach(b => b.disabled = true);
    try { await task(); }
    catch (error) {
      const area = root.querySelector(".co-error");
      if (area) area.textContent = error.message || "Connection lost. Retry this checkout.";
    } finally {
      busy = false;
      buttons.forEach(b => b.disabled = false);
      document.getElementById("checkout").disabled = !getBag().length || store.offline;
    }
  }
  function receipt(order, token) {
    const pending = order.status === "pending";
    view(heading(pending ? "Payment" : "Order " + esc(order.status)) + `
      <div class="co__scroll co-fields">
      <p>Order #${esc(order.id)}<br>${new Date(order.created).toLocaleString("en-IN")}</p>
      <strong>${inr(order.total)} · ${esc(order.payment)}</strong>
      <p>${order.lines.map(l => esc([l.name, l.option].filter(Boolean).join(" · ")) + " × " + l.q + " — " + inr(l.price*l.q)).join("<br>")}</p>
      <p>${order.demo ? "Saved as a test. No charge or delivery." : esc(store.seller + " · " + store.support)}</p>
      ${order.tracking ? "<p>Tracking · " + esc(order.tracking) + "</p>" : ""}
      ${pending ? "<p>Finish payment within 30 minutes. Reopen this order from My orders on this device.</p>" : ""}
      ${pending && order.method === "test" ? '<button class="btn" data-action="pay">Simulate payment</button><button class="btn ghost" data-action="cancel">Cancel test payment</button>' : ""}
      ${order.url ? '<a class="btn" href="' + esc(order.url) + '">Pay with Razorpay</a>' : ""}
      <button class="link" data-action="refresh">Refresh status</button>
      <button class="link" data-orders>My orders</button>${message}</div>
      <div class="co__acts"><button class="btn" data-co-shop>Keep shopping</button></div>`);
    root.querySelectorAll("[data-action]").forEach(button => button.onclick = () => lookup(token, button.dataset.action));
  }
  function lookup(token, action) {
    run(async () => receipt(await post("receipt", { token, action }), token));
  }
  function historyView() {
    if (busy) return;
    show();
    view(heading("My orders") + '<div class="co__scroll co-fields"><p>Recent orders on this device</p>' +
      (tokens.length ? tokens.map((_, i) => '<button class="btn ghost" data-recent="' + i + '">' +
        (i === 0 ? "View latest order" : "View earlier order " + i) + "</button>").join("") : "<p>No saved orders yet.</p>") +
      message + "</div>");
    root.querySelectorAll("[data-recent]").forEach(button => button.onclick = () => lookup(tokens[button.dataset.recent]));
  }
  document.addEventListener("click", e => { if (e.target.closest("[data-orders]")) historyView(); });
  if (new URLSearchParams(location.search).get("payment") === "return") {
    history.replaceState(null, "", location.pathname + location.hash);
    setTimeout(() => { historyView(); if (tokens[0]) lookup(tokens[0]); }, 200);
  }
  return { open };
}
