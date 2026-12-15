(() => {
  const STORAGE_KEY = "aviero-cart";
  const readCart = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      return Array.isArray(value) ? value.filter((item) => item && typeof item.id === "string" && Number.isFinite(item.quantity) && item.quantity > 0) : [];
    } catch (error) {
      console.error("Keranjang tidak dapat dibaca dari penyimpanan browser.", error);
      return [];
    }
  };
  let cart = readCart();
  const save = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    document.dispatchEvent(new CustomEvent("cart:updated", { detail: cart }));
  };
  const updateCount = () => {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll("[data-cart-count]").forEach((element) => { element.textContent = count; });
  };
  const getProduct = (id) => window.AVIERO_PRODUCTS.find((product) => product.id === id);
  const add = (id, quantity) => {
    const product = getProduct(id);
    if (!product) {
      window.showToast("Produk tidak ditemukan.");
      return;
    }
    const item = cart.find((entry) => entry.id === id);
    if (item) item.quantity += quantity;
    else cart.push({ id, quantity });
    save();
    window.showToast(`${product.name} ditambahkan ke keranjang.`);
  };
  const totals = () => {
    const subtotal = cart.reduce((sum, item) => {
      const product = getProduct(item.id);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
    return { subtotal, shipping: subtotal === 0 || subtotal >= 500000 ? 0 : 25000, total: subtotal + (subtotal === 0 || subtotal >= 500000 ? 0 : 25000) };
  };
  const summaryMarkup = () => {
    const { subtotal, shipping, total } = totals();
    return `<h2>Ringkasan pesanan</h2><div class="summary-line"><span>Subtotal</span><span>${window.formatRupiah(subtotal)}</span></div><div class="summary-line"><span>Pengiriman</span><span>${shipping === 0 ? (subtotal === 0 ? "—" : "Gratis") : window.formatRupiah(shipping)}</span></div><div class="summary-line total"><span>Total</span><span>${window.formatRupiah(total)}</span></div><a class="button button-dark" href="${(document.body.dataset.root || ".")}/pages/checkout.html">Lanjut ke checkout <span>↗</span></a><p class="summary-note">Pajak sudah termasuk. Gratis ongkir untuk pembelian mulai Rp500.000.</p>`;
  };
  const renderCart = () => {
    const container = document.querySelector("#cart-content");
    const summary = document.querySelector("#cart-summary");
    if (!container) return;
    if (cart.length === 0) {
      container.innerHTML = `<div class="cart-empty"><span class="eyebrow">MASIH KOSONG DI SINI</span><h2>Keranjangmu menunggu.</h2><p>Temukan sesuatu yang pas untuk hari-harimu.</p><a class="button button-dark" href="${(document.body.dataset.root || ".")}/pages/products.html">Mulai jelajah <span>↗</span></a></div>`;
      if (summary) summary.hidden = true;
      return;
    }
    container.innerHTML = cart.map((item) => {
      const product = getProduct(item.id);
      if (!product) return "";
      return `<article class="cart-row" data-cart-item="${product.id}"><a href="${(document.body.dataset.root || ".")}/pages/detail-product.html?id=${product.id}"><img src="${(document.body.dataset.root || ".")}/${product.image}" alt="${product.name}"></a><div><h3>${product.name}</h3><p>${product.color} · ${window.formatRupiah(product.price)}</p><div class="cart-row-controls"><div class="quantity-control"><button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Kurangi jumlah">−</button><input value="${item.quantity}" aria-label="Jumlah ${product.name}" readonly><button type="button" data-quantity="${product.id}" data-change="1" aria-label="Tambah jumlah">+</button></div><button class="cart-remove" type="button" data-remove="${product.id}">Hapus</button></div></div><span class="cart-row-price">${window.formatRupiah(product.price * item.quantity)}</span></article>`;
    }).join("");
    if (summary) {
      summary.hidden = false;
      summary.innerHTML = summaryMarkup();
    }
  };
  document.addEventListener("click", (event) => {
    const addButton = event.target.closest("[data-add]");
    if (addButton) add(addButton.dataset.add, 1);
    const quantityButton = event.target.closest("[data-quantity]");
    if (quantityButton) {
      const item = cart.find((entry) => entry.id === quantityButton.dataset.quantity);
      if (item) {
        item.quantity += Number(quantityButton.dataset.change);
        if (item.quantity <= 0) cart = cart.filter((entry) => entry !== item);
        save();
        renderCart();
      }
    }
    const removeButton = event.target.closest("[data-remove]");
    if (removeButton) {
      cart = cart.filter((item) => item.id !== removeButton.dataset.remove);
      save();
      renderCart();
      window.showToast("Produk dihapus dari keranjang.");
    }
  });
  document.addEventListener("cart:updated", () => { cart = readCart(); updateCount(); renderCart(); });
  window.addToCart = add;
  window.getAvieroCart = () => [...cart];
  window.clearAvieroCart = () => { cart = []; save(); };
  window.getAvieroTotals = totals;
  updateCount();
  renderCart();
})();
