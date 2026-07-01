import { createResource, createRoot, type Resource } from "solid-js";
import { fetchMedicines, type Medicine } from "../../graphql/client";

// One shared resource for all the table examples, so they don't each refetch.
//
// It's created LAZILY inside a createRoot on first use — NOT at module top level.
// A top-level createResource would (a) fire fetchMedicines() at import, before
// msw is ready, and (b) be created outside any owner. Creating it on first call,
// under a root, avoids both and still shares one fetch across every example.
let shared: Resource<Medicine[]> | undefined;

export function useMedicines(): () => Medicine[] {
  if (!shared) {
    createRoot(() => {
      const [medicines] = createResource(fetchMedicines);
      shared = medicines;
    });
  }
  return () => shared!() ?? [];
}

export type { Medicine };
