// ============================================================
// KambingKu - Cart Page JS
// ============================================================

async function loadCart() {
    try {
        const res = await fetch('/api/cart', {
            headers: { 'x-session-id': SESSION_ID }
        });
        const data = await res.json();

        const cartEmpty = document.getElementById('cartEmpty');
        const cartContent = document.getElementById('cartContent');
        const cartItems = document.getElementById('cartItems');

        if (!data.success || data.data.length === 0) {
            cartEmpty.style.display = 'block';
            cartContent.style.display = 'none';
            return;
        }

        cartEmpty.style.display = 'none';
        cartContent.style.display = 'block';

        let total = 0;
        cartItems.innerHTML = data.data.map((item, i) => {
            if (!item.product) return '';
            const itemTotal = item.product.price * item.quantity;
            total += itemTotal;
            return `
        <div class="cart-item" style="animation: slideInUp 0.4s ease-out ${i * 0.1}s both;">
          <div class="cart-item-image">🐐</div>
          <div class="cart-item-info">
            <h3>${item.product.name}</h3>
            <span class="cart-item-breed">${item.product.breed} · ${item.product.weight}</span>
          </div>
          <div class="cart-item-qty">
            <button class="qty-btn" onclick="updateQty(${item.id}, ${item.quantity - 1})">−</button>
            <span style="font-weight:700;min-width:24px;text-align:center;">${item.quantity}</span>
            <button class="qty-btn" onclick="updateQty(${item.id}, ${item.quantity + 1})">+</button>
          </div>
          <div class="cart-item-price">${formatPrice(itemTotal)}</div>
          <button class="cart-item-remove" onclick="removeItem(${item.id})">✕ Hapus</button>
        </div>
      `;
        }).join('');

        document.getElementById('subtotal').textContent = formatPrice(total);
        document.getElementById('totalPrice').textContent = formatPrice(total);
    } catch (e) {
        console.error('Error loading cart:', e);
    }
}

async function updateQty(itemId, newQty) {
    if (newQty < 1) {
        removeItem(itemId);
        return;
    }
    try {
        await fetch(`/api/cart/${itemId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json', 'x-session-id': SESSION_ID },
            body: JSON.stringify({ quantity: newQty })
        });
        loadCart();
        updateCartCount();
    } catch (e) {
        showToast('Gagal update jumlah');
    }
}

async function removeItem(itemId) {
    try {
        await fetch(`/api/cart/${itemId}`, {
            method: 'DELETE',
            headers: { 'x-session-id': SESSION_ID }
        });
        showToast('Item dihapus dari keranjang');
        loadCart();
        updateCartCount();
    } catch (e) {
        showToast('Gagal menghapus item');
    }
}

function checkout() {
    const total = document.getElementById('totalPrice').textContent;
    const msg = `Halo KambingKu! Saya ingin checkout pesanan dengan total ${total}. Mohon informasi lebih lanjut.`;
    window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`, '_blank');
}

document.addEventListener('DOMContentLoaded', loadCart);
