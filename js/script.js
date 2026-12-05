/* ===== script.js (ملف واحد فيه كل حاجة) ===== */

/* ---------- 1) البيانات: عدّل الأسعار هنا (أمثلة بالدولار) ---------- */
const CONFIG = { egpRate: 50 }; // سعر الدولار بالجنيه

const PRODUCTS = [
  { id: 'i17pro', name: 'iPhone 17 Pro', short: '17 Pro', year: 2025, cameras: 3,
    screen: '6.3" OLED 120Hz', chip: 'A19 Pro', camera: '48MP Triple', battery: '33h video',
    desc: 'Three cameras and the fastest chip yet.',
    colors: [{ name: 'Silver', hex: '#d9dbde' }, { name: 'Cosmic Orange', hex: '#d9773a' }, { name: 'Deep Blue', hex: '#2d4a8a' }],
    storage: [{ gb: 256, price: 1099 }, { gb: 512, price: 1299 }, { gb: 1024, price: 1499 }] },
  { id: 'i17', name: 'iPhone 17', short: '17', year: 2025, cameras: 2,
    screen: '6.3" OLED 120Hz', chip: 'A19', camera: '48MP Dual', battery: '30h video',
    desc: 'The everyday iPhone with a smooth screen.',
    colors: [{ name: 'Black', hex: '#3a3d44' }, { name: 'White', hex: '#eeeeea' }, { name: 'Lavender', hex: '#a9a2d6' }, { name: 'Sage', hex: '#9fb3a0' }],
    storage: [{ gb: 256, price: 799 }, { gb: 512, price: 999 }] },
  { id: 'i16promax', name: 'iPhone 16 Pro Max', short: '16 Pro Max', year: 2024, cameras: 3,
    screen: '6.9" OLED 120Hz', chip: 'A18 Pro', camera: '48MP Triple', battery: '33h video',
    desc: 'The biggest screen and the longest battery.',
    colors: [{ name: 'Black Titanium', hex: '#4a4a4d' }, { name: 'Desert Titanium', hex: '#b89c85' }, { name: 'Natural Titanium', hex: '#a5a39c' }],
    storage: [{ gb: 256, price: 1199 }, { gb: 512, price: 1399 }, { gb: 1024, price: 1599 }] },
  { id: 'i16pro', name: 'iPhone 16 Pro', short: '16 Pro', year: 2024, cameras: 3,
    screen: '6.3" OLED 120Hz', chip: 'A18 Pro', camera: '48MP Triple', battery: '27h video',
    desc: 'Titanium body, pro camera, smaller size.',
    colors: [{ name: 'Black Titanium', hex: '#4a4a4d' }, { name: 'White Titanium', hex: '#e4e2dd' }, { name: 'Desert Titanium', hex: '#b89c85' }],
    storage: [{ gb: 128, price: 999 }, { gb: 256, price: 1099 }, { gb: 512, price: 1299 }] },
  { id: 'i16', name: 'iPhone 16', short: '16', year: 2024, cameras: 2,
    screen: '6.1" OLED 60Hz', chip: 'A18', camera: '48MP Dual', battery: '22h video',
    desc: 'A great all-rounder with the Action button.',
    colors: [{ name: 'Black', hex: '#3a3d44' }, { name: 'Pink', hex: '#eab3c4' }, { name: 'Teal', hex: '#7fb5b5' }, { name: 'Ultramarine', hex: '#6f84f0' }],
    storage: [{ gb: 128, price: 699 }, { gb: 256, price: 799 }, { gb: 512, price: 999 }] },
  { id: 'i15', name: 'iPhone 15', short: '15', year: 2023, cameras: 2,
    screen: '6.1" OLED 60Hz', chip: 'A16 Bionic', camera: '48MP Dual', battery: '20h video',
    desc: 'USB-C and the Dynamic Island arrived here.',
    colors: [{ name: 'Black', hex: '#3b3b3d' }, { name: 'Blue', hex: '#9fb8cc' }, { name: 'Pink', hex: '#ecc4c4' }, { name: 'Yellow', hex: '#ede3b4' }],
    storage: [{ gb: 128, price: 599 }, { gb: 256, price: 699 }, { gb: 512, price: 899 }] }
];

/* ---------- 2) رسم الايفون SVG ---------- */
function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  const c = v => Math.max(0, Math.min(255, v + amt));
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
}

