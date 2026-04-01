import { createServer } from "node:http";

import { createApp } from "./server/create-app.js";

const app = createApp();
const server = createServer((request, response) => {
  app.handle(request, response).catch((error: unknown) => {
    const message = error instanceof Error ? error.message : "Internal server error";

    response.statusCode = 500;
    response.setHeader("content-type", "application/json; charset=utf-8");
    response.end(
      JSON.stringify({
        ok: false,
        error: {
          code: "INTERNAL_ERROR",
          message
        }
      })
    );
  });
});

app.attach(server);

server.listen(app.config.port, app.config.host, () => {
  app.logger.info(`API listening on http://${app.config.host}:${app.config.port}`);
});
