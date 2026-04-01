import type { IncomingMessage, ServerResponse } from "node:http";

import { sendJson } from "../../server/http.js";
import type { EnvConfig } from "../../server/env.js";
import type { RealtimeGateway } from "../realtime/realtime.gateway.js";

interface HealthControllerDeps {
  readonly config: EnvConfig;
  readonly realtimeGateway: RealtimeGateway;
}

export function createHealthController({ config, realtimeGateway }: HealthControllerDeps) {
  return {
    getStatus(_request: IncomingMessage, response: ServerResponse) {
      sendJson(response, 200, {
        ok: true,
        service: config.appName,
        environment: config.nodeEnv,
        realtime: realtimeGateway.describe(),
        websocketPath: "/ws",
        timestamp: new Date().toISOString()
      });
    }
  };
}
