import { createSignal, createMemo } from "solid-js";

// Dependencies are tracked per-RUN, not statically. This memo reads useA()
// always but a() OR b() depending on the branch — so the untaken branch's
// signal is currently UNTRACKED. Editing it does nothing until the branch flips.
export default function TrackingMechanism() {
  const [useA, setUseA] = createSignal(true);
  const [a, setA] = createSignal("from A");
  const [b, setB] = createSignal("from B");

  let runs = 0;
  const value = createMemo(() => {
    runs++;
    return useA() ? a() : b();
  });

  return (
    <div style={{ display: "grid", gap: "0.5rem", "max-width": "440px" }}>
      <pre style={{ margin: 0, background: "#1e1e2e", color: "#e4e4ef", padding: "0.5rem 0.75rem", "border-radius": "6px", "font-size": "0.8rem" }}>
        createMemo(() =&gt; useA() ? a() : b())
      </pre>
      <label>
        <input type="checkbox" checked={useA()} onChange={(e) => setUseA(e.currentTarget.checked)} />{" "}
        useA() — currently reading <strong>{useA() ? "a()" : "b()"}</strong>
      </label>
      <label>
        edit a: <input value={a()} onInput={(e) => setA(e.currentTarget.value)} />
      </label>
      <label>
        edit b: <input value={b()} onInput={(e) => setB(e.currentTarget.value)} />
      </label>
      <div>
        memo value: <strong>{value()}</strong>{" "}
        <span style={{ color: "#64748b" }}>(body ran {value() && runs} times)</span>
      </div>
      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        While reading a(): editing b does nothing (run-count flat). Flip the
        checkbox, then editing b recomputes. Tracking follows the live code path.
      </p>
    </div>
  );
}
