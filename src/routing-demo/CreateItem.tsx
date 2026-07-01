import { createSignal } from "solid-js";
import { addItem } from "../graphql/client";
import { useItems } from "./ItemsContext";

// A SEPARATE component that runs the addItem mutation, then calls refetch() from
// the shared context to invalidate/reload the list — which lives in a different
// component (ItemList). The two only share the context, not each other.
export default function CreateItem() {
  const { storeId, refetch } = useItems();

  const [name, setName] = createSignal("");
  const [quantity, setQuantity] = createSignal(100);
  const [category, setCategory] = createSignal("Analgesic");
  const [saving, setSaving] = createSignal(false);

  const submit = async (e: Event) => {
    e.preventDefault();
    if (!name().trim() || saving()) return;
    setSaving(true);
    try {
      await addItem(storeId, { name: name().trim(), quantity: quantity(), category: category() });
      refetch(); // ← invalidate the shared query → ItemList reloads
      setName("");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={submit}
      style={{
        display: "grid",
        "grid-template-columns": "1fr 6rem 9rem auto",
        gap: "0.5rem",
        "align-items": "end",
        padding: "0.75rem",
        border: "1px solid #e2e8f0",
        "border-radius": "8px",
        "margin-bottom": "1rem",
      }}
    >
      <label style={lbl}>
        name
        <input value={name()} onInput={(e) => setName(e.currentTarget.value)} placeholder="e.g. Loratadine 10mg" />
      </label>
      <label style={lbl}>
        qty
        <input type="number" value={quantity()} onInput={(e) => setQuantity(+e.currentTarget.value)} />
      </label>
      <label style={lbl}>
        category
        <select value={category()} onChange={(e) => setCategory(e.currentTarget.value)}>
          <option>Analgesic</option>
          <option>Antibiotic</option>
          <option>Antidiabetic</option>
          <option>Respiratory</option>
        </select>
      </label>
      <button type="submit" disabled={saving() || !name().trim()}>
        {saving() ? "adding…" : "add item"}
      </button>
    </form>
  );
}

const lbl = { display: "grid", gap: "0.2rem", "font-size": "0.8rem", color: "#475569" } as const;
