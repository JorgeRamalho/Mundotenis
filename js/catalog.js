/* =========================================================
   Mundo Tênis — Catálogo
   Segmento: filtros responsivos de produtos
   ========================================================= */

export function initCatalogFilters() {
  const bar = document.querySelector("[data-filters]");
  const catalog = document.querySelector("[data-catalog]");
  if (!bar || !catalog) return;

  const chips = bar.querySelectorAll("[data-filter]");
  const products = catalog.querySelectorAll(".product");

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const filter = chip.dataset.filter;

      chips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");

      products.forEach((product) => {
        const origin = product.dataset.origin;
        const style = product.dataset.style;
        const show =
          filter === "all" || filter === origin || filter === style;

        product.style.display = show ? "" : "none";
      });
    });
  });
}
