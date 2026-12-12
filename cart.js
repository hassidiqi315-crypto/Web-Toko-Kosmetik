document.addEventListener("DOMContentLoaded", function () {
  const cartItems = document.getElementById("cartItems");
  const subtotalElement = document.getElementById("subtotal");
  const grandTotalElement = document.getElementById("grandTotal");
  const cartItemLabel = document.getElementById("cartItemLabel");
  const orderForm = document.getElementById("orderForm");
  const orderMessage = document.getElementById("orderMessage");

  function renderCart() {
    const cart = getCart();
    const totalQuantity = cart.reduce((sum,item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum,item) => {
      const product = products.find(product => product.id === item.id);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);

    cartItemLabel.textContent = `${totalQuantity} produk`;
    subtotalElement.textContent = formatRupiah(subtotal);
    grandTotalElement.textContent = formatRupiah(subtotal);
    updateCartCount();

    if (cart.length === 0) {
      cartItems.innerHTML = '<div class="order-empty">Keranjangmu masih kosong 🛍️<br><br><a class="text-link" href="katalog.html">Yuk, pilih produk terlebih dahulu</a></div>';
      return;
    }

    // Looping object keranjang dan mencocokkannya dengan data produk.
    cartItems.innerHTML = cart.map(item => {
      const product = products.find(product => product.id === item.id);
      if (!product) return "";
      return `<article class="cart-row">
        <img src="${product.image}" alt="${product.name}">
        <div class="cart-product"><h3>${product.name}</h3><p>${formatRupiah(product.price)}</p>
          <div class="quantity-control"><button data-action="minus" data-id="${item.id}" aria-label="Kurangi jumlah">−</button><span>${item.quantity}</span><button data-action="plus" data-id="${item.id}" aria-label="Tambah jumlah">+</button></div>
        </div>
        <div class="cart-price">${formatRupiah(product.price * item.quantity)}<button class="remove-btn" data-action="remove" data-id="${item.id}">Hapus</button></div>
      </article>`;
    }).join("");
  }

  cartItems.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const id = Number(button.dataset.id);
    const action = button.dataset.action;
    let cart = getCart();
    const item = cart.find(product => product.id === id);
    if (!item) return;

    if (action === "plus") item.quantity += 1;
    if (action === "minus") item.quantity -= 1;
    if (action === "remove" || item.quantity <= 0) cart = cart.filter(product => product.id !== id);

    saveCart(cart);
    renderCart();
  });

  function showError(input, message) {
    const field = input.closest(".form-field");
    field.querySelector(".error-message").textContent = message;
    input.classList.toggle("invalid", Boolean(message));
  }

  orderForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("customerName");
    const phone = document.getElementById("customerPhone");
    const address = document.getElementById("customerAddress");
    const payment = document.getElementById("paymentMethod");
    let valid = true;

    const checks = [
      [name, name.value.trim().length >= 3, "Nama minimal 3 karakter."],
      [phone, /^08[0-9]{8,13}$/.test(phone.value.trim()), "Nomor WhatsApp harus diawali 08 dan berisi 10–15 angka."],
      [address, address.value.trim().length >= 10, "Alamat minimal 10 karakter."],
      [payment, payment.value !== "", "Silakan pilih metode pembayaran."]
    ];

    checks.forEach(([input, condition, message]) => {
      showError(input, condition ? "" : message);
      if (!condition) valid = false;
    });

    if (getCart().length === 0) {
      valid = false;
      orderMessage.textContent = "Keranjang kosong. Tambahkan produk sebelum membuat pesanan.";
    }
    if (!valid) return;

    const orderNumber = "GB" + Date.now().toString().slice(-8);
    const order = {
      orderNumber,
      customer: name.value.trim(),
      phone: phone.value.trim(),
      address: address.value.trim(),
      payment: payment.value,
      items: getCart(),
      total: getCart().reduce((sum,item) => {
        const product = products.find(product => product.id === item.id);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0),
      date: new Date().toLocaleString("id-ID")
    };

    // Simpan data pesanan terakhir di LocalStorage sebagai simulasi order management.
    localStorage.setItem("glowbeauty-last-order", JSON.stringify(order));
    saveCart([]);
    renderCart();
    orderForm.reset();
    orderMessage.className = "order-message order-success";
    orderMessage.innerHTML = `<strong>Pesanan berhasil dibuat! 🎉</strong><br>Nomor pesanan: <strong>${order.orderNumber}</strong><br>Nama: ${order.customer}<br>Total: <strong>${formatRupiah(order.total)}</strong><br>Metode pembayaran: ${order.payment}<br><small>Ini adalah simulasi. Tidak ada pembayaran atau pengiriman sungguhan.</small>`;
    orderMessage.scrollIntoView({behavior:"smooth",block:"center"});
  });

  // Bersihkan pesan validasi saat pengguna mulai memperbaiki input.
  orderForm.querySelectorAll("input, textarea, select").forEach(input => {
    input.addEventListener("input", () => showError(input, ""));
    input.addEventListener("change", () => showError(input, ""));
  });

  renderCart();
});
