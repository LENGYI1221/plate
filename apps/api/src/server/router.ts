import type { IncomingMessage, ServerResponse } from "node:http";

import { applyCors, sendNoContent } from "./http.js";

type Handler = (request: IncomingMessage, response: ServerResponse) => Promise<void> | void;

interface Route {
  readonly method: string;
  readonly path: string;
  readonly handler: Handler;
}

export function createRouter() {
  const routes: Route[] = [];

  function register(method: string, path: string, handler: Handler) {
    routes.push({ method, path, handler });
  }

  async function handle(request: IncomingMessage, response: ServerResponse) {
    applyCors(request, response);

    if (request.method === "OPTIONS") {
      sendNoContent(response);
      return;
    }

    const url = new URL(request.url ?? "/", "http://localhost");
    const route = routes.find((candidate) => candidate.method === request.method && candidate.path === url.pathname);

    if (!route) {
      response.statusCode = 404;
      response.setHeader("content-type", "application/json; charset=utf-8");
      response.end(
        JSON.stringify({
          ok: false,
          error: {
            code: "NOT_FOUND",
            message: `Route not found for ${request.method} ${url.pathname}`
          }
        })
      );
      return;
    }

    await route.handler(request, response);
  }

  return {
    get(path: string, handler: Handler) {
      register("GET", path, handler);
    },
    post(path: string, handler: Handler) {
      register("POST", path, handler);
    },
    put(path: string, handler: Handler) {
      register("PUT", path, handler);
    },
    handle
  };
}
