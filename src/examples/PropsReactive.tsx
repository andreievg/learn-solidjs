import { createSignal, mergeProps } from "solid-js";

// A child that reads props the RIGHT way (props.x, never destructured), so it
// stays reactive. mergeProps applies defaults reactively.
function Badge(props: { label: string; tone?: "info" | "warn" }) {
  const merged = mergeProps({ tone: "info" as const }, props);
  const bg = () => (merged.tone === "warn" ? "#fde68a" : "#dbeafe");
  return (
    <span style={{ background: bg(), padding: "0.15rem 0.5rem", "border-radius": "999px", "font-size": "0.85rem" }}>
      {merged.label}
    </span>
  );
}

export default function PropsReactive() {
  const [label, setLabel] = createSignal("status");
  const [tone, setTone] = createSignal<"info" | "warn">("info");
  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <label>
        label: <input value={label()} onInput={(e) => setLabel(e.currentTarget.value)} />
      </label>
      <label>
        tone:{" "}
        <select value={tone()} onChange={(e) => setTone(e.currentTarget.value as "info" | "warn")}>
          <option value="info">info</option>
          <option value="warn">warn</option>
        </select>
      </label>
      <div>
        live badge: <Badge label={label()} tone={tone()} />
      </div>
    </div>
  );
}
