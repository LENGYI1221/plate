import type { IncomingMessage, ServerResponse } from "node:http";

const DEFAULT_ALLOWED_ORIGIN = "http://127.0.0.1:4173";

export function applyCors(request: IncomingMessage, response: ServerResponse) {
  const origin = request.headers.origin;
  const allowedOrigin = typeof origin === "string" ? origin : DEFAULT_ALLOWED_ORIGIN;

  response.setHeader("access-control-allow-origin", allowedOrigin);
  response.setHeader("vary", "origin");
  response.setHeader("access-control-allow-methods", "GET,POST,PUT,OPTIONS");
  response.setHeader("access-control-allow-headers", "content-type");
}

export function sendNoContent(response: ServerResponse) {
  response.statusCode = 204;
  response.end();
}

export function sendJson(response: ServerResponse, statusCode: number, body: unknown) {
  response.statusCode = statusCode;
  response.setHeader("content-type", "application/json; charset=utf-8");
  response.end(JSON.stringify(body));
}
