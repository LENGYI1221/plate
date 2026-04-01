import type { IncomingMessage, ServerResponse } from "node:http";

import type { ScreenCommandMode } from "@plate/shared";

import { sendJson } from "../../server/http.js";
import { readJsonBody } from "../../server/request.js";
import type { RealtimeGateway } from "./realtime.gateway.js";

interface RealtimeControllerDeps {
  readonly realtimeGateway: RealtimeGateway;
}

interface SendScreenCommandInput {
  readonly screenId: string;
  readonly mode: ScreenCommandMode;
  readonly payload: Record<string, unknown>;
}

export function createRealtimeController({ realtimeGateway }: RealtimeControllerDeps) {
  return {
    getScreenConnections(_request: IncomingMessage, response: ServerResponse) {
      sendJson(response, 200, {
        ok: true,
        data: realtimeGateway.getScreenConnections()
      });
    },
    async sendScreenCommand(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<SendScreenCommandInput>(request);
      const command = realtimeGateway.sendScreenCommand(input);

      if (!command) {
        sendJson(response, 404, {
          ok: false,
          error: {
            code: "SCREEN_NOT_CONNECTED",
            message: "The target screen is not currently connected to the realtime gateway."
          }
        });
        return;
      }

      sendJson(response, 202, {
        ok: true,
        data: command
      });
    }
  };
}
