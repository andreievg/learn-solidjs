import { createSignal, createEffect } from "solid-js";

// GOTCHA: only SYNCHRONOUS reads during an effect's run are tracked. A signal
// read inside a setTimeout / await / .then callback runs LATER, after tracking
// has stopped — so it never subscribes the effect.
export default function GotchaAsyncEffect() {
  const [value, setValue] = createSignal(0);

  // ❌ value() is read inside setTimeout → not tracked → effect runs once, never again
  let buggyRuns = 0;
  const [buggySeen, setBuggySeen] = createSignal("—");
  createEffect(() => {
    setTimeout(() => {
      buggyRuns++;
      setBuggySeen(`${value()} (run ${buggyRuns})`); // read happens too late to track
    }, 0);
  });

  // ✅ read value() synchronously first (tracked), then use it in the async work
  let goodRuns = 0;
  const [goodSeen, setGoodSeen] = createSignal("—");
  createEffect(() => {
    const v = value(); // synchronous read → tracked
    setTimeout(() => {
      goodRuns++;
      setGoodSeen(`${v} (run ${goodRuns})`);
    }, 0);
  });

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <div style={{ display: "flex", "align-items": "center", gap: "0.5rem" }}>
        <span>value = {value()}</span>
        <button onClick={() => setValue((v) => v + 1)}>+1</button>
      </div>
      <div style={{ display: "grid", "grid-template-columns": "1fr 1fr", gap: "0.75rem" }}>
        <div style={{ border: "1px solid #e0457b", "border-radius": "8px", padding: "0.6rem" }}>
          <div style={{ color: "#b91c1c", "font-weight": 600 }}>❌ read inside setTimeout</div>
          <div>last seen: <strong>{buggySeen()}</strong></div>
        </div>
        <div style={{ border: "1px solid #2e9e58", "border-radius": "8px", padding: "0.6rem" }}>
          <div style={{ color: "#15803d", "font-weight": 600 }}>✅ read sync, then schedule</div>
          <div>last seen: <strong>{goodSeen()}</strong></div>
        </div>
      </div>
      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        Click +1 a few times. The ✅ side updates every click (it tracked value).
        The ❌ side is stuck on its first run — the read inside setTimeout never
        subscribed the effect, so it never re-runs.
      </p>
    </div>
  );
}
