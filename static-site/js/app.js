// ---------- Menu data ----------
const MENU = {
  veg: { title: "Veg Sliders", image: "assets/cheese-pull-tray.png", items: [
    { name: "Paneer Cheese Pull", price: 139 },
    { name: "Chilli Paneer", price: 149 },
    { name: "Piri Piri Paneer", price: 155 },
    { name: "Cheesy Pav Bhaji", price: 158 },
    { name: "Paneer Tikka", price: 180 },
    { name: "Cheesy Corn & Palak", price: 165 },
    { name: "Tomato & Cheese", price: 144 },
    { name: "Paneer Makhni", price: 199 },
    { name: "Italian Cheese Melt", price: 185 },
    { name: "Korean Kimchi", price: 155 },
  ]},
  nonVeg: { title: "Non-Veg Sliders", image: "assets/chicken-cheese-melt.png", items: [
    { name: "Cheesy Chicken", price: 220 },
    { name: "Cheesy Egg", price: 210 },
    { name: "Butter Chicken", price: 230 },
    { name: "Cheesy Chicken Tikka", price: 255 },
    { name: "Chicken Keema", price: 250 },
    { name: "Mutton Keema", price: 280 },
  ]},
  sides: { title: "Sides", image: "assets/party-collage.png", items: [
    { name: "Fries (Salted / Piri Piri) — Small", price: 99 },
    { name: "Fries (Salted / Piri Piri) — Medium", price: 135 },
    { name: "Fries (Salted / Piri Piri) — Large", price: 169 },
    { name: "Baked Cheesy Nachos — Small", price: 110 },
    { name: "Baked Cheesy Nachos — Medium", price: 160 },
    { name: "Baked Cheesy Nachos — Large", price: 190 },
  ]},
  dessert: { title: "Dessert", image: "assets/party-collage.png", items: [
    { name: "Brownie with Hot Chocolate Sauce", price: 260 },
    { name: "Brownie with Ice Cream", price: 280 },
  ]},
  drinks: { title: "Drinks", image: "assets/party-collage.png", note: "Cold drinks available on MRP", items: [
    { name: "OG Cold Coffee", price: 120 },
    { name: "Cold Coffee with Ice Cream", price: 150 },
    { name: "Vietnamese Cold Coffee", price: 155 },
    { name: "Vanilla Cold Brew", price: 140 },
    { name: "Fizzy Cranberry Brew", price: 175 },
  ]},
};

const CONTACT = {
  whatsapp: "919818696211",
  phone: "+919958574744",
  phoneDisplay: "+91 99585 74744",
  whatsappDisplay: "+91 98186 96211",
};

