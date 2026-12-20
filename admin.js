"use strict";
const $ = selector => document.querySelector(selector);
const esc = value => String(value ?? "").replaceAll("&","&amp;").replaceAll("<","&lt;")
  .replaceAll(">","&gt;").replaceAll('"',"&quot;");
const money = value => "₹" + value.toLocaleString("en-IN");
let token, catalog, orders, section, next;
async function api(path, body) {
  const res = await fetch("/api/admin/" + path, {
    method: body ? "POST" : "GET", cache: "no-store",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
  const result = await res.json();
  if (!res.ok) throw new Error(result.error || "Please retry.");
  return result;
}
async function run(task) {
  const buttons = [...document.querySelectorAll("button")];
  buttons.forEach(button => button.disabled = true);
  $("#notice").textContent = "";
  try { await task(); }
  catch (error) {
    const target = $("dialog").open ? $("#error") : $("#notice");
    target.textContent = error.message;
    target.scrollIntoView({ block: "center" });
  } finally { buttons.forEach(button => button.disabled = false); }
}
$("#login").onsubmit = event => {
  event.preventDefault();
  token = $("#key").value.trim();
  $("#key").value = "";
  run(async () => {
    catalog = await api("products");
    $("#mode").textContent = catalog.demo ? "Test store" : "Live store";
    $("#login").hidden = true;
    $("nav").hidden = $("#logout").hidden = false;
    await load("orders");
  });
};
$("#logout").onclick = () => location.reload();
$("#orders").onclick = () => run(() => load("orders"));
$("#products").onclick = () => run(() => load("products"));

async function load(tab) {
  if (tab === "products") catalog = await api("products");
  else ({ orders, next } = await api("orders"));
  section = tab;
  for (const button of document.querySelectorAll("nav button"))
    button.setAttribute("aria-pressed", button.id === tab);
  $("#panel").innerHTML = `<div class="tools"><h1>${tab}</h1>
    <input id="filter" type="search" placeholder="Search ${tab}" aria-label="Search ${tab}">
    <button id="refresh">Refresh</button>
    ${tab === "products" ? '<button id="add" class="primary">New product</button>' : ""}</div>
    <div id="list"></div>`;
  $("#filter").oninput = render;
  $("#refresh").onclick = () => run(() => load(tab));
  if ($("#add")) $("#add").onclick = () => edit();
  render();
}
function render() {
  const query = $("#filter").value.toLowerCase().trim();
  const products = section === "products";
  const data = products ? catalog.products : orders;
  const filtered = data.filter(item => (products ? item.n + " " + item.id :
    [item.id, item.customer.name, item.customer.email, item.status, item.payment, item.tracking].join(" "))
    .toLowerCase().includes(query));
  $("#list").innerHTML = filtered.map(products ? productRow : orderRow).join("") ||
    `<article>${query ? "No matches in this list." : "No orders yet. Place an order in the store and refresh."}</article>`;
  if (!products && next) $("#list").insertAdjacentHTML("beforeend", '<button id="more">Load older orders</button>');
}
function productRow(p) {
  const count = p.stock.reduce((a, b) => a + b, 0);
  return `<article class="row">
    <img src="/assets/cut/${esc([p.img].flat()[0])}.webp" alt="">
    <div class="name"><strong>${esc(p.n)}</strong><div class="muted">${esc(p.id)}</div></div>
    <div>${money(p.p)}<div class="muted">${p.paused ? "Paused" : count ? count + " available" : "Sold out"}</div></div>
    <button data-edit="${esc(p.id)}">Edit</button></article>`;
}
function orderRow(o) {
  const c = o.customer;
  const action = { placed: ["packed","Mark packed"], packed: ["shipped","Ship order"],
    shipped: ["delivered",o.method === "cod" ? "Delivered & cash collected" : "Mark delivered"] }[o.status];
  return `<article data-id="${o.id}">
    <div class="row"><small>${esc(o.status)} · ${esc(o.payment)}</small><strong class="end">${money(o.total)}</strong></div>
    <time>${new Date(o.created).toLocaleString("en-IN")} · #${o.id}</time>
    <p><b>${esc(c.name)}</b> · ${esc([c.phone, c.email].filter(Boolean).join(" · "))}<br>
    ${esc([c.street, c.city, c.state, c.pin].join(", "))}</p>
    <p>${o.lines.map(l => esc([l.name, l.option].filter(Boolean).join(" · ")) + " × " + l.q + " — " + money(l.price*l.q)).join("<br>")}</p>
    <p class="muted">Shipping ${money(o.shipping)} · ${esc(o.method)} ${o.tracking ? " · " + esc(o.tracking) : ""}</p>
    <div class="row">
    ${action ? `<button class="primary" data-status="${action[0]}">${action[1]}</button>` : ""}
    ${["placed","packed"].includes(o.status) ? '<button data-status="cancelled">Cancel & restock</button>' : ""}
    ${o.payment === "refund due" ? '<button data-status="refunded">Confirm external refund</button>' : ""}</div>
    </article>`;
}
$("#panel").onclick = event => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.id === "more") run(async () => {
    const page = await api("orders?before=" + next);
    orders.push(...page.orders);
    next = page.next;
    render();
  });
  const { edit: id, status } = button.dataset;
  if (id) edit(catalog.products.find(p => p.id === id));
  if (!status) return;
  const orderId = button.closest("article").dataset.id;
  const tracking = status === "shipped" ? prompt("Courier and tracking number") : undefined;
  if (tracking === null) return;
  if (status === "cancelled" && !confirm("Cancel this order and return stock? Refund paid orders separately in Razorpay.")) return;
  if (status === "refunded" && !confirm("Have you completed the refund in Razorpay? This only records it.")) return;
  if (status === "delivered" && !confirm("Confirm delivery and collection of any cash due?")) return;
  run(async () => {
    const result = await api("orders", { id: orderId, status, tracking });
    orders[orders.findIndex(o => o.id === orderId)] = result;
    render();
  });
};
function edit(p) {
  const form = $("#edit");
  const options = list => list.map(s => `<option>${esc(s)}</option>`).join("");
  const field = (label, name, value, type = "text") => `<label>${esc(label)}
    <input name="${name}" type="${type}" required value="${esc(value)}" ${type === "number" ? "min=0" : ""}></label>`;
  form.innerHTML = `<h2>${p ? "Edit product" : "New product"}</h2>
    ${field("Product name", "n", p?.n)}
    ${p ? "" : `${field("Product slug (e.g. vanilla-whey)", "id", "")}
      <div class="cols"><label>Category<select name="category">${options(catalog.categories)}</select></label>
      <label>Pack photo<select name="img">${options(catalog.images)}</select></label></div>
      <label>Flavours, comma separated (optional)<input name="variants"></label>`}
    ${field("Short summary", "d", p?.d)}
    <label>Description<textarea required rows="3" name="lead">${esc(p?.lead)}</textarea></label>
    <div class="cols">${field("Selling price ₹", "p", p?.p, "number")}${field("MRP ₹ (0 to hide)", "m", p?.m || 0, "number")}</div>
    <strong>Available units</strong>
    <div class="cols" id="stock"></div>
    <label class="row"><input name="paused" type="checkbox" ${p?.paused ? "checked" : ""}>Pause sales and show as sold out</label>
    <div id="error" role="alert"></div>
    <footer class="row"><button class="primary">Save product</button><button type="button" id="close">Discard</button></footer>`;
  const variants = () => p?.fl || (form.elements.variants?.value || "").split(",").map(v => v.trim()).filter(Boolean);
  function stock() {
    const names = variants();
    $("#stock").innerHTML = (names.length ? names : ["Standard pack"]).map((f,i) =>
      field(f,"units",p?.stock[i] ?? 0,"number")).join("");
  }
  if (!p) form.elements.variants.onchange = stock;
  stock();
  $("#close").onclick = () => $("dialog").close();
  form.onsubmit = event => {
    event.preventDefault();
    const data = new FormData(form);
    const input = { ...Object.fromEntries(data), id: p?.id || data.get("id"), version: p?.version || 0,
      p: Number(data.get("p")), m: Number(data.get("m")), paused: data.has("paused"),
      fl: variants(), stock: data.getAll("units").map(Number) };
    run(async () => {
      await api("products", input);
      $("dialog").close();
      await load("products");
      $("#notice").textContent = "Product saved. Reload the storefront to see the change.";
    });
  };
  $("dialog").showModal();
  $("dialog").scrollTop = 0;
}
