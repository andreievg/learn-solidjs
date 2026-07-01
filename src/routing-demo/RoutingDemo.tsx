import { A, useLocation, type RouteSectionProps } from "@solidjs/router";

// Shell for the PURE ROUTING demo (no data fetching). A real <Router> on the
// browser URL. This is a parent route: props.children is the matched child
// (the outlet). Each sub-page documents one routing concept.
export default function RoutingDemo(props: RouteSectionProps) {
  const location = useLocation();
  const link = (active: boolean) => ({
    color: active ? "#1e40af" : "#2c5fd1",
    "font-weight": active ? 700 : 400,
    "text-decoration": "none",
  });
  const here = () => location.pathname;

  return (
    <div style={{ "font-family": "system-ui, sans-serif", color: "#1e293b", "max-width": "880px", margin: "0 auto", padding: "2rem 1.5rem 5rem" }}>
      <div style={{ "font-size": "0.85rem", "margin-bottom": "0.5rem", display: "flex", gap: "1rem" }}>
        <A href="/" style={{ color: "#2c5fd1" }}>← tutorial</A>
        <A href="/data" style={{ color: "#2c5fd1" }}>data & GraphQL demo →</A>
      </div>
      <h1 style={{ "margin-bottom": "0.25rem" }}>Routing demo</h1>
      <p style={{ color: "#64748b", "margin-top": 0 }}>
        A real <code>&lt;Router&gt;</code> on the browser URL — watch the address
        bar change as you click. No data fetching here; this is purely about
        routes, params, the query string, and navigation. (Data/GraphQL is the{" "}
        <A href="/data">separate demo</A>.)
      </p>

      <nav style={{ display: "flex", gap: "1rem", "flex-wrap": "wrap", "border-bottom": "1px solid #e2e8f0", "padding-bottom": "0.5rem", "margin-bottom": "1.5rem" }}>
        <A href="/routing" end style={link(here() === "/routing")}>Overview</A>
        <A href="/routing/users" style={link(here().startsWith("/routing/users"))}>Params</A>
        <A href="/routing/search" style={link(here() === "/routing/search")}>Query string</A>
        <A href="/routing/nowhere" style={link(here() === "/routing/nowhere")}>404</A>
        <code style={{ "margin-left": "auto", color: "#94a3b8", "font-size": "0.85rem", "align-self": "center" }}>
          URL: {location.pathname}{location.search}
        </code>
      </nav>

      {props.children}
    </div>
  );
}
