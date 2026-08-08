/* =========================================================
   Mundo Tênis — Navegação
   Segmento: header sticky + menu mobile
   ========================================================= */

export function initHeader() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");

  if (!header) return;

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  if (toggle && nav) {
    const setNavOpen = (open) => {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      const label = toggle.querySelector(".sr-only");
      if (label) {
        label.textContent = open ? "Fechar menu" : "Abrir menu";
      }
      if (open) {
        nav.removeAttribute("inert");
      } else {
        nav.setAttribute("inert", "");
      }
    };

    setNavOpen(false);

    toggle.addEventListener("click", () => {
      setNavOpen(!nav.classList.contains("is-open"));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        setNavOpen(false);
      });
    });
  }
}
