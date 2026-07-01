import { createSignal } from "solid-js";

// GOTCHA: destructuring props reads each value ONCE (the body runs once), so it
// freezes. Below, the buggy child destructures; the fixed child reads props.label.

// ❌ destructured in the signature → `label` is a snapshot, frozen forever
function BuggyLabel({ label }: { label: string }) {
  return <strong style={{ color: "#b91c1c" }}>{label}</strong>;
}

// ✅ keep props intact, read at point of use → stays reactive
function FixedLabel(props: { label: string }) {
  return <strong style={{ color: "#15803d" }}>{props.label}</strong>;
}

export default function GotchaDestructureProps() {
  const [text, setText] = createSignal("type here");
  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <input value={text()} onInput={(e) => setText(e.currentTarget.value)} />
      <div style={{ display: "flex", gap: "1.5rem" }}>
        <div>
          ❌ <code>{"function Badge({ label })"}</code> → <BuggyLabel label={text()} />
        </div>
        <div>
          ✅ <code>props.label</code> → <FixedLabel label={text()} />
        </div>
      </div>
      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        Type in the box. The ✅ side updates; the ❌ side is stuck on the initial
        "type here" because destructuring captured it once.
      </p>
    </div>
  );
}
