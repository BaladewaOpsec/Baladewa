/* Interaksi umum — Baladewa Dept */
(() => {
  'use strict';

  // Semua link yang membuka tab baru wajib memakai rel="noopener noreferrer"
  document.querySelectorAll('a[target="_blank"]').forEach((link) => {
    link.rel = 'noopener noreferrer';
  });

  // Di halaman Home, klik "Home" di navbar = scroll halus ke atas (tanpa reload)
  const currentLink = document.querySelector('nav a[aria-current="page"]');
  if (currentLink && currentLink.getAttribute('href') === 'index.html') {
    currentLink.addEventListener('click', (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Gambar dengan atribut data-placeholder: jika file belum ada, sembunyikan gambarnya
  // supaya kotak placeholder di belakangnya tetap tampil bersih.
  // Begitu file diletakkan di folder assets, gambar langsung muncul.
  const hideIfMissing = (img) => img.classList.add('hidden');
  document.querySelectorAll('img[data-placeholder]').forEach((img) => {
    if (img.complete && img.naturalWidth === 0) hideIfMissing(img); // sudah gagal sebelum script jalan
    img.addEventListener('error', () => hideIfMissing(img));
  });

  // Gambar lain: beri peringatan di console jika tidak ditemukan (mis. folder assets belum terisi)
  document.querySelectorAll('img:not([data-placeholder])').forEach((img) => {
    img.addEventListener('error', () => {
      console.warn(`Gambar tidak ditemukan: ${img.getAttribute('src')}`);
    });
  });

  // Efek muncul saat digulir: elemen [data-scroll-reveal] memudar masuk ketika terlihat di layar.
  const revealItems = document.querySelectorAll('[data-scroll-reveal]');
  if (revealItems.length) {
    if (!('IntersectionObserver' in window)) {
      return; // browser lama: biarkan semua konten tampil biasa
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    );
    revealItems.forEach((el) => {
      el.classList.add('scroll-reveal');
      observer.observe(el);
    });
  }
})();
