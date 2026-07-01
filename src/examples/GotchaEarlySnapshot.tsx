import { createSignal } from "solid-js";

// GOTCHA: calling the getter too early stores a snapshot.
// Because the body runs once, `const snap = count()` captures the value at
// creation time and never updates. Read the getter where you USE it instead.
export default function GotchaEarlySnapshot() {
  const [count, setCount] = createSignal(0);

  // ❌ snapshot taken once, at component creation:
  const snap = count();

  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <button onClick={() => setCount((c) => c + 1)}>increment ({count()})</button>
      <div style={{ display: "flex", gap: "1.5rem" }}>
        <div style={{ color: "#b91c1c" }}>
          ❌ <code>const snap = count()</code> → <strong>{snap}</strong>
        </div>
        <div style={{ color: "#15803d" }}>
          ✅ inline <code>{"{count()}"}</code> → <strong>{count()}</strong>
        </div>
      </div>
      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        The ❌ value is frozen at the value it had when the component was created.
        The ✅ value re-reads on every change. Rule: call the getter as late as
        possible, right where you use it.
      </p>
    </div>
  );
}
