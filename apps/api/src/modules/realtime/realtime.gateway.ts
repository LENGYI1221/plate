import type { Server } from "node:http";

import type {
  ScreenClientConnection,
  ScreenClientMessage,
  ScreenCommand
} from "@plate/shared";

import { createId } from "../../server/id.js";
import { acceptWebSocket, type WebSocketPeer } from "./websocket.js";

interface ScreenConnectionState extends ScreenClientConnection {
  peer: WebSocketPeer;
}

export interface RealtimeGateway {
  bind(server: Server): void;
  describe(): {
    readonly enabled: boolean;
    readonly protocol: "websocket";
    readonly status: "active";
    readonly connectedScreens: number;
  };
  getScreenConnections(): ScreenClientConnection[];
  sendScreenCommand(command: Omit<ScreenCommand, "commandId" | "issuedAt">): ScreenCommand | null;
}

export function createRealtimeGateway(): RealtimeGateway {
  const connections = new Map<string, ScreenConnectionState>();

  return {
    bind(server) {
      server.on("upgrade", (request, socket) => {
        const url = new URL(request.url ?? "/", "http://localhost");
        if (url.pathname !== "/ws") {
          socket.destroy();
          return;
        }

        acceptWebSocket(
          request,
          socket,
          (message, peer) => {
            const payload = parseMessage(message);
            if (!payload) {
              return;
            }

            if (payload.type === "screen.register") {
              const connection: ScreenConnectionState = {
                connectionId: createId("ws"),
                screenId: payload.screenId,
                clientName: payload.clientName,
                capabilities: payload.capabilities,
                connectedAt: new Date().toISOString(),
                lastHeartbeatAt: new Date().toISOString(),
                peer
              };

              connections.set(payload.screenId, connection);
              peer.sendText(
                JSON.stringify({
                  type: "screen.registered",
                  screenId: payload.screenId,
                  connectionId: connection.connectionId
                })
              );
              return;
            }

            if (payload.type === "screen.heartbeat") {
              const current = connections.get(payload.screenId);
              if (!current) {
                return;
              }

              connections.set(payload.screenId, {
                ...current,
                lastHeartbeatAt: new Date().toISOString()
              });
            }
          },
          (peer) => {
            cleanupClosedPeer(connections, peer);
          }
        );
      });
    },
    describe() {
      return {
        enabled: true,
        protocol: "websocket" as const,
        status: "active" as const,
        connectedScreens: connections.size
      };
    },
    getScreenConnections() {
      return [...connections.values()].map(({ peer: _peer, ...connection }) => connection);
    },
    sendScreenCommand(commandInput) {
      const target = connections.get(commandInput.screenId);
      if (!target) {
        return null;
      }

      const command: ScreenCommand = {
        commandId: createId("cmd"),
        screenId: commandInput.screenId,
        mode: commandInput.mode,
        payload: commandInput.payload,
        issuedAt: new Date().toISOString()
      };

      target.peer.sendText(
        JSON.stringify({
          type: "screen.command",
          data: command
        })
      );

      return command;
    }
  };
}

function parseMessage(raw: string): ScreenClientMessage | null {
  try {
    return JSON.parse(raw) as ScreenClientMessage;
  } catch {
    return null;
  }
}

function cleanupClosedPeer(connections: Map<string, ScreenConnectionState>, peer: WebSocketPeer) {
  for (const [screenId, connection] of connections.entries()) {
    if (connection.peer === peer) {
      connections.delete(screenId);
    }
  }
}
