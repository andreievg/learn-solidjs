import { For } from "solid-js";
import { useSearchParams } from "@solidjs/router";
import CodeBlock from "../CodeBlock";

const USERS = ["Ada Lovelace", "Grace Hopper", "Edsger Dijkstra", "Alan Turing", "Barbara Liskov"];

const CODE = `import { useSearchParams } from "@solidjs/router";

const [searchParams, setSearchParams] = useSearchParams();
searchParams.q;                    // read ?q=... (reactive)
setSearchParams({ q: "ada" });     // write → updates the URL's query string
setSearchParams({ q: undefined }); // remove the param`;

// Demonstrates useSearchParams: state that lives in the URL query string, so
// it's bookmarkable and lands in browser history (back/forward replays it).
export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const q = () => (searchParams.q as string) ?? "";
  const matches = () => USERS.filter((u) => u.toLowerCase().includes(q().toLowerCase()));

  return (
    <div>
      <h2>Query string — <code>useSearchParams</code></h2>
      <p>
        For state that belongs in the URL (filters, search terms, pagination):
        it's shareable, bookmarkable, and part of history. The setter writes the
        query string; reading is reactive.
      </p>
      <CodeBlock source={CODE} />

      <input
        placeholder="filter users…"
        value={q()}
        onInput={(e) => setSearchParams({ q: e.currentTarget.value || undefined })}
        style={{ padding: "0.3rem 0.5rem" }}
      />
      <p style={{ color: "#475569", "font-size": "0.9rem" }}>
        Type, then check the URL bar (top-right) — it gains{" "}
        <code>?q={q() || "…"}</code>. Use the browser's back button to replay your
        keystrokes from history.
      </p>
      <ul>
        <For each={matches()} fallback={<li style={{ color: "#94a3b8" }}>no matches</li>}>
          {(u) => <li>{u}</li>}
        </For>
      </ul>
    </div>
  );
}
