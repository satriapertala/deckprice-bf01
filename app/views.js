// Rendering helpers for the DeckPrice deal board. All markup is generated from app/data.js;
// nothing is fetched over the network.

export function money(v) {
  const n = Number(String(v).replace(/,/g, ''));
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
}

export function storeLink(deal) {
  return deal.link || deal.source;
}

export function dealCard(deal) {
  const article = document.createElement('article');
  article.className = 'card';
  article.dataset.id = deal.id;

  const badge = document.createElement('span');
  badge.className = 'badge ' + deal.verdict;
  badge.textContent = deal.verdict_label;
  article.appendChild(badge);

  const cat = document.createElement('div');
  cat.className = 'cat';
  cat.textContent = deal.category;
  article.appendChild(cat);

  const h = document.createElement('h2');
  h.className = 'product';
  h.textContent = deal.product;
  article.appendChild(h);

  const store = document.createElement('div');
  store.className = 'store';
  store.textContent = 'Sold at ' + deal.store;
  article.appendChild(store);

  const prices = document.createElement('div');
  prices.className = 'prices';
  prices.innerHTML =
    '<span class="sale">' + money(deal.sale) + '</span>' +
    '<span class="usual">was ' + money(deal.usual) + '</span>' +
    '<span class="pct">' + deal.pct + '% off</span>';
  article.appendChild(prices);

  const verdict = document.createElement('div');
  verdict.className = 'verdict' + (deal.verdict === 'routine' ? ' routine' : '');
  verdict.innerHTML = '<b>' + deal.verdict_label + '.</b> ' + deal.evidence;
  article.appendChild(verdict);

  const meta = document.createElement('div');
  meta.className = 'meta';
  meta.textContent = 'Price checked ' + deal.checked_at.replace('T', ' ').replace('Z', '') + ' UTC';
  article.appendChild(meta);

  const buy = document.createElement('a');
  buy.className = 'buy';
  buy.href = storeLink(deal);
  buy.target = '_blank';
  buy.rel = 'noopener';
  buy.textContent = 'View at ' + deal.store;
  article.appendChild(buy);

  const src = document.createElement('div');
  src.className = 'src';
  src.innerHTML = 'Found &amp; checked via <a href="' + deal.source + '" target="_blank" rel="noopener">Slickdeals deal #' + deal.id + '</a>';
  article.appendChild(src);

  return article;
}

export function fillSelect(sel, values, label) {
  sel.querySelectorAll('option:not(:first-child)').forEach((o) => o.remove());
  for (const v of values) {
    const o = document.createElement('option');
    o.value = v;
    o.textContent = v;
    sel.appendChild(o);
  }
  sel.firstElementChild.textContent = label;
}
