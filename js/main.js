// 1. Header cuộn & Menu di động
const header = document.querySelector("header");
if (header) {
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

const mobileMenu = document.getElementById("mobile-menu");
const existingToggle = document.getElementById("menu-toggle");
const legacyNav = header && !mobileMenu ? header.querySelector("nav") : null;

if (existingToggle && mobileMenu) {
  const iconOpen = existingToggle.querySelector("[data-icon-open]");
  const iconClose = existingToggle.querySelector("[data-icon-close]");

  const setMenu = (open) => {
    mobileMenu.hidden = !open;
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-is-open", open);
    existingToggle.setAttribute("aria-expanded", String(open));
    existingToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    if (iconOpen) iconOpen.hidden = open;
    if (iconClose) iconClose.hidden = !open;
  };

  existingToggle.addEventListener("click", () => setMenu(mobileMenu.hidden));
  mobileMenu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileMenu.hidden) {
      setMenu(false);
      existingToggle.focus();
    }
  });
} else if (legacyNav) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "menu-toggle";
  btn.textContent = "☰";
  btn.setAttribute("aria-label", "Mở menu");
  btn.setAttribute("aria-expanded", "false");
  header.appendChild(btn);

  btn.addEventListener("click", () => {
    const open = legacyNav.classList.toggle("open");
    header.classList.toggle("menu-open", open);
    document.body.classList.toggle("menu-is-open", open);
    btn.textContent = open ? "✕" : "☰";
    btn.setAttribute("aria-expanded", String(open));
  });
}

// Đánh dấu trang đang xem trên menu
const cur = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("header a[href]").forEach((a) => {
  if (a.getAttribute("href") === cur) a.setAttribute("aria-current", "page");
});

// 2. Hiệu ứng hiện khối mượt khi cuộn (.reveal)
const reveals = document.querySelectorAll(".reveal");
if (reveals.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("is-visible"));
}

// 3. Trang chiến dịch: chỉ mở một mục "Chi tiết" mỗi lần, tự mở theo #hash
const ds = document.querySelectorAll(".campaign-details");
ds.forEach((d) =>
  d.addEventListener("toggle", () => {
    if (d.open) ds.forEach((o) => { if (o !== d) o.open = false; });
  })
);
if (location.hash) {
  try {
    const t = document.querySelector(location.hash + " .campaign-details");
    if (t) t.open = true;
  } catch (e) {}
}

// 4. Form đăng ký: chọn sẵn chiến dịch từ ?chien-dich=..., hiện thông báo thành công
const f = document.querySelector(".registration-form");
if (f) {
  const q = new URLSearchParams(location.search).get("chien-dich"),
        sel = f.querySelector("#chien-dich");
  if (q && sel) sel.value = q;
  const msg = document.createElement("p");
  msg.setAttribute("role", "status");
  msg.tabIndex = -1;
  f.appendChild(msg);
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = f.querySelector("#ho-ten").value.trim(),
          n = (+f.querySelector("#di-cung").value || 0) + 1;
    msg.className = "ok";
    msg.textContent = "Cảm ơn " + name + "! Xanh đã nhận đăng ký cho " + n + " người và sẽ liên hệ xác nhận trong vòng 24 giờ.";
    f.reset();
    msg.focus();
  });
}