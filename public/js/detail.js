// ============================================================
// KambingKu - Detail Page JS
// ============================================================

async function loadDetail() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (!id) {
        window.location.href = '/katalog.html';
        return;
    }

    try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        if (!data.success) throw new Error('Not found');

        const p = data.data;
        document.getElementById('detailTitle').textContent = p.name;
        document.title = `${p.name} - KambingKu`;

        document.getElementById('detailContent').innerHTML = `
      <div class="detail-image animate-left" style="animation:fadeInLeft 0.6s ease-out both;">🐐</div>
      <div class="detail-info animate-right" style="animation:fadeInRight 0.6s ease-out 0.2s both;">
        <span class="product-badge ${p.category}" style="position:static;margin-bottom:16px;display:inline-block;">${p.category.toUpperCase()}</span>
        <h1>${p.name}</h1>
        <p class="detail-breed">Ras: ${p.breed}</p>
        <div class="detail-price">${formatPrice(p.price)}</div>
        <div class="detail-specs">
          <div class="detail-spec">
            <div class="spec-label">Usia</div>
            <div class="spec-value">📅 ${p.age}</div>
          </div>
          <div class="detail-spec">
            <div class="spec-label">Berat</div>
            <div class="spec-value">⚖️ ${p.weight}</div>
          </div>
          <div class="detail-spec">
            <div class="spec-label">Kategori</div>
            <div class="spec-value">🏷️ ${p.category.charAt(0).toUpperCase() + p.category.slice(1)}</div>
          </div>
          <div class="detail-spec">
            <div class="spec-label">Ras</div>
            <div class="spec-value">🐑 ${p.breed}</div>
          </div>
        </div>
        <p class="detail-description">${p.description}</p>
        <div class="detail-features">
          ${p.features.map(f => `<span class="detail-feature">✓ ${f}</span>`).join('')}
        </div>
        <div style="display:flex;gap:12px;flex-wrap:wrap;">
          <button class="btn btn-primary" onclick="addToCartDetail(${p.id})">🛒 Tambah ke Keranjang</button>
          <a href="https://wa.me/6281234567890?text=Halo, saya tertarik dengan ${encodeURIComponent(p.name)} (${formatPrice(p.price)})" target="_blank" class="btn btn-gold">💬 Chat WhatsApp</a>
        </div>
      </div>
    `;
    } catch (e) {
        document.getElementById('detailContent').innerHTML = `
      <div style="text-align:center;padding:60px;grid-column:1/-1;">
        <p style="color:#ef4444;font-size:1.2rem;">Produk tidak ditemukan.</p>
        <a href="/katalog.html" class="btn btn-primary" style="margin-top:20px;">Kembali ke Katalog</a>
      </div>
    `;
    }
}

async function addToCartDetail(productId) {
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

document.addEventListener('DOMContentLoaded', loadDetail);
