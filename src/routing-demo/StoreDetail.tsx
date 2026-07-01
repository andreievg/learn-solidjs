import { createResource, For, Show, Suspense } from "solid-js";
import { useParams, useSearchParams, A } from "@solidjs/router";
import { fetchStore } from "../graphql/client";
import CodeBlock from "../CodeBlock";

const CODE = `const params = useParams();                       // storeId from the PATH
const [searchParams, setSearchParams] = useSearchParams();
const filter = () => searchParams.filter ?? "";   // filter from the QUERY STRING

// The resource SOURCE is a derived object of (storeId, filter). When the route
// param OR the query string changes, the source changes, and createResource
// re-runs the fetcher with the new values.
const [store] = createResource(
  () => ({ id: params.storeId, filter: filter() }),
  ({ id, filter }) => fetchStore(id, filter),     // GraphQL query with variables
);

// typing writes the filter into the URL → bookmarkable, in history, drives query
<input value={filter()}
  onInput={e => setSearchParams({ filter: e.currentTarget.value || undefined })} />`;

// GraphQL example #2: a query parameterized BY THE URL.
//   storeId → path param (/data/store/:storeId)
//   filter  → query string (?filter=...), editable on the page
export default function StoreDetail() {
  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = () => (searchParams.filter as string) ?? "";

  const [store] = createResource(
    () => ({ id: params.storeId ?? "", filter: filter() }),
    ({ id, filter }) => fetchStore(id, filter),
  );

  return (
    <div>
      <A href="/data" style={{ color: "#2c5fd1", "font-size": "0.85rem" }}>← all stores</A>

      <h2>2 · Query driven by the URL</h2>
      <p>
        The store id comes from the <strong>path</strong> (<code>:storeId</code>),
        and the filter from the <strong>query string</strong> (<code>?filter=</code>),
        editable below. Both feed the GraphQL query, which re-runs whenever either
        changes — and the filter lives in the URL, so it's bookmarkable.
      </p>
      <CodeBlock source={CODE} />

      <div style={{ margin: "0.75rem 0" }}>
        <label>
          filter items:{" "}
          <input
            placeholder="e.g. anti, analg, inhaler…"
            value={filter()}
            onInput={(e) => setSearchParams({ filter: e.currentTarget.value || undefined })}
            style={{ padding: "0.3rem 0.5rem" }}
          />
        </label>
        <span style={{ color: "#94a3b8", "font-size": "0.85rem", "margin-left": "0.75rem" }}>
          storeId=<strong>{params.storeId}</strong>, filter=<strong>{filter() || "—"}</strong>
        </span>
      </div>

      <Suspense fallback={<p>Loading store…</p>}>
        <Show when={store()} fallback={<p>No store with id {params.storeId}.</p>}>
          {(s) => (
            <>
              <h3 style={{ "margin-bottom": "0.25rem" }}>{s().name}</h3>
              <p style={{ color: "#64748b", "margin-top": 0 }}>
                {s().items.length} item(s){filter() ? ` matching “${filter()}”` : ""}
              </p>
              <table style={{ "border-collapse": "collapse", width: "100%", "font-size": "0.92rem" }}>
                <thead>
                  <tr>
                    {["Item", "Category", "Quantity"].map((h) => (
                      <th style={th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <For each={s().items} fallback={<tr><td style={td} colSpan={3}>no matches</td></tr>}>
                    {(item) => (
                      <tr>
                        <td style={td}>{item.name}</td>
                        <td style={td}>{item.category}</td>
                        <td style={td}>{item.quantity}</td>
                      </tr>
                    )}
                  </For>
                </tbody>
              </table>
            </>
          )}
        </Show>
      </Suspense>
    </div>
  );
}

const th = { border: "1px solid #e2e8f0", padding: "0.5rem 0.75rem", "text-align": "left", background: "#f8fafc" } as const;
const td = { border: "1px solid #e2e8f0", padding: "0.5rem 0.75rem" } as const;
