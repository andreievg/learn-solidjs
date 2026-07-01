import { createSignal, createMemo } from "solid-js";

// GOTCHA: a memo only re-runs when a signal it READ on its last run changes.
// If your input isn't a signal — or you only read the signal inside a branch
// that wasn't taken — the memo is effectively frozen.
export default function GotchaMemoConditional() {
  const [enabled, setEnabled] = createSignal(false);
  const [n, setN] = createSignal(1);

  // ❌ When enabled() is false, this branch never reads n(), so the memo is NOT
  //    subscribed to n. Bumping n while disabled does nothing — and because the
  //    memo cached its result, even reading it again returns the stale value.
  let buggyRuns = 0;
  const buggy = createMemo(() => {
    buggyRuns++;
    if (!enabled()) return "disabled";
    return `n is ${n()}`; // n() only read on the enabled branch
  });

  // ✅ Read every input you depend on up front, then branch on the values.
  let goodRuns = 0;
  const good = createMemo(() => {
    goodRuns++;
    const value = n(); // always read → always tracked
    const on = enabled();
    return on ? `n is ${value}` : "disabled";
  });

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <div style={{ display: "flex", "align-items": "center", gap: "0.5rem" }}>
        <label>
          <input type="checkbox" checked={enabled()} onChange={(e) => setEnabled(e.currentTarget.checked)} />{" "}
          enabled
        </label>
        <span>n = {n()}</span>
        <button onClick={() => setN((x) => x + 1)}>n +1</button>
      </div>
      <div style={{ display: "grid", "grid-template-columns": "1fr 1fr", gap: "0.75rem" }}>
        <div style={{ border: "1px solid #e0457b", "border-radius": "8px", padding: "0.6rem" }}>
          <div style={{ color: "#b91c1c", "font-weight": 600 }}>❌ n() only read in branch</div>
          <div>memo: <strong>{buggy()}</strong></div>
          <div style={{ color: "#64748b", "font-size": "0.85rem" }}>runs: {buggy() && buggyRuns}</div>
        </div>
        <div style={{ border: "1px solid #2e9e58", "border-radius": "8px", padding: "0.6rem" }}>
          <div style={{ color: "#15803d", "font-weight": 600 }}>✅ n() read up front</div>
          <div>memo: <strong>{good()}</strong></div>
          <div style={{ color: "#64748b", "font-size": "0.85rem" }}>runs: {good() && goodRuns}</div>
        </div>
      </div>
      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        Leave it disabled and click "n +1": the ❌ memo's run count stays flat
        (n untracked on this branch). Enable, then disable, then bump n — the ❌
        memo still won't react to n while disabled. The ✅ memo always tracks n.
      </p>
    </div>
  );
}
