/* =========================================================
   Mundo Tênis — JS Entry
   Segmento: inicialização dos módulos da interface
   ========================================================= */

import { initHeader } from "./navigation.js";
import { initReveal } from "./reveal.js";
import { initCatalogFilters } from "./catalog.js";
import { initCadastroForm } from "./form-cadastro.js";

document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initReveal();
  initCatalogFilters();
  initCadastroForm();
});
