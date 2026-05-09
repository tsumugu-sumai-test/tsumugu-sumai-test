const header = document.querySelector("[data-header]");
const navToggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");
const topButton = document.querySelector("[data-top-button]");
const form = document.querySelector("[data-contact-form]");
const formMessage = document.querySelector("[data-form-message]");
const revealItems = document.querySelectorAll(".reveal");

const updateChrome = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
  topButton.classList.toggle("is-visible", window.scrollY > 520);
};

updateChrome();
window.addEventListener("scroll", updateChrome, { passive: true });

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  header.classList.toggle("is-open", open);
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "メニューを閉じる" : "メニューを開く");
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("is-open");
    header.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
});

topButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

revealItems.forEach((item) => observer.observe(item));

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get("name") || "お客様";
  formMessage.textContent = `${name}、ご相談内容を確認しました。公開時は送信先メールまたはフォーム機能に接続してください。`;
});
