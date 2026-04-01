import type { EntityStatus, NamedEntity } from "./base.js";

export type HostRole = "workstation" | "media" | "compute" | "control" | "server";

export interface Host extends NamedEntity {
  readonly roomId: string;
  readonly status: EntityStatus;
  readonly role: HostRole;
  readonly signalOutputs: string[];
}
