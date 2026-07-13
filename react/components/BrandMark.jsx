import { brandTokens } from "../styles/tokens.js";

/**
 * Logomarca textual + símbolo
 */
export function BrandMark({ markSrc = "/assets/logo/logo-mark.png", compact = false }) {
  return (
    <a
      href="/"
      aria-label={`${brandTokens.name} — início`}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.75rem",
        color: brandTokens.colors.white,
        textDecoration: "none",
      }}
    >
      <img
        src={markSrc}
        alt=""
        width={42}
        height={42}
        style={{ borderRadius: 6, objectFit: "cover" }}
      />
      <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <strong
          style={{
            fontFamily: brandTokens.fonts.display,
            fontSize: "1.05rem",
            letterSpacing: "-0.03em",
          }}
        >
          {brandTokens.name}
        </strong>
        {!compact && (
          <span style={{ fontSize: "0.65rem", color: brandTokens.colors.mist }}>
            {brandTokens.slogan}
          </span>
        )}
      </span>
    </a>
  );
}
