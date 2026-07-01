import { For, Show } from "solid-js";
import { A, useParams, useNavigate } from "@solidjs/router";
import CodeBlock from "../CodeBlock";

const USERS = [
  { id: "1", name: "Ada Lovelace", role: "Mathematician" },
  { id: "2", name: "Grace Hopper", role: "Computer Scientist" },
  { id: "3", name: "Edsger Dijkstra", role: "Computer Scientist" },
];

const PARAMS_CODE = `// route: <Route path="/users/:id" component={UserDetail} />
import { useParams } from "@solidjs/router";

function UserDetail() {
  const params = useParams();          // reactive proxy — read with dot access
  const user = () => USERS.find(u => u.id === params.id);
  return <h3>{user()?.name}</h3>;       // re-runs when params.id changes
}`;

// The list page (child route at /routing/users).
export function UsersList() {
  const navigate = useNavigate();
  return (
    <div>
      <h2>Route params — <code>useParams</code></h2>
      <p>
        A <code>:segment</code> in a route path is a param. The matched component
        reads it with <code>useParams()</code>, which returns a{" "}
        <strong>reactive</strong> proxy — read it with dot access (no parens),
        like a store.
      </p>
      <CodeBlock source={PARAMS_CODE} />

      <h3>Users</h3>
      <ul>
        <For each={USERS}>
          {(u) => (
            <li>
              <A href={`/routing/users/${u.id}`}>{u.name}</A>
            </li>
          )}
        </For>
      </ul>
      <p style={{ color: "#475569", "font-size": "0.9rem" }}>
        <code>&lt;A&gt;</code> is the client-side link. You can also navigate
        imperatively:{" "}
        <button onClick={() => navigate("/routing/users/2")}>useNavigate → Grace</button>
      </p>
    </div>
  );
}

// The detail page (child route at /routing/users/:id).
export function UserDetail() {
  const params = useParams(); // params.id is reactive
  const user = () => USERS.find((u) => u.id === params.id);
  const others = () => USERS.filter((u) => u.id !== params.id);

  return (
    <div>
      <A href="/routing/users" style={{ color: "#2c5fd1", "font-size": "0.85rem" }}>← all users</A>
      <Show when={user()} fallback={<p>No user with id {params.id}.</p>}>
        {(u) => (
          <>
            <h2 style={{ "margin-bottom": "0.1rem" }}>
              {u().name} <span style={{ color: "#94a3b8", "font-weight": 400, "font-size": "1rem" }}>(id: {params.id})</span>
            </h2>
            <p style={{ color: "#475569", "margin-top": 0 }}>{u().role}</p>
            <p style={{ color: "#475569", "font-size": "0.9rem" }}>
              Jump to another user — <code>params.id</code> updates and this page{" "}
              <strong>does not remount</strong> (the reactive param just changes):
            </p>
            <ul>
              <For each={others()}>
                {(o) => (
                  <li>
                    <A href={`/routing/users/${o.id}`}>{o.name}</A>
                  </li>
                )}
              </For>
            </ul>
          </>
        )}
      </Show>
    </div>
  );
}
