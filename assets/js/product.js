(() => {
  const product = window.AVIERO_PRODUCTS.find((item) => item.id === new URLSearchParams(location.search).get("id")) || window.AVIERO_PRODUCTS[0];
  const mount = document.querySelector("#product-detail");
  if (!mount) return;
  document.title = `${product.name} — Aviero Store`;
  mount.innerHTML = `
    <div class="product-detail-layout wrap">
      <div class="detail-image"><img src="${(document.body.dataset.root || ".")}/${product.image}" alt="${product.name}"></div>
      <div class="detail-copy">
        <div class="breadcrumb"><a href="../index.html">Beranda</a> / <a href="products.html">Belanja</a> / ${product.name}</div>
        <span class="eyebrow">${product.category.toUpperCase()} · ${product.badge.toUpperCase()}</span>
        <h1>${product.name}</h1>
        <div class="detail-price">${window.formatRupiah(product.price)}${product.oldPrice ? `<s>${window.formatRupiah(product.oldPrice)}</s>` : ""}</div>
        <p class="detail-desc">${product.description}</p>
        <div class="detail-meta"><span>Warna</span><b>${product.color}</b><span>Ketersediaan</span><b>Siap dikirim · 1–3 hari kerja</b></div>
        <div class="detail-buy"><div class="quantity-control"><button type="button" data-detail-qty="-1" aria-label="Kurangi jumlah">−</button><input id="detail-quantity" value="1" readonly aria-label="Jumlah produk"><button type="button" data-detail-qty="1" aria-label="Tambah jumlah">+</button></div><button class="button button-dark" type="button" id="detail-add">Tambah ke keranjang <span>↗</span></button></div>
        <p class="detail-desc">✳ Pengiriman gratis untuk pembelian mulai Rp500.000. Retur mudah dalam 7 hari.</p>
      </div>
    </div>`;
  let quantity = 1;
  mount.addEventListener("click", (event) => {
    const control = event.target.closest("[data-detail-qty]");
    if (control) {
      quantity = Math.max(1, quantity + Number(control.dataset.detailQty));
      mount.querySelector("#detail-quantity").value = quantity;
    }
    if (event.target.closest("#detail-add")) window.addToCart(product.id, quantity);
  });
})();
