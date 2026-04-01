export interface ScreenClientConnection {
  readonly connectionId: string;
  readonly screenId: string;
  readonly clientName: string;
  readonly connectedAt: string;
  readonly lastHeartbeatAt: string;
  readonly capabilities: string[];
}

export type ScreenCommandMode =
  | "dashboard"
  | "browser"
  | "stream"
  | "host-source"
  | "notification";

export interface ScreenCommand {
  readonly commandId: string;
  readonly screenId: string;
  readonly mode: ScreenCommandMode;
  readonly payload: Record<string, unknown>;
  readonly issuedAt: string;
}

export interface ScreenRegisterMessage {
  readonly type: "screen.register";
  readonly screenId: string;
  readonly clientName: string;
  readonly capabilities: string[];
}

export interface ScreenHeartbeatMessage {
  readonly type: "screen.heartbeat";
  readonly screenId: string;
}

export type ScreenClientMessage = ScreenRegisterMessage | ScreenHeartbeatMessage;
