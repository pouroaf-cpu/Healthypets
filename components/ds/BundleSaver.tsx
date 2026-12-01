import { CTAButton } from "./CTAButton";

// Plain "bundle saver" box for MDX. States the checked saving against buying the same items
// separately, with the date it was checked. No countdowns, prizes or "you've won" framing:
// the figures come straight from the bundle tables and must match them.
export function BundleSaver({
  bundle,
  save,
  percent,
  checked,
  linkKey,
  retailer = "Kooky Kibble",
  product,
  note,
}: {
  bundle: string;
  save: string;
  percent: string;
  checked: string;
  linkKey: string;
  retailer?: string;
  product?: string;
  note?: string;
}) {
  return (
    <aside
      aria-label={`${bundle} saving`}
      style={{
        margin: "20px 0 28px", padding: "18px 20px", borderRadius: "var(--radius-lg)",
        background: "var(--green-light)", border: "1px solid var(--border)",
        display: "flex", flexWrap: "wrap", alignItems: "center", gap: "14px 24px", justifyContent: "space-between",
      }}
    >
      <div style={{ flex: "1 1 280px" }}>
        <div style={{ fontFamily: "var(--font-heading)", fontWeight: 600, fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--green-dark)" }}>Bundle saver</div>
        <div style={{ margin: "4px 0 6px", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: 18, lineHeight: 1.3, color: "var(--ink)" }}>{bundle}</div>
        <div style={{ fontSize: 15.5, lineHeight: 1.5, color: "var(--ink)" }}>
          Save <strong>{save}</strong> ({percent}) against buying the same items separately.
          <span style={{ display: "block", fontSize: 13.5, color: "var(--ink-soft)", marginTop: 2 }}>Prices checked {checked}.{note ? ` ${note}` : ""}</span>
        </div>
      </div>
      <CTAButton retailer={retailer} linkKey={linkKey} product={product} position="bundle_saver" />
    </aside>
  );
}
