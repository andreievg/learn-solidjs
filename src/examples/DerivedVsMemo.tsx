import { createSignal, createMemo } from "solid-js";

// Derived function vs createMemo. The memo only re-runs when a signal IT READS
// changes — bumping the unrelated counter does not recompute it.
export default function DerivedVsMemo() {
  const [first, setFirst] = createSignal("Ada");
  const [last, setLast] = createSignal("Lovelace");
  const [count, setCount] = createSignal(0);

  // 1) derived: a plain function. Recomputes on every read. No caching.
  const fullName = () => `${first()} ${last()}`.trim();

  // 2) memo: cached. Body re-runs only when `first` or `last` changes.
  let runs = 0;
  const expensive = createMemo(() => {
    runs++;
    return `${fullName()} (${first().length + last().length} letters)`;
  });

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <label>
        First: <input value={first()} onInput={(e) => setFirst(e.currentTarget.value)} />
      </label>
      <label>
        Last: <input value={last()} onInput={(e) => setLast(e.currentTarget.value)} />
      </label>

      <div>
        derived <code>fullName()</code>: <strong>{fullName()}</strong>
      </div>
      <div>
        memo <code>expensive()</code>: <strong>{expensive()}</strong>
      </div>
      <div style={{ color: "#64748b", "font-size": "0.85rem" }}>
        memo body has run <strong>{expensive() && runs}</strong> time(s)
      </div>

      <div style={{ display: "flex", "align-items": "center", gap: "0.5rem" }}>
        <span>unrelated counter: {count()}</span>
        <button onClick={() => setCount((c) => c + 1)}>bump</button>
        <span style={{ color: "#64748b", "font-size": "0.85rem" }}>
          ← bumping does NOT re-run the memo
        </span>
      </div>
    </div>
  );
}
