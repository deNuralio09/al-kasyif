/* =========================================================
   AL-KASYIF GALLERY — main.js
   Berisi:
   1) Data galeri (GANTI DI SINI untuk ubah foto pameran)
   2) Fungsi render grid galeri (dipakai di index.html & gallery.html)
   3) Lightbox (buka gambar besar + navigasi)
   4) Toggle tema gelap/terang (tersimpan di localStorage)
   5) Toggle menu mobile
   ========================================================= */

/* ---------------------------------------------------------
   1) DATA GALERI — INI YANG PALING SERING DIUBAH USER.
   Setiap item = satu karya/foto pameran.
   - img     : path file gambar (taruh file asli di assets/img/)
   - title   : judul karya
   - medium  : keterangan singkat (media, tahun, dll.)
   - no      : nomor urut label pameran (format bebas, mis. "NO. 01")
--------------------------------------------------------- */
const GALLERY_DATA = [
  {
    no: "N.ILHAM",
    img: "assets/img/batik-hp-ilham.jpg",
    title: "Sentuhan Batik",
    medium: "Batik tulis, 2026"
  },
  {
    no: "RIDHO.A.A",
    img: "assets/img/merak-ridho2.jpg",
    title: "Keindahanya Merak",
    medium: "Crayon di kertas, 2026"
  },
  {
    no: "RISKA.R.B",
    img: "assets/img/lks-ls.jpg",
    title: "Pantulan Aurora",
    medium: "Crayon di kertas, 2026"
  },
  {
    no: "RISKA.R.B",
    img: "assets/img/lks-ls3.jpg",
    title: "dinginnya malam",
    medium: "Crayon di kertas, 2026"
  }, 
  {
    no: "RISKA.R.B",
    img: "assets/img/lks-ls4.jpg",
    title: "Bayang Raja Ampat",
    medium: "Crayon di kertas, 2026"
  },
  {
    no: "RISKA.R.B",
    img: "assets/img/lks-ls2.jpg",
    title: "Diam yang Bicara",
    medium: "Crayon di kertas, 2026"
  },
  {
    no: "RIDHO.A.A",
    img: "assets/img/merak-ridho.jpg",
    title: "Diatas Jendela",
    medium: "Crayon di kertas, 2026"
  },
  {
    no: "RIDHO.A.A",
    img: "assets/img/merak-ridho3.jpg",
    title: "Sang Kembar",
    medium: "Crayon di kertas, 2026"
  },
  {
    no: "N.ILHAM",
    img: "assets/img/merak-ilham.jpg",
    title: "Sang Jelita",
    medium: "Crayon di kertas, 2026"
  },
  {
    no: "N.ILHAM",
    img: "assets/img/batik-hp-ilham2.jpg",
    title: "Batik Nusantara",
    medium: "Batik Tulis, 2026"
  },
  {
    no: "Zuzi.L.S",
    img: "assets/img/batik-hp-lh.jpg",
    title: "Wayang Batik",
    medium: "Batik Tulis, 2026"
  },
  {
    no: "Zuzi.L.S",
    img: "assets/img/batik-hp-lh2.jpg",
    title: "Tumbuhnya Batik",
    medium: "Batik Tulis, 2026"
  },
  {
    no: "Zuzi.L.S",
    img: "assets/img/batik-hp-ridho.jpg",
    title: "Jarit Batik",
    medium: "Batik Tulis, 2026"  
  },
  {
    no: "Ridho.A.A",
    img: "assets/img/batik-hp-ridho2.jpg",
    title: "Batik Nusantara",
    medium: "Batik Tulis, 2026"
  },
  {
    no: "Ridho.A.A",
    img: "assets/img/batik-hp-ridho3.jpg",
    title: "Batik Nusantara",
    medium: "Batik Tulis, 2026"
  },
  {
    no: "Hasan",
    img: "assets/img/kal-hp-segi3.jpg",
    title: "Segi dari 33x",
    medium: "Crayon di kertas, 2026"
  },
  {
    no: "Hasan",
    img: "assets/img/kal-burung.jpg",
    title: "Burung",
    medium: "Crayon di kertas, 2026"
  },
  {
    no: "Hasan",
    img: "assets/img/kal-flamingo.jpg",
    title: "Flamingo",
    medium: "Crayon di kertas, 2026"
  },
  {
    no: "Hasan",
    img: "assets/img/kal-ikan.jpg",
    title: "Didunia Bawah Laut",
    medium: "Crayon di kertas, 2026"
  },
  {
    no: "Hasan",
    img: "assets/img/kal-Tughra.jpg",
    title: "kilasbalik Ottoman",
    medium: "Crayon di kertas, 2026"
  },

];

