/**
 * Mega Kitchen Set - Main JavaScript
 *
 * Semua pengaturan penting ada di CONFIG agar mudah diubah.
 */

const CONFIG = {
  whatsappNumber: "6285716021098",
  defaultMessage:
    "Halo Mega Kitchen Set, saya ingin konsultasi mengenai pembuatan interior.",
};

/** Buka WhatsApp dengan pesan yang sudah disiapkan. */
function openWhatsApp(message = CONFIG.defaultMessage) {
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}

/** Pasang semua tombol dengan atribut data-wa. */
document.querySelectorAll("[data-wa]").forEach((element) => {
  element.addEventListener("click", (event) => {
    event.preventDefault();
    openWhatsApp(element.dataset.wa);
  });
});

/** Mobile navigation. */
const menuButton = document.querySelector(".hamb");
const menu = document.querySelector(".menu");

if (menuButton && menu) {
  menuButton.setAttribute("aria-expanded", "false");

  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  // Tutup menu setelah pengunjung memilih halaman.
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

/** Portfolio lightbox / gallery modal. */
const galleryModal = document.querySelector(".gallery-modal");

if (galleryModal) {
  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const image = item.querySelector("img");
      const modalImage = galleryModal.querySelector("img");

      if (!image || !modalImage) return;

      modalImage.src = image.src;
      modalImage.alt = image.alt;
      galleryModal.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  });

  galleryModal.addEventListener("click", (event) => {
    if (event.target === galleryModal || event.target.matches("button")) {
      galleryModal.classList.remove("open");
      document.body.style.overflow = "";
    }
  });
}

/** Form konsultasi WhatsApp. */
const whatsappForm = document.querySelector("#waForm");

if (whatsappForm) {
  whatsappForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(whatsappForm);
    const message = [
      "Halo Mega Kitchen Set, saya ingin konsultasi.",
      `Nama: ${data.get("nama") || "-"}`,
      `WhatsApp: ${data.get("telepon") || "-"}`,
      `Layanan: ${data.get("layanan") || "-"}`,
      `Lokasi: ${data.get("lokasi") || "-"}`,
      `Keterangan: ${data.get("pesan") || "-"}`,
    ].join("\n");

    openWhatsApp(message);
  });
}

/** Tahun copyright otomatis. */
document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = new Date().getFullYear();
});
