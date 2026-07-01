import { A, useLocation, type RouteSectionProps } from "@solidjs/router";

// Shell for the DATA & GRAPHQL demo. Builds on the routing demo (it also uses a
// nested route with a :param), but the focus here is async data: createResource,
// <Suspense>, and real graphql-request queries against an in-browser mock server.
export default function DataDemo(props: RouteSectionProps) {
  const location = useLocation();
  return (
    <div style={{ "font-family": "system-ui, sans-serif", color: "#1e293b", "max-width": "880px", margin: "0 auto", padding: "2rem 1.5rem 5rem" }}>
      <div style={{ "font-size": "0.85rem", "margin-bottom": "0.5rem", display: "flex", gap: "1rem" }}>
        <A href="/" style={{ color: "#2c5fd1" }}>← tutorial</A>
        <A href="/routing" style={{ color: "#2c5fd1" }}>routing demo →</A>
      </div>
      <h1 style={{ "margin-bottom": "0.25rem" }}>Async data & GraphQL</h1>
      <p style={{ color: "#64748b", "margin-top": 0 }}>
        Fetching data the Solid way: <code>createResource</code> +{" "}
        <code>&lt;Suspense&gt;</code>, with real <code>graphql-request</code>{" "}
        queries. There's no backend — an in-browser mock (msw) intercepts{" "}
        <code>/graphql</code> and runs a real GraphQL schema. Two examples: a query
        rendered in a table, and a query driven entirely by the URL.
      </p>

      <nav style={{ display: "flex", gap: "1rem", "border-bottom": "1px solid #e2e8f0", "padding-bottom": "0.5rem", "margin-bottom": "1.5rem" }}>
        <A href="/data" end style={{ color: "#2c5fd1", "text-decoration": "none" }}>1 · Query → table</A>
        <A href="/data/store/1" style={{ color: "#2c5fd1", "text-decoration": "none" }}>2 · Query from the URL</A>
        <A href="/data/mutations" style={{ color: "#2c5fd1", "text-decoration": "none" }}>3 · Mutation & refetch</A>
        <code style={{ "margin-left": "auto", color: "#94a3b8", "font-size": "0.85rem", "align-self": "center" }}>
          URL: {location.pathname}{location.search}
        </code>
      </nav>

      {props.children}
    </div>
  );
}