/* ---------------------------------------------------------
   2) RENDER GRID GALERI
   Mencari elemen dengan id="gallery-grid" lalu mengisi kartu
   secara otomatis dari GALLERY_DATA. Dipakai di:
   - index.html  -> hanya menampilkan sejumlah item (highlight)
   - gallery.html -> menampilkan semua item
--------------------------------------------------------- */
function renderGallery(containerId, limit) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const data = limit ? GALLERY_DATA.slice(0, limit) : GALLERY_DATA;

  container.innerHTML = data.map((item, index) => `
    <figure class="exhibit" data-index="${index}" tabindex="0" role="button"
            aria-label="Buka karya ${item.title}">
      <div class="thumb-wrap">
        <img src="${item.img}" alt="${item.title}" loading="lazy">
      </div>
      <figcaption class="label">
        <span class="no">${item.no}</span>
        <span class="title">${item.title}</span>
      </figcaption>
    </figure>
  `).join("");

  // Setiap kartu bisa dibuka lewat klik atau tombol Enter/Spasi (aksesibilitas)
  container.querySelectorAll(".exhibit").forEach((el) => {
    el.addEventListener("click", () => openLightbox(Number(el.dataset.index)));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(Number(el.dataset.index));
      }
    });
  });
}

/* ---------------------------------------------------------
   3) LIGHTBOX
--------------------------------------------------------- */
let currentIndex = 0;

function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  document.getElementById("lightbox").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  document.getElementById("lightbox").classList.remove("open");
  document.body.style.overflow = "";
}

function updateLightbox() {
  const item = GALLERY_DATA[currentIndex];
  if (!item) return;
  document.getElementById("lightbox-img").src = item.img;
  document.getElementById("lightbox-img").alt = item.title;
  document.getElementById("lightbox-no").textContent = item.no;
  document.getElementById("lightbox-title").textContent = item.title;
  document.getElementById("lightbox-medium").textContent = item.medium;
}

function nextImage() {
  currentIndex = (currentIndex + 1) % GALLERY_DATA.length;
  updateLightbox();
}

function prevImage() {
  currentIndex = (currentIndex - 1 + GALLERY_DATA.length) % GALLERY_DATA.length;
  updateLightbox();
}

function initLightboxControls() {
  const closeBtn = document.getElementById("lightbox-close");
  const nextBtn = document.getElementById("lightbox-next");
  const prevBtn = document.getElementById("lightbox-prev");
  const overlay = document.getElementById("lightbox");

  if (!overlay) return;

  closeBtn.addEventListener("click", closeLightbox);
  nextBtn.addEventListener("click", nextImage);
  prevBtn.addEventListener("click", prevImage);

  // Klik area gelap di luar gambar juga menutup lightbox
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closeLightbox();
  });

  // Navigasi keyboard: Esc menutup, panah kiri/kanan pindah gambar
  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
  });
}

/* ---------------------------------------------------------
   4) TOGGLE TEMA GELAP / TERANG
   - Disimpan di localStorage supaya pilihan pengunjung diingat.
   - Atribut data-theme diletakkan di <html>, dibaca oleh style.css
--------------------------------------------------------- */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById("theme-toggle");
  if (!toggleBtn) return;

  const saved = localStorage.getItem("kasyif-theme");
  if (saved) {
    root.setAttribute("data-theme", saved);
  }
  updateToggleLabel();

  toggleBtn.addEventListener("click", () => {
    const isLight = root.getAttribute("data-theme") === "light";
    const next = isLight ? "dark" : "light";

    if (next === "dark") {
      root.removeAttribute("data-theme"); // dark = default, tanpa atribut
    } else {
      root.setAttribute("data-theme", "light");
    }

    localStorage.setItem("kasyif-theme", next);
    updateToggleLabel();
  });

  function updateToggleLabel() {
    const isLight = root.getAttribute("data-theme") === "light";
    toggleBtn.querySelector(".icon").textContent = isLight ? "☀" : "☾";
    toggleBtn.querySelector(".label").textContent = isLight ? "Mode Terang" : "Mode Gelap";
  }
}

/* ---------------------------------------------------------
   5) MENU MOBILE
--------------------------------------------------------- */
function initMobileNav() {
  const btn = document.getElementById("nav-toggle");
  const links = document.getElementById("nav-links");
  if (!btn || !links) return;

  btn.addEventListener("click", () => {
    links.classList.toggle("open");
    const expanded = links.classList.contains("open");
    btn.setAttribute("aria-expanded", String(expanded));
  });
}

/* ---------------------------------------------------------
   INISIALISASI SAAT HALAMAN DIMUAT
--------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileNav();
  initLightboxControls();

  // index.html menampilkan 3 karya pilihan, gallery.html menampilkan semua
  renderGallery("gallery-grid-home", 3);
  renderGallery("gallery-grid-full", null);
});
