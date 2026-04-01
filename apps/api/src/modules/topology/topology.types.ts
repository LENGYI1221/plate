import type {
  Device,
  Home,
  Host,
  HomeOverview,
  NasNode,
  Room,
  Screen
} from "@plate/shared";

export interface TopologyDatabase {
  readonly homes: Home[];
  readonly rooms: Room[];
  readonly screens: Screen[];
  readonly hosts: Host[];
  readonly devices: Device[];
  readonly nasNodes: NasNode[];
}

export interface TopologyOverviewPayload {
  readonly summary: HomeOverview;
  readonly homes: Home[];
  readonly rooms: Room[];
}
