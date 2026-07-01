import { createSignal, Show, onCleanup } from "solid-js";

// A child that logs when it mounts and unmounts, so we can SEE the difference
// between `&&` and <Show>. Both hide/show content, but <Show> mounts/unmounts
// the branch as a unit (running onCleanup); a falsy `&&` also unmounts, but the
// pattern is easy to get subtly wrong and lacks a fallback + type narrowing.
function Panel(props: { tag: string }) {
  console.log(`[Panel ${props.tag}] mounted`);
  onCleanup(() => console.log(`[Panel ${props.tag}] cleaned up`));
  return <span style={{ color: "#15803d" }}>● {props.tag} content is mounted</span>;
}

export default function ShowVsAnd() {
  const [open, setOpen] = createSignal(false);

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <button onClick={() => setOpen((o) => !o)}>{open() ? "hide" : "show"}</button>

      <div>
        <code>{"{open() && <Panel/>}"}</code>:{" "}
        {open() && <Panel tag="&&" />}
        {!open() && <span style={{ color: "#94a3b8" }}>(nothing — && has no fallback)</span>}
      </div>

      <div>
        <code>{"<Show when={open()} fallback={...}>"}</code>:{" "}
        <Show when={open()} fallback={<span style={{ color: "#94a3b8" }}>👋 fallback content</span>}>
          <Panel tag="Show" />
        </Show>
      </div>

      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        Both mount/unmount on toggle (watch the console logs). But{" "}
        <code>&lt;Show&gt;</code> adds a <strong>fallback</strong>, reads clearly,
        and its callback form <strong>narrows types</strong>. Prefer{" "}
        <code>&lt;Show&gt;</code> for anything beyond a trivial inline conditional;
        <code>&amp;&amp;</code> is fine for tiny one-offs but has gotchas (e.g.{" "}
        <code>{"{count() && <X/>}"}</code> renders <code>0</code> when count is 0).
      </p>
    </div>
  );
}
