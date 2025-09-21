document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const thanksMessage = document.getElementById("thanksMessage");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault(); // cegah reload halaman

      // tampilkan pesan terima kasih
      thanksMessage.style.display = "block";

      // reset form
      form.reset();

      // sembunyikan pesan lagi setelah 5 detik
      setTimeout(() => {
        thanksMessage.style.display = "none";
      }, 5000);
    });
  }

  // Modal logic (lightbox)
  const modal = document.getElementById("modal");
  const modalImg = document.getElementById("modalImg");
  const modalClose = document.getElementById("modalClose");

  if (modal && modalImg && modalClose) {
    document.querySelectorAll(".open-modal").forEach((btn) => {
      btn.addEventListener("click", () => {
        const src = btn.getAttribute("data-img") || btn.querySelector("img").src;
        modalImg.src = src;
        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
      });
    });

    modalClose.addEventListener("click", () => {
      modal.classList.remove("active");
      modal.setAttribute("aria-hidden", "true");
      modalImg.src = "";
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        modalImg.src = "";
      }
    });
  }

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href.length > 1) {
        const el = document.querySelector(href);
        if (el) {
          e.preventDefault();
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          history.replaceState(null, "", href);
        }
      }
    });
  });
});
