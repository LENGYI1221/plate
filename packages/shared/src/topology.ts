import type { EntityStatus, NamedEntity } from "./base.js";

export interface Home extends NamedEntity {
  readonly status: EntityStatus;
  readonly timezone: string;
}

export interface Room extends NamedEntity {
  readonly homeId: string;
  readonly status: EntityStatus;
}

export interface TopologyData {
  readonly homes: Home[];
  readonly rooms: Room[];
}
