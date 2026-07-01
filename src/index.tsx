/* @refresh reload */
import { render } from "solid-js/web";
import { Router, Route } from "@solidjs/router";
import "solid-devtools";

import "./index.css";
import App from "./App";
import RoutingDemo from "./routing-demo/RoutingDemo";
import RoutingOverview from "./routing-demo/RoutingOverview";
import { UsersList, UserDetail } from "./routing-demo/Params";
import SearchPage from "./routing-demo/SearchPage";
import NotFound from "./routing-demo/NotFound";
import DataDemo from "./routing-demo/DataDemo";
import StoreList from "./routing-demo/StoreList";
import StoreDetail from "./routing-demo/StoreDetail";
import Mutations from "./routing-demo/Mutations";
import { startMockGraphQL } from "./graphql/mock";

const root = document.getElementById("root");

if (import.meta.env.DEV && !(root instanceof HTMLElement)) {
  throw new Error(
    "Root element not found. Did you forget to add it to your index.html? Or maybe the id attribute got misspelled?",
  );
}

// Start the in-browser mock GraphQL server, THEN render. Waiting avoids a race
// where the first query fires before msw is intercepting.
// import.meta.env.BASE_URL is "/learn-solidjs/" in the prod build, "/" in dev.
// The router wants the base WITHOUT a trailing slash ("" for dev, "/learn-solidjs").
const routerBase = import.meta.env.BASE_URL.replace(/\/$/, "");

startMockGraphQL().then(() => {
  render(
    () => (
      <Router base={routerBase}>
        {/* the tutorial single-page lives at / */}
        <Route path="/" component={App} />

        {/* pure ROUTING demo — nested routes, params, query string, 404 */}
        <Route path="/routing" component={RoutingDemo}>
          <Route path="/" component={RoutingOverview} />
          <Route path="/users" component={UsersList} />
          <Route path="/users/:id" component={UserDetail} />
          <Route path="/search" component={SearchPage} />
          <Route path="*" component={NotFound} />
        </Route>

        {/* DATA & GRAPHQL demo — createResource, Suspense, graphql-request */}
        <Route path="/data" component={DataDemo}>
          <Route path="/" component={StoreList} />
          <Route path="/store/:storeId" component={StoreDetail} />
          <Route path="/mutations" component={Mutations} />
        </Route>
      </Router>
    ),
    root!,
  );
});
