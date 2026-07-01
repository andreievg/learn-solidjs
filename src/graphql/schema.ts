import { buildSchema } from "graphql";

// A tiny mock GraphQL schema + in-memory data. This stands in for a real server
// so the examples make REAL graphql-request calls (intercepted by msw) without
// needing a backend or internet.

export const schema = buildSchema(`
  type Item {
    id: ID!
    name: String!
    quantity: Int!
    category: String!
  }
  type Store {
    id: ID!
    name: String!
    items(filter: String): [Item!]!
  }
  type Medicine {
    id: ID!
    name: String!
    category: String!
    supplier: String!
    price: Float!
    quantity: Int!
    expiryYear: Int!
  }
  type Query {
    stores: [Store!]!
    store(id: ID!): Store
    medicines: [Medicine!]!
  }
  type Mutation {
    addItem(storeId: ID!, name: String!, quantity: Int!, category: String!): Item!
  }
`);

type Item = { id: string; name: string; quantity: number; category: string };

// Each store carries its full item list in `_items`, and exposes `items` as a
// RESOLVER function so the `filter` argument can be applied. (Schema-first
// graphql calls a field that is a function with its args.)
function makeStore(id: string, name: string, items: Item[]) {
  return {
    id,
    name,
    _items: items,
    items: ({ filter }: { filter?: string }) => {
      if (!filter) return items;
      const f = filter.toLowerCase();
      return items.filter(
        (it) => it.name.toLowerCase().includes(f) || it.category.toLowerCase().includes(f),
      );
    },
  };
}

const STORES = [
  makeStore("1", "Central Pharmacy", [
    { id: "a1", name: "Paracetamol 500mg", quantity: 1200, category: "Analgesic" },
    { id: "a2", name: "Amoxicillin 250mg", quantity: 340, category: "Antibiotic" },
    { id: "a3", name: "Ibuprofen 200mg", quantity: 875, category: "Analgesic" },
    { id: "a4", name: "Metformin 500mg", quantity: 560, category: "Antidiabetic" },
  ]),
  makeStore("2", "Northside Clinic", [
    { id: "b1", name: "Aspirin 100mg", quantity: 430, category: "Analgesic" },
    { id: "b2", name: "Ciprofloxacin 500mg", quantity: 210, category: "Antibiotic" },
    { id: "b3", name: "Salbutamol Inhaler", quantity: 95, category: "Respiratory" },
  ]),
];

// A larger, deterministically-generated dataset for the TanStack Table examples
// (sorting/filtering/pagination/grouping all want volume + repeated categories).
// Generated with a fixed formula so the rows are stable across reloads.
type Medicine = {
  id: string;
  name: string;
  category: string;
  supplier: string;
  price: number;
  quantity: number;
  expiryYear: number;
};

const CATEGORIES = ["Analgesic", "Antibiotic", "Antidiabetic", "Respiratory", "Cardiac", "Vitamin"];
const SUPPLIERS = ["MediCorp", "PharmaPlus", "GlobalRx", "HealthSource"];
const BASES = ["Paracet", "Amox", "Ibupro", "Metfor", "Aspir", "Cipro", "Salbut", "Atorva", "Ascorb", "Loratad"];

const MEDICINES: Medicine[] = Array.from({ length: 200 }, (_, i) => {
  const base = BASES[i % BASES.length];
  const dose = [50, 100, 200, 250, 500, 1000][i % 6];
  return {
    id: `m${i + 1}`,
    name: `${base}${(i % 26) + 1} ${dose}mg`,
    category: CATEGORIES[i % CATEGORIES.length],
    supplier: SUPPLIERS[i % SUPPLIERS.length],
    // deterministic pseudo-varied numbers
    price: Number((((i * 37) % 950) / 10 + 1.5).toFixed(2)),
    quantity: ((i * 53) % 1500) + 20,
    expiryYear: 2026 + (i % 5),
  };
});

let nextItemId = 100;

export const rootValue = {
  stores: () => STORES,
  store: ({ id }: { id: string }) => STORES.find((s) => s.id === id) ?? null,
  medicines: () => MEDICINES,
  // Mutation: append a new item to a store's list (mutates the in-memory data,
  // standing in for a server write). The `items` resolver closes over the same
  // array, so the new item shows up in subsequent queries.
  addItem: ({
    storeId,
    name,
    quantity,
    category,
  }: {
    storeId: string;
    name: string;
    quantity: number;
    category: string;
  }) => {
    const store = STORES.find((s) => s.id === storeId);
    if (!store) throw new Error(`No store ${storeId}`);
    const item: Item = { id: `i${nextItemId++}`, name, quantity, category };
    store._items.push(item);
    return item;
  },
};

// Prefixed with the app's base path so it works under a GitHub Pages subpath.
// BASE_URL is "/" in dev → "/graphql"; "/learn-solidjs/" in prod → "/learn-solidjs/graphql".
// Both the msw handler and the graphql-request client use this same value, so
// interception always matches.
export const GRAPHQL_ENDPOINT = `${import.meta.env.BASE_URL}graphql`;
