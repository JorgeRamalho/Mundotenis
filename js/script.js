/* =========================================================
   Mundo Tênis — script.js (bundle sem ES modules)
   Compatível com Live Server / caminhos com espaços
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Header / menu ---------- */
  function initHeader() {
    var header = document.querySelector("[data-header]");
    var toggle = document.querySelector("[data-nav-toggle]");
    var nav = document.querySelector("[data-nav]");

    if (!header) return;

    function onScroll() {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (toggle && nav) {
      function setNavOpen(open) {
        nav.classList.toggle("is-open", open);
        toggle.setAttribute("aria-expanded", String(open));
        var label = toggle.querySelector(".sr-only");
        if (label) {
          label.textContent = open ? "Fechar menu" : "Abrir menu";
        }
        if (open) {
          nav.removeAttribute("inert");
        } else {
          nav.setAttribute("inert", "");
        }
      }

      setNavOpen(false);

      toggle.addEventListener("click", function () {
        setNavOpen(!nav.classList.contains("is-open"));
      });

      nav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
          setNavOpen(false);
        });
      });
    }
  }

  /* ---------- Reveal ---------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;

    function showIfInView(el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add("is-visible");
      }
    }

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
    );

    items.forEach(function (el) {
      observer.observe(el);
      showIfInView(el);
    });

    document.documentElement.classList.add("js-ready");
  }

  /* ---------- Catálogo ---------- */
  function initCatalogFilters() {
    var bar = document.querySelector("[data-filters]");
    var catalog = document.querySelector("[data-catalog]");
    if (!bar || !catalog) return;

    var chips = bar.querySelectorAll("[data-filter]");
    var products = catalog.querySelectorAll(".product");

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var filter = chip.getAttribute("data-filter");

        chips.forEach(function (c) {
          c.classList.remove("is-active");
        });
        chip.classList.add("is-active");

        products.forEach(function (product) {
          var origin = product.getAttribute("data-origin");
          var style = product.getAttribute("data-style");
          var show =
            filter === "all" || filter === origin || filter === style;
          product.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* ---------- Formulário ---------- */
  function onlyDigits(value) {
    return String(value).replace(/\D/g, "");
  }

  function maskCPF(value) {
    var d = onlyDigits(value).slice(0, 11);
    return d
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }

  function maskPhone(value) {
    var d = onlyDigits(value).slice(0, 11);
    if (d.length <= 10) {
      return d
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{4})(\d)/, "$1-$2");
    }
    return d
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{5})(\d)/, "$1-$2");
  }

  function maskCEP(value) {
    var d = onlyDigits(value).slice(0, 8);
    return d.replace(/(\d{5})(\d)/, "$1-$2");
  }

  function isValidCPF(cpf) {
    var str = onlyDigits(cpf);
    if (str.length !== 11 || /^(\d)\1+$/.test(str)) return false;

    var sum = 0;
    var i;
    var rest;

    for (i = 0; i < 9; i += 1) sum += Number(str[i]) * (10 - i);
    rest = (sum * 10) % 11;
    if (rest === 10) rest = 0;
    if (rest !== Number(str[9])) return false;

    sum = 0;
    for (i = 0; i < 10; i += 1) sum += Number(str[i]) * (11 - i);
    rest = (sum * 10) % 11;
    if (rest === 10) rest = 0;
    return rest === Number(str[10]);
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function generateCoupon() {
    var chunk = Math.random().toString(36).slice(2, 6).toUpperCase();
    var year = String(new Date().getFullYear()).slice(-2);
    return "MT-" + year + chunk;
  }

  function setFieldState(group, valid) {
    var input = group.querySelector(".form-control, input[type='checkbox']");
    group.classList.toggle("has-error", !valid);
    if (input && input.classList.contains("form-control")) {
      input.classList.toggle("is-invalid", !valid);
      input.classList.toggle("is-valid", valid);
    }
  }

  function lookupCEP(cep, form) {
    var digits = onlyDigits(cep);
    if (digits.length !== 8) return;

    fetch("https://viacep.com.br/ws/" + digits + "/json/")
      .then(function (res) {
        return res.json();
      })
      .then(function (data) {
        if (data.erro) return;
        if (data.logradouro) form.rua.value = data.logradouro;
        if (data.bairro) form.bairro.value = data.bairro;
        if (data.localidade) form.cidade.value = data.localidade;
        if (data.uf) form.estado.value = data.uf;
      })
      .catch(function () {});
  }

  function initCadastroForm() {
    var form = document.querySelector("[data-cadastro-form]");
    if (!form) return;

    var success = document.getElementById("form-success");
    var formView = document.getElementById("form-view");

    form.querySelectorAll("[data-mask]").forEach(function (input) {
      input.addEventListener("input", function () {
        var type = input.getAttribute("data-mask");
        if (type === "cpf") input.value = maskCPF(input.value);
        if (type === "phone") input.value = maskPhone(input.value);
        if (type === "cep") input.value = maskCEP(input.value);
      });
    });

    var cepInput = form.querySelector("#cep");
    if (cepInput) {
      cepInput.addEventListener("blur", function () {
        lookupCEP(cepInput.value, form);
      });
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var checks = [
        ["nome", function (v) { return v.trim().length >= 3; }],
        ["email", isValidEmail],
        ["telefone", function (v) { return onlyDigits(v).length >= 10; }],
        ["cpf", isValidCPF],
        ["nascimento", function (v) { return Boolean(v); }],
        ["tamanho", function (v) { return Boolean(v); }],
        ["estilo", function (v) { return Boolean(v); }],
        ["cep", function (v) { return onlyDigits(v).length === 8; }],
        ["rua", function (v) { return v.trim().length > 0; }],
        ["numero", function (v) { return v.trim().length > 0; }],
        ["bairro", function (v) { return v.trim().length > 0; }],
        ["cidade", function (v) { return v.trim().length > 0; }],
        ["estado", function (v) { return Boolean(v); }],
      ];

      var ok = true;
      checks.forEach(function (item) {
        var name = item[0];
        var validate = item[1];
        var field = form.elements[name];
        var group = field.closest(".form-group");
        var valid = validate(field.value);
        if (group) setFieldState(group, valid);
        if (!valid) ok = false;
      });

      var termos = form.elements.termos;
      var termosRow = termos.closest(".checkbox-row");
      if (!termos.checked) {
        ok = false;
        if (termosRow) termosRow.style.outline = "1px solid #e74c3c";
      } else if (termosRow) {
        termosRow.style.outline = "";
      }

      if (!ok) {
        var firstError = form.querySelector(".has-error, .is-invalid");
        if (firstError) {
          firstError.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }

      var coupon = generateCoupon();
      var payload = {};
      var formData = new FormData(form);
      formData.forEach(function (value, key) {
        payload[key] = value;
      });
      payload.cupom = coupon;
      payload.concorrer = form.elements.concorrer.checked;
      payload.newsletter = form.elements.newsletter.checked;
      payload.createdAt = new Date().toISOString();

      try {
        localStorage.setItem("mundoTenisCadastro", JSON.stringify(payload));
      } catch (e) {}

      if (formView) formView.style.display = "none";
      if (success) {
        success.classList.add("is-visible");
        var nameEl = success.querySelector("[data-success-name]");
        var couponEl = success.querySelector("[data-coupon-code]");
        if (nameEl) {
          nameEl.textContent = form.elements.nome.value.split(" ")[0];
        }
        if (couponEl) couponEl.textContent = coupon;
        success.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }

  /* ---------- Hero slideshow ---------- */
  function initHeroSlider() {
    var hero = document.querySelector("[data-hero]");
    if (!hero) return;

    var slides = hero.querySelectorAll(".hero__slide");
    var brandEl = hero.querySelector("[data-hero-brand]");
    var dotsWrap = hero.querySelector("[data-hero-dots]");
    var prevBtn = hero.querySelector("[data-hero-prev]");
    var nextBtn = hero.querySelector("[data-hero-next]");
    if (!slides.length) return;

    var index = 0;
    var timer = null;
    var delay = 5000;
    var reduceMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function goTo(next) {
      slides[index].classList.remove("is-active");
      if (dotsWrap && dotsWrap.children[index]) {
        dotsWrap.children[index].classList.remove("is-active");
      }

      index = (next + slides.length) % slides.length;

      slides[index].classList.add("is-active");
      if (dotsWrap && dotsWrap.children[index]) {
        dotsWrap.children[index].classList.add("is-active");
      }
      if (brandEl) {
        brandEl.textContent = slides[index].getAttribute("data-brand") || "";
      }
    }

    function start() {
      if (reduceMotion || slides.length < 2) return;
      stop();
      timer = window.setInterval(function () {
        goTo(index + 1);
      }, delay);
    }

    function stop() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    if (dotsWrap) {
      slides.forEach(function (_slide, i) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.className = "hero__dot" + (i === 0 ? " is-active" : "");
        dot.setAttribute("aria-label", "Ir para foto " + (i + 1));
        dot.addEventListener("click", function () {
          goTo(i);
          start();
        });
        dotsWrap.appendChild(dot);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo(index - 1);
        start();
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo(index + 1);
        start();
      });
    }

    hero.addEventListener("mouseenter", stop);
    hero.addEventListener("mouseleave", start);
    start();
  }

  document.addEventListener("DOMContentLoaded", function () {
    initHeader();
    initReveal();
    initCatalogFilters();
    initCadastroForm();
    initHeroSlider();
  });
})();
