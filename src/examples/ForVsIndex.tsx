import { createSignal, For, Index } from "solid-js";

type Todo = { id: number; text: string; done: boolean };

// <For> is keyed by item REFERENCE: callback is (item, index()) — index is a
// signal. <Index> is keyed by POSITION: callback is (item(), index) — item is
// a signal. Use <For> for add/remove/reorder; <Index> for fixed slots.
export default function ForVsIndex() {
  const [todos, setTodos] = createSignal<Todo[]>([
    { id: 1, text: "Learn signals", done: true },
    { id: 2, text: "Learn control flow", done: false },
  ]);
  const [draft, setDraft] = createSignal("");
  let nextId = 3;

  const add = () => {
    const text = draft().trim();
    if (!text) return;
    setTodos((t) => [...t, { id: nextId++, text, done: false }]);
    setDraft("");
  };
  const toggle = (id: number) =>
    setTodos((t) => t.map((td) => (td.id === id ? { ...td, done: !td.done } : td)));

  return (
    <div style={{ display: "grid", gap: "0.75rem" }}>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <input
          value={draft()}
          onInput={(e) => setDraft(e.currentTarget.value)}
          onKeyDown={(e) => e.key === "Enter" && add()}
          placeholder="add a todo + Enter"
        />
        <button onClick={add}>add</button>
      </div>

      <div style={{ display: "grid", "grid-template-columns": "1fr 1fr", gap: "1rem" }}>
        <div>
          <strong style={{ "font-size": "0.85rem" }}>&lt;For&gt; — (item, index())</strong>
          <ul style={{ margin: "0.25rem 0 0" }}>
            <For each={todos()} fallback={<li>none</li>}>
              {(todo, index) => (
                <li
                  style={{ cursor: "pointer", "text-decoration": todo.done ? "line-through" : "none" }}
                  onClick={() => toggle(todo.id)}
                >
                  {index() + 1}. {todo.text} {todo.done ? "✔" : ""}
                </li>
              )}
            </For>
          </ul>
        </div>
        <div>
          <strong style={{ "font-size": "0.85rem" }}>&lt;Index&gt; — (item(), index)</strong>
          <ul style={{ margin: "0.25rem 0 0", color: "#64748b" }}>
            <Index each={todos()}>
              {(todo, i) => (
                <li>
                  slot {i}: {todo().text}
                </li>
              )}
            </Index>
          </ul>
        </div>
      </div>
    </div>
  );
}
