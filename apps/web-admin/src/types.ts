import type {
  Device,
  Home,
  Host,
  NasNode,
  Room,
  Screen,
  ScreenClientConnection
} from "@plate/shared";

export interface ApiEnvelope<T> {
  readonly ok: boolean;
  readonly data: T;
}

export interface TopologyOverviewResponse {
  readonly summary: {
    readonly homes: number;
    readonly rooms: number;
    readonly screens: number;
    readonly hosts: number;
    readonly devices: number;
    readonly nasNodes: number;
    readonly activeRouteSessions: number;
  };
  readonly homes: Home[];
  readonly rooms: Room[];
}

export interface DashboardData {
  readonly overview: TopologyOverviewResponse;
  readonly screens: Screen[];
  readonly hosts: Host[];
  readonly devices: Device[];
  readonly nasNodes: NasNode[];
  readonly connectedScreens: ScreenClientConnection[];
}
