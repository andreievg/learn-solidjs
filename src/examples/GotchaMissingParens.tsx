import { createSignal } from "solid-js";

// GOTCHA: forgetting to CALL the getter.
//
// Surprise: in a JSX *child* position, {count} actually works — Solid treats a
// function child as a reactive thunk and calls it. So the usual "you forgot the
// parens and it froze" story is misleading for children.
//
// Where it genuinely breaks is when the value is consumed as a VALUE: passed to
// an attribute/prop, or used in plain JS logic. Then `count` is the function
// object, not the number.
export default function GotchaMissingParens() {
  const [count, setCount] = createSignal(3);

  // Derived functions so the comparisons re-read on each change (computing them
  // as a top-level const would snapshot once — a different gotcha).
  // ❌ compares the FUNCTION object to 5 → always false
  const buggyCompare = () => (count as unknown as number) > 5;
  // ✅ compares the value
  const goodCompare = () => count() > 5;

  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <div style={{ display: "flex", "align-items": "center", gap: "0.5rem" }}>
        <span>count = {count()}</span>
        <button onClick={() => setCount((c) => c + 1)}>+1</button>
        <button onClick={() => setCount(0)}>reset</button>
      </div>

      <div>
        ❌ <code>value={"{count}"}</code> passes the function to the input —{" "}
        <input value={count as unknown as string} readOnly style={{ width: "12rem" }} />
      </div>
      <div>
        ✅ <code>value={"{count()}"}</code> passes the number —{" "}
        <input value={count()} readOnly style={{ width: "12rem" }} />
      </div>

      <div>
        ❌ <code>count &gt; 5</code> → <strong>{String(buggyCompare())}</strong>{" "}
        <span style={{ color: "#64748b" }}>(compares a function — always false)</span>
      </div>
      <div>
        ✅ <code>count() &gt; 5</code> → <strong>{String(goodCompare())}</strong>
      </div>

      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        Click +1 past 5. The ✅ comparison flips to <code>true</code>; the ❌ one
        stays <code>false</code> and the ❌ input shows the function's source text,
        not the number. Rule: call the getter wherever a real value is expected.
      </p>
    </div>
  );
}
