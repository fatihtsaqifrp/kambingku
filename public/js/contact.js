// ============================================================
// KambingKu - Contact Page JS
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '⏳ Mengirim...';
        submitBtn.disabled = true;

        const formData = {
            name: form.name.value.trim(),
            phone: form.phone.value.trim(),
            email: form.email.value.trim(),
            message: form.message.value.trim()
        };

        // Validation
        if (!formData.name || !formData.phone || !formData.message) {
            showToast('Mohon isi semua field yang wajib (*)');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
            return;
        }

        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (data.success) {
                showToast('Pesan berhasil dikirim! Kami akan segera menghubungi Anda. ✅');
                form.reset();
            } else {
                showToast(data.message || 'Gagal mengirim pesan');
            }
        } catch (err) {
            showToast('Terjadi kesalahan. Silakan coba lagi.');
        }

        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
});
