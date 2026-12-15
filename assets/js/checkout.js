(() => {
  const form = document.querySelector("#checkout-form");
  const summary = document.querySelector("#checkout-summary");
  if (!form) return;
  const cart = window.getAvieroCart();
  if (!cart.length) {
    form.innerHTML = `<div class="content-panel"><h2>Keranjangmu masih kosong.</h2><p>Tambahkan produk sebelum melanjutkan checkout.</p><a class="button button-dark" href="products.html">Jelajahi produk <span>↗</span></a></div>`;
    if (summary) summary.hidden = true;
    return;
  }
  const total = window.getAvieroTotals();
  const items = cart.map((item) => {
    const product = window.AVIERO_PRODUCTS.find((entry) => entry.id === item.id);
    return product ? `<div class="checkout-item"><span>${product.name} × ${item.quantity}</span><span>${window.formatRupiah(product.price * item.quantity)}</span></div>` : "";
  }).join("");
  if (summary) summary.innerHTML = `<h2>Pesanan kamu</h2><div class="checkout-items">${items}</div><div class="summary-line"><span>Subtotal</span><span>${window.formatRupiah(total.subtotal)}</span></div><div class="summary-line"><span>Pengiriman</span><span>${total.shipping ? window.formatRupiah(total.shipping) : "Gratis"}</span></div><div class="summary-line total"><span>Total</span><span>${window.formatRupiah(total.total)}</span></div>`;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    window.clearAvieroCart();
    form.innerHTML = `<div class="content-panel"><span class="eyebrow">PESANAN DITERIMA</span><h2>Terima kasih sudah memilih Aviero Store.</h2><p>Pesananmu berhasil dibuat. Ini adalah demo toko statis, jadi belum ada pembayaran atau pengiriman sungguhan yang diproses.</p><a class="button button-dark" href="../index.html">Kembali ke beranda <span>↗</span></a></div>`;
    if (summary) summary.hidden = true;
    window.showToast("Pesanan demo berhasil dibuat.");
  });
})();
