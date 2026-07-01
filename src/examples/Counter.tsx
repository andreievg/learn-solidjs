import { createSignal } from "solid-js";

// The canonical signal example. createSignal returns a [getter, setter] tuple.
// `count` is a function — read state by CALLING it: count().
export default function Counter() {
  const [count, setCount] = createSignal(0);

  // Runs exactly ONCE (on create), not on every click. Open the console.
  console.log("[Counter] body ran");

  return (
    <div style={{ display: "flex", "align-items": "center", gap: "0.75rem" }}>
      <span style={{ "font-size": "1.8rem", "font-variant-numeric": "tabular-nums" }}>
        {count()}
      </span>
      <button onClick={() => setCount(count() + 1)}>+1</button>
      <button onClick={() => setCount((c) => c - 1)}>-1</button>
      <button onClick={() => setCount(0)}>reset</button>
    </div>
  );
}
