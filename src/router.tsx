import {
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

import AppShell from "./components/AppShell";
import { NotFound } from "./pages/common/NotFound";

const rootRoute = createRootRoute({
  component: AppShell,
  notFoundComponent: NotFound,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: function Index() {
    return (
      <div className="p-4">
        <h2 className="text-2xl font-semibold">Welcome Home</h2>
        <p className="mt-2 text-sm text-gray-600">This is the index page.</p>
      </div>
    );
  },
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: function About() {
    return (
      <div className="p-4">
        <h2 className="text-2xl font-semibold">About</h2>
        <p className="mt-2 text-sm text-gray-600">About this app.</p>
      </div>
    );
  },
});

const routeTree = rootRoute.addChildren([indexRoute, aboutRoute]);

export const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  // enable scroll restoration in the router
  scrollRestoration: true,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export { rootRoute, indexRoute, aboutRoute };
