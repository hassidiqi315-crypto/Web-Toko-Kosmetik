// Data produk disimpan dalam array berisi object JavaScript.
const products = [
  {id:1,name:"Hydrating Glow Serum",category:"Skincare",price:89000,tag:"Best Seller",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80",description:"Serum untuk membantu menjaga kelembapan kulit."},
  {id:2,name:"Daily Sunscreen SPF 50",category:"Skincare",price:75000,tag:"Favorit",image:"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=700&q=80",description:"Perlindungan kulit untuk aktivitas sehari-hari."},
  {id:3,name:"Velvet Matte Lip Cream",category:"Makeup",price:59000,tag:"New",image:"https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80",description:"Lip cream dengan hasil akhir velvet matte."},
  {id:4,name:"Flawless Cushion Foundation",category:"Makeup",price:125000,tag:"Best Seller",image:"https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=700&q=80",description:"Complexion praktis untuk tampilan lebih merata."},
  {id:5,name:"Soft Bloom Eau de Parfum",category:"Parfum",price:149000,tag:"Popular",image:"https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=700&q=80",description:"Aroma floral lembut untuk menemani harimu."},
  {id:6,name:"Gentle Facial Cleanser",category:"Skincare",price:65000,tag:"Daily Care",image:"https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=700&q=80",description:"Pembersih wajah lembut untuk rutinitas harian."},
  {id:7,name:"Nourishing Body Lotion",category:"Bodycare",price:68000,tag:"Moisture",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=80",description:"Membantu menjaga kulit tubuh tetap lembut."},
  {id:8,name:"Peach Blush On",category:"Makeup",price:52000,tag:"New",image:"https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=700&q=80",description:"Warna peach natural untuk rona segar."}
];

function formatRupiah(number) {
  return new Intl.NumberFormat("id-ID", {style:"currency", currency:"IDR", maximumFractionDigits:0}).format(number);
}

function getCart() {
  return JSON.parse(localStorage.getItem("glowbeauty-cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("glowbeauty-cart", JSON.stringify(cart));
}

function updateCartCount() {
  const total = getCart().reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll("#cartCount").forEach(element => element.textContent = total);
}

function addToCart(productId) {
  const cart = getCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({id:productId, quantity:1});
  }
  saveCart(cart);
  updateCartCount();
  alert("Produk berhasil ditambahkan ke keranjang!");
}
