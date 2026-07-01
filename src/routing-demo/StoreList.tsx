import { createResource, For, Show, Suspense } from "solid-js";
import { A } from "@solidjs/router";
import { fetchStores } from "../graphql/client";
import CodeBlock from "../CodeBlock";
import clientSrc from "../graphql/client.ts?raw";

const RESOURCE_CODE = `import { createResource, Suspense, For, Show } from "solid-js";
import { fetchStores } from "../graphql/client";

function StoreList() {
  // createResource(fetcher) runs the async fetcher and returns a reactive
  // accessor. While it's pending, reading it triggers the nearest <Suspense>.
  const [stores] = createResource(fetchStores);

  return (
    <Suspense fallback={<p>Loading…</p>}>
      <Show when={stores()}>
        {(list) => <table>…rows from list()…</table>}
      </Show>
    </Suspense>
  );
}`;

// GraphQL example #1: a query whose result renders in a table.
export default function StoreList() {
  const [stores] = createResource(fetchStores);

  return (
    <div>
      <h2>1 · Query → table</h2>
      <p>
        <code>createResource</code> is Solid's async primitive. Give it a fetcher
        that returns a promise; it gives you a reactive accessor that's{" "}
        <code>undefined</code> while loading, then the resolved value.{" "}
        <code>&lt;Suspense&gt;</code> shows a fallback during the load.
      </p>
      <CodeBlock source={RESOURCE_CODE} />

      <p style={{ color: "#475569", "font-size": "0.9rem" }}>
        The fetcher uses a real <code>graphql-request</code> client. Its{" "}
        <code>fetch</code> to <code>/graphql</code> is intercepted by msw and run
        against an in-memory schema — so these are genuine GraphQL queries with
        variables, just no network.
      </p>
      <CodeBlock file="src/graphql/client.ts" source={clientSrc} />

      <h3>Live result</h3>
      <Suspense fallback={<p>Loading stores…</p>}>
        <Show when={stores()}>
          {(list) => (
            <table style={{ "border-collapse": "collapse", width: "100%", "font-size": "0.92rem" }}>
              <thead>
                <tr>
                  {["ID", "Store", "# items", "Total quantity", ""].map((h) => (
                    <th style={th}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <For each={list()}>
                  {(store) => (
                    <tr>
                      <td style={td}>{store.id}</td>
                      <td style={td}>{store.name}</td>
                      <td style={td}>{store.items.length}</td>
                      <td style={td}>{store.items.reduce((sum, it) => sum + it.quantity, 0)}</td>
                      <td style={td}>
                        <A href={`/data/store/${store.id}`} style={{ color: "#2c5fd1" }}>
                          open →
                        </A>
                      </td>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
          )}
        </Show>
      </Suspense>
    </div>
  );
}

const th = { border: "1px solid #e2e8f0", padding: "0.5rem 0.75rem", "text-align": "left", background: "#f8fafc" } as const;
const td = { border: "1px solid #e2e8f0", padding: "0.5rem 0.75rem" } as const;
