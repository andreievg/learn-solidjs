import { createStore } from "solid-js/store";
import { For } from "solid-js";

type Profile = {
  user: { name: string; age: number };
  todos: { id: number; text: string; done: boolean }[];
};

// createStore returns [state, setState]. Read with dot access (NO parens) —
// reading a deep path subscribes only to that path. Write with a path setter,
// which updates immutably and notifies only affected subscribers.
export default function StoreGranular() {
  const [state, setState] = createStore<Profile>({
    user: { name: "Ada", age: 36 },
    todos: [
      { id: 1, text: "Learn signals", done: true },
      { id: 2, text: "Learn stores", done: false },
    ],
  });

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <div style={{ padding: "0.6rem 0.85rem", border: "1px solid #e2e8f0", "border-radius": "8px" }}>
        name: <strong>{state.user.name}</strong> · age: <strong>{state.user.age}</strong>
      </div>
      <div style={{ display: "flex", gap: "0.5rem", "flex-wrap": "wrap" }}>
        {/* only state.user.age changes; name readers don't re-run */}
        <button onClick={() => setState("user", "age", (a) => a + 1)}>age +1</button>
        <button onClick={() => setState("user", "name", "Grace")}>name → Grace</button>
        {/* merge form: passing an object at an object path merges, not replaces */}
        <button onClick={() => setState("user", { name: "Ada", age: 36 })}>reset user</button>
      </div>
      <ul style={{ margin: 0 }}>
        <For each={state.todos}>
          {(todo, i) => (
            <li
              style={{ cursor: "pointer", "text-decoration": todo.done ? "line-through" : "none" }}
              onClick={() => setState("todos", i(), "done", (d) => !d)}
            >
              {todo.text} {todo.done ? "✔" : ""}
            </li>
          )}
        </For>
      </ul>
    </div>
  );
}
