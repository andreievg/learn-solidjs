import { createSignal, Show } from "solid-js";

type User = { name: string; plan: "free" | "pro" };

// <Show>'s CALLBACK form narrows types: with a nullable `when`, the callback
// receives Accessor<NonNullable<T>>. Inside, u() is never null — no `!` needed.
// And because it's an accessor, the value can change while `when` stays truthy
// WITHOUT remounting the block.
export default function ShowNarrowing() {
  const [user, setUser] = createSignal<User | null>(null);
  const names: User[] = [
    { name: "Ada", plan: "free" },
    { name: "Grace", plan: "pro" },
    { name: "Edsger", plan: "free" },
  ];
  const nextUser = () =>
    setUser((u) => {
      const i = u ? names.findIndex((n) => n.name === u.name) : -1;
      return names[(i + 1) % names.length];
    });

  return (
    <div style={{ display: "grid", gap: "0.6rem" }}>
      <div style={{ display: "flex", gap: "0.5rem" }}>
        <button onClick={nextUser}>{user() ? "switch user" : "log in"}</button>
        <button onClick={() => setUser(null)}>log out (set null)</button>
      </div>

      <Show when={user()} fallback={<p style={{ color: "#94a3b8", margin: 0 }}>(user() is null)</p>}>
        {(u) => (
          <div style={{ padding: "0.6rem 0.85rem", border: "1px solid #e2e8f0", "border-radius": "8px" }}>
            {/* u() is Accessor<User> — no `!`, never null here */}
            name: <strong>{u().name}</strong> · plan:{" "}
            <span
              style={{
                background: u().plan === "pro" ? "#fde68a" : "#dbeafe",
                padding: "0.1rem 0.5rem",
                "border-radius": "999px",
                "font-size": "0.85rem",
              }}
            >
              {u().plan}
            </span>
          </div>
        )}
      </Show>
      <p style={{ "font-size": "0.85rem", color: "#64748b", margin: 0 }}>
        Click "switch user" repeatedly: the value changes (Ada → Grace → Edsger)
        but <code>when</code> stays truthy, so the block is NOT remounted — the
        accessor just yields the new value.
      </p>
    </div>
  );
}
