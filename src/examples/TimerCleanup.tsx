import { createSignal, createEffect, onCleanup } from "solid-js";

// An effect that creates a resource (an interval) and cleans it up via
// onCleanup. Cleanup runs before the effect re-runs AND on unmount — this is
// how you avoid leaks. No "return a function" convention like React.
export default function TimerCleanup() {
  const [ticking, setTicking] = createSignal(false);
  const [ticks, setTicks] = createSignal(0);

  createEffect(() => {
    if (!ticking()) return;
    const id = setInterval(() => setTicks((t) => t + 1), 500);
    onCleanup(() => clearInterval(id)); // fires when ticking() flips or on unmount
  });

  return (
    <div style={{ display: "flex", "align-items": "center", gap: "0.75rem" }}>
      <span>ticks: {ticks()}</span>
      <button onClick={() => setTicking((t) => !t)}>{ticking() ? "stop" : "start"}</button>
      <span style={{ color: "#64748b", "font-size": "0.85rem" }}>
        ← stopping runs onCleanup(clearInterval)
      </span>
    </div>
  );
}
