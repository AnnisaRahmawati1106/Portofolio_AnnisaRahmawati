// Tahun pada footer diperbarui otomatis.
document.getElementById('year').textContent = new Date().getFullYear();

// Tutup menu navigasi mobile setelah tautan dipilih.
document.querySelectorAll('#navMenu .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const menu = document.getElementById('navMenu');
    if (menu.classList.contains('show')) bootstrap.Collapse.getOrCreateInstance(menu).hide();
  });
});

// Form kontak menyiapkan email melalui aplikasi email perangkat.
document.getElementById('contactForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();
  // Ganti alamat berikut dengan alamat email Annisa yang aktif.
  const destination = 'annisarahmawati98635@gmail.com';
  const subject = encodeURIComponent('Pesan dari Portfolio - ' + name);
  const body = encodeURIComponent('Nama: ' + name + '\nEmail: ' + email + '\n\nPesan:\n' + message);
  window.location.href = `mailto:${destination}?subject=${subject}&body=${body}`;
});