// One-click WhatsApp order link
function waOrderLink(items, details = {}) {
  const lines = items.map(i => `• ${i.name} x${i.qty} — ₹${i.price * i.qty}`);
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const parts = ["New Order — GOAT Sliders", "", ...lines, "", `Total: ₹${total}`];
  if (details.name) parts.push("", `Name: ${details.name}`);
  if (details.phone) parts.push(`Phone: ${details.phone}`);
  if (details.address) parts.push(`Address: ${details.address}`);
  if (details.note) parts.push(`Note: ${details.note}`);
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(parts.join("\n"))}`;
}

// ---------- Sounds ----------
let _ctx;
function getCtx() {
  if (!_ctx) _ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (_ctx.state === "suspended") _ctx.resume();
  return _ctx;
}
function playPop() {
  try {
    const c = getCtx();
    const o = c.createOscillator(), g = c.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(520, c.currentTime);
    o.frequency.exponentialRampToValueAtTime(920, c.currentTime + 0.07);
    g.gain.setValueAtTime(0.18, c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + 0.12);
    o.connect(g); g.connect(c.destination);
    o.start(); o.stop(c.currentTime + 0.13);
  } catch (e) {}
}
function playDing() {
  try {
    const c = getCtx();
    [660, 990].forEach((freq, i) => {
      const o = c.createOscillator(), g = c.createGain();
      o.type = "sine"; o.frequency.value = freq;
      const t = c.currentTime + i * 0.12;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.2, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      o.connect(g); g.connect(c.destination);
      o.start(t); o.stop(t + 0.4);
    });
  } catch (e) {}
}

// ---------- Shared header behaviour ----------
function initHeader() {
  const toggle = document.querySelector(".menu-toggle");
  const mobile = document.querySelector(".nav-mobile");
  if (toggle && mobile) {
    toggle.addEventListener("click", () => mobile.classList.toggle("hidden"));
  }
  // mark active nav link
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link").forEach(a => {
    if (a.getAttribute("href") === path) a.classList.add("active");
  });
}

// ---------- Tabbed menu (menu.html) ----------
function initMenuTabs() {
  const tabsEl = document.querySelector("[data-tabs]");
  if (!tabsEl) return;
  const keys = Object.keys(MENU);
  const listEl = document.querySelector("[data-menu-list]");
  const headEl = document.querySelector("[data-menu-head]");
  const noteEl = document.querySelector("[data-menu-note]");

  function render(key) {
    const section = MENU[key];
    headEl.innerHTML = `
      <div class="thumb sticker-card"><img src="${section.image}" alt="${section.title}"></div>
      <h2 class="h2 text-orange">${section.title}</h2>`;
    listEl.innerHTML = section.items.map(item => `
      <div class="menu-item sticker-card">
        <div>
          <p class="menu-item-name">${item.name}</p>
          <p class="menu-item-price">₹${item.price}</p>
        </div>
        <a class="sticker-btn menu-item-order btn-primary" target="_blank" rel="noopener"
           href="${waOrderLink([{ name: item.name, price: item.price, qty: 1 }])}"
           aria-label="Order ${item.name} in one click">Order</a>
      </div>`).join("");
    noteEl.textContent = section.note || "";
    tabsEl.querySelectorAll(".tab-btn").forEach(b => b.classList.toggle("active", b.dataset.key === key));
  }

  tabsEl.innerHTML = keys.map(k => `<button class="tab-btn" data-key="${k}">${MENU[k].title}</button>`).join("");
  tabsEl.querySelectorAll(".tab-btn").forEach(b => b.addEventListener("click", () => render(b.dataset.key)));
  render("veg");
}

// ---------- Order page ----------
function initOrderPage() {
  const root = document.querySelector("[data-order-page]");
  if (!root) return;

  let cart = {};
  const itemsEl = document.querySelector("[data-order-items]");
  const cartEl = document.querySelector("[data-cart-body]");
  const barEl = document.querySelector("[data-quick-bar]");
  const upsellEl = document.querySelector("[data-upsell]");

  const SUGGEST_POOL = [...MENU.sides.items, ...MENU.dessert.items, ...MENU.drinks.items];
  const cartItems = () => Object.values(cart);
  const cartTotal = () => cartItems().reduce((s, i) => s + i.price * i.qty, 0);

  function add(name, price) {
    playPop();
    cart[name] = { name, price, qty: (cart[name]?.qty || 0) + 1 };
    renderAll();
  }
  function removeOne(name) {
    const qty = (cart[name]?.qty || 0) - 1;
    if (qty <= 0) delete cart[name]; else cart[name] = { ...cart[name], qty };
    renderAll();
  }
  function removeAll(name) { delete cart[name]; renderAll(); }

  function renderMenu() {
    itemsEl.innerHTML = Object.entries(MENU).map(([key, section]) => `
      <section class="mb-10">
        <h2 class="h2 text-orange mb-6" style="font-size:1.75rem">${section.title}</h2>
        <div class="grid-4">
          ${section.items.map(item => {
            const qty = cart[item.name]?.qty || 0;
            return `
            <div class="order-item sticker-card">
              <div>
                <p class="menu-item-name">${item.name}</p>
                <p class="menu-item-price">₹${item.price}</p>
              </div>
              ${qty === 0
                ? `<button class="sticker-btn btn-sm btn-primary" data-add="${item.name}" data-price="${item.price}">Add</button>`
                : `<div class="qty-ctrl">
                     <button class="qty-btn" data-minus="${item.name}" aria-label="Remove one">−</button>
                     <span class="qty-num">${qty}</span>
                     <button class="qty-btn add" data-add="${item.name}" data-price="${item.price}" aria-label="Add one">+</button>
                   </div>`}
            </div>`;
          }).join("")}
        </div>
      </section>`).join("");

    itemsEl.querySelectorAll("[data-add]").forEach(b =>
      b.addEventListener("click", () => add(b.dataset.add, +b.dataset.price)));
    itemsEl.querySelectorAll("[data-minus]").forEach(b =>
      b.addEventListener("click", () => removeOne(b.dataset.minus)));
  }

  function renderCart() {
    const items = cartItems();
    if (!items.length) {
      cartEl.innerHTML = `<p>Your tray is empty — add some sliders!</p>`;
      barEl.classList.add("hidden");
      upsellEl.classList.add("hidden");
      return;
    }
    cartEl.innerHTML = items.map(i => `
      <div class="cart-row mb-4">
        <span>${i.name} x${i.qty}</span>
        <span>₹${i.price * i.qty} <button class="cart-remove" data-remove="${i.name}" aria-label="Remove ${i.name}">✕</button></span>
      </div>`).join("") +
      `<div class="cart-total"><span>Total</span><span>₹${cartTotal()}</span></div>`;
    cartEl.querySelectorAll("[data-remove]").forEach(b =>
      b.addEventListener("click", () => removeAll(b.dataset.remove)));

    // quick bar
    const count = items.reduce((s, i) => s + i.qty, 0);
    barEl.classList.remove("hidden");
    barEl.querySelector("[data-bar-count]").textContent = `${count} item${count > 1 ? "s" : ""} • ₹${cartTotal()}`;

    // upsell
    const suggestions = SUGGEST_POOL.filter(i => !cart[i.name]).slice(0, 4);
    if (suggestions.length) {
      upsellEl.classList.remove("hidden");
      upsellEl.querySelector("[data-upsell-grid]").innerHTML = suggestions.map(item => `
        <button class="upsell-card sticker-card" data-upsell="${item.name}" data-price="${item.price}">
          <p class="menu-item-name">${item.name}</p>
          <p class="menu-item-price">₹${item.price}</p>
          <span class="upsell-add">+ Add</span>
        </button>`).join("");
      upsellEl.querySelectorAll("[data-upsell]").forEach(b =>
        b.addEventListener("click", () => add(b.dataset.upsell, +b.dataset.price)));
    }
  }

  function placeOrder() {
    const items = cartItems();
    if (!items.length) return;
    const details = {
      name: document.querySelector("#order-name")?.value || "",
      phone: document.querySelector("#order-phone")?.value || "",
      address: document.querySelector("#order-address")?.value || "",
      note: document.querySelector("#order-note")?.value || "",
    };
    playDing();
    window.open(waOrderLink(items, details), "_blank");
    cart = {};
    document.querySelectorAll("#order-name,#order-phone,#order-address,#order-note").forEach(i => i.value = "");
    renderAll();
  }

  function renderAll() { renderMenu(); renderCart(); }

  document.querySelector("[data-order-submit]")?.addEventListener("click", (e) => { e.preventDefault(); placeOrder(); });
  barEl.querySelector("[data-bar-btn]")?.addEventListener("click", placeOrder);

  renderAll();
}

// ---------- Contact form → WhatsApp ----------
function initContactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = [
      "New enquiry — GOAT Sliders",
      "",
      `Name: ${form.querySelector("#c-name").value}`,
      `Phone: ${form.querySelector("#c-phone").value}`,
      form.querySelector("#c-email").value ? `Email: ${form.querySelector("#c-email").value}` : null,
      `Message: ${form.querySelector("#c-message").value}`,
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    form.reset();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initMenuTabs();
  initOrderPage();
  initContactForm();
});
