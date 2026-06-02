const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

function getProducts() {
  const data = fs.readFileSync(path.join(__dirname, 'data', 'products.json'), 'utf-8');
  return JSON.parse(data);
}

const carts = {};
function getSessionCart(sid) {
  if (!carts[sid]) carts[sid] = [];
  return carts[sid];
}

// GET all products
app.get('/api/products', (req, res) => {
  try {
    let products = getProducts();
    const { category } = req.query;
    if (category && category !== 'semua') {
      products = products.filter(p => p.category === category);
    }
    res.json({ success: true, data: products });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Gagal memuat produk' });
  }
});

// GET single product
app.get('/api/products/:id', (req, res) => {
  try {
    const products = getProducts();
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).json({ success: false, message: 'Tidak ditemukan' });
    res.json({ success: true, data: product });
  } catch (e) {
    res.status(500).json({ success: false, message: 'Gagal memuat produk' });
  }
});

// GET cart
app.get('/api/cart', (req, res) => {
  const sid = req.headers['x-session-id'] || 'default';
  const cart = getSessionCart(sid);
  const products = getProducts();
  const cartWithDetails = cart.map(item => ({
    ...item,
    product: products.find(p => p.id === item.productId)
  }));
  res.json({ success: true, data: cartWithDetails });
});

// POST add to cart
app.post('/api/cart', (req, res) => {
  const sid = req.headers['x-session-id'] || 'default';
  const { productId, quantity = 1 } = req.body;
  if (!productId) return res.status(400).json({ success: false, message: 'productId diperlukan' });
  const products = getProducts();
  const product = products.find(p => p.id === parseInt(productId));
  if (!product) return res.status(404).json({ success: false, message: 'Tidak ditemukan' });
  const cart = getSessionCart(sid);
  const existing = cart.find(i => i.productId === parseInt(productId));
  if (existing) { existing.quantity += quantity; }
  else { cart.push({ id: Date.now(), productId: parseInt(productId), quantity }); }
  res.json({ success: true, message: 'Ditambahkan ke keranjang', data: cart });
});

// DELETE cart item
app.delete('/api/cart/:id', (req, res) => {
  const sid = req.headers['x-session-id'] || 'default';
  const cart = getSessionCart(sid);
  const idx = cart.findIndex(i => i.id === parseInt(req.params.id));
  if (idx === -1) return res.status(404).json({ success: false, message: 'Item tidak ditemukan' });
  cart.splice(idx, 1);
  res.json({ success: true, message: 'Item dihapus', data: cart });
});

// POST contact
app.post('/api/contact', (req, res) => {
  const { name, phone, message } = req.body;
  if (!name || !phone || !message) {
    return res.status(400).json({ success: false, message: 'Semua field wajib diisi' });
  }
  console.log('Pesan baru:', { name, phone, message });
  res.json({ success: true, message: 'Pesan berhasil dikirim!' });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`KambingKu server running at http://localhost:${PORT}`);
});
