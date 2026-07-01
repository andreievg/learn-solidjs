import CodeBlock from "../CodeBlock";

// Documents how the router is wired up. Code snippets are real excerpts so they
// can't drift.
const SETUP = `import { Router, Route } from "@solidjs/router";

render(() => (
  <Router>
    {/* the tutorial single-page */}
    <Route path="/" component={App} />

    {/* a PARENT route with CHILD routes nested inside it */}
    <Route path="/routing" component={RoutingDemo}>
      <Route path="/" component={RoutingOverview} />
      <Route path="/users" component={UsersList} />
      <Route path="/users/:id" component={UserDetail} />   {/* :id is a param */}
      <Route path="/search" component={SearchPage} />
      <Route path="*" component={NotFound} />              {/* catch-all */}
    </Route>
  </Router>
), root);`;

const OUTLET = `// The parent route's component receives RouteSectionProps. The matched CHILD
// route renders wherever you place props.children — Solid's <Outlet>.
function RoutingDemo(props: RouteSectionProps) {
  return (
    <div>
      <nav>…persistent navigation…</nav>
      {props.children}   {/* the matched child route renders here */}
    </div>
  );
}`;

export default function RoutingOverview() {
  return (
    <div>
      <h2>Overview — how the routes are wired</h2>
      <p>
        <code>&lt;Router&gt;</code> wraps the app and reads the browser URL.
        <code>&lt;Route&gt;</code> maps a path to a component. Routes{" "}
        <strong>nest</strong>: a <code>&lt;Route&gt;</code> with children becomes a
        layout, and the matched child renders into its{" "}
        <code>props.children</code> (the "outlet").
      </p>
      <CodeBlock file="src/index.tsx (excerpt)" source={SETUP} />

      <h3>The outlet — <code>props.children</code></h3>
      <p>
        The shell you're looking at right now (the title, the nav bar above) is a
        parent route component. Each sub-page renders into its{" "}
        <code>props.children</code>, so the nav stays put while the content
        swaps — no full reload.
      </p>
      <CodeBlock source={OUTLET} />

      <h3>Try it</h3>
      <p style={{ color: "#475569" }}>
        Use the nav above. Each tab is a child route under{" "}
        <code>/routing</code>: <strong>Params</strong> shows{" "}
        <code>:id</code> route params, <strong>Query string</strong> shows{" "}
        <code>useSearchParams</code>, and <strong>404</strong> hits the{" "}
        <code>*</code> catch-all. The URL in the top-right updates as you go —
        and every page here is bookmarkable / shareable.
      </p>
    </div>
  );
}
