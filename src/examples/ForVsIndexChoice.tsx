import { createSignal, For, Index } from "solid-js";

// WHY you'd pick one over the other. Each row has an uncontrolled <input> with
// its own DOM state. Click "prepend" to add a row at the TOP, shifting every
// item down one position. Watch where the typed text "sticks":
//
//   <For>   keys by item REFERENCE → a row's DOM (and your typed text) follows
//           its DATA. Prepend pushes existing rows down; their text moves down too.
//   <Index> keys by POSITION → the DOM node at position i is reused; your typed
//           text STAYS at that position while the data shifts under it.
//
// Rule of thumb: items added/removed/reordered, identity matters → <For>.
// Fixed-length list whose values mutate in place (form fields by slot) → <Index>.
export default function ForVsIndexChoice() {
  const [items, setItems] = createSignal(["one", "two", "three"]);
  let next = 4;
  const prepend = () => setItems((l) => [`item ${next++}`, ...l]);
  const reset = () => {
    next = 4;
    setItems(["one", "two", "three"]);
  };

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button onClick={prepend}>prepend a new row (shifts the rest down)</button>
        <button onClick={reset}>reset</button>
      </div>
      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        Type something into a row's input on BOTH sides, then click "prepend".
      </p>
      <div style={{ display: "grid", "grid-template-columns": "1fr 1fr", gap: "0.75rem" }}>
        <div style={{ border: "1px solid #cbd5e1", "border-radius": "8px", padding: "0.6rem" }}>
          <strong style={{ "font-size": "0.85rem" }}>&lt;For&gt; — keyed by reference</strong>
          <div style={{ "font-size": "0.8rem", color: "#64748b", "margin-bottom": "0.4rem" }}>
            your text follows the item's DATA
          </div>
          <For each={items()}>
            {(label, i) => (
              <div style={{ display: "flex", gap: "0.4rem", "margin-bottom": "0.25rem" }}>
                <span style={{ width: "5rem", color: "#475569" }}>
                  #{i()} {label}
                </span>
                <input placeholder="type here" />
              </div>
            )}
          </For>
        </div>

        <div style={{ border: "1px solid #cbd5e1", "border-radius": "8px", padding: "0.6rem" }}>
          <strong style={{ "font-size": "0.85rem" }}>&lt;Index&gt; — keyed by position</strong>
          <div style={{ "font-size": "0.8rem", color: "#64748b", "margin-bottom": "0.4rem" }}>
            your text stays at the POSITION
          </div>
          <Index each={items()}>
            {(label, i) => (
              <div style={{ display: "flex", gap: "0.4rem", "margin-bottom": "0.25rem" }}>
                <span style={{ width: "5rem", color: "#475569" }}>
                  #{i} {label()}
                </span>
                <input placeholder="type here" />
              </div>
            )}
          </Index>
        </div>
      </div>
      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        After prepend: on the <strong>&lt;For&gt;</strong> side your text moved DOWN
        with its row (the DOM node was kept and repositioned). On the{" "}
        <strong>&lt;Index&gt;</strong> side your text stayed PUT while the labels
        shifted (the position's DOM node was reused, only its value() changed).
      </p>
    </div>
  );
}
