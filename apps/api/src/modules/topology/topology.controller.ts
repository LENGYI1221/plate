import type { IncomingMessage, ServerResponse } from "node:http";

import type {
  Device,
  Home,
  Host,
  NasNode,
  Room,
  Screen
} from "@plate/shared";

import { sendJson } from "../../server/http.js";
import { readJsonBody } from "../../server/request.js";
import type { TopologyService } from "./topology.service.js";

interface TopologyControllerDeps {
  readonly service: TopologyService;
}

export function createTopologyController({ service }: TopologyControllerDeps) {
  return {
    async getOverview(_request: IncomingMessage, response: ServerResponse) {
      sendJson(response, 200, {
        ok: true,
        data: await service.getOverview()
      });
    },
    async getScreens(_request: IncomingMessage, response: ServerResponse) {
      sendJson(response, 200, {
        ok: true,
        data: await service.getScreens()
      });
    },
    async getHosts(_request: IncomingMessage, response: ServerResponse) {
      sendJson(response, 200, {
        ok: true,
        data: await service.getHosts()
      });
    },
    async getDevices(_request: IncomingMessage, response: ServerResponse) {
      sendJson(response, 200, {
        ok: true,
        data: await service.getDevices()
      });
    },
    async getNasNodes(_request: IncomingMessage, response: ServerResponse) {
      sendJson(response, 200, {
        ok: true,
        data: await service.getNasNodes()
      });
    },
    async createHome(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<Omit<Home, "id">>(request);
      sendJson(response, 201, {
        ok: true,
        data: await service.createHome(input)
      });
    },
    async updateHome(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<Home>(request);
      const result = await service.updateHome(input);
      sendNotFoundAwareResponse(response, result, "HOME_NOT_FOUND");
    },
    async createRoom(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<Omit<Room, "id">>(request);
      sendJson(response, 201, {
        ok: true,
        data: await service.createRoom(input)
      });
    },
    async updateRoom(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<Room>(request);
      const result = await service.updateRoom(input);
      sendNotFoundAwareResponse(response, result, "ROOM_NOT_FOUND");
    },
    async createScreen(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<Omit<Screen, "id">>(request);
      sendJson(response, 201, {
        ok: true,
        data: await service.createScreen(input)
      });
    },
    async updateScreen(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<Screen>(request);
      const result = await service.updateScreen(input);
      sendNotFoundAwareResponse(response, result, "SCREEN_NOT_FOUND");
    },
    async createHost(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<Omit<Host, "id">>(request);
      sendJson(response, 201, {
        ok: true,
        data: await service.createHost(input)
      });
    },
    async updateHost(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<Host>(request);
      const result = await service.updateHost(input);
      sendNotFoundAwareResponse(response, result, "HOST_NOT_FOUND");
    },
    async createDevice(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<Omit<Device, "id">>(request);
      sendJson(response, 201, {
        ok: true,
        data: await service.createDevice(input)
      });
    },
    async updateDevice(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<Device>(request);
      const result = await service.updateDevice(input);
      sendNotFoundAwareResponse(response, result, "DEVICE_NOT_FOUND");
    },
    async createNasNode(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<Omit<NasNode, "id">>(request);
      sendJson(response, 201, {
        ok: true,
        data: await service.createNasNode(input)
      });
    },
    async updateNasNode(request: IncomingMessage, response: ServerResponse) {
      const input = await readJsonBody<NasNode>(request);
      const result = await service.updateNasNode(input);
      sendNotFoundAwareResponse(response, result, "NAS_NOT_FOUND");
    }
  };
}

function sendNotFoundAwareResponse<T>(response: ServerResponse, result: T | null, code: string) {
  if (!result) {
    sendJson(response, 404, {
      ok: false,
      error: {
        code,
        message: "Requested entity was not found."
      }
    });
    return;
  }

  sendJson(response, 200, {
    ok: true,
    data: result
  });
}
