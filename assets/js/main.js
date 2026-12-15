(() => {
  const products = [
    { id: "linen-shirt", name: "Kemeja Linen Santai", category: "Fashion", price: 289000, oldPrice: 359000, badge: "Best seller", color: "Sage", image: "assets/images/products/linen-shirt.svg", description: "Kemeja linen ringan dengan potongan relaxed yang nyaman dari pagi sampai malam. Detail kancing natural dan tekstur breathable membuatnya jadi andalan di setiap musim." },
    { id: "everyday-tote", name: "Everyday Canvas Tote", category: "Accessories", price: 219000, badge: "New arrival", color: "Natural", image: "assets/images/products/canvas-tote.svg", description: "Tas serbaguna berbahan canvas kokoh dengan ruang lega untuk semua essentials. Teman pas untuk kerja, jalan-jalan, dan agenda spontan." },
    { id: "classic-sneaker", name: "Classic Day Sneaker", category: "Footwear", price: 549000, oldPrice: 629000, badge: "Popular", color: "Off white", image: "assets/images/products/classic-sneaker.svg", description: "Sneaker klasik dengan bantalan empuk dan siluet bersih. Mudah dipadukan dengan apa saja, dirancang untuk menemani langkahmu sepanjang hari." },
    { id: "weekend-shirt", name: "Weekend Overshirt", category: "Fashion", price: 379000, badge: "Just in", color: "Sand", image: "assets/images/products/weekend-overshirt.svg", description: "Lapisan ringan yang memberi sentuhan effortless untuk penampilan sehari-hari. Potongan santai, bahan lembut, dan warna yang gampang dipadankan." },
    { id: "everyday-watch", name: "The Everyday Watch", category: "Accessories", price: 699000, badge: "Limited", color: "Brown", image: "assets/images/products/everyday-watch.svg", description: "Jam tangan minimal dengan strap nyaman dan tampilan timeless. Detail kecil yang membuat rutinitas terasa lebih teratur." },
    { id: "soft-knit", name: "Soft Touch Knit", category: "Fashion", price: 429000, oldPrice: 499000, badge: "Bestseller", color: "Cream", image: "assets/images/products/soft-knit.svg", description: "Rajut lembut dengan tekstur halus dan bentuk yang tetap rapi. Nyaman dikenakan sendiri atau sebagai layer favoritmu." },
    { id: "city-crossbody", name: "City Mini Crossbody", category: "Accessories", price: 459000, badge: "New arrival", color: "Chestnut", image: "assets/images/products/city-crossbody.svg", description: "Compact, hands-free, dan tetap muat semua yang penting. Siluet simpel untuk menemani hari-hari sibuk dengan lebih ringan." },
    { id: "daily-sandal", name: "Daily Comfort Sandal", category: "Footwear", price: 329000, badge: "Easy favorite", color: "Tan", image: "assets/images/products/daily-sandal.svg", description: "Sandal ringan dengan bentuk ergonomis dan strap lembut. Pilihan nyaman untuk langkah santai dan hari yang panjang." },
    { id: "ceramic-cup", name: "Slow Morning Cup", category: "Essentials", price: 159000, badge: "Small joy", color: "Oat", image: "assets/images/products/slow-morning-cup.svg", description: "Cangkir keramik handmade dengan sentuhan glaze yang unik. Teman kecil untuk ritual minum favoritmu." },
    { id: "ribbed-top", name: "Everyday Ribbed Top", category: "Fashion", price: 199000, badge: "New arrival", color: "Black", image: "assets/images/products/ribbed-top.svg", description: "Atasan rib lembut dengan fit nyaman yang tetap terlihat rapi. Basic yang bukan sekadar basic." },
    { id: "leather-wallet", name: "Pocket Day Wallet", category: "Accessories", price: 279000, badge: "Thoughtful pick", color: "Cognac", image: "assets/images/products/pocket-wallet.svg", description: "Dompet ringkas dengan kompartemen esensial dan bahan yang terasa semakin indah seiring waktu." },
    { id: "light-jacket", name: "The Light Layer Jacket", category: "Fashion", price: 589000, badge: "Just in", color: "Olive", image: "assets/images/products/light-jacket.svg", description: "Jaket ringan untuk cuaca yang tak terduga. Fungsional tanpa kehilangan siluet yang clean dan mudah dipakai." }
  ];
  window.AVIERO_PRODUCTS = products;
  window.formatRupiah = (value) => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(value);
  window.showToast = (message) => {
    const toast = document.querySelector("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  const root = document.body.dataset.root || ".";
  const pageLink = (path) => `${root}/${path}`;
  const header = document.querySelector("#site-header");
  if (header) {
    header.innerHTML = `
      <div class="site-header">
        <div class="announcement">Gratis ongkir untuk pesanan di atas Rp500.000 <a href="${pageLink("pages/products.html")}">Belanja sekarang ↗</a></div>
        <div class="header-main wrap">
          <button class="menu-toggle" type="button" aria-label="Buka menu" aria-expanded="false">☰</button>
          <a class="brand" href="${pageLink("index.html")}" aria-label="Aviero Store, beranda"><span class="brand-mark">a</span>AVIERO STORE</a>
          <nav class="main-nav" aria-label="Navigasi utama">
            <a href="${pageLink("pages/products.html")}">Belanja</a><a href="${pageLink("pages/products.html?category=Fashion")}">Fashion</a><a href="${pageLink("pages/products.html?category=Accessories")}">Aksesori</a><a href="${pageLink("pages/about.html")}">Cerita kami</a>
          </nav>
          <div class="header-actions"><a class="icon-link account-link" href="${pageLink("auth/login.html")}">Hai, masuk</a><a class="icon-link" href="${pageLink("pages/cart.html")}" aria-label="Keranjang belanja">Bag <span class="cart-count" data-cart-count>0</span></a></div>
        </div>
      </div>`;
  }
  const footer = document.querySelector("#site-footer");
  if (footer) {
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="footer-main wrap">
          <div><a class="brand footer-brand" href="${pageLink("index.html")}"><span class="brand-mark">a</span>AVIERO STORE</a><p class="footer-intro">Barang pilihan untuk hari-hari yang dijalani sepenuhnya. Dibuat dengan perhatian, dipakai dengan bahagia.</p></div>
          <div class="footer-column"><h3>JELAJAHI</h3><a href="${pageLink("pages/products.html")}">Semua produk</a><a href="${pageLink("pages/products.html?category=Fashion")}">Fashion</a><a href="${pageLink("pages/products.html?category=Accessories")}">Aksesori</a></div>
          <div class="footer-column"><h3>BANTUAN</h3><a href="${pageLink("pages/contact.html")}">Hubungi kami</a><a href="${pageLink("pages/contact.html#faq")}">FAQ & pengiriman</a><a href="${pageLink("pages/about.html")}">Tentang Aviero Store</a></div>
          <div class="footer-column"><h3>KEEP IN TOUCH</h3><p>Senin–Jumat, 09.00–17.00 WIB</p><a href="mailto:hello@aviero.store">hello@aviero.store</a><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a></div>
        </div>
        <div class="footer-bottom wrap"><span>© 2026 Aviero Store. Dibuat dengan penuh perhatian.</span><span>Jakarta, Indonesia · Bahasa Indonesia</span></div>
      </footer>`;
  }

  const cardMarkup = (product) => `
    <article class="product-card">
      <div class="product-media">
        <a class="product-image-link" href="${pageLink(`pages/detail-product.html?id=${encodeURIComponent(product.id)}`)}"><img src="${pageLink(product.image)}" alt="${product.name}" loading="lazy"><span class="product-badge">${product.badge}</span></a>
        <button class="product-heart" type="button" aria-label="Simpan ${product.name}" data-favorite="${product.id}">♡</button>
      </div>
      <div class="product-info"><span class="product-category">${product.category} · ${product.color}</span><a class="product-name" href="${pageLink(`pages/detail-product.html?id=${encodeURIComponent(product.id)}`)}">${product.name}</a>
        <div class="product-bottom"><span class="product-price">${window.formatRupiah(product.price)}${product.oldPrice ? `<span class="product-old-price">${window.formatRupiah(product.oldPrice)}</span>` : ""}</span><button class="add-button" type="button" aria-label="Tambah ${product.name} ke keranjang" data-add="${product.id}">+</button></div>
      </div>
    </article>`;

  document.querySelectorAll("[data-product-grid]").forEach((grid) => {
    const limit = Number(grid.dataset.limit) || products.length;
    grid.innerHTML = products.slice(0, limit).map(cardMarkup).join("");
  });
  document.querySelectorAll("[data-newsletter]").forEach((form) => form.addEventListener("submit", (event) => {
    event.preventDefault();
    window.showToast("Terima kasih sudah bergabung — sampai jumpa di inbox!");
    form.reset();
  }));
  document.addEventListener("click", (event) => {
    const favorite = event.target.closest("[data-favorite]");
    if (favorite) {
      event.preventDefault();
      event.stopPropagation();
      favorite.classList.toggle("is-favorite");
      favorite.textContent = favorite.classList.contains("is-favorite") ? "♥" : "♡";
      window.showToast(favorite.classList.contains("is-favorite") ? "Ditambahkan ke daftar favorit." : "Dihapus dari daftar favorit.");
    }
    const toggle = event.target.closest(".menu-toggle");
    if (toggle) {
      const nav = document.querySelector(".main-nav");
      const open = nav.classList.toggle("open");
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    }
    if (event.target.closest(".main-nav a")) {
      document.querySelector(".main-nav")?.classList.remove("open");
      document.body.classList.remove("menu-open");
      document.querySelector(".menu-toggle")?.setAttribute("aria-expanded", "false");
    }
  });
})();
