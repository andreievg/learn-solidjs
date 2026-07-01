import { createSignal, createResource, Show, type JSX } from "solid-js";
import { highlight } from "./highlighter";

/**
 * Shared wrapper for every interactive example on the page.
 *
 * Renders three things consistently:
 *   1. the LIVE component (props.children)
 *   2. the file path it lives in (props.file)
 *   3. a collapsible code snippet that is the example file's REAL source,
 *      passed in via a Vite `?raw` import (so it can never drift from the code),
 *      syntax-highlighted with Shiki.
 *
 * Usage:
 *   import Demo from "./examples/Foo";
 *   import src from "./examples/Foo.tsx?raw";
 *   <Example file="src/examples/Foo.tsx" source={src}><Demo /></Example>
 */
export default function Example(props: {
  file: string;
  source: string;
  children: JSX.Element;
  /** start with the code expanded? default false */
  openByDefault?: boolean;
}) {
  const [open, setOpen] = createSignal(props.openByDefault ?? false);

  // Highlight lazily: only when the snippet is first opened. createResource's
  // source is `() => open() && props.source` — it stays falsy (and the fetcher
  // never runs) until `open` flips true. Result is cached after the first run.
  const [highlighted] = createResource(
    () => (open() ? props.source : false),
    (src) => highlight(src),
  );

  return (
    <div
      style={{
        border: "1px solid #e2e8f0",
        "border-radius": "10px",
        overflow: "hidden",
        margin: "1rem 0 1.5rem",
        background: "#fff",
      }}
    >
      {/* live demo */}
      <div style={{ padding: "1rem 1.25rem" }}>{props.children}</div>

      {/* footer: file path + toggle */}
      <div
        style={{
          display: "flex",
          "align-items": "center",
          "justify-content": "space-between",
          gap: "1rem",
          padding: "0.4rem 0.75rem",
          background: "#f8fafc",
          "border-top": "1px solid #e2e8f0",
          "font-size": "0.8rem",
        }}
      >
        <code style={{ color: "#64748b" }}>📄 {props.file}</code>
        <button
          onClick={() => setOpen((o) => !o)}
          style={{
            border: "1px solid #cbd5e1",
            background: "white",
            "border-radius": "6px",
            padding: "0.15rem 0.6rem",
            cursor: "pointer",
            "font-size": "0.8rem",
          }}
        >
          {open() ? "hide code ▲" : "show code ▼"}
        </button>
      </div>

      {/* the real source, syntax-highlighted by Shiki */}
      <Show when={open()}>
        <div
          class="shiki-wrap"
          style={{
            "font-size": "0.8rem",
            "line-height": 1.5,
            "overflow-x": "auto",
            "border-top": "1px solid #e2e8f0",
          }}
        >
          <Show
            when={highlighted()}
            fallback={
              // before Shiki resolves, show the raw source so there's no flash of blank
              <pre style={{ margin: 0, padding: "1rem 1.25rem", background: "#0d1117", color: "#c9d1d9" }}>
                <code>{props.source}</code>
              </pre>
            }
          >
            {/* Shiki returns a full <pre class="shiki">…</pre> with inline token
                colors. We inject it as HTML; .shiki-wrap pre gets padding via CSS. */}
            <div innerHTML={highlighted()} />
          </Show>
        </div>
      </Show>
    </div>
  );
}
