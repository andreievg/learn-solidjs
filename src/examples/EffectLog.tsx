import { createSignal, createEffect, onMount } from "solid-js";

// createEffect re-runs whenever a signal it READ last time changes — no
// dependency array. onMount runs once after the first render.
export default function EffectLog() {
  const [count, setCount] = createSignal(0);
  const [log, setLog] = createSignal<string[]>([]);
  const append = (m: string) => setLog((l) => [...l.slice(-5), m]);

  createEffect(() => {
    const c = count(); // this read subscribes the effect to `count`
    append(`effect ran: count is ${c}`);
  });

  onMount(() => append("onMount ran (once)"));

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <div style={{ display: "flex", "align-items": "center", gap: "0.5rem" }}>
        <span style={{ "font-size": "1.3rem" }}>count: {count()}</span>
        <button onClick={() => setCount((c) => c + 1)}>+1</button>
      </div>
      <pre
        style={{
          margin: 0,
          background: "#1e1e2e",
          color: "#e4e4ef",
          padding: "0.6rem 0.85rem",
          "border-radius": "8px",
          "font-size": "0.8rem",
        }}
      >
        {log().join("\n")}
      </pre>
    </div>
  );
}
