import { A, useLocation } from "@solidjs/router";
import CodeBlock from "../CodeBlock";

const CODE = `<Route path="*" component={NotFound} />   // matches anything unmatched

function NotFound() {
  const location = useLocation();          // reactive current location
  return <p>No route matched {location.pathname}</p>;
}`;

// The catch-all (path="*") route. useLocation reads the current pathname.
export default function NotFound() {
  const location = useLocation();
  return (
    <div>
      <h2 style={{ color: "#b91c1c" }}>404 — Not Found</h2>
      <p>
        Nothing matched <code>{location.pathname}</code>. A{" "}
        <code>path="*"</code> route catches everything that no other route did.
      </p>
      <CodeBlock source={CODE} />
      <A href="/routing" style={{ color: "#2c5fd1" }}>← back to overview</A>
    </div>
  );
}
