import { brandTokens } from "../styles/tokens.js";

/**
 * Hero full-bleed — um bloco visual, marca em destaque
 */
export function Hero({
  imageSrc = "/assets/images/hero-tenis.jpg",
  onPrimaryClick,
  onSecondaryClick,
}) {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "grid",
        alignItems: "end",
        overflow: "hidden",
        isolation: "isolate",
      }}
    >
      <img
        src={imageSrc}
        alt="Coleção Mundo Tênis"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          zIndex: -2,
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          zIndex: -1,
          background:
            "linear-gradient(135deg, rgba(14,15,18,.92) 0%, rgba(26,28,34,.75) 45%, rgba(200,245,66,.18) 100%)",
        }}
      />

      <div
        style={{
          width: "min(1120px, calc(100% - 2.5rem))",
          marginInline: "auto",
          padding: "7rem 0 4rem",
        }}
      >
        <p
          style={{
            fontFamily: brandTokens.fonts.display,
            color: brandTokens.colors.lime,
            fontWeight: 800,
            fontSize: "clamp(1.5rem, 3vw, 2rem)",
            marginBottom: "1rem",
          }}
        >
          {brandTokens.name}
        </p>
        <h1
          style={{
            fontFamily: brandTokens.fonts.display,
            fontSize: "clamp(2.75rem, 7vw, 5.5rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            color: brandTokens.colors.white,
            maxWidth: "12ch",
            marginBottom: "1.5rem",
          }}
        >
          {brandTokens.slogan}
        </h1>
        <p
          style={{
            color: brandTokens.colors.cloud,
            fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)",
            maxWidth: "36ch",
            marginBottom: "2rem",
          }}
        >
          Nacionais e importados com performance, estilo e o próximo passo que
          você vai lembrar.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
          <button
            type="button"
            onClick={onPrimaryClick}
            style={{
              minHeight: 48,
              padding: "0.85rem 1.4rem",
              background: brandTokens.colors.lime,
              color: brandTokens.colors.ink,
              border: 0,
              borderRadius: 6,
              fontFamily: brandTokens.fonts.accent,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Ver coleção
          </button>
          <button
            type="button"
            onClick={onSecondaryClick}
            style={{
              minHeight: 48,
              padding: "0.85rem 1.4rem",
              background: "transparent",
              color: brandTokens.colors.white,
              border: "1px solid rgba(255,255,255,.28)",
              borderRadius: 6,
              fontFamily: brandTokens.fonts.accent,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Cadastrar e concorrer
          </button>
        </div>
      </div>
    </section>
  );
}
