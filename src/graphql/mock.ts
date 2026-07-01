import { http, HttpResponse } from "msw";
import { setupWorker } from "msw/browser";
import { graphql as executeGraphQL } from "graphql";
import { schema, rootValue, GRAPHQL_ENDPOINT } from "./schema";

// msw intercepts fetch() to GRAPHQL_ENDPOINT in the browser and runs the request
// against our in-memory schema. To the app, /graphql looks like a real server.
const handler = http.post(GRAPHQL_ENDPOINT, async ({ request }) => {
  const { query, variables } = (await request.json()) as {
    query: string;
    variables?: Record<string, unknown>;
  };

  // small artificial delay so loading states are visible
  await new Promise((r) => setTimeout(r, 350));

  const result = await executeGraphQL({
    schema,
    source: query,
    rootValue,
    variableValues: variables,
  });

  return HttpResponse.json(result);
});

const worker = setupWorker(handler);

let started: Promise<unknown> | null = null;

/** Start the mock GraphQL server. Idempotent — safe to call more than once. */
export function startMockGraphQL() {
  if (!started) {
    started = worker.start({
      quiet: true,
      onUnhandledRequest: "bypass", // let Vite assets etc. through untouched
      // The SW file is emitted at the site root of the deploy; under a GitHub
      // Pages subpath it lives at /learn-solidjs/mockServiceWorker.js.
      serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
    });
  }
  return started;
}
