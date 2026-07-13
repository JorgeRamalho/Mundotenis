import { useState } from "react";
import { brandTokens } from "../styles/tokens.js";

function generateCoupon() {
  const chunk = Math.random().toString(36).slice(2, 6).toUpperCase();
  const year = new Date().getFullYear().toString().slice(-2);
  return `MT-${year}${chunk}`;
}

const initial = {
  nome: "",
  email: "",
  telefone: "",
  cpf: "",
  nascimento: "",
  tamanho: "",
  estilo: "",
  cep: "",
  rua: "",
  numero: "",
  bairro: "",
  cidade: "",
  estado: "",
  concorrer: true,
  newsletter: true,
  termos: false,
};

/**
 * Formulário de cadastro + cupom prêmio surpresa
 */
export function CadastroForm({ onSuccess }) {
  const [data, setData] = useState(initial);
  const [coupon, setCoupon] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const update = (field) => (event) => {
    const value =
      event.target.type === "checkbox"
        ? event.target.checked
        : event.target.value;
    setData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!data.nome || !data.email || !data.termos) {
      setError("Preencha os campos obrigatórios e aceite os termos.");
      return;
    }
    const code = generateCoupon();
    setCoupon(code);
    setDone(true);
    setError("");
    onSuccess?.({ ...data, cupom: code });
  };

  if (done) {
    return (
      <div style={{ textAlign: "center", color: brandTokens.colors.cloud }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🎉</div>
        <h2 style={{ fontFamily: brandTokens.fonts.display, color: "#fff" }}>
          Cadastro confirmado!
        </h2>
        <p style={{ margin: "12px 0 20px" }}>
          Olá, {data.nome.split(" ")[0]} — seu cupom está pronto.
        </p>
        <p
          style={{
            fontFamily: brandTokens.fonts.accent,
            fontSize: "1.75rem",
            letterSpacing: "0.18em",
            color: brandTokens.colors.lime,
          }}
        >
          {coupon}
        </p>
      </div>
    );
  }

  const fieldStyle = {
    width: "100%",
    minHeight: 48,
    padding: "0.75rem 1rem",
    borderRadius: 6,
    border: "1px solid rgba(255,255,255,.14)",
    background: "rgba(14,15,18,.65)",
    color: "#fff",
    marginBottom: 12,
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <h2
        style={{
          fontFamily: brandTokens.fonts.display,
          color: "#fff",
          marginBottom: 8,
        }}
      >
        Dados do cliente
      </h2>
      <p style={{ color: brandTokens.colors.mist, marginBottom: 20 }}>
        Cadastre-se e concorra ao prêmio surpresa com cupom.
      </p>

      {[
        ["nome", "Nome completo", "text"],
        ["email", "E-mail", "email"],
        ["telefone", "Telefone", "tel"],
        ["cpf", "CPF", "text"],
        ["nascimento", "Nascimento", "date"],
        ["cep", "CEP", "text"],
        ["rua", "Rua", "text"],
        ["numero", "Número", "text"],
        ["bairro", "Bairro", "text"],
        ["cidade", "Cidade", "text"],
        ["estado", "UF", "text"],
      ].map(([key, label, type]) => (
        <label key={key} style={{ display: "block", marginBottom: 4 }}>
          <span
            style={{
              display: "block",
              fontSize: 12,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
              color: brandTokens.colors.mist,
              marginBottom: 6,
            }}
          >
            {label}
          </span>
          <input
            style={fieldStyle}
            type={type}
            value={data[key]}
            onChange={update(key)}
            required={["nome", "email", "telefone", "cpf"].includes(key)}
          />
        </label>
      ))}

      <label style={{ display: "flex", gap: 10, marginBottom: 10, color: "#e8ebf0" }}>
        <input type="checkbox" checked={data.concorrer} onChange={update("concorrer")} />
        Quero concorrer ao prêmio surpresa
      </label>
      <label style={{ display: "flex", gap: 10, marginBottom: 10, color: "#e8ebf0" }}>
        <input type="checkbox" checked={data.newsletter} onChange={update("newsletter")} />
        Quero receber novidades
      </label>
      <label style={{ display: "flex", gap: 10, marginBottom: 16, color: "#e8ebf0" }}>
        <input type="checkbox" checked={data.termos} onChange={update("termos")} required />
        Aceito os termos de uso dos dados *
      </label>

      {error && (
        <p style={{ color: "#ff9b92", marginBottom: 12 }} role="alert">
          {error}
        </p>
      )}

      <button
        type="submit"
        style={{
          minHeight: 48,
          width: "100%",
          background: brandTokens.colors.lime,
          color: brandTokens.colors.ink,
          border: 0,
          borderRadius: 6,
          fontFamily: brandTokens.fonts.accent,
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Cadastrar e gerar cupom
      </button>
    </form>
  );
}
