import type { Server } from "node:http";

import { createHealthController } from "../modules/health/health.controller.js";
import { createRealtimeController } from "../modules/realtime/realtime.controller.js";
import { createRealtimeGateway } from "../modules/realtime/realtime.gateway.js";
import { createTopologyController } from "../modules/topology/topology.controller.js";
import { createTopologyRepository } from "../modules/topology/topology.repository.js";
import { createTopologyService } from "../modules/topology/topology.service.js";
import { createEnvConfig } from "./env.js";
import { createLogger } from "./logger.js";
import { createRouter } from "./router.js";

export function createApp() {
  const config = createEnvConfig();
  const logger = createLogger();
  const router = createRouter();
  const realtimeGateway = createRealtimeGateway();

  const topologyRepository = createTopologyRepository();
  const topologyService = createTopologyService({ repository: topologyRepository });
  const topologyController = createTopologyController({ service: topologyService });
  const healthController = createHealthController({ config, realtimeGateway });
  const realtimeController = createRealtimeController({ realtimeGateway });

  router.get("/health", healthController.getStatus);
  router.get("/api/v1/topology/overview", topologyController.getOverview);
  router.get("/api/v1/topology/screens", topologyController.getScreens);
  router.get("/api/v1/topology/hosts", topologyController.getHosts);
  router.get("/api/v1/topology/devices", topologyController.getDevices);
  router.get("/api/v1/topology/nas", topologyController.getNasNodes);
  router.post("/api/v1/topology/homes", topologyController.createHome);
  router.put("/api/v1/topology/homes", topologyController.updateHome);
  router.post("/api/v1/topology/rooms", topologyController.createRoom);
  router.put("/api/v1/topology/rooms", topologyController.updateRoom);
  router.post("/api/v1/topology/screens", topologyController.createScreen);
  router.put("/api/v1/topology/screens", topologyController.updateScreen);
  router.post("/api/v1/topology/hosts", topologyController.createHost);
  router.put("/api/v1/topology/hosts", topologyController.updateHost);
  router.post("/api/v1/topology/devices", topologyController.createDevice);
  router.put("/api/v1/topology/devices", topologyController.updateDevice);
  router.post("/api/v1/topology/nas", topologyController.createNasNode);
  router.put("/api/v1/topology/nas", topologyController.updateNasNode);
  router.get("/api/v1/realtime/screens", realtimeController.getScreenConnections);
  router.post("/api/v1/realtime/screens/command", realtimeController.sendScreenCommand);

  return {
    config,
    logger,
    handle: router.handle,
    attach(server: Server) {
      realtimeGateway.bind(server);
    }
  };
}
