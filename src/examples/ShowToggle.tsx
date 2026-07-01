import { createSignal, Show } from "solid-js";

// <Show> renders children when `when` is truthy, else the `fallback`.
// It mounts/unmounts the branch as a unit (running cleanup), unlike `&&`.
export default function ShowToggle() {
  const [loggedIn, setLoggedIn] = createSignal(false);
  return (
    <div style={{ display: "flex", "align-items": "center", gap: "0.5rem" }}>
      <button onClick={() => setLoggedIn((v) => !v)}>{loggedIn() ? "Log out" : "Log in"}</button>
      <Show when={loggedIn()} fallback={<span>👋 Please log in.</span>}>
        <span>✅ Welcome back!</span>
      </Show>
    </div>
  );
}
