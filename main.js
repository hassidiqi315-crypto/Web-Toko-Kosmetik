document.addEventListener("DOMContentLoaded", function () {
  updateCartCount();

  // Function dan looping untuk menampilkan produk ke halaman.
  function createProductCard(product) {
    return `<article class="product-card">
      <div class="product-image"><img src="${product.image}" alt="${product.name}" loading="lazy"><span class="product-tag">${product.tag}</span></div>
      <div class="product-info"><span class="product-category">${product.category}</span>
        <h3>${product.name}</h3><div class="product-bottom"><span class="price">${formatRupiah(product.price)}</span>
        <button class="add-btn" data-id="${product.id}" aria-label="Tambah ${product.name} ke keranjang">+</button></div>
      </div></article>`;
  }

  const featured = document.getElementById("featuredProducts");
  if (featured) {
    // Selection: pilih empat produk pertama untuk bagian unggulan.
    featured.innerHTML = products.slice(0, 4).map(createProductCard).join("");
  }

  const productList = document.getElementById("productList");
  if (productList) {
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortFilter = document.getElementById("sortFilter");
    const resultInfo = document.getElementById("resultInfo");

    // Membaca kategori dari URL jika pengguna menekan kategori di beranda.
    const params = new URLSearchParams(window.location.search);
    if (params.get("kategori")) categoryFilter.value = params.get("kategori");

    function renderProducts() {
      let filtered = [...products];
      const keyword = searchInput.value.toLowerCase().trim();
      const category = categoryFilter.value;

      // Selection dan filter berdasarkan nama maupun kategori.
      if (keyword) filtered = filtered.filter(product => product.name.toLowerCase().includes(keyword));
      if (category !== "Semua") filtered = filtered.filter(product => product.category === category);

      // Sorting menggunakan selection.
      if (sortFilter.value === "low") filtered.sort((a,b) => a.price - b.price);
      else if (sortFilter.value === "high") filtered.sort((a,b) => b.price - a.price);
      else if (sortFilter.value === "name") filtered.sort((a,b) => a.name.localeCompare(b.name));

      resultInfo.textContent = `Menampilkan ${filtered.length} produk`;
      productList.innerHTML = filtered.length
        ? filtered.map(createProductCard).join("")
        : '<div class="empty-state">Produk tidak ditemukan. Coba kata kunci atau kategori lain.</div>';
    }

    searchInput.addEventListener("input", renderProducts);
    categoryFilter.addEventListener("change", renderProducts);
    sortFilter.addEventListener("change", renderProducts);
    renderProducts();
  }

  // Event delegation: tombol tambah tetap aktif setelah daftar produk dirender ulang.
  document.addEventListener("click", function(event) {
    const button = event.target.closest(".add-btn");
    if (button) addToCart(Number(button.dataset.id));
  });

  // jQuery dipakai untuk interaksi buka/tutup navigasi mobile.
  if (window.jQuery) {
    $(".menu-toggle").on("click", function () {
      $(".nav-links").toggleClass("open");
    });
  }
});
