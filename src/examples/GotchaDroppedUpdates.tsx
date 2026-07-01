import { createSignal, createEffect } from "solid-js";

// GOTCHA: a "sync to server" effect that should fire on EVERY change, guarded by
// an early return BEFORE the read. While offline it unsubscribes from value and
// doesn't even WAKE for those changes — they're dropped permanently. The fix
// reads value() first (always tracked), then decides whether to send.
export default function GotchaDroppedUpdates() {
  const [online, setOnline] = createSignal(true);
  const [value, setValue] = createSignal(0);

  let buggyWakes = 0;
  const [buggyWakeCount, setBuggyWakeCount] = createSignal(0);
  const [buggySynced, setBuggySynced] = createSignal<number[]>([]);
  createEffect(() => {
    if (!online()) return; // ❌ bail BEFORE reading value() → value untracked offline
    const v = value();
    buggyWakes++;
    setBuggyWakeCount(buggyWakes);
    setBuggySynced((l) => [...l, v]);
  });

  let goodWakes = 0;
  const [goodWakeCount, setGoodWakeCount] = createSignal(0);
  const [goodSynced, setGoodSynced] = createSignal<number[]>([]);
  createEffect(() => {
    const v = value(); // ✅ read first → always tracked
    goodWakes++;
    setGoodWakeCount(goodWakes);
    if (!online()) return;
    setGoodSynced((l) => [...l, v]);
  });

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <label>
        <input type="checkbox" checked={online()} onChange={(e) => setOnline(e.currentTarget.checked)} />{" "}
        status: <strong>{online() ? "ONLINE" : "OFFLINE"}</strong>
      </label>
      <div>
        value: <strong>{value()}</strong>{" "}
        <button onClick={() => setValue((v) => v + 1)}>change value</button>
      </div>
      <div style={{ display: "grid", "grid-template-columns": "1fr 1fr", gap: "0.75rem" }}>
        <div style={{ border: "1px solid #e0457b", "border-radius": "8px", padding: "0.6rem" }}>
          <div style={{ color: "#b91c1c", "font-weight": 600 }}>❌ guard before read</div>
          <div>wakeups: <strong>{buggyWakeCount()}</strong></div>
          <div>synced: [{buggySynced().join(", ")}]</div>
        </div>
        <div style={{ border: "1px solid #2e9e58", "border-radius": "8px", padding: "0.6rem" }}>
          <div style={{ color: "#15803d", "font-weight": 600 }}>✅ read first</div>
          <div>wakeups: <strong>{goodWakeCount()}</strong></div>
          <div>synced: [{goodSynced().join(", ")}]</div>
        </div>
      </div>
      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        Change value online (both grow). Go offline, change it a few times: the
        buggy wakeup count FREEZES (it stopped listening); the fixed one climbs.
        Back online — the buggy synced list skips the offline values for good.
      </p>
    </div>
  );
}
