import { splitProps, type JSX } from "solid-js";

// splitProps separates "my" props from the rest, preserving reactivity, so you
// can forward the rest onto a real DOM element via {...others}. (Doing
// `const { kind, ...rest } = props` would break tracking on everything in rest.)
function FancyButton(
  props: { kind?: "primary" | "ghost" } & JSX.ButtonHTMLAttributes<HTMLButtonElement>,
) {
  const [local, others] = splitProps(props, ["kind", "children"]);
  return (
    <button
      {...others}
      style={{
        padding: "0.4rem 0.9rem",
        "border-radius": "8px",
        border: local.kind === "ghost" ? "1px solid #cbd5e1" : "none",
        background: local.kind === "ghost" ? "transparent" : "#2c5fd1",
        color: local.kind === "ghost" ? "#2c5fd1" : "white",
        cursor: "pointer",
      }}
    >
      {local.children}
    </button>
  );
}

export default function SplitPropsForward() {
  return (
    <div style={{ display: "flex", gap: "0.5rem" }}>
      {/* onClick is forwarded through splitProps + {...others} to the real button */}
      <FancyButton onClick={() => alert("primary clicked")}>primary</FancyButton>
      <FancyButton kind="ghost" onClick={() => alert("ghost clicked")}>
        ghost
      </FancyButton>
    </div>
  );
}
