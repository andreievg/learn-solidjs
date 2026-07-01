import { GraphQLClient, gql } from "graphql-request";
import { GRAPHQL_ENDPOINT } from "./schema";

// A real graphql-request client. Its fetch calls to /graphql are intercepted by
// msw (see mock.ts) and executed against the in-memory schema.
// graphql-request needs an ABSOLUTE URL (it constructs `new URL(endpoint)`),
// so resolve the relative endpoint against the current origin.
const client = new GraphQLClient(new URL(GRAPHQL_ENDPOINT, window.location.origin).toString());

export type Item = { id: string; name: string; quantity: number; category: string };
export type Store = { id: string; name: string; items: Item[] };
export type Medicine = {
  id: string;
  name: string;
  category: string;
  supplier: string;
  price: number;
  quantity: number;
  expiryYear: number;
};

// The larger dataset for the TanStack Table / virtualization examples.
const MEDICINES_QUERY = gql`
  query Medicines {
    medicines {
      id
      name
      category
      supplier
      price
      quantity
      expiryYear
    }
  }
`;

export async function fetchMedicines(): Promise<Medicine[]> {
  const data = await client.request<{ medicines: Medicine[] }>(MEDICINES_QUERY);
  return data.medicines;
}

// Example 1: list all stores with their full item lists.
const STORES_QUERY = gql`
  query Stores {
    stores {
      id
      name
      items {
        id
        name
        quantity
        category
      }
    }
  }
`;

export async function fetchStores(): Promise<Store[]> {
  const data = await client.request<{ stores: Store[] }>(STORES_QUERY);
  return data.stores;
}

// Example 2: one store by id, with a server-side `filter` argument on its items.
const STORE_QUERY = gql`
  query Store($id: ID!, $filter: String) {
    store(id: $id) {
      id
      name
      items(filter: $filter) {
        id
        name
        quantity
        category
      }
    }
  }
`;

export async function fetchStore(id: string, filter: string): Promise<Store | null> {
  const data = await client.request<{ store: Store | null }>(STORE_QUERY, {
    id,
    filter: filter || undefined,
  });
  return data.store;
}

// A mutation: add an item to a store. Returns the created item.
const ADD_ITEM = gql`
  mutation AddItem($storeId: ID!, $name: String!, $quantity: Int!, $category: String!) {
    addItem(storeId: $storeId, name: $name, quantity: $quantity, category: $category) {
      id
      name
      quantity
      category
    }
  }
`;

export async function addItem(
  storeId: string,
  input: { name: string; quantity: number; category: string },
): Promise<Item> {
  const data = await client.request<{ addItem: Item }>(ADD_ITEM, { storeId, ...input });
  return data.addItem;
}
