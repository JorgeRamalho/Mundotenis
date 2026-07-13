import { brandTokens } from "../styles/tokens.js";

/**
 * Card de produto para catálogo (uso interativo — permitido)
 */
export function ProductCard({
  title,
  price,
  origin,
  tag,
  imageSrc,
  href = "#",
}) {
  return (
    <article
      style={{
        display: "grid",
        gap: "1rem",
      }}
    >
      <div
        style={{
          aspectRatio: "1",
          overflow: "hidden",
          borderRadius: 20,
          background: brandTokens.colors.asphalt,
          position: "relative",
        }}
      >
        {tag && (
          <span
            style={{
              position: "absolute",
              top: 12,
              left: 12,
              background: brandTokens.colors.ink,
              color: brandTokens.colors.lime,
              fontFamily: brandTokens.fonts.accent,
              fontSize: 13,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              padding: "0.35rem 0.65rem",
              borderRadius: 6,
            }}
          >
            {tag}
          </span>
        )}
        <img
          src={imageSrc}
          alt={title}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
      <div>
        <h3
          style={{
            fontFamily: brandTokens.fonts.display,
            color: brandTokens.colors.white,
            fontSize: "1.15rem",
            marginBottom: 8,
          }}
        >
          {title}
        </h3>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: 12,
            fontFamily: brandTokens.fonts.accent,
          }}
        >
          <strong style={{ color: brandTokens.colors.white }}>{price}</strong>
          <span style={{ color: brandTokens.colors.mist, fontSize: 13 }}>
            {origin}
          </span>
        </div>
      </div>
      <a
        href={href}
        style={{
          display: "inline-flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: 48,
          border: "1px solid rgba(255,255,255,.28)",
          borderRadius: 6,
          color: brandTokens.colors.white,
          textDecoration: "none",
          fontFamily: brandTokens.fonts.accent,
          fontWeight: 600,
        }}
      >
        Ver detalhes
      </a>
    </article>
  );
}
