document.addEventListener("DOMContentLoaded", () => {
  /* 1. Header đổ bóng khi cuộn */
  const header = document.querySelector(".site-header, header");
  if (header) {
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* 2. Menu di động */
  const toggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  if (toggle && mobileMenu) {
    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isOpen));
      mobileMenu.hidden = isOpen;
      document.body.classList.toggle("menu-is-open", !isOpen);
      header?.classList.toggle("menu-open", !isOpen);
    });
  }

  /* 3. Hiệu ứng hiện dần khi cuộn trang */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* 4. Lightbox xem ảnh phóng to (detail.html) */
  const lightbox = document.querySelector(".lightbox");
  const lookButtons = Array.from(document.querySelectorAll(".look-open"));
  if (lightbox && lookButtons.length) {
    const imgEl = lightbox.querySelector(".lightbox-img");
    const titleEl = lightbox.querySelector(".lightbox-title");
    const descEl = lightbox.querySelector(".lightbox-desc");
    const counterEl = lightbox.querySelector(".lightbox-counter");
    let activeIdx = 0;

    const openLightbox = (idx) => {
      activeIdx = (idx + lookButtons.length) % lookButtons.length;
      const btn = lookButtons[activeIdx];
      if (imgEl) {
        imgEl.src = btn.dataset.src || "";
        imgEl.alt = btn.dataset.title || "";
      }
      if (titleEl) titleEl.textContent = btn.dataset.title || "";
      if (descEl) descEl.textContent = btn.dataset.desc || "";
      if (counterEl) counterEl.textContent = `${activeIdx + 1} / ${lookButtons.length}`;
      if (!lightbox.open) lightbox.showModal();
    };

    lookButtons.forEach((btn, i) => btn.addEventListener("click", () => openLightbox(i)));
    lightbox.querySelector(".lightbox-close")?.addEventListener("click", () => lightbox.close());
    lightbox.querySelector(".lightbox-prev")?.addEventListener("click", () => openLightbox(activeIdx - 1));
    lightbox.querySelector(".lightbox-next")?.addEventListener("click", () => openLightbox(activeIdx + 1));
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) lightbox.close();
    });
  }

  /* 5. Xử lý biểu mẫu đăng ký (contact.html) */
  const form = document.querySelector(".registration-form");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let msg = form.querySelector(".ok");
      if (!msg) {
        msg = document.createElement("p");
        msg.className = "ok";
        msg.setAttribute("role", "status");
        form.appendChild(msg);
      }
      msg.textContent = "Đã ghi nhận đăng ký tham gia! Xanh sẽ liên hệ xác nhận điểm hẹn trong vòng 24 giờ.";
      form.reset();
    });
  }
});
// Nút mũi tên lướt lên đầu trang trên Mobile
(() => {
  const btnTop = document.createElement("button");
  btnTop.type = "button";
  btnTop.className = "back-to-top";
  btnTop.setAttribute("aria-label", "Lên đầu trang");
  btnTop.innerHTML =
    '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(btnTop);

  const toggleBtnTop = () => {
    btnTop.classList.toggle("is-visible", window.scrollY > 300);
  };

  window.addEventListener("scroll", toggleBtnTop, { passive: true });
  toggleBtnTop();

  btnTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
})();