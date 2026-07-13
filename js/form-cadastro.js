/* =========================================================
   Mundo Tênis — Formulário de cadastro + cupom
   Segmento: máscaras, validação, ViaCEP, geração de cupom
   ========================================================= */

function onlyDigits(value) {
  return value.replace(/\D/g, "");
}

function maskCPF(value) {
  const d = onlyDigits(value).slice(0, 11);
  return d
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function maskPhone(value) {
  const d = onlyDigits(value).slice(0, 11);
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
  const d = onlyDigits(value).slice(0, 8);
  return d.replace(/(\d{5})(\d)/, "$1-$2");
}

function isValidCPF(cpf) {
  const str = onlyDigits(cpf);
  if (str.length !== 11 || /^(\d)\1+$/.test(str)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i += 1) sum += Number(str[i]) * (10 - i);
  let rest = (sum * 10) % 11;
  if (rest === 10) rest = 0;
  if (rest !== Number(str[9])) return false;

  sum = 0;
  for (let i = 0; i < 10; i += 1) sum += Number(str[i]) * (11 - i);
  rest = (sum * 10) % 11;
  if (rest === 10) rest = 0;
  return rest === Number(str[10]);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function generateCoupon() {
  const chunk = Math.random().toString(36).slice(2, 6).toUpperCase();
  const year = new Date().getFullYear().toString().slice(-2);
  return `MT-${year}${chunk}`;
}

function setFieldState(group, valid) {
  const input = group.querySelector(".form-control, input[type='checkbox']");
  group.classList.toggle("has-error", !valid);
  if (input && input.classList.contains("form-control")) {
    input.classList.toggle("is-invalid", !valid);
    input.classList.toggle("is-valid", valid);
  }
}

async function lookupCEP(cep, form) {
  const digits = onlyDigits(cep);
  if (digits.length !== 8) return;

  try {
    const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
    const data = await res.json();
    if (data.erro) return;

    form.rua.value = data.logradouro || form.rua.value;
    form.bairro.value = data.bairro || form.bairro.value;
    form.cidade.value = data.localidade || form.cidade.value;
    form.estado.value = data.uf || form.estado.value;
  } catch {
    /* silencioso: usuário preenche manualmente */
  }
}

export function initCadastroForm() {
  const form = document.querySelector("[data-cadastro-form]");
  if (!form) return;

  const success = document.getElementById("form-success");
  const formView = document.getElementById("form-view");

  form.querySelectorAll("[data-mask]").forEach((input) => {
    input.addEventListener("input", () => {
      const type = input.dataset.mask;
      if (type === "cpf") input.value = maskCPF(input.value);
      if (type === "phone") input.value = maskPhone(input.value);
      if (type === "cep") input.value = maskCEP(input.value);
    });
  });

  const cepInput = form.querySelector("#cep");
  if (cepInput) {
    cepInput.addEventListener("blur", () => lookupCEP(cepInput.value, form));
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const checks = [
      ["nome", (v) => v.trim().length >= 3],
      ["email", isValidEmail],
      ["telefone", (v) => onlyDigits(v).length >= 10],
      ["cpf", isValidCPF],
      ["nascimento", (v) => Boolean(v)],
      ["tamanho", (v) => Boolean(v)],
      ["estilo", (v) => Boolean(v)],
      ["cep", (v) => onlyDigits(v).length === 8],
      ["rua", (v) => v.trim().length > 0],
      ["numero", (v) => v.trim().length > 0],
      ["bairro", (v) => v.trim().length > 0],
      ["cidade", (v) => v.trim().length > 0],
      ["estado", (v) => Boolean(v)],
    ];

    let ok = true;
    checks.forEach(([name, validate]) => {
      const field = form.elements[name];
      const group = field.closest(".form-group");
      const valid = validate(field.value);
      if (group) setFieldState(group, valid);
      if (!valid) ok = false;
    });

    const termos = form.elements.termos;
    const termosRow = termos.closest(".checkbox-row");
    if (!termos.checked) {
      ok = false;
      if (termosRow) termosRow.style.outline = "1px solid #e74c3c";
    } else if (termosRow) {
      termosRow.style.outline = "";
    }

    if (!ok) {
      const firstError = form.querySelector(".has-error, .is-invalid");
      firstError?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const coupon = generateCoupon();
    const payload = {
      ...Object.fromEntries(new FormData(form).entries()),
      cupom: coupon,
      concorrer: form.elements.concorrer.checked,
      newsletter: form.elements.newsletter.checked,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem("mundoTenisCadastro", JSON.stringify(payload));

    if (formView) formView.style.display = "none";
    if (success) {
      success.classList.add("is-visible");
      const nameEl = success.querySelector("[data-success-name]");
      const couponEl = success.querySelector("[data-coupon-code]");
      if (nameEl) nameEl.textContent = form.elements.nome.value.split(" ")[0];
      if (couponEl) couponEl.textContent = coupon;
      success.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}
