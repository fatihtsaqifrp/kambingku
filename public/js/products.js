// ============================================================
// KambingKu - Products Page JS
// Fetch, filter, and render product cards
// ============================================================

let allProducts = [];
let currentCategory = 'semua';

async function loadProducts(category = 'semua') {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    // Show loading
    grid.innerHTML = Array(6).fill(`
    <div class="product-card">
      <div class="product-image loading-shimmer" style="height:220px;"></div>
      <div class="product-info">
        <div class="loading-shimmer" style="height:20px;width:80%;border-radius:8px;margin-bottom:8px;"></div>
        <div class="loading-shimmer" style="height:16px;width:60%;border-radius:8px;margin-bottom:16px;"></div>
        <div class="loading-shimmer" style="height:24px;width:40%;border-radius:8px;"></div>
      </div>
    </div>
  `).join('');

    try {
        const url = category === 'semua' ? '/api/products' : `/api/products?category=${category}`;
        const res = await fetch(url);
        const data = await res.json();

        if (!data.success) throw new Error('Failed');
        allProducts = data.data;

        // Small delay for animation effect
        await new Promise(r => setTimeout(r, 300));

        grid.innerHTML = allProducts.map((p, i) => `
      <div class="product-card tilt-card" style="animation: slideInUp 0.5s ease-out ${i * 0.08}s both;">
        <div class="product-image">
          <span class="product-badge ${p.category}">${p.category}</span>
          🐐
        </div>
        <div class="product-info">
          <h3>${p.name}</h3>
          <div class="product-meta">
            <span>🐑 ${p.breed}</span>
            <span>⚖️ ${p.weight}</span>
            <span>📅 ${p.age}</span>
          </div>
          <div class="product-price">${formatPrice(p.price)}</div>
          <div class="product-actions">
            <a href="/detail.html?id=${p.id}" class="btn btn-secondary" style="font-size:0.85rem;padding:10px 16px;">Detail</a>
            <button class="btn btn-primary" style="font-size:0.85rem;padding:10px 16px;" onclick="addToCartFromList(${p.id})">+ Keranjang</button>
          </div>
        </div>
      </div>
    `).join('');

        if (allProducts.length === 0) {
            grid.innerHTML = '<div style="text-align:center;padding:60px;grid-column:1/-1;"><p style="color:var(--text-light);font-size:1.1rem;">Belum ada produk dalam kategori ini.</p></div>';
        }
    } catch (e) {
        grid.innerHTML = '<div style="text-align:center;padding:60px;grid-column:1/-1;"><p style="color:#ef4444;">Gagal memuat produk. Silakan refresh halaman.</p></div>';
    }
}

async function addToCartFromList(productId) {
    try {
        await fetch('/api/cart', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'x-session-id': SESSION_ID },
            body: JSON.stringify({ productId })
        });
        showToast('Berhasil ditambahkan ke keranjang! 🐐');
        updateCartCount();
    } catch (e) {
        showToast('Gagal menambahkan ke keranjang');
    }
}

// Filter tabs
document.addEventListener('DOMContentLoaded', () => {
    const tabs = document.getElementById('filterTabs');
    if (!tabs) return;

    // Check URL query param for initial category
    const urlParams = new URLSearchParams(window.location.search);
    const catParam = urlParams.get('cat');

    if (catParam) {
        currentCategory = catParam;
        tabs.querySelectorAll('.filter-tab').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.category === catParam);
        });
    }

    loadProducts(currentCategory);

    tabs.addEventListener('click', (e) => {
        const tab = e.target.closest('.filter-tab');
        if (!tab) return;
        tabs.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        currentCategory = tab.dataset.category;
        loadProducts(currentCategory);
    });
});
