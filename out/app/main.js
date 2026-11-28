// DeckPrice — a static Black Friday / Cyber Monday deal finder.
// Search + filters (category, store, discount, verdict) run entirely in the browser
// against the checked deals in data.js. No network request anywhere.

import { deals, CHECKED_AT } from './data.js';
import { dealCard, fillSelect } from './views.js';

const board = document.getElementById('board');
const empty = document.getElementById('empty');
const q = document.getElementById('q');
const fCategory = document.getElementById('f-category');
const fStore = document.getElementById('f-store');
const fDiscount = document.getElementById('f-discount');
const fVerdict = document.getElementById('f-verdict');
const clearBtn = document.getElementById('clear');

document.getElementById('checked-at').textContent = CHECKED_AT.replace('T', ' ').replace('Z', '');

// Header stats: verified deals, biggest discount, average discount.
const pcts = deals.map((d) => d.pct);
const stats = document.getElementById('stats');
stats.innerHTML =
  '<div class="stat"><b>' + deals.length + '</b><span>checked deals</span></div>' +
  '<div class="stat"><b>' + Math.max(...pcts) + '%</b><span>best discount</span></div>' +
  '<div class="stat"><b>' + Math.round(pcts.reduce((a, b) => a + b, 0) / pcts.length) + '%</b><span>average off</span></div>' +
  '<div class="stat"><b>' + new Set(deals.map((d) => d.store)).size + '</b><span>stores</span></div>';

fillSelect(fCategory, [...new Set(deals.map((d) => d.category))].sort(), 'All categories');
fillSelect(fStore, [...new Set(deals.map((d) => d.store))].sort(), 'All stores');

function matches(deal) {
  const term = q.value.trim().toLowerCase();
  if (term && !deal.product.toLowerCase().includes(term) && !deal.store.toLowerCase().includes(term)) return false;
  if (fCategory.value && deal.category !== fCategory.value) return false;
  if (fStore.value && deal.store !== fStore.value) return false;
  if (fDiscount.value && deal.pct < Number(fDiscount.value)) return false;
  if (fVerdict.value && deal.verdict !== fVerdict.value) return false;
  return true;
}

function render() {
  const list = deals.filter(matches).sort((a, b) => b.pct - a.pct);
  board.replaceChildren(...list.map(dealCard));
  empty.classList.toggle('hidden', list.length > 0);
}

// Deep links: #q=<term>, #category=<name>, #store=<name> pre-set the filters.
function applyHash() {
  const h = new URLSearchParams(location.hash.replace(/^#/, ''));
  if (h.has('q')) q.value = h.get('q');
  if (h.has('category') && [...fCategory.options].some((o) => o.value === h.get('category'))) fCategory.value = h.get('category');
  if (h.has('store') && [...fStore.options].some((o) => o.value === h.get('store'))) fStore.value = h.get('store');
}

for (const el of [q, fCategory, fStore, fDiscount, fVerdict]) el.addEventListener('input', render);
clearBtn.addEventListener('click', () => {
  q.value = '';
  fCategory.value = '';
  fStore.value = '';
  fDiscount.value = '';
  fVerdict.value = '';
  render();
});

applyHash();
render();
