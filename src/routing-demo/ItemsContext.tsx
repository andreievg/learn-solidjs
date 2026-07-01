import { createContext, createResource, createEffect, useContext, type JSX } from "solid-js";
import { createStore, reconcile } from "solid-js/store";
import { fetchStore, type Item } from "../graphql/client";

// A context that owns ONE store's item list and exposes refetch(). Two SEPARATE
// components share it: the list reads `items`, the create form calls refetch()
// after its mutation — neither references the other.
//
// IMPORTANT detail about <For>: a plain refetch returns a brand-new array of
// brand-new objects, so <For> (keyed by reference) would recreate EVERY row.
// We instead funnel fetched data through a store with reconcile({ key: "id" }),
// which diffs by id and keeps unchanged items' references stable — so <For>
// reuses their DOM and only the genuinely new row is created.
type ItemsContextValue = {
  storeId: string;
  items: () => Item[];
  loading: () => boolean;
  refetch: () => void;
};

const ItemsContext = createContext<ItemsContextValue>();

export function ItemsProvider(props: { storeId: string; children: JSX.Element }) {
  const [data, { refetch }] = createResource(
    () => props.storeId,
    (id) => fetchStore(id, ""),
  );

  // The store that backs the list. reconcile diffs incoming data against it by
  // `id`, mutating in place: same-id items keep their identity, new ids are
  // added, missing ids removed. <For> then only touches what actually changed.
  const [items, setItems] = createStore<Item[]>([]);
  createEffect(() => {
    const next = data()?.items;
    if (next) setItems(reconcile(next, { key: "id" }));
  });

  const value: ItemsContextValue = {
    get storeId() {
      return props.storeId;
    },
    items: () => items,
    loading: () => data.loading,
    refetch: () => void refetch(),
  };

  return <ItemsContext.Provider value={value}>{props.children}</ItemsContext.Provider>;
}

export function useItems() {
  const ctx = useContext(ItemsContext);
  if (!ctx) throw new Error("useItems must be used within <ItemsProvider>");
  return ctx;
}
