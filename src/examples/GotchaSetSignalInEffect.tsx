import { createSignal, createEffect, untrack } from "solid-js";

// GOTCHA: an effect that READS and SETS the same signal re-triggers itself.
// Each run reads count (subscribes), then sets count (notifies), which schedules
// another run... a feedback loop. (Solid's scheduler dampens a pure increment so
// it doesn't hard-freeze the tab, but the count runs away — watch it spin.)
export default function GotchaSetSignalInEffect() {
  // ❌ DO NOT do this. Reading + writing the same signal in one effect loops.
  const [buggy, setBuggy] = createSignal(0);
  const [looping, setLooping] = createSignal(false);
  createEffect(() => {
    if (!looping()) return; // gated so the demo doesn't loop on mount
    const v = buggy(); // read → tracked
    if (v < 1000) setBuggy(v + 1); // write the SAME signal → re-triggers this effect
  });

  // ✅ If you must read a signal you also set, UNTRACK the read so writing it
  //    doesn't re-trigger the effect. (Better still: derive instead of writing.)
  const [src, setSrc] = createSignal(0);
  const [mirror, setMirror] = createSignal(0); // counts how many times the effect ran
  createEffect(() => {
    src(); // the real dependency
    // untrack the read of mirror so setting it doesn't loop
    const prev = untrack(mirror);
    setMirror(prev + 1);
  });

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <div style={{ border: "1px solid #e0457b", "border-radius": "8px", padding: "0.6rem" }}>
        <div style={{ color: "#b91c1c", "font-weight": 600 }}>❌ read + set the same signal</div>
        <div>buggy count: <strong>{buggy()}</strong></div>
        <button onClick={() => { setBuggy(0); setLooping(true); }}>run the loop (spins to 1000)</button>
        <p style={{ "font-size": "0.8rem", color: "#64748b", margin: "0.4rem 0 0" }}>
          Clicking runs the effect into a self-feeding loop — it races to 1000 in
          one synchronous burst. Imagine no upper bound: that's a frozen tab.
        </p>
      </div>
      <div style={{ border: "1px solid #2e9e58", "border-radius": "8px", padding: "0.6rem" }}>
        <div style={{ color: "#15803d", "font-weight": 600 }}>✅ untrack the read you also write</div>
        <div>src: <strong>{src()}</strong> · effect runs (mirror): <strong>{mirror()}</strong></div>
        <button onClick={() => setSrc((s) => s + 1)}>bump src</button>
        <p style={{ "font-size": "0.8rem", color: "#64748b", margin: "0.4rem 0 0" }}>
          Bumping src runs the effect exactly once each time (mirror +1); setting
          mirror does NOT loop because its read is untracked. (Often a derived
          value is cleaner than writing a signal from an effect at all.)
        </p>
      </div>
    </div>
  );
}
