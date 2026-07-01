import { ItemsProvider } from "./ItemsContext";
import CreateItem from "./CreateItem";
import ItemList from "./ItemList";
import CodeBlock from "../CodeBlock";
import ctxSrc from "./ItemsContext.tsx?raw";
import createSrc from "./CreateItem.tsx?raw";

const WIRING = `// The page wraps both components in a provider that OWNS the resource.
<ItemsProvider storeId="1">
  <CreateItem />   {/* runs the mutation, then calls refetch() from context */}
  <ItemList />     {/* reads the shared resource; reloads when refetch fires */}
</ItemsProvider>`;

// Demonstrates a mutation in one component invalidating a query read by another.
export default function Mutations() {
  return (
    <div>
      <h2>3 · Mutations & cross-component refetch</h2>
      <p>
        A common need: a form <strong>creates</strong> something, and a list{" "}
        <strong>elsewhere</strong> should update. The two components don't know
        about each other — they share a <strong>context</strong> that owns the
        query and exposes <code>refetch()</code>. The form runs a GraphQL
        mutation, then calls <code>refetch()</code>; the list, reading the same
        resource, reloads.
      </p>

      <CodeBlock source={WIRING} />

      <p style={{ color: "#475569", "font-size": "0.9rem" }}>
        The provider owns a <code>createResource</code> and hands out both the
        resource and its <code>refetch</code>:
      </p>
      <CodeBlock file="src/routing-demo/ItemsContext.tsx" source={ctxSrc} />

      <p style={{ color: "#475569", "font-size": "0.9rem" }}>
        The form component mutates, then invalidates — it never touches the list:
      </p>
      <CodeBlock file="src/routing-demo/CreateItem.tsx" source={createSrc} />

      <h3>One subtlety: don't recreate the whole table</h3>
      <p style={{ color: "#475569", "font-size": "0.9rem" }}>
        A naive refetch returns a brand-new array of brand-new objects, so{" "}
        <code>&lt;For&gt;</code> (keyed by reference) would rebuild{" "}
        <strong>every</strong> row. We avoid that by funneling fetched data
        through a store with <code>reconcile(next, &#123; key: "id" &#125;)</code>:
        it diffs by <code>id</code>, so unchanged items keep their references and{" "}
        <code>&lt;For&gt;</code> reuses their DOM — only the new row is created.
        (See the <code>createEffect</code> + <code>reconcile</code> in the context
        above.)
      </p>

      <h3>Live — add an item, watch the list below update</h3>
      <p style={{ color: "#475569", "font-size": "0.9rem" }}>
        Operating on store <strong>Central Pharmacy</strong> (id 1). Add an item;
        the list refetches via the shared <code>refetch()</code> (brief
        "updating…", then the new row appears — and only that row is added).
      </p>
      <ItemsProvider storeId="1">
        <CreateItem />
        <ItemList />
      </ItemsProvider>
    </div>
  );
}