function phoneSVG(hex, cameras, side) {
  const edge = shade(hex, -45);
  const gid = 'g' + hex.slice(1) + side;
  if (side === 'front') {
    return `<svg viewBox="0 0 120 240" role="img" aria-label="iPhone front">
      <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${shade(hex, 30)}"/><stop offset="1" stop-color="#10131a"/></linearGradient></defs>
      <rect x="4" y="4" width="112" height="232" rx="22" fill="${edge}"/>
      <rect x="8" y="8" width="104" height="224" rx="19" fill="#05060a"/>
      <rect x="12" y="12" width="96" height="216" rx="16" fill="url(#${gid})"/>
      <rect x="42" y="18" width="36" height="10" rx="5" fill="#000"/>
      <text x="60" y="124" text-anchor="middle" font-size="24" font-family="system-ui" font-weight="700" fill="#fff">9:41</text>
      <text x="60" y="142" text-anchor="middle" font-size="7" font-family="system-ui" fill="#fff" opacity=".7">Saturday</text>
    </svg>`;
  }
  const lens = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="9" fill="#0b0b0d"/><circle cx="${cx}" cy="${cy}" r="5.5" fill="#1b2a3d"/><circle cx="${cx - 2}" cy="${cy - 2}" r="1.5" fill="#fff" opacity=".55"/>`;
  const mod = cameras === 3
    ? `<rect x="10" y="10" width="54" height="54" rx="14" fill="${shade(hex, -28)}"/>${lens(26, 26)}${lens(48, 26)}${lens(37, 48)}`
    : `<rect x="10" y="10" width="34" height="56" rx="14" fill="${shade(hex, -28)}"/>${lens(27, 27)}${lens(27, 49)}`;
  return `<svg viewBox="0 0 120 240" role="img" aria-label="iPhone back">
    <defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${shade(hex, 22)}"/><stop offset="1" stop-color="${shade(hex, -14)}"/></linearGradient></defs>
    <rect x="4" y="4" width="112" height="232" rx="22" fill="${edge}"/>
    <rect x="7" y="7" width="106" height="226" rx="19" fill="url(#${gid})"/>
    ${mod}
    <circle cx="60" cy="140" r="7" fill="${shade(hex, -20)}"/>
  </svg>`;
}

/* ---------- 3) كلاس السلة (بيحفظ في localStorage) ---------- */
class Cart {
  constructor() { this.items = []; this.load(); }
  load() { try { this.items = JSON.parse(localStorage.getItem('ecapp2-cart')) || []; } catch { this.items = []; } }
  save() { try { localStorage.setItem('ecapp2-cart', JSON.stringify(this.items)); } catch {} }
  add(line) {
    const f = this.items.find(i => i.id === line.id && i.colorName === line.colorName && i.gb === line.gb);
    if (f) f.qty += 1; else this.items.push({ ...line, qty: 1 });
    this.save();
  }
  setQty(i, q) { if (q <= 0) this.items.splice(i, 1); else this.items[i].qty = q; this.save(); }
  clear() { this.items = []; this.save(); }
  get count() { return this.items.reduce((s, i) => s + i.qty, 0); }
  get total() { return this.items.reduce((s, i) => s + i.price * i.qty, 0); }
}

/* ---------- 4) التطبيق ---------- */
const $ = s => document.querySelector(s);
const cart = new Cart();
const state = { idx: 0, ci: 0, si: 0, side: 'back', currency: 'USD' };

const storageLabel = gb => (gb >= 1024 ? gb / 1024 + 'TB' : gb + 'GB');
const minPrice = p => Math.min(...p.storage.map(s => s.price));
function money(usd) {
  if (state.currency === 'EGP') return Math.round(usd * CONFIG.egpRate).toLocaleString('en-US') + ' EGP';
  return '$' + usd.toLocaleString('en-US');
}
function toast(msg) {
  const t = $('#toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 1800);
}

function renderStage() {
  const p = PRODUCTS[state.idx];
  const color = p.colors[state.ci], st = p.storage[state.si];
  document.documentElement.style.setProperty('--tint', color.hex);
  $('#stage').innerHTML = `
    <div class="giant" aria-hidden="true">${p.short}</div>
    <div class="col left">
      <p class="year">${p.year}</p>
      <h1>${p.name}</h1>
      <p class="desc">${p.desc}</p>
      <dl class="specs">
        <dt>Screen</dt><dd>${p.screen}</dd>
        <dt>Chip</dt><dd>${p.chip}</dd>
        <dt>Camera</dt><dd>${p.camera}</dd>
        <dt>Battery</dt><dd>${p.battery}</dd>
      </dl>
    </div>
    <div class="phone-box">
      <div class="phone swap">${phoneSVG(color.hex, p.cameras, state.side)}</div>
      <div class="side-toggle">
        <button class="pill ${state.side === 'back' ? 'on' : ''}" data-side="back">Back</button>
        <button class="pill ${state.side === 'front' ? 'on' : ''}" data-side="front">Front</button>
      </div>
    </div>
    <div class="col right">
      <h3>Color <span>${color.name}</span></h3>
      <div class="dots">${p.colors.map((c, i) =>
        `<button class="dot ${i === state.ci ? 'on' : ''}" style="background:${c.hex}" data-ci="${i}" aria-label="${c.name}"></button>`).join('')}</div>
      <h3>Storage</h3>
      <div class="opts">${p.storage.map((s, i) =>
        `<button class="opt ${i === state.si ? 'on' : ''}" data-si="${i}"><b>${storageLabel(s.gb)}</b><span>${money(s.price)}</span></button>`).join('')}</div>
      <div class="price">${money(st.price)}</div>
      <button class="buy" id="addBtn">Add to bag</button>
    </div>`;
}

function renderStrip() {
  $('#strip').innerHTML = PRODUCTS.map((p, i) => `
    <button class="mini ${i === state.idx ? 'on' : ''}" data-idx="${i}">
      <span class="mini-ph">${phoneSVG(p.colors[0].hex, p.cameras, 'back')}</span>
      <b>${p.name}</b><span>From ${money(minPrice(p))}</span>
    </button>`).join('');
}

function renderCompare() {
  const rows = [['Screen', 'screen'], ['Chip', 'chip'], ['Camera', 'camera'], ['Battery', 'battery'], ['Released', 'year']];
  $('#compare').innerHTML =
    `<tr><th></th>${PRODUCTS.map((p, i) => `<th><button class="link-btn" data-idx="${i}">${p.name}</button></th>`).join('')}</tr>` +
    rows.map(([label, key]) => `<tr><th>${label}</th>${PRODUCTS.map(p => `<td>${p[key]}</td>`).join('')}</tr>`).join('') +
    `<tr><th>From</th>${PRODUCTS.map(p => `<td><b>${money(minPrice(p))}</b></td>`).join('')}</tr>`;
}

function renderCart() {
  $('#cartCount').textContent = cart.count;
  $('#cartTotal').textContent = money(cart.total);
  $('#cartItems').innerHTML = cart.items.length ? cart.items.map((it, i) => `
    <div class="line">
      <div class="thumb">${phoneSVG(it.hex, it.cameras, 'back')}</div>
      <div class="info"><strong>${it.name}</strong><span>${it.colorName} · ${storageLabel(it.gb)}</span><span>${money(it.price)}</span></div>
      <div class="qty"><button data-q="${i}" data-d="-1">−</button><b>${it.qty}</b><button data-q="${i}" data-d="1">+</button></div>
    </div>`).join('') : `<p class="empty">Your bag is empty. Pick an iPhone above.</p>`;
}

function toggleCart(open) {
  $('#drawer').classList.toggle('open', open);
  $('#scrim').classList.toggle('show', open);
  $('#drawer').setAttribute('aria-hidden', String(!open));
}

function renderAll() { renderStage(); renderStrip(); renderCompare(); renderCart(); }

document.addEventListener('click', e => {
  const t = e.target.closest('button');
  if (!t) return;
  const d = t.dataset;
  if (d.idx !== undefined) { state.idx = +d.idx; state.ci = 0; state.si = 0; renderAll(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
  if (d.ci !== undefined) { state.ci = +d.ci; renderStage(); }
  if (d.si !== undefined) { state.si = +d.si; renderStage(); }
  if (d.side) { state.side = d.side; renderStage(); }
  if (d.q !== undefined) { const i = +d.q; cart.setQty(i, cart.items[i].qty + +d.d); renderCart(); }
  if (t.id === 'addBtn') {
    const p = PRODUCTS[state.idx], c = p.colors[state.ci], s = p.storage[state.si];
    cart.add({ id: p.id, name: p.name, colorName: c.name, hex: c.hex, cameras: p.cameras, gb: s.gb, price: s.price });
    renderCart(); toast(p.name + ' added to your bag');
  }
});

$('#currencyBtn').addEventListener('click', e => {
  state.currency = state.currency === 'USD' ? 'EGP' : 'USD';
  e.currentTarget.textContent = state.currency;
  renderAll();
});
$('#cartBtn').addEventListener('click', () => toggleCart(true));
$('#closeCart').addEventListener('click', () => toggleCart(false));
$('#scrim').addEventListener('click', () => toggleCart(false));
$('#clearBtn').addEventListener('click', () => { cart.clear(); renderCart(); });
$('#checkoutBtn').addEventListener('click', () => {
  if (!cart.items.length) return toast('Your bag is empty');
  cart.clear(); renderCart(); toggleCart(false); toast('Order placed. Thank you!');
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleCart(false); });

renderAll();
