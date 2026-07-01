import { createResource, Show } from "solid-js";
import { highlight } from "./highlighter";

/**
 * A standalone syntax-highlighted code snippet (no live demo attached).
 * Use it to document code inline in a walkthrough — e.g. route config, a hook
 * usage — where the source comes from a real file via Vite `?raw`.
 *
 *   import src from "./foo.tsx?raw";
 *   <CodeBlock file="src/foo.tsx" source={src} />
 *
 * Optionally pass `excerpt` to show a slice instead of the whole file.
 */
export default function CodeBlock(props: { file?: string; source: string; excerpt?: string }) {
  const code = () => props.excerpt ?? props.source;
  const [highlighted] = createResource(code, (c) => highlight(c));

  return (
    <div
      class="shiki-wrap"
      style={{
        margin: "1rem 0",
        "border-radius": "10px",
        overflow: "hidden",
        "font-size": "0.8rem",
        "line-height": 1.5,
        border: "1px solid #e2e8f0",
      }}
    >
      <Show when={props.file}>
        <div style={{ padding: "0.35rem 0.75rem", background: "#f8fafc", "border-bottom": "1px solid #e2e8f0" }}>
          <code style={{ color: "#64748b", "font-size": "0.8rem" }}>📄 {props.file}</code>
        </div>
      </Show>
      <Show
        when={highlighted()}
        fallback={
          <pre style={{ margin: 0, padding: "1rem 1.25rem", background: "#0d1117", color: "#c9d1d9", "overflow-x": "auto" }}>
            <code>{code()}</code>
          </pre>
        }
      >
        <div innerHTML={highlighted()} />
      </Show>
    </div>
  );
}
